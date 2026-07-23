//asynchronization function used to handle asynchronous task.
//An asynchronous function is a function declared with the async keyword that performs tasks without stopping the execution of other code.
//  It always returns a Promise.

//async function Example
function greet(){
    return new Promise ((res , rej) =>
    {
        let delivered=false;
        if(delivered){
            res("Delivered")
        }
        else{
            rej("Not Delivered")
        }
    })
}

async function print(){
    try{
        const msg = await greet();
        console.log("Hii" + msg)
    }
    catch(err){
        console.log("Hey Product is" + err);
    }
}

print();

// Handling Promise by async method
function login(email , password){
return new Promise((res, rej) =>{
      console.log("Apke credentials verify ho rahe hai... thoda wait karen!!!");
      setTimeout(() =>{
        if(email=="test@gmail.com" && password == "123"){
            res(
                {
                    id : 37282 ,
                    name : "Shwet"
                } )
        }         
      else {
        rej("Invalid Credentials");
      }
    },3000 )
})
}
async function print1(){
    try{
           const msg = await login("test@gmail.com" , "123");    //The await keyword is used inside an async function to wait for a Promise to complete before executing the next line of code.
        console.log("Hii " + msg.name + ".. Your Id is " + msg.id)
    }
    catch(err){
console.log(err)
    }
}

print1();

//Another Example

function loginUser(){
return new Promise((res, rej) =>{
      console.log("Apke login ho rahe hai... thoda wait karen!!!");
      setTimeout(() =>{
          console.log("Ap login ho chuke hai")
          res();
    },3000 )
})
}

function getProfile(){
return new Promise((res, rej) =>{
      console.log("Apki Profile Fetched Ho rhi hai!!!");
      setTimeout(() =>{
          console.log("Apki Profile Fetched Ho chuke hai")
          res();
    },1000 )
})
}
function getOrder(){
return new Promise((res, rej) =>{
     console.log("Apka Order ready ho rha hai");
    setTimeout(()=>{
        console.log("Apka Order ready ho chuka h...")
        res();
    } ,1000) 
})
}
function payment(){
return new Promise((res, rej) =>{
     console.log("Payment Process ho rhi hai....");
    setTimeout(()=>{
        console.log("Payment Sucessfull.")
        // res();
    } ,1000) 
})
}

async function print(){
    try{
        await loginUser();
        await getProfile();
        await getOrder();
        await payment();
        
    }
    catch(err){
        console.log("Hey Product is" + err);
    }
}

print();


//One more Real Life Example

function verifyNumber (num){
    return new Promise ((res, rej)=>{
        console.log("Apka number verify ho rha hai .... kripya pratiksha karen");
        setTimeout(() =>{
            if(num == 9798032726){
                  console.log(" Number verified .... OTP sent");
                  res(87347);
            }
            else{
                rej("Invalid Phone Number")
            }
        }, 2000)
    })
}

function verifyOTP(userOTP , actualOTP){
    return new Promise ((res , rej)=>{
        console.log("Apka number verify ho rha hai .... kripya pratiksha karen");
        setTimeout(() =>{
            if(userOTP == actualOTP){
                  console.log("Apka Swagat Hai..");
                  res();
            }
            else{
                rej("Ap Paraye Ho")
            }
        }, 2000)
    })
}

async function print(){
    try{
       const otp = await verifyNumber(9798032726);
       const welcome = await verifyOTP(87347 , otp);     
    }
    catch(err){
        console.log(err);
    }
}

print();

