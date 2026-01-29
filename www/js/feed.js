// Build feed UI dynamically
document.body.innerHTML = `
  <header>
    <h1>Incident Feed</h1>
  </header>
  <div class="filter-container">
    <button onclick="filterFeed('All')">All</button>
    <button onclick="filterFeed('Accident')">Accident</button>
    <button onclick="filterFeed('Fighting')">Fighting</button>
    <button onclick="filterFeed('Rioting')">Rioting</button>
  </div>
  <div id="incident-list" class="incident-grid"></div>
  <button onclick="logout()">Logout</button>
`;

// Render feed with optional category filter
function renderFeed(category = "All") {
  let query = db.collection("incident").orderBy("timestamp", "desc");
  if (category !== "All") {
    query = query.where("category", "==", category);
  }

  query.onSnapshot(snapshot => {
    const incidentList = document.getElementById("incident-list");
    incidentList.innerHTML = "";
    snapshot.forEach(doc => {
      const data = doc.data();
      incidentList.innerHTML += `
        <div class="incident-card">
          <h3>${data.title}</h3>
          <p>${data.description}</p>
          <p><strong>Category:</strong> ${data.category}</p>
          <img src="${data.imageUrl}" alt="incident image"/>
          <p><strong>Location:</strong> ${data.location.latitude}, ${data.location.longitude}</p>
          <p><em>Posted at: ${data.timestamp?.toDate().toLocaleString()}</em></p>
        </div>
      `;
    });
  });
}

// Filter button handler
function filterFeed(category) {
  renderFeed(category);
}

// Logout
function logout() {
  auth.signOut().then(() => {
    window.location.href = "../index.html";
  });
}

// Initialize feed
renderFeed();