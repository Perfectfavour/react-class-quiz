const mylist = ["Read note", "Practice .map()", "Push to GitHub"];

function TaskList() {

    return (
        <div>
            <h2>My Tasks</h2>
            <ol className="list-group  list-group-numbered">
                {mylist.map((task) => (
                    <li className="list-group-item" key={task}>{task}</li>

                ))}

            </ol>
        </div>
    )

}
export default TaskList