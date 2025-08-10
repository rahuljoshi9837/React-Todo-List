import React, { useState } from "react";

interface TodoItem {
    id: number;
    text: string;
    completed: boolean;
}

const Todo: React.FC = () => {
    const [todos, setTodos] = useState<TodoItem[]>([]);
    const [input, setInput] = useState("");

    const addTodo = () => {
        if (!input.trim()) return;
        setTodos([...todos, { id: Date.now(), text: input, completed: false }]);
        setInput("");
    };

    const toggleTodo = (id: number) => {
        setTodos(
            todos.map((todo) =>
                todo.id === id ? { ...todo, completed: !todo.completed } : todo
            )
        );
    };

    const deleteTodo = (id: number) => {
        setTodos(todos.filter((todo) => todo.id !== id));
    };

    return (
        <div className="max-w-md mx-auto p-4 mt-10 bg-white shadow-md rounded">
            <h1 className="text-2xl font-bold text-center mb-4">To-Do List</h1>

            <div className="flex mb-4">
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Add a new task..."
                    className="flex-1 border border-gray-300 p-2 rounded-l"
                />
                <button
                    onClick={addTodo}
                    className="bg-blue-500 hover:bg-blue-600 text-white px-4 rounded-r"
                >
                    Add
                </button>
            </div>

            <ul>
                {todos.map((todo) => (
                    <li
                        key={todo.id}
                        className="flex justify-between items-center border-b py-2"
                    >
                        <span
                            onClick={() => toggleTodo(todo.id)}
                            className={`cursor-pointer ${todo.completed ? "line-through text-gray-500" : ""
                                }`}
                        >
                            {todo.text}
                        </span>
                        <button
                            onClick={() => deleteTodo(todo.id)}
                            className="text-red-500 hover:text-red-700"
                        >
                            ❌
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default Todo;
