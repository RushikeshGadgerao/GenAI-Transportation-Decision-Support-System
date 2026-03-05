const API = "http://127.0.0.1:5000";

function reportEmergency() {
    const emergencyType = document.getElementById("type").value;
    const location = document.getElementById("location").value;

    if (!emergencyType || !location) {
        alert("Please select emergency type and enter location");
        return;
    }

    fetch(API + "/ai/driver-emergency", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            emergencyType: emergencyType,
            location: location
        })
    })
    .then(res => res.json())
    .then(data => {
        document.getElementById("result").innerText =
            "Message: " + data.message + "\n" +
            "Priority: " + data.priority + "\n" +
            "Helpline: " + data.helpline;
    })
    .catch(err => {
        alert("Backend error");
        console.error(err);
    });
}
