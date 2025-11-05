// จัดการบันทึกสินค้า
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("auctionForm");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = document.getElementById("itemName").value;
      const price = document.getElementById("itemPrice").value;
      const imageInput = document.getElementById("itemImage");
      const reader = new FileReader();

      reader.onload = () => {
        const auctions = JSON.parse(localStorage.getItem("auctions")) || [];
        auctions.push({ name, price, image: reader.result });
        localStorage.setItem("auctions", JSON.stringify(auctions));
        alert("สร้างการประมูลแล้ว!");
        window.location.href = "market.html";
      };

      reader.readAsDataURL(imageInput.files[0]);
    });
  }
});
