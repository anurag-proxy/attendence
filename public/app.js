// Your Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBVE14pbKXRCl1UyKMGrfKIAfoEWC5b8rE",
  authDomain: "college-attendance-prototype.firebaseapp.com",
  projectId: "college-attendance-prototype",
  storageBucket: "college-attendance-prototype.appspot.com",
  messagingSenderId: "320868513143",
  appId: "1:320868513143:web:7f98836bd0b91f667f78a"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

// ✅ Real-time attendance listener (new code)
function loadAttendance() {
  const tableBody = document.getElementById("attendanceTable");

  db.collection("attendance").orderBy("timestamp", "desc").onSnapshot((snapshot) => {
    tableBody.innerHTML = ""; // clear old rows
    snapshot.forEach((doc) => {
      const data = doc.data();
      const date = data.timestamp
        ? new Date(data.timestamp.seconds * 1000).toLocaleString()
        : "N/A";

      const row = `
        <tr>
          <td>${data.name}</td>
          <td>${data.status}</td>
          <td>${date}</td>
        </tr>
      `;
      tableBody.innerHTML += row;
    });
  });
}

// Call function
loadAttendance();
