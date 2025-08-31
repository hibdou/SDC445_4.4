import React, { useState } from "react";

function FormInput() {
    const [text, setText] = useState("");

    function handleChange(event) {
        setText(event.target.value);
    }

    return (
        <div style={{ marginBottom: "30px" }}>
            <input
                type="text"
                value={text}
                onChange={handleChange}
                placeholder="Type something..."
                style={{ padding: "8px", width: "200px" }}
            />
            <p>You typed: {text}</p>
        </div>
    );
}

export default FormInput;
