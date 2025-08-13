  
  var myApp
  ={

data:function(){

return{

products:products,

isCartActive:false,
cart:[]

}

},
methods:{

    AddToCart(pro){

var check=this.cart.some(function(item){
return pro.id==item.product.id;
    
})

    if(!check){

        this.cart.push({product:pro,quantity:1});

    }
    else{
        var product =this.cart.find(function(item){
            return pro.id==item.product.id;
        })
       product.quantity++;
    }

pro.stock--;

},
deletetoCart(item){
var Num=this.cart.findIndex(function(pro){
 return item.product.id==pro.product.id;   
})
this.cart.splice(Num,1);
var back=this.products.find(function(abdo){
return item.product.id=abdo.id
})
back.stock+=item.quantity;

}, 


//////////////////////////////







    // دالة لتقليل الكمية
    decreaseQuantity(index) {
        if (this.cart[index].quantity > 1) {
          this.cart[index].quantity--;
      
          // ✅ رجّع وحدة للمخزون
          let productId = this.cart[index].product.id;
          let product = this.products.find(p => p.id === productId);
          if (product) {
            product.stock++;
          }
      
        } else {
          this.deletetoCart(index); // إذا الكمية صارت 0 نحذف العنصر
        }
      },











/////////////////////////////////////////////////////






// deletetoCart(item) {
//   // حذف المنتج
// },
// decreaseQuantity(index) {
//   // تقليل الكمية
// },
showTotal(item) {
  const total = item.quantity * item.product.price;
  alert(`TOTAL: ${total.toFixed(2)} pound`);
}











////////////////////////////////////////////


}




}



    

Vue.createApp(myApp).mount("#app");







