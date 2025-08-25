import { cakeItemdata } from "./data.js";
let card = document.getElementById("card-item");
console.log(card);

let cartItems = "";
cakeItemdata.forEach((item, i) => {
  // console.log(item);

  cartItems += `<a href="./views/cardItem.html"><div class="col mt-3">
  <img src="${item.img}" class="img-fluid card-img rounded" alt="">
  <div class="card-body mt-3">
    <h2 class="card-title">${item.title}</h2>
    <p class=""></p>
     <div class="features  mt-2">
    <p> Price: $${item.price}</p>
    <p class="mr-4">❤️</p>
   </div>
   
    <p class="small mt-2" >3⭐<span>(${item.reviews}Reviwes)</span></p>
    <p class="mr-4"></p>
   
  </div>
  </div></a>`;
  card.innerHTML = cartItems;
});
const tooltipTriggerList = document.querySelectorAll(
  '[data-bs-toggle="tooltip"]'
);
const tooltipList = [...tooltipTriggerList].map(
  (tooltipTriggerEl) => new bootstrap.Tooltip(tooltipTriggerEl)
);