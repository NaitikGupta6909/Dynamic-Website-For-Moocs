const foods = [
 {id:1,name:"Burger",price:120,img:"assets/Image1.png"},
 {id:2,name:"Pizza",price:250,img:"assets/Image2.png"},
 {id:3,name:"Pasta",price:180,img:"assets/Image3.png"},
 {id:4,name:"Fries",price:90,img:"assets/Image4.png"},
 {id:5,name:"Sandwich",price:100,img:"assets/Image5.png"},
 {id:6,name:"Noodles",price:140,img:"assets/Image6.png"},
 {id:7,name:"Momos",price:130,img:"assets/Image7.png"},
 {id:8,name:"Biryani",price:220,img:"assets/Image8.png"},
 {id:9,name:"Ice Cream",price:80,img:"Image9.png"},
 {id:10,name:"Cold Drink",price:60,img:"Image10.png"}
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function loadMenu(){
 let html="";
 foods.forEach(f=>{
  html+=`
  <div class="card">
    <img src="${f.img}">
    <h4>${f.name}</h4>
    <p>₹${f.price}</p>
    <button onclick="add(${f.id})">Add</button>
  </div>`;
 });
 document.getElementById("menu").innerHTML=html;
}

function add(id){
 let item=foods.find(f=>f.id===id);
 let exist=cart.find(c=>c.id===id);
 if(exist) exist.qty++;
 else cart.push({...item,qty:1});
 localStorage.setItem("cart",JSON.stringify(cart));
 updateCount();
}

function updateCount(){
 let count=cart.reduce((a,b)=>a+b.qty,0);
 let el=document.getElementById("count");
 if(el) el.innerText=count;
}

function loadCart(){
 let html="",total=0;
 cart.forEach((c,i)=>{
  total+=c.price*c.qty;
  html+=`${c.name} x ${c.qty} = ₹${c.price*c.qty}
  <button onclick="remove(${i})">X</button><br>`;
 });
 document.getElementById("cartItems").innerHTML=html;
 document.getElementById("total").innerText=total;
}

function remove(i){
 cart.splice(i,1);
 localStorage.setItem("cart",JSON.stringify(cart));
 loadCart();
}

function placeOrder(){
 let addr=document.getElementById("address").value;
 localStorage.setItem("address",addr);
 window.location="receipt.html";
}

function loadReceipt(){
 let cart = getCart();
 let addr = localStorage.getItem("address") || "Not Provided";

 if(cart.length === 0){
   document.getElementById("receipt").innerHTML = "No order found";
   return;
 }

 let html = `<p><b>Address:</b> ${addr}</p>`;
 let total = 0;

 cart.forEach(c=>{
  total += c.price * c.qty;

  html += `
    <div>
      <img src="${c.img}" width="80">
      ${c.name} x ${c.qty} = ₹${c.price * c.qty}
    </div>
  `;
 });

 html += `<h3>Total: ₹${total}</h3>`;

 document.getElementById("receipt").innerHTML = html;

 localStorage.removeItem("cart"); // clear after order
}