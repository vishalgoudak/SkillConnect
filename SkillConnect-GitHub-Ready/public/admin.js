const token = localStorage.getItem("skillconnect_token");
const messageBox = document.getElementById("adminMessage");
const logoutBtn = document.getElementById("adminLogout");

const resourceForm = document.getElementById("resourceForm");
const resourceIdInput = document.getElementById("resourceId");
const resourceFormTitle = document.getElementById("resourceFormTitle");
const resourceSubmitBtn = document.getElementById("resourceSubmitBtn");
const resourceCancelBtn = document.getElementById("resourceCancelBtn");

async function adminRequest(url, options = {}) {
  const response = await fetch(`/api${url}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
      ...(options.headers || {})
    }
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || "Request failed.");
  return data;
}

function resetResourceFormMode() {
  resourceIdInput.value = "";
  resourceForm.reset();
  resourceFormTitle.textContent = "Add a resource";
  resourceSubmitBtn.textContent = "Add resource";
  resourceCancelBtn.hidden = true;
}

function setAdminLocked(msg) {
  messageBox.textContent = msg;
  resourceForm.hidden = true;
  document.getElementById("loadResources").hidden = true;
  document.getElementById("loadApplications").hidden = true;
  document.getElementById("loadContacts").hidden = true;
  if (logoutBtn) logoutBtn.hidden = true;
}

async function fetchAndRenderResources() {
  const container = document.getElementById("resourcesList");
  try {
    const { resources } = await adminRequest("/resources");
    if (!resources.length) {
      container.textContent = "No active resources found.";
      return;
    }
    const table = document.createElement("table");
    table.className = "admin-table";
    table.innerHTML = "<thead><tr><th>Type</th><th>Title</th><th>Category</th><th>Location</th><th>Actions</th></tr></thead>";
    const tbody = document.createElement("tbody");
    resources.forEach((item) => {
      const row = document.createElement("tr");
      [item.type, item.title, item.category || "-", item.location || "-"].forEach((val) => {
        const cell = document.createElement("td");
        cell.textContent = val;
        row.appendChild(cell);
      });
      const actionCell = document.createElement("td");
      actionCell.style.display = "flex";
      actionCell.style.gap = "8px";

      const editBtn = document.createElement("button");
      editBtn.type = "button";
      editBtn.className = "secondary-btn";
      editBtn.style.color = "#102e50";
      editBtn.style.borderColor = "#102e50";
      editBtn.style.padding = "6px 12px";
      editBtn.textContent = "Edit";
      editBtn.addEventListener("click", () => {
        resourceIdInput.value = item.id;
        document.getElementById("resourceType").value = item.type;
        document.getElementById("resourceTitle").value = item.title;
        document.getElementById("resourceDescription").value = item.description;
        document.getElementById("resourceCategory").value = item.category || "";
        document.getElementById("resourceLocation").value = item.location || "";
        document.getElementById("resourceLink").value = item.link_url || "";
        resourceFormTitle.textContent = `Edit resource #${item.id}`;
        resourceSubmitBtn.textContent = "Update resource";
        resourceCancelBtn.hidden = false;
        resourceForm.scrollIntoView({ behavior: "smooth" });
      });

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "secondary-btn";
      delBtn.style.color = "#b91c1c";
      delBtn.style.borderColor = "#b91c1c";
      delBtn.style.padding = "6px 12px";
      delBtn.textContent = "Deactivate";
      delBtn.addEventListener("click", async () => {
        if (!window.confirm(`Deactivate "${item.title}"?`)) return;
        try {
          await adminRequest(`/resources/${item.id}`, { method: "DELETE" });
          if (String(resourceIdInput.value) === String(item.id)) {
            resetResourceFormMode();
          }
          messageBox.textContent = `Deactivated "${item.title}".`;
          await fetchAndRenderResources();
        } catch (err) {
          messageBox.textContent = err.message;
        }
      });

      actionCell.appendChild(editBtn);
      actionCell.appendChild(delBtn);
      row.appendChild(actionCell);
      tbody.appendChild(row);
    });
    table.appendChild(tbody);
    container.replaceChildren(table);
  } catch (error) {
    container.textContent = error.message;
  }
}

if (!token) {
  setAdminLocked("Please log in with an admin account first.");
} else {
  adminRequest("/auth/me").then(({ user }) => {
    if (user.role !== "admin") throw new Error("This account does not have admin access.");
    messageBox.textContent = `Signed in as ${user.name}.`;
    if (logoutBtn) logoutBtn.hidden = false;
    fetchAndRenderResources();
  }).catch((error) => {
    setAdminLocked(error.message);
  });
}

if (logoutBtn) {
  logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("skillconnect_token");
    localStorage.removeItem("skillconnect_user");
    window.location.href = "/";
  });
}

resourceCancelBtn.addEventListener("click", resetResourceFormMode);

resourceForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  try {
    const editingId = resourceIdInput.value.trim();
    const payload = {
      type: document.getElementById("resourceType").value,
      title: document.getElementById("resourceTitle").value.trim(),
      description: document.getElementById("resourceDescription").value.trim(),
      category: document.getElementById("resourceCategory").value.trim(),
      location: document.getElementById("resourceLocation").value.trim(),
      link_url: document.getElementById("resourceLink").value.trim()
    };
    if (editingId) {
      await adminRequest(`/resources/${editingId}`, { method: "PUT", body: JSON.stringify(payload) });
      messageBox.textContent = "Resource updated successfully.";
    } else {
      await adminRequest("/resources", { method: "POST", body: JSON.stringify(payload) });
      messageBox.textContent = "Resource added successfully.";
    }
    resetResourceFormMode();
    await fetchAndRenderResources();
  } catch (error) {
    messageBox.textContent = error.message;
  }
});

document.getElementById("loadResources").addEventListener("click", fetchAndRenderResources);

document.getElementById("loadApplications").addEventListener("click", async () => {
  const container = document.getElementById("applications");
  try {
    const { applications } = await adminRequest("/applications");
    if (!applications.length) {
      container.textContent = "No applications yet.";
      return;
    }
    const table = document.createElement("table");
    table.className = "admin-table";
    table.innerHTML = "<thead><tr><th>Applicant</th><th>Email</th><th>Opportunity</th><th>Status</th></tr></thead>";
    const tbody = document.createElement("tbody");
    applications.forEach((item) => {
      const row = document.createElement("tr");
      [item.applicant_name, item.email, item.opportunity_title].forEach((value) => {
        const cell = document.createElement("td");
        cell.textContent = value;
        row.appendChild(cell);
      });
      const statusCell = document.createElement("td");
      const select = document.createElement("select");
      ["pending", "reviewing", "accepted", "rejected"].forEach((st) => {
        const opt = document.createElement("option");
        opt.value = st;
        opt.textContent = st;
        if (st === item.status) opt.selected = true;
        select.appendChild(opt);
      });
      select.addEventListener("change", async () => {
        try {
          await adminRequest(`/applications/${item.id}/status`, {
            method: "PATCH",
            body: JSON.stringify({ status: select.value })
          });
          messageBox.textContent = `Updated status for ${item.applicant_name} to ${select.value}.`;
        } catch (err) {
          messageBox.textContent = err.message;
        }
      });
      statusCell.appendChild(select);
      row.appendChild(statusCell);
      tbody.appendChild(row);
    });
    table.appendChild(tbody);
    container.replaceChildren(table);
  } catch (error) {
    container.textContent = error.message;
  }
});

document.getElementById("loadContacts").addEventListener("click", async () => {
  const container = document.getElementById("contactsList");
  try {
    const { contacts } = await adminRequest("/contacts");
    if (!contacts.length) {
      container.textContent = "No contact messages yet.";
      return;
    }
    const table = document.createElement("table");
    table.className = "admin-table";
    table.innerHTML = "<thead><tr><th>Name</th><th>Email</th><th>Subject</th><th>Message</th></tr></thead>";
    const tbody = document.createElement("tbody");
    contacts.forEach((item) => {
      const row = document.createElement("tr");
      [item.name, item.email, item.subject || "-", item.message].forEach((value) => {
        const cell = document.createElement("td");
        cell.textContent = value;
        row.appendChild(cell);
      });
      tbody.appendChild(row);
    });
    table.appendChild(tbody);
    container.replaceChildren(table);
  } catch (error) {
    container.textContent = error.message;
  }
});
