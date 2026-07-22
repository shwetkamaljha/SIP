//setInterval (callback , delay)    /// run infinite

    setInterval (function(){
       console.log("Time se class me aao")
    }  , 100       )
    
    //countDown toLocaleTimeString
    let count = 10 ;
    let time = setInterval( () => {
        console.log(count);
        count --;
        if(count < 0){
            clearInterval(time);
        }
    } , 1000)


//console.log(time.toLocaleDateString())
//console.log(time.toLocaleTimeString())
 setInterval( () => {
    let t = new Date()
        console.log(t.toLocaleTimeString());
       
    } , 1000)

