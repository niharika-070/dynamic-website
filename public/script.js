function loadData() {
    fetch("/api/time")
        .then(res => res.json())
        .then(data => {
            document.getElementById("output").innerHTML = `
                <strong>🕒 Server Time:</strong> ${data.serverTime}<br>
                <strong>🎲 Random Number:</strong> ${data.randomNumber}<br>
                <strong>ℹ Message:</strong> ${data.message}
            `;
        })
        .catch(err => {
            document.getElementById("output").innerHTML = "Error fetching data!";
        });
}
