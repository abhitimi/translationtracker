fetch("/data")
    .then(res => res.json())
    .then(data => {

        let total = 0;
        let daily = {};
        let tbody = document.querySelector("#translationsTable tbody");

        data.forEach(row => {
            let id = row[0];
            let words = row[1];
            let date = row[2];

            total += words;

            if (!daily[date]) {
                daily[date] = 0;
            }
            daily[date] += words;

            let tr = document.createElement("tr");
            tr.innerHTML = `
                <td>${date}</td>
                <td>${words}</td>
                <td>
                    <a class="delete-btn" href="/delete/${id}">Delete</a>
                </td>
            `;
            tbody.appendChild(tr);
        });

        document.getElementById("totalWords").innerText = total;

        new Chart(document.getElementById("chart"), {
            type: 'line',
            data: {
                labels: Object.keys(daily),
                datasets: [{
                    label: "Words per Day",
                    data: Object.values(daily),
                    tension: 0.3
                }]
            }
        });
    });