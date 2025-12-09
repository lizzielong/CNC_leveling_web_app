// WebSocket connection (same port as server.py)
const socket = new WebSocket("ws://localhost:8765");
// Initial 2×2 mesh
let z = [
  [0, 0],
  [0, 0]
];

// Fixed layout (keeps axes constant)
const layout = {
  title: "CNC Bed Surface Mesh",
  scene: {
    xaxis: { range: [0, 2], title: "X" },
    yaxis: { range: [0, 2], title: "Y" },
    zaxis: { range: [-13, -11], title: "Z" }  // <- adjust based on your distances
  }
};

// Draw initial empty mesh once
Plotly.newPlot("plot", [{
  type: "surface",
  z: z,
  colorscale: "RdBu",
  reversescale: true
}], layout);

// Update mesh from live data
function updateMesh(data) {
  const s1 = -data.distance1;
  const s2 = -data.distance2;
  const s3 = -data.distance3;
  const s4 = -data.distance4;

  // 2×2 grid from 4 sensors
  z = [
    [s1, s2],
    [s3, s4]
  ];

  Plotly.react("plot", [{
    type: "surface",
    z: z,
    colorscale: "RdBu",
    reversescale: true
  }], layout);
}

// When WebSocket sends data, update the mesh
socket.onmessage = event => {
  const data = JSON.parse(event.data);
  updateMesh(data);
};