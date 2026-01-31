// Mobile menu
document.getElementById("menuBtn").onclick = () => {
  document.getElementById("menu").classList.toggle("show");
};

// Cart
let cart = [];
function addToCart(name, price){
  cart.push({name,price});
  renderCart();
}
function renderCart(){
  let list = document.getElementById("cartItems");
  let total = 0;
  list.innerHTML="";
  cart.forEach(item=>{
    total+=item.price;
    list.innerHTML += `<li>${item.name} - ৳${item.price}</li>`;
  });
  document.getElementById("total").innerText = "Total: ৳"+total;
}
function checkout(){
  let text = cart.map(i=>`${i.name} ৳${i.price}`).join(", ");
  window.open(`https://wa.me/8801725990102?text=Booking: ${text}`);
}

// EmailJS
document.getElementById("contactForm").addEventListener("submit",function(e){
  e.preventDefault();
  emailjs.sendForm(
    "service_950wegh",
    "YOUR_TEMPLATE_ID",
    this
  ).then(()=>{
    document.getElementById("status").innerText="Message sent successfully!";
    this.reset();
  },()=>{
    document.getElementById("status").innerText="Failed to send message.";
  });
});
