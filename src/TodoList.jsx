import React, { useState } from "react";

/* Extract full date + optional time */
function extractDateTime(text) {
    const regex =
        /(\d{1,2}[\/\-]\d{1,2}[\/\-]\d{2,4})(\s+\d{1,2}:\d{2}\s?(AM|PM)?)?/i;
    return text.match(regex)?.[0] || null;
}

/* Extract only time */
function extractTimeOnly(text) {
    const timeRegex = /\b\d{1,2}:\d{2}\s?(AM|PM)\b/i;
    return text.match(timeRegex)?.[0] || null;
}

/* Remove date & time from text */
function removeDateTime(text) {
    return text.replace(
        /(\d{1,2}[\/\-]\d{1,2}[\/\-]\d{2,4})(\s+\d{1,2}:\d{2}\s?(AM|PM)?)?/i,
        ""
    ).trim();
}

/* Get today's date */
function getTodayDate() {
    const d = new Date();
    const dd = String(d.getDate()).padStart(2, "0");
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const yyyy = d.getFullYear();
    return `${dd}-${mm}-${yyyy}`;
}

function TodoList() {
    const [tasks, setTasks] = useState([]);
    const [newTask, setNewTask] = useState("");

    function handleInputChange(e) {
        setNewTask(e.target.value);
    }

    function addTask(e) {
        e.preventDefault();
        if (!newTask.trim()) return;

        const fullDate = extractDateTime(newTask);
        const timeOnly = extractTimeOnly(newTask);

        let finalDate = fullDate;

        // 🟡 dirctly enter date today's date
        if (!fullDate && timeOnly) {
            finalDate = `${getTodayDate()}`;
        }


        const task = {
            text: removeDateTime(newTask),
            userDate: finalDate
        };

        setTasks(t => [task, ...t]);
        setNewTask("");
    }

    function deleteTask(index) {
        setTasks(t => t.filter((_, i) => i !== index));
    }

    function editTask(index) {
        setNewTask(tasks[index].text);
        setTasks(t => t.filter((_, i) => i !== index));
    }

    return (
        <div className="to-do-list">
            <h1>To-Do-List</h1>

            <form onSubmit={addTask}>
                <input
                    type="text"
                    placeholder="Add new task"
                    value={newTask}
                    onChange={handleInputChange}
                />
                <button type="submit" className="add-button">
                    Add Task
                </button>
            </form>

            <ol>
                {tasks.map((task, index) => (
                    <li key={index}>
                        <span className="text">{task.text}</span>

                        {task.userDate && (
                            <>
                                <br />
                                <small>{task.userDate}</small>
                            </>
                        )}

                        <button
                            className="delete-button"
                            onClick={() => deleteTask(index)}>
                            Delete
                        </button>

                        <button
                            className="edit-button"
                            onClick={() => editTask(index)}>
                            Edit
                        </button>
                    </li>
                ))}
            </ol>
        </div>
    );
}

export default TodoList;
