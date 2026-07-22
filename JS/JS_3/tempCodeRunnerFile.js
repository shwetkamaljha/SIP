function grandFather (){
    var x =1;
    return function parent (){
        x++;
        return function child(){
            x++;
            console.log(x)
        }
    }
}

const ans = grandFather();
const ans1 = ans()
ans1()
ans1()
ans1()