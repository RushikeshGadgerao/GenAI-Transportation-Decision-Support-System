const API = "http://127.0.0.1:5000";

function getRoute() {
    fetch(API + "/ai/driver-route", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            from: fromCity.value,
            to: toCity.value
        })
    })
    .then(res => res.json())
    .then(data => {
        result.innerText =
            "Route: " + data.route + "\n" +
            "Distance: " + data.distance + " km\n" +
            data.note;
    })
    .catch(() => alert("Backend error"));
}
