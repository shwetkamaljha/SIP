// A Promise is an object in JavaScript used to handle asynchronous operations.
// It is also used to avoid and manage Callback Hell.
// A Promise returns a result in the future, either success or failure.

// Promise States

// A Promise has 3 states:

// Pending → The operation is still running.
// Fulfilled (Resolved) → The operation completed successfully.
// Rejected → The operation failed.

// Promise Syntax
// const sawan = new Promise((resolve , reject) =>{
//   //Asynchronous logic here
// });

const OrderFood = new Promise (( resolve , reject) =>{
        const delivered = true ;
        if(delivered){
            resolve("Food Delivered");
        } 
        else{
            reject("Order Cancelled");
        }
    }       
);

OrderFood 
.then((result)=>{
    console.log(result);
})
OrderFood 
.catch((error)=>{
    console.log(error);
})

//Another Example
const connection = new Promise((res, rej) =>{
    console.log("Connect Ho rha hai ")
    console.log("Thoda wait kro  ")
    setTimeout(()=>{
       res("Connect ho gya");  // for resolved
    }, 3000 )
})

connection 
.then(()=>{
    console.log("Mera Promise Fullfilled hua");
}
)
.catch(()=>{
    console.log("Promise Reject Ho Gayi");
}
)

//Second Way of Promise Creation - not motre imp

new Promise((res, rej) =>{
    console.log("Connect Ho rha hai ")
    console.log("Thoda wait kro  ")
    setTimeout(()=>{
    //    res("Connect ho gya ....");
    rej() ; // for reject
    }, 3000 )
})

.then((arg)=>{
    console.log(arg+" Mera Promise Fullfilled hua");
}
)
.catch(()=>{
    console.log("Promise Reject Ho Gayi");
})

//3rd Way  More Important
function connection(){
return new Promise((res, rej) =>{
    console.log("Connect Ho rha hai ")
    console.log("Thoda wait kro  ")
    setTimeout(()=>{
      // res("Connect ho gya");
       rej("kahani khtm ...");
    }, 3000 )
})
}

connection()
.then(()=>{
    console.log("Mera Promise Fullfilled hua");
}
)
.catch((arg)=>{
    console.log(arg + "Promise Reject Ho Gayi");
}
)

//Example

function login(email , password){
return new Promise((res, rej) =>{
        console.log("Apke credentials verify ho rahe hai... thoda wait karen!!!");

      setTimeout(() =>{
        if(email=="test@gmail.com" && password == "123"){
            res(
                {
                    id : 1 ,
                    name : "Test"
                } )
        }         
      else {
        rej("Invalid Credentials");
      }
    },3000 )
})
}


login("test@gmail.com", "123")
.then((userData)=>{
    console.log(userData);
})
.catch((err)=>{
    console.log(err);
})
