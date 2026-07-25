//rfce (shortcut) -- Create a function of React 

import React from 'react'
import { useState } from 'react';

const App = () => {
  const [count , setCount] = useState(0);
  console.log("Hello")

  // let cnt = 0

  function incHandler(){
    // console.log("cnt pr click hua")
    // cnt++
    // console.log(cnt)

    //count+1;  -->It will not update
    setCount(count+1)
    console.log(count)

  }
  
  function decHandler(){
    // console.log("cnt pr click hua")
    // cnt++
    // console.log(cnt)

    //count+1;  -->It will not update
    if(count>0) {
  setCount(count-1)
    console.log(count)            }
  }

  return (
    <div>
      Hello Shwet , Money : {<button onClick={decHandler}>Dec</button>}
       {count}
      {<button onClick={incHandler}>Inc</button>}
      {/* <button onClick={()=>console.log("clicked")}>Inc</button>  */}
    </div> 
  )
}

export default App
