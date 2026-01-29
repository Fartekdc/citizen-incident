document.body.innerHTML = `
  <header>
    <h1>Report an Incident</h1>
  </header>
  <div class="form-container">
    <input type="text" id="incident-title" placeholder="Title">
    <textarea id="incident-description" placeholder="Description"></textarea>
    <select id="incident-category">
      <option value="Accident">Accident</option>
      <option value="Fighting">Fighting</option>
      <option value="Rioting">Rioting</option>
    </select>
    <input type="file" id="incident-image">
    <button onclick="submitIncident()">Submit Incident</button>
    <button onclick="logout()">Logout</button>
  </div>
`;

async function submitIncident() {
  const title = document.getElementById("incident-title").value;
  const description = document.getElementById("incident-description").value;
  const category = document.getElementById("incident-category").value;
  const imageFile = document.getElementById("incident-image").files[0];

  const user = auth.currentUser;
  if (!user) {
    alert("Please login first");
    return;
  }

  navigator.geolocation.getCurrentPosition(async (pos) => {
    const location = {
      latitude: pos.coords.latitude,
      longitude: pos.coords.longitude
    };

    // Upload image
    const imageRef = firebase.storage().ref(`incidents/${Date.now()}-${imageFile.name}`);
    await imageRef.put(imageFile);
    const imageUrl = await imageRef.getDownloadURL();

    // Save incident
    await db.collection("incidents").add({
      title,
      description,
      category,
      location,
      imageUrl,
      userId: user.uid,
      timestamp: firebase.firestore.FieldValue.serverTimestamp()
    });

    // Redirect to feed page
    window.location.href = "feed.html";
  });
}

function logout() {
  auth.signOut().then(() => {
    window.location.href = "../index.html";
  });
}