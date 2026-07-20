const products = [
    {
        id :1,
        name : "Apple" ,
        price : 70000
    },
     {
        id :2,
        name : "Vivo" ,
        price : 70000
    },
     {
        id :3,
        name : "Realme" ,
        price : 70000
    },
]

products.forEach(i => {
    console.log(i.id , i .name , i.price)
});

for(let i= 0 ; i<products.length; i++ )
{
   console.log(products[i].id ,  products[i].name , products[i].price)
}