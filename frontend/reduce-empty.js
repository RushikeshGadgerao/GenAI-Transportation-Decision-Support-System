const API = "http://127.0.0.1:5000";

function getDecision() {
    const location = document.getElementById("location").value;

    if (!location) {
        alert("Please enter delivery location");
        return;
    }

    fetch(API + "/ai/reduce-empty", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            location: location
        })
    })
    .then(res => res.json())
    .then(data => {
        document.getElementById("result").innerText =
            "Recommendation: " + data.recommendation + "\n\n" +
            "Reason: " + data.reason;
    })
    .catch(err => {
        alert("Backend error");
        console.error(err);
    });
}
