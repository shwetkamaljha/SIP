//setTimeout  - run after a  specific time
setTimeout(() => {
    console.log("Chale Party Krne");

}, 4000)



//Another Example 

setTimeout(() => {
    console.log("Chale Party Krne");

}, 4000)
setTimeout(() => {
    console.log("Kaha Chalna Hai");

}, 7000)


setTimeout(() => {
    console.log("Chale Party Krne");
    setTimeout(() => {
        console.log("Kaha Chalna Hai");
        setTimeout(() => {
            console.log("Atharv ka Dhaba");

        }, 5000)
    }, 1000)
}, 1000)