function loadParticipants() {
  let participants = JSON.parse(localStorage.getItem("participants")) || [];
  const div = document.getElementById("participants");
  div.innerHTML = "";

  if (participants.length === 0) {
    div.innerHTML = "<p>ยังไม่มีผู้เข้าร่วม</p>";
    return;
  }

  participants.forEach((p, index) => {
    const item = document.createElement("div");
    item.className = "participant-item";

    item.innerHTML = `
      <p><strong>${p.name}</strong> ประมูล <em>${p.item}</em> ที่ราคา <span>${p.price} บาท</span></p>
    `;

    div.appendChild(item);
  });
}

function goMarket() {
  window.location.href = "market.html";
}

window.onload = loadParticipants;
