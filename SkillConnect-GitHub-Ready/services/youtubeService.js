const crypto = require("node:crypto");
const pool = require("../config/db");

const DEFAULT_CACHE_TTL_HOURS = 72;

function getYoutubeConfig() {
  const apiKey = (process.env.YOUTUBE_API_KEY || "").trim();
  const regionCode = (process.env.YOUTUBE_REGION_CODE || "IN").trim() || "IN";
  const ttlHours = Math.max(1, Number(process.env.YOUTUBE_CACHE_TTL_HOURS || DEFAULT_CACHE_TTL_HOURS));
  return { apiKey, regionCode, ttlHours, configured: Boolean(apiKey) };
}

function buildSearchQuery(topicTitle, courseTitle = "") {
  const base = String(topicTitle || "").trim();
  const course = String(courseTitle || "").trim();
  if (!base) return "";
  // Keep the actual topic title as the primary query, adding concise educational context if short
  if (course && !base.toLowerCase().includes(course.toLowerCase()) && base.split(/\s+/).length <= 3) {
    return `${base} ${course} tutorial`;
  }
  return `${base} tutorial`;
}

function buildFallbackSearchUrl(query) {
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
}

function mapYoutubeItem(item) {
  const videoId = item?.id?.videoId;
  const snippet = item?.snippet || {};
  if (!videoId) return null;
  const thumb =
    snippet.thumbnails?.medium?.url ||
    snippet.thumbnails?.high?.url ||
    snippet.thumbnails?.default?.url ||
    `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;

  return {
    videoId,
    title: snippet.title || "Untitled Video",
    channelTitle: snippet.channelTitle || "YouTube Creator",
    thumbnail: thumb,
    publishedAt: snippet.publishedAt || null,
    embedUrl: `https://www.youtube-nocookie.com/embed/${videoId}`,
    watchUrl: `https://www.youtube.com/watch?v=${videoId}`,
    isCurated: false
  };
}

async function fetchFromYoutubeApi(query, config) {
  const url = new URL("https://www.googleapis.com/youtube/v3/search");
  url.searchParams.set("part", "snippet");
  url.searchParams.set("type", "video");
  url.searchParams.set("q", query);
  url.searchParams.set("maxResults", "8");
  url.searchParams.set("videoEmbeddable", "true");
  url.searchParams.set("relevanceLanguage", "en");
  url.searchParams.set("regionCode", config.regionCode);
  url.searchParams.set("safeSearch", "strict");
  url.searchParams.set("key", config.apiKey);

  const response = await fetch(url.toString(), {
    headers: { Accept: "application/json" }
  });
  if (!response.ok) {
    const errText = await response.text().catch(() => "");
    throw new Error(`YouTube API error (${response.status}): ${errText.slice(0, 160)}`);
  }
  const data = await response.json();
  const items = Array.isArray(data.items) ? data.items : [];
  return items.map(mapYoutubeItem).filter(Boolean);
}

async function getOverrides(topicId) {
  try {
    const [rows] = await pool.query(
      `SELECT id, youtube_video_id, action, custom_title, custom_channel, custom_thumbnail, sort_order
       FROM lesson_video_overrides
       WHERE topic_id = ?
       ORDER BY sort_order ASC, id ASC`,
      [topicId]
    );
    return rows;
  } catch {
    return [];
  }
}

async function getCachedVideos(queryHash) {
  try {
    const [rows] = await pool.query(
      `SELECT videos_json, fetched_at, expires_at
       FROM youtube_video_cache
       WHERE query_hash = ? AND expires_at > NOW()
       LIMIT 1`,
      [queryHash]
    );
    if (!rows.length) return null;
    const raw = rows[0].videos_json;
    const parsed = typeof raw === "string" ? JSON.parse(raw) : raw;
    return Array.isArray(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

async function saveCachedVideos(topicId, searchQuery, queryHash, videos, ttlHours) {
  try {
    await pool.query(
      `INSERT INTO youtube_video_cache (topic_id, search_query, query_hash, videos_json, fetched_at, expires_at)
       VALUES (?, ?, ?, ?, NOW(), DATE_ADD(NOW(), INTERVAL ? HOUR))
       ON DUPLICATE KEY UPDATE
         topic_id = VALUES(topic_id),
         search_query = VALUES(search_query),
         videos_json = VALUES(videos_json),
         fetched_at = NOW(),
         expires_at = VALUES(expires_at)`,
      [topicId || null, searchQuery, queryHash, JSON.stringify(videos), ttlHours]
    );
  } catch {
    // Non-fatal if cache table is unavailable
  }
}

function applyOverrides(fetchedVideos, overrides) {
  const hiddenIds = new Set();
  const replacements = new Map();
  const pinned = [];

  for (const ov of overrides) {
    if (ov.action === "hide") {
      hiddenIds.add(ov.youtube_video_id);
    } else if (ov.action === "replace") {
      replacements.set(ov.youtube_video_id, ov);
    } else if (ov.action === "pin") {
      pinned.push({
        videoId: ov.youtube_video_id,
        title: ov.custom_title || "Recommended Lesson Video",
        channelTitle: ov.custom_channel || "Curated by Admin",
        thumbnail: ov.custom_thumbnail || `https://i.ytimg.com/vi/${ov.youtube_video_id}/hqdefault.jpg`,
        embedUrl: `https://www.youtube-nocookie.com/embed/${ov.youtube_video_id}`,
        watchUrl: `https://www.youtube.com/watch?v=${ov.youtube_video_id}`,
        isCurated: true,
        overrideAction: "pin"
      });
    }
  }

  const seen = new Set(pinned.map((v) => v.videoId));
  const merged = [...pinned];

  for (const vid of fetchedVideos) {
    if (hiddenIds.has(vid.videoId) || seen.has(vid.videoId)) continue;
    const rep = replacements.get(vid.videoId);
    if (rep) {
      merged.push({
        ...vid,
        title: rep.custom_title || vid.title,
        channelTitle: rep.custom_channel || vid.channelTitle,
        thumbnail: rep.custom_thumbnail || vid.thumbnail,
        isCurated: true,
        overrideAction: "replace"
      });
    } else {
      merged.push(vid);
    }
    seen.add(vid.videoId);
    if (merged.length >= 5) break;
  }

  // Also include replacement videos that weren't in fetchedVideos if space remains
  for (const ov of overrides) {
    if (merged.length >= 5) break;
    if (ov.action === "replace" && !seen.has(ov.youtube_video_id)) {
      merged.push({
        videoId: ov.youtube_video_id,
        title: ov.custom_title || "Curated Lesson Video",
        channelTitle: ov.custom_channel || "Curated by Admin",
        thumbnail: ov.custom_thumbnail || `https://i.ytimg.com/vi/${ov.youtube_video_id}/hqdefault.jpg`,
        embedUrl: `https://www.youtube-nocookie.com/embed/${ov.youtube_video_id}`,
        watchUrl: `https://www.youtube.com/watch?v=${ov.youtube_video_id}`,
        isCurated: true,
        overrideAction: "replace"
      });
      seen.add(ov.youtube_video_id);
    }
  }

  return merged.slice(0, 5);
}

/**
 * Fetch up to 5 embeddable educational YouTube videos for a lesson topic,
 * applying backend caching and admin overrides without exposing API keys.
 */
async function getTopicVideos({ topicId, topicTitle, courseTitle = "" }) {
  const config = getYoutubeConfig();
  const searchQuery = buildSearchQuery(topicTitle, courseTitle);
  const queryHash = crypto
    .createHash("sha256")
    .update(`${searchQuery.toLowerCase()}|${config.regionCode}|en`)
    .digest("hex");

  const overrides = await getOverrides(topicId);
  let baseVideos = await getCachedVideos(queryHash);
  let source = baseVideos ? "cache" : "fallback";
  let apiError = null;

  if (!baseVideos && config.configured && searchQuery) {
    try {
      baseVideos = await fetchFromYoutubeApi(searchQuery, config);
      source = "youtube_api";
      await saveCachedVideos(topicId, searchQuery, queryHash, baseVideos, config.ttlHours);
    } catch (err) {
      apiError = err.message;
      baseVideos = [];
      source = "fallback";
    }
  }

  const videos = applyOverrides(baseVideos || [], overrides);

  return {
    configured: config.configured,
    source: videos.some((v) => v.isCurated) && source === "fallback" ? "admin_curated" : source,
    searchQuery,
    fallbackSearchUrl: buildFallbackSearchUrl(searchQuery || topicTitle),
    videos,
    disclaimer:
      "Suggested educational videos are retrieved automatically or curated by admins. Availability and accuracy are owned by the original YouTube creators.",
    ...(apiError ? { warning: "Live YouTube lookup is temporarily unavailable; showing cached or fallback resources." } : {})
  };
}

module.exports = {
  getTopicVideos,
  getYoutubeConfig,
  buildSearchQuery,
  applyOverrides
};
