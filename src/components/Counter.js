import React, { useState } from "react";

function Counter() {
    const [count, setCount] = useState(0);

    function increment() {
        setCount(count + 1);
    }

    function decrement() {
        if (count > 0) {
            setCount(count - 1);
        }
    }

    return (
        <div style={{ marginBottom: "30px" }}>
            <h3>Count: {count}</h3>
            <button onClick={increment} style={{ marginRight: "10px" }}>
                Increment
            </button>
            <button onClick={decrement}>Decrement</button>
        </div>
    );
}

export default Counter;
