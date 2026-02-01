import { useEffect, useState } from "react";
import { getTasks, deleteTask, updateTask } from "../api/taskApi";

const statusStyles = {
  pending: "bg-yellow-100 text-yellow-800",
  "in-progress": "bg-blue-100 text-blue-800",
  completed: "bg-green-100 text-green-800",
};

function TaskList({ refresh }) {
  const [tasks, setTasks] = useState([]);

  const fetchTasks = async () => {
    const res = await getTasks();
    setTasks(res.data);
  };

  useEffect(() => {
    fetchTasks();
  }, [refresh]);

  const handleDelete = async (id) => {
    await deleteTask(id);
    fetchTasks();
  };

  const handleStatusChange = async (id, status) => {
    await updateTask(id, { status });
    fetchTasks();
  };

  return (
    <div className="bg-white border rounded-lg shadow-sm p-6">
      <h2 className="text-lg font-semibold mb-4">
        Task List
      </h2>

      {tasks.length === 0 ? (
        <p className="text-sm text-gray-500">
          No tasks available
        </p>
      ) : (
        <div className="space-y-4">
          {tasks.map((task) => (
            <div
              key={task._id}
              className="flex flex-col md:flex-row md:items-center justify-between border rounded-md p-4"
            >
              <div>
                <h3 className="font-medium">
                  {task.title}
                </h3>
                <p className="text-sm text-gray-500">
                  {task.description}
                </p>
                <span
                  className={`inline-block mt-2 px-3 py-1 text-xs font-medium rounded-full ${statusStyles[task.status]}`}
                >
                  {task.status}
                </span>
              </div>

              <div className="flex items-center gap-3 mt-3 md:mt-0">
                <select
                  className="border rounded-md px-2 py-1 text-sm"
                  value={task.status}
                  onChange={(e) =>
                    handleStatusChange(task._id, e.target.value)
                  }
                >
                  <option value="pending">Pending</option>
                  <option value="in-progress">In Progress</option>
                  <option value="completed">Completed</option>
                </select>

                <button
                  onClick={() => handleDelete(task._id)}
                  className="text-sm text-red-600 hover:underline"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default TaskList;
