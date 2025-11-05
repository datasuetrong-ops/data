function loadMarket() {
  let auctions = JSON.parse(localStorage.getItem("auctions")) || [];
  const market = document.getElementById("market");
  market.innerHTML = "";

  if (auctions.length === 0) {
    market.innerHTML = "<p>ยังไม่มีสินค้าที่เปิดประมูล</p>";
    return;
  }

  auctions.forEach((item, index) => {
    const div = document.createElement("div");
    div.className = "auction-item";

    div.innerHTML = `
      <img src="${item.image}" alt="${item.name}">
      <h3>${item.name}</h3>
      <p>ราคา: ${item.price} บาท</p>
      <button onclick="bid(${index})">ประมูล +${item.bidStep} บาท</button>
    `;

    market.appendChild(div);
  });
}

function bid(index) {
  let auctions = JSON.parse(localStorage.getItem("auctions")) || [];
  let participants = JSON.parse(localStorage.getItem("participants")) || [];

  let username = localStorage.getItem("username");
  if (!username) {
    username = prompt("ใส่ชื่อผู้เข้าร่วม:");
    if (username) localStorage.setItem("username", username);
    else return;
  }

  auctions[index].price += auctions[index].bidStep;
  auctions[index].lastBidder = username;

  // เพิ่มผู้เข้าร่วม
  participants.push({
    name: username,
    item: auctions[index].name,
    price: auctions[index].price
  });

  localStorage.setItem("auctions", JSON.stringify(auctions));
  localStorage.setItem("participants", JSON.stringify(participants));
  loadMarket();
}

function goHome() {
  window.location.href = "index.html";
}

function goParticipants() {
  window.location.href = "participants.html";
}

window.onload = loadMarket;
