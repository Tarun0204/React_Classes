import { useState, useRef } from 'react';

const Events = () => {
    const temp = 35;
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [inputValue, setInputValue] = useState('');
    const inputRef = useRef(null);

    return (
        <div>
        <div>
            <h1>Events Component</h1>
            <button onClick={() => alert("Button Clicked!")}>Click Me</button>
            <br />
            <input type="text" placeholder="Type something..." onChange={(e) => setInputValue(e.target.value)} onKeyDown={(e) => console.log("Key pressed:", e.key)} />
            <p>Input Value: {inputValue}</p>

            <input type="text" ref={inputRef} placeholder="Focus me with button" />
        </div>

        <div>
            <h1>Conditional Rendering</h1>
            {temp > 30 ? <p>It's hot outside!</p> : <p>It's cool outside!</p>}

            {isLoggedIn ? (
                <div>
                    <p>Welcome back, user!</p>
                    <button onClick={() => setIsLoggedIn(false)}>Logout</button>
                </div>
            ) : (
                <div>
                    <p>Please log in to continue.</p>
                    <button onClick={() => setIsLoggedIn(true)}>Login</button>
                </div>
            )}
        </div>
        </div>
    )
}

export default Events;