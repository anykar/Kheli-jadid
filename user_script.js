
const url = "https://script.google.com/macros/s/AKfycbzsZrQTMRzbHKA1bJ5fuAOQn6BgMVxWdRWnA1jRxnR5yCiX_qHPlU6LVUf6P3l1LHQR/exec";

function sendMessage() {
  const name = document.getElementById("name").value;
  const phone = document.getElementById("phone").value;
  const message = document.getElementById("message").value;

  fetch(url, {
    method: "POST",
    body: JSON.stringify({
      type: "message",
      name, phone, message
    })
  }).then(res => res.text()).then(res => {
    document.getElementById("chat").innerHTML += `<div class='message user'><b>شما:</b> ${message}</div>`;
    document.getElementById("message").value = "";
  });
}

setInterval(() => {
  const phone = document.getElementById("phone").value;
  if (!phone) return;
  fetch("https://docs.google.com/spreadsheets/d/1VBeo7Bf114ILR0vjHAv5qMOs-3ALAeBBguA1VQBJITU/gviz/tq?tqx=out:json")
    .then(res => res.text())
    .then(txt => {
      const json = JSON.parse(txt.substr(47).slice(0, -2));
      const rows = json.table.rows;
      const replyRow = rows.find(r => r.c[2] && r.c[2].v === phone && r.c[4] && r.c[4].v);
      if (replyRow) {
        document.getElementById("chat").innerHTML += `<div class='message admin'><b>پشتیبان:</b> ${replyRow.c[4].v}</div>`;
      }
    });
}, 5000);
