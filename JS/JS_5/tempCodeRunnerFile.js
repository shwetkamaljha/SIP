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

