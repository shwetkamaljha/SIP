import React from 'react'
import Parent from "../ContextAPI/Parent"
import { createContext } from 'react';
const moneyContext = createContext();
const blessContext = createContext();

const App = () => {
  let money = 5000;
  let bless="blessings"
  return (
    <div>
      I want to give 5000 repees to my Grand Child and also some.
      <moneyContex.Provider value={money}>
      <blessContex.Provider value={bless}>
        <Parent/>
        </blessContex.Provider>
      </moneyContex.Provider>
    </div>
  )
}

export default App
export {moneyContext , blessContext}
