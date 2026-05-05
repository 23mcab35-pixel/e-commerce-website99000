// 🔥 SLIDER
let images = [
"https://images.pexels.com/photos/974911/pexels-photo-974911.jpeg",
"https://images.pexels.com/photos/3762879/pexels-photo-3762879.jpeg",
"https://images.pexels.com/photos/5632402/pexels-photo-5632402.jpeg"
];

let i = 0;
setInterval(()=>{
document.getElementById("slider").src = images[i];
i = (i + 1) % images.length;
},2000);

// 🔥 CART
function addCart(name){
let cart = JSON.parse(localStorage.getItem("cart")) || [];
cart.push(name);
localStorage.setItem("cart", JSON.stringify(cart));
alert("Added to cart");
}

// 🔥 SEARCH
function searchProduct(){
let input = document.getElementById("search").value.toLowerCase();
let items = document.querySelectorAll(".product");

items.forEach(item=>{
item.style.display = item.innerText.toLowerCase().includes(input) ? "block" : "none";
});
}