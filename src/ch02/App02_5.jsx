import { useState } from "react";

function App02_5() {

    const [todos, setTodos] = useState([]);
    const [content, setContent] = useState("");
    const [name, setNames]  = useState("");
    
    const contentChange = (e) => {
        setContent(e.target.value);
    }

    const nameChange = (e) => {
        setNames(e.target.value);
    }

    const click = () => {

        const todo = {
            value: content,
            date: new Date().toLocaleString(),
            writer: name,
        }

        setTodos([...todos, todo])

        setContent("");
        setNames("");

    }

    return <>
        <input type="text" value={content} onChange={contentChange} placeholder="내용"/>    
        <input type="text" value={name} onChange={nameChange} placeholder="작성자"/>   
        <button onClick={click}>확인</button> 
        <ul>
            {
                todos.map(todo => <li>내용: {todo.value} 작성일: {todo.date} 작성자: {todo.writer}</li>)
            }
        </ul>
    </>
}

export default App02_5;