const API = "http://127.0.0.1:5000";

document.getElementById("bookingForm").addEventListener("submit", function (e) {
    e.preventDefault();

    fetch(API + "/ai/customer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            loadType: document.getElementById("loadType").value,
            weight: document.getElementById("weight").value,
            from: document.getElementById("from").value,
            to: document.getElementById("to").value
        })
    })
    .then(res => res.json())
    .then(data => {
        document.getElementById("truck").innerText = data.truckType;
        document.getElementById("cost").innerText = data.estimatedCost;
        document.getElementById("reason").innerText = data.explanation;
        document.getElementById("aiResult").style.display = "block";
    })
    .catch(err => {
        alert("Backend not connected");
        console.error(err);
    });
});
