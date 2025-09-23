 
    var swiper = new Swiper(".mySwiper", {
        loop:true,
      navigation: {
        nextEl: "#next",
        prevEl: "#prev",
      },
    });
  const cartIcon=document.querySelector('.cart-icon');
 const cartTab=document.querySelector('.cart-tab');
 const closeBtn=document.querySelector('.close-btn');
 const menuCard=document.querySelector('.menu-card');
 const cartList=document.querySelector('.cart-list');
 const cartTotal=document.querySelector('.cart-total');
 const cartValue=document.querySelector('.cart-value');
 const hamburger=document.querySelector('.hamburger');
 const mobilemenu=document.querySelector('.mobile-menu');
 const bars=document.querySelector('.fa-bars');


 
cartIcon.addEventListener('click',()=> cartTab.classList.add('cart-tab-active'));
closeBtn.addEventListener('click',()=>cartTab.classList.remove('cart-tab-active'));
hamburger.addEventListener('click',()=>mobilemenu.classList.toggle('mobile-menu-active'));
hamburger.addEventListener('click',()=>bars.classList.toggle('fa-xmark'));
let productList=[];
let cartProduct=[];
const updateTotals=()=>{
  let totalPrice=0;
  let totalQuantity=0;
  document.querySelectorAll('.item').forEach(item=>{
    const quantity=parseInt(item.querySelector('.quantity-value').textContent);
    const price=parseFloat(item.querySelector('.item-total').textContent.replace('$',''));
    totalPrice+=price;
    totalQuantity+=quantity;
  });
  cartTotal.textContent=`$${totalPrice.toFixed(2)}`;
  cartValue.textContent=totalQuantity;
}
const showCard=()=>{
     productList.forEach(product =>{
      const orderCard=document.createElement('div');
      orderCard.classList.add('menu-card-items');
      orderCard.innerHTML=`
      <div class="menu-card-image"><img src="${product.image}" alt=""></div>
                        <h4>${product.name}</h4>
                        <h4 class="price">${product.price}</h4>
                        <a href="#" class="btn card-btn">Add to Cart</a>
      `;
      menuCard.appendChild(orderCard);
      const cardBtn=orderCard.querySelector('.card-btn');
      cardBtn.addEventListener('click',(e)=>{
       e.preventDefault();
       addToCart(product);
      })

     })
};
const addToCart=(product)=>{
   const existingProduct=cartProduct.find(info=>info.id==product.id);
   if(existingProduct){
    alert('Item already in your cart');
    return;
   }
    cartProduct.push(product);
    let quantity=1;
    let price=parseFloat(product.price.replace('$',''))
    const addCart=document.createElement('div');
    addCart.classList.add('item');
    addCart.innerHTML=`
     <div class="item-image">
                                <img src="${product.image}" alt="">
                            </div>
                            <div>
                                <h4>${product.name}</h4>
                                <h4 class="item-total">${product.price}</h4>
                            </div>
                            <div class="quantity-control">
                                <a href="#" id="" class="quantity-btn minus"><i class="fa-solid fa-minus"></i></a>
                                <h4 class="quantity-value">${quantity}</h4>
                                 <a href="#" id="" class="quantity-btn plus"><i class="fa-solid fa-plus"></i></a>
                            </div>
    `;
    cartList.appendChild(addCart);
    updateTotals();
    const plusBtn=addCart.querySelector('.plus');
    const quantityValue=addCart.querySelector('.quantity-value');
    const itemTotal=addCart.querySelector('.item-total');
    plusBtn.addEventListener('click',(e)=>{
      e.preventDefault();
      quantity++;
      quantityValue.textContent=quantity;
      itemTotal.textContent=`$${(price*quantity).toFixed(2)}`;
      updateTotals();
    })
    const minusBtn=addCart.querySelector('.minus');
    minusBtn.addEventListener('click',(e)=>{
      e.preventDefault();
      if(quantity>1)
      {
        quantity--;
      quantityValue.textContent=quantity;
      itemTotal.textContent=`$${(price*quantity).toFixed(2)}`;
      updateTotals();
      }
      else{
        addCart.classList.add('slide-out');
        setTimeout(()=>{
          addCart.remove();
        cartProduct=cartProduct.filter(item=>item.id!==product.id);
        updateTotals();
        },300)
      }
      
    })

}
const initApp=()=>{
  fetch('product.json').then
  (response => response.json()).then
  (data =>{
    productList=data;
    showCard();
  })
};
initApp();