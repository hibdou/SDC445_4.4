import React from "react";
import Counter from "./components/Counter";
import FormInput from "./components/FormInput";
import TodoList from "./components/TodoList";

function App() {
    return (
        <div style={{ textAlign: "center", marginTop: "40px" }}>
            <h1>Performance Assessment: State and Hooks</h1>

            {/* Task 1 */}
            <h2>Task 1: Counter</h2>
            <Counter />

            {/* Task 2 */}
            <h2>Task 2: Form Input</h2>
            <FormInput />

            {/* Task 3 */}
            <h2>Task 3: Todo List</h2>
            <TodoList />
        </div>
    );
}

export default App;
