import { useState } from "react";


function App02_4() {
    const [todos, setTodos] = useState([]);

    return <>
        <TodoInput todos={todos} setTodos={setTodos}></TodoInput>
        <TodoList todos={todos}></TodoList>
    </>
}

function TodoInput({todos, setTodos}) {
    const [value, setValues] = useState("");
    const [name, setNames]  = useState("");
  
    const change = (e) => {
        setValues(e.target.value);
    }

    const nameChange = (e) => {
        setNames(e.target.value);
    }

    const click = () => {
        
        const todo = {
            content : value,
            localTime : new Date().toLocaleString(),
            writer : name,
        }

        setTodos([...todos, todo]);

        setValues("");
        setNames("");
    }

    return <>
        <input type="text" value={value} onChange={change} placeholder="내용"/>
        <input type="text" value={name} onChange={nameChange} placeholder="작성자"/>
        <button onClick={click}>등록</button>
    </>
    
}

function TodoList({todos}) {

    return <ul>
        {
            todos.map(todo => <li>내용: {todo.content} 작성일: {todo.localTime} 작성자: {todo.writer}</li>)
        }
    </ul>

}

export default App02_4;