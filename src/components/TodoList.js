import React, { useState } from "react";

function TodoList() {
    const [todos, setTodos] = useState([]);
    const [inputValue, setInputValue] = useState("");

    function handleInputChange(event) {
        setInputValue(event.target.value);
    }

    function handleAddTodo() {
        if (inputValue.trim()) {
            setTodos([...todos, inputValue.trim()]);
            setInputValue("");
        }
    }

    function handleDelete(index) {
        setTodos(todos.filter((_, i) => i !== index));
    }

    return (
        <div style={{ marginBottom: "30px" }}>
            <input
                type="text"
                value={inputValue}
                onChange={handleInputChange}
                placeholder="Enter todo"
                style={{ marginBottom: "10px", padding: "8px", width: "200px" }}
            />
            <br />
            <button
                onClick={handleAddTodo}
                style={{ marginBottom: "20px", padding: "8px 16px" }}
            >
                Add Todo
            </button>

            <ul style={{ listStyleType: "none", padding: 0 }}>
                {todos.map((todo, index) => (
                    <li key={index} style={{ marginBottom: "10px" }}>
                        {todo}{" "}
                        <button onClick={() => handleDelete(index)}>Delete</button>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default TodoList;
