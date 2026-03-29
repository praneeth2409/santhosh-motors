function openPopup() {
  document.getElementById("popup").style.display = "flex";
}

function closePopup() {
  document.getElementById("popup").style.display = "none";
}

document.getElementById("bookingForm").addEventListener("submit", function(e){
  e.preventDefault();
  alert("Booking Submitted Successfully!");
  closePopup();
});
const images = [
  "https://lh3.googleusercontent.com/p/AF1QipMixS_dt5vRWyB9a3xJKdhLauuFQmOYYhtiI75U=w600-h400",
  "https://lh3.googleusercontent.com/p/AF1QipNqFtu1OwKHakbYylmtMv8UyBfhNDq6c1lfjvEu=w600-h400"
];

let index = 0;

setInterval(() => {
  index = (index + 1) % images.length;
  document.getElementById("slider").src = images[index];
}, 3000);
function openService(title, desc, img) {
  document.getElementById("servicePopup").style.display = "flex";
  document.getElementById("serviceTitle").innerText = title;
  document.getElementById("serviceDesc").innerText = desc;
  document.getElementById("serviceImg").src = img;
}

function closeService() {
  document.getElementById("servicePopup").style.display = "none";
}