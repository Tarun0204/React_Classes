import React, { useState } from "react";

const UseState = () => {
    const [count, setCount] = useState(0);
    const [show, setShow] = useState(false);

  return (
  <div className="App" style={{ textAlign: "center" }}>
    <div className="counter">
        <h1>Counter</h1>
        <button onClick={() => setCount(count + 1)}>+</button>
        <span>{count}</span>
        <button onClick={() => setCount(count - 1)}>-</button>
        <button onClick={() => setCount(0)}>Reset</button>
    </div>

    <div className="show-hide">
        <h1>Show/Hide</h1>
        <button onClick={() => setShow(!show)}>{show ? "Hide" : "Show"}</button>
        {show && <p>This is a paragraph that can be shown or hidden.</p>}
    </div>
  </div>
  )
};

export default UseState;

// function Counter() {
//     let count = 0;

//     const increment = () => {
//         count++;
//         console.log(count);
//     }

//     const decrement = () => {
//         count--;
//         console.log(count);
//     }

//     const reset = () => {
//         count = 0;
//         console.log(count);
//     }

//     return (
//         <div className="App" style={{ textAlign: "center" }}>
//             <div className="counter">
//                 <h1>Counter</h1>
//                 <button onClick={increment}>+</button>
//                 <span>{count}</span>
//                 <button onClick={decrement}>-</button>
//                 <button onClick={reset}>Reset</button>
//             </div>
//         </div>
//     )
// }

// export default Counter;


