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
    // console.log(userData);
    return userData;
})
.then((data)=>{
    console.log(data);
    return data.name;
})
.then((info)=>{
    console.log(info);
})
.catch((err)=>{
    console.log(err);
})


//Without promise asynchronous problem....eg
function loginUser(profile){
    console.log("Ap login ho rahe...");
    setTimeout(()=>{
        console.log("Ap login ho chuke...")
    } , 3000) 
    profile();
}

function getProfile(order){
    console.log("Apki Profile Fetched Ho rhi hai");
    setTimeout(()=>{
        console.log("Apki profile fetch ho chuki h...")
    } , 3000) 
    order();
}

function getOrder(pay){
    console.log("Apka Order ready ho rha hai");
    setTimeout(()=>{
        console.log("Apka Order ready ho chuka h...")
    } , 3000) 
    pay();
}

function payment(){
    console.log("Payment Process ho rhi hai....");
    setTimeout(()=>{
        console.log("Payment Sucessfull.")
    } , 3000) 
    
}

loginUser(()=>
{
    getProfile(()=>{
        getOrder(()=>{
            payment();
    })
})
})


//Example through Promise by handling asynchronous problem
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

loginUser()
.then(()=>{
    return getProfile()
})

.then(()=>{
   return getOrder()
})

.then(()=>{
  return payment()
})
.catch((err) => {
   console.log("Kuch to gadbad hai Daya....")    
})