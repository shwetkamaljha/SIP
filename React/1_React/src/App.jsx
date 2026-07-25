import React from 'react';
import { useRef , useState } from 'react';

function App() {
    const inpRef = useRef();
    const [inp, setInp] = useState("");

    function nameHandler() {
        console.log("hello");
        // const inp = document.getElementById('inp')
        // console.log(inp.value)
        // console.log(inpRef.current.value)

        console.log(inp);
    }

    return (
        <div>
            Hello

            <input
                id="inp"
                type="text"
                placeholder="Enter your Name"
                onChange={(e) => {
                    setInp(e.target.value);
                }}
            />

            <button onClick={nameHandler}>Submit</button>
        </div>
    );
}

export default App;