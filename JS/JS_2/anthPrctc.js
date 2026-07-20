function waiter(){
console.log("Waiter : Yes I am coming...")
console.log("Waiter : Yes sir , what you want..")

}


function customer (waiter){
  console.log("Customer : Hey waiter come here");
  waiter()
  
}
customer(waiter);

function customer_order(){
    console.log("Noodles")
}
customer_order()

