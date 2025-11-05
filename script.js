function createAuction() {
  const name = document.getElementById("itemName").value;
  const startPrice = document.getElementById("startPrice").value;
  const bidStep = document.getElementById("bidStep").value;
  const image = document.getElementById("itemImage").files[0];

  if (!name || !startPrice || !bidStep || !image) {
    alert("กรุณากรอกข้อมูลให้ครบ");
    return;
  }

  const reader = new FileReader();
  reader.onload = function(e) {
    let auctions = JSON.parse(localStorage.getItem("auctions")) || [];
    auctions.push({
      name: name,
      price: parseInt(startPrice),
      bidStep: parseInt(bidStep),
      image: e.target.result
    });
    localStorage.setItem("auctions", JSON.stringify(auctions));
    alert("สร้างการประมูลแล้ว!");
  };
  reader.readAsDataURL(image);
}

function goMarket() {
  window.location.href = "market.html";
}
