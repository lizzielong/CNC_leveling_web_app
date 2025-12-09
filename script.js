// Function to format date nicely
function formatDate(isoString) {
  const date = new Date(isoString);
  const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  return date.toLocaleDateString(undefined, options); // e.g. "Tuesday, November 12, 2025"
}

// Function to update what’s displayed on the page
function updateDisplay(data) {
  // Update datetime label
  document.getElementById("datetime").textContent = formatDate(data.timestamp);
  document.getElementById("status1").textContent = data.distance1 + " in";
  document.getElementById("status2").textContent = data.distance2 + " in";
  document.getElementById("status3").textContent = data.distance3 + " in";
  document.getElementById("status4").textContent = data.distance4 + " in";
}

// Connect to the local Python WebSocket server
const socket = new WebSocket("ws://localhost:8765");

socket.onopen = () => {
  console.log("Connected to WebSocket server");
};

socket.onmessage = (event) => {
  try {
    const data = JSON.parse(event.data);
    console.log("Received data:", data); // helpful debug line
    updateDisplay(data);
  } catch (error) {
    console.error("Error parsing data:", error);
  }
};

socket.onerror = (error) => {
  console.error("WebSocket error:", error);
};

socket.onclose = () => {
  console.warn("WebSocket connection closed");
};

// Function to show the current time at the top-left corner
function startClock() {
  const clock = document.getElementById("clock");

  function updateTime() {
    const now = new Date();
    const options = { hour: "numeric", minute: "numeric", second: "numeric" };
    clock.textContent = now.toLocaleTimeString(undefined, options);
  }

  updateTime();             // show immediately
  setInterval(updateTime, 1000); // update every second
}

// Start the clock when the page loads
startClock();


