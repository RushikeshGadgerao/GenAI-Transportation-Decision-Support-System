const API = "http://127.0.0.1:5000";

function emergencyBooking() {
    fetch(API + "/ai/emergency", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            loadType: loadType.value,
            from: fromCity.value,
            to: toCity.value
        })
    })
    .then(res => res.json())
    .then(data => {
        result.innerText =
            "Priority: " + data.priority + "\n" +
            data.action + "\n" +
            data.message;
    })
    .catch(() => alert("Backend error"));
}
