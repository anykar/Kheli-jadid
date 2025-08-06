
const sheetId = "1VBeo7Bf114ILR0vjHAv5qMOs-3ALAeBBguA1VQBJITU";
const url = "https://script.google.com/macros/s/AKfycbzsZrQTMRzbHKA1bJ5fuAOQn6BgMVxWdRWnA1jRxnR5yCiX_qHPlU6LVUf6P3l1LHQR/exec";

function loadMessages() {
  fetch(`https://docs.google.com/spreadsheets/d/${sheetId}/gviz/tq?tqx=out:json`)
    .then(res => res.text())
    .then(txt => {
      const json = JSON.parse(txt.substr(47).slice(0, -2));
      const rows = json.table.rows;
      const tbody = document.querySelector("tbody");
      tbody.innerHTML = "";
      rows.forEach((r, i) => {
        if (!r.c[4]) {
          const row = document.createElement("tr");
          row.innerHTML = `
            <td>${r.c[0] ? r.c[0].f : ""}</td>
            <td>${r.c[1] ? r.c[1].v : ""}</td>
            <td>${r.c[2] ? r.c[2].v : ""}</td>
            <td>${r.c[3] ? r.c[3].v : ""}</td>
            <td><input id="reply-${i}" placeholder="پاسخ..."></td>
            <td><button onclick="sendReply('${r.c[2].v}', ${i})">ارسال</button></td>
          `;
          tbody.appendChild(row);
        }
      });
    });
}

function sendReply(phone, index) {
  const reply = document.getElementById("reply-" + index).value;
  fetch(url, {
    method: "POST",
    body: JSON.stringify({
      type: "reply",
      phone,
      reply
    })
  }).then(res => res.text()).then(() => loadMessages());
}

loadMessages();
setInterval(loadMessages, 10000);
