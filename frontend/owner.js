const API_URL = "http://127.0.0.1:5000";

let trucks = [];

// Add truck
function addTruck() {
  const type = document.getElementById("truckType").value;
  const count = document.getElementById("truckCount").value;

  if (!type || !count) {
    alert("Please enter truck type and quantity");
    return;
  }

  trucks.push({ type, count });

  document.getElementById("truckList").innerHTML =
    trucks.map(t => `🚚 ${t.type} : ${t.count} trucks`).join("<br>");

  document.getElementById("truckType").value = "";
  document.getElementById("truckCount").value = "";
}

// 🔥 THIS FUNCTION NAME MUST MATCH HTML
function analyzeTruck() {
  const location = document.getElementById("location").value;
  const status = document.getElementById("status").value;

  fetch(API_URL + "/owner-ai", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      fleet: trucks,
      location: location,
      status: status
    })
  })
    .then(res => res.json())
    .then(data => {
      document.getElementById("result").innerText =
        "📊 Recommendation:\n" + data.recommendation +
        "\n\n💡 AI Insights:\n" + data.ai_insights.join("\n");
    })
    .catch(err => {
      alert("Backend not connected");
      console.error(err);
    });
}
