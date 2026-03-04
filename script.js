const products = [
  {
    id: 1,
    name: "PHANTOM X",
    category: "headphones",
    price: 349,
    description:
      "Wireless noise-cancelling headphones with premium sound quality",
    icon: "🎧",
    badge: "BEST SELLER",
  },
  {
    id: 2,
    name: "WAVE PRO",
    category: "speakers",
    price: 599,
    description: "High-fidelity bluetooth speaker with 360° sound",
    icon: "🔊",
    badge: "NEW",
  },
  {
    id: 3,
    name: "PULSE MINI",
    category: "earbuds",
    price: 179,
    description: "True wireless earbuds with active noise cancellation",
    icon: "🎵",
    badge: "HOT",
  },
  {
    id: 4,
    name: "SONIC ELITE",
    category: "headphones",
    price: 499,
    description: "Studio-grade over-ear headphones for professionals",
    icon: "🎧",
    badge: "PRO",
  },
  {
    id: 5,
    name: "BASS BOOM",
    category: "speakers",
    price: 299,
    description: "Portable speaker with powerful bass and 20hr battery",
    icon: "🔊",
    badge: null,
  },
  {
    id: 6,
    name: "AIR PODS+",
    category: "earbuds",
    price: 149,
    description: "Lightweight wireless earbuds with crystal clear sound",
    icon: "🎵",
    badge: "SALE",
  },
  {
    id: 7,
    name: "CABLE PREMIUM",
    category: "accessories",
    price: 49,
    description: "Gold-plated audio cable for audiophile-grade connection",
    icon: "🔌",
    badge: null,
  },
  {
    id: 8,
    name: "STUDIO RACK",
    category: "accessories",
    price: 89,
    description: "Premium headphone stand with USB charging ports",
    icon: "📱",
    badge: null,
  },
  {
    id: 9,
    name: "THUNDER SUB",
    category: "speakers",
    price: 799,
    description: "Wireless subwoofer with deep bass response",
    icon: "🔊",
    badge: "PREMIUM",
  },
  {
    id: 10,
    name: "ECHO MAX",
    category: "headphones",
    price: 429,
    description: "Premium wireless headphones with spatial audio",
    icon: "🎧",
    badge: null,
  },
  {
    id: 11,
    name: "VIBE 360",
    category: "speakers",
    price: 399,
    description: "Smart speaker with voice assistant and multi-room audio",
    icon: "🔊",
    badge: null,
  },
  {
    id: 12,
    name: "MINI BEATS",
    category: "earbuds",
    price: 99,
    description: "Compact wireless earbuds perfect for workouts",
    icon: "🎵",
    badge: "BUDGET",
  },
];


//function to add to cart

let cart = [];

function addToCart(productId){
    // to find the product in an array products

    let selectedProduct = null;
    for(let i = 0; i<products.length; i++){
        if(products[i].id === productId){
            selectedProduct = products[i]
            break
        }
    } //end of producrs array 

    // if the selected product 
    if(selectedProduct){
        let existingItem = null;
        
        for(let i=0; i<cart.length;i++){
            if(cart[i].id === productId){
                existingItem = cart[i];
                break
            }
        }

        if(existingItem){
            existingItem.quantity++
        }else{
            cart.push({
                id:selectedProduct.id,
                name:selectedProduct.name,
                price:selectedProduct.price,
                description:selectedProduct.description,
                icon:selectedProduct,
                quantity:1,
        })


        }


        
        console.log(cart)

    updateCardCount();

}}

function updateCardCount(){

    const cardCounts = document.getElementById('cartCount')    
    const cardItems = document.getElementById('cartItem')    
    const cardTotal = document.getElementById('cardTotal')    

    //coiutn total items
    let totalItems = 0;
    for(let i=0; i<cart.length;i++){
        totalItems += cart[i].quantity;
        console.log(totalItems)
        
    }

    cardCounts.textContent = totalItems;

    //displat card items
    if(cart.length === 0){
        cartItems.innerHTML =`


                        <div style="text-align: center; padding:40px; color:#888"> Your cart is empty</div>`;
                        cartTotal.textContent = "$0";
                        return;
    }
    let cartHTML='';
    let total=0;
    for(let i=0; i<cart.length;i++){
        const item = cart[i];
        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        cartHTML +=`

                
                    <div class="cart-item-name">${item.name} * ${item.quantity} </div>
                    <div class="cart-item-price">$${itemTotal}</div>

                
                `;
    }
    cartItems.innerHTML = cartHTML;
    cartTotal.innerHTML = `$${total}`;
}


function togglecart(){
    const model = document.getElementById('cartModel');
    if(model.classList.contains('active')) {
        model.classList.remove('active');
    } else {
        model.classList.add('active');
    }
}


function displayproducts(){
    console.log(products);

    const grid = document.getElementById('productsGrid');

    let html = '';

    for(let i=0; i<products.length; i++){
        const product = products[i];

        html +=`
            <div class="product-card">
                ${product.badge}
                <div class="product-icon">${product.icon}</div>
                <div class="product-category">${product.category}</div>
                <div class="product-name">${product.name}</div>
                <div class="product-description">${product.description}</div>

                <div class="product-footer">
                    <div class="product-price">$${product.price}</div>
                    <button class="add-btn" onclick="addToCart(${product.id})">Add to Cart</button>
                </div>
            </div>
        `;
    }
    grid.innerHTML = html;
}

//function to add to cart






displayproducts();











