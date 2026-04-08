import { useCallback, useEffect, useState } from "react";
import API from "../services/api";

// CHART IMPORTS
import {
    ArcElement,
    Chart as ChartJS,
    Legend,
    Tooltip
} from "chart.js";
import { Pie } from "react-chartjs-2";

ChartJS.register(ArcElement, Tooltip, Legend);

function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("low");
  const [dueDate, setDueDate] = useState("");

  const [editId, setEditId] = useState(null);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  const user = JSON.parse(localStorage.getItem("user")) || {};

  // useCallback to remove warning
  const fetchTasks = useCallback(async () => {
    try {
      const res = await API.get(`/tasks/user/me`);
      setTasks(res.data);
    } catch (err) {
      console.error("Error fetching tasks");
    }
  }, [user.id]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const addTask = async () => {
    if (!title) return;

    await API.post("/tasks", {
      title,
      description,
      status: "pending",
      priority,
      userId: user.id,
      dueDate,
    });

    resetForm();
    fetchTasks();
  };

  const updateTask = async () => {
    await API.put(`/tasks/${editId}`, {
      title,
      description,
      status: "pending",
      priority,
      dueDate,
    });

    resetForm();
    fetchTasks();
  };

  const deleteTask = async (id) => {
    await API.delete(`/tasks/${id}`);
    fetchTasks();
  };

  const toggleStatus = async (task) => {
    await API.put(`/tasks/${task.id}`, {
      ...task,
      status: task.status === "pending" ? "completed" : "pending",
    });
    fetchTasks();
  };

  const startEdit = (task) => {
    setEditId(task.id);
    setTitle(task.title);
    setDescription(task.description || "");
    setPriority(task.priority);
    setDueDate(task.dueDate ? task.dueDate.split("T")[0] : "");
  };

  const resetForm = () => {
    setEditId(null);
    setTitle("");
    setDescription("");
    setPriority("low");
    setDueDate("");
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  // CHART DATA 
  const completed = tasks.filter(t => t.status === "completed").length;
  const pending = tasks.filter(t => t.status === "pending").length;

  const chartData = {
    labels: ["Completed", "Pending"],
    datasets: [
      {
        data: [completed, pending],
        backgroundColor: ["#22c55e", "#facc15"],
      },
    ],
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-purple-200">

      {/* HEADER */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 flex justify-between shadow-lg">
        <h1 className="font-bold text-lg">Welcome, {user.name}</h1>
        <button
          onClick={handleLogout}
          className="bg-red-500 hover:bg-red-600 px-4 py-1 rounded transition"
        >
          Logout
        </button>
      </div>

      <div className="p-6">

        {/* OVERVIEW + CHART */}
        <div className="flex gap-6 mb-6">
          <div className="bg-white/70 backdrop-blur-lg p-4 rounded-xl shadow-md w-64">
            <h2 className="font-bold mb-2">Task Overview</h2>
            <p className="text-green-600">✔ Completed: {completed}</p>
            <p className="text-yellow-500">⏳ Pending: {pending}</p>
          </div>

          <div className="bg-white/70 backdrop-blur-lg p-4 rounded-xl shadow-md w-64">
            <Pie data={chartData} />
          </div>
        </div>

        {/* FORM */}
        <div className="bg-white/80 backdrop-blur-lg p-6 rounded-xl shadow-lg mb-6">
          <input
            className="border p-2 w-full mb-2 rounded"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <input
            className="border p-2 w-full mb-2 rounded"
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <input
            type="date"
            className="border p-2 w-full mb-2 rounded"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />

          <select
            className="border p-2 w-full mb-2 rounded"
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>

          <button
            onClick={editId ? updateTask : addTask}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded transition"
          >
            {editId ? "Update Task" : "Add Task"}
          </button>
        </div>

        {/* SEARCH */}
        <div className="flex gap-2 mb-4">
          <input
            className="border p-2 rounded"
            placeholder="Search task"
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            className="border p-2 rounded"
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="all">All</option>
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
          </select>
        </div>

        {/* TASK LIST */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {tasks
            .filter(task =>
              task.title.toLowerCase().includes(search.toLowerCase())
            )
            .filter(task =>
              filter === "all" ? true : task.status === filter
            )
            .map((task) => (
              <div
                key={task.id}
                className="bg-white p-5 rounded-xl shadow-md hover:shadow-xl transition transform hover:-translate-y-1"
              >
                <h2 className="font-bold text-lg">{task.title}</h2>
                <p className="text-gray-600">{task.description}</p>

                <span
                  className={`inline-block mt-2 px-2 py-1 text-white text-sm rounded ${
                    task.status === "completed"
                      ? "bg-green-500"
                      : "bg-yellow-500"
                  }`}
                >
                  {task.status}
                </span>

                <p className="mt-2">Priority: {task.priority}</p>
                <p>Due: {task.dueDate ? task.dueDate.split("T")[0] : "N/A"}</p>

                <div className="mt-3 flex gap-2">
                  <button
                    onClick={() => toggleStatus(task)}
                    className="bg-green-600 hover:bg-green-700 text-white px-2 py-1 rounded"
                  >
                    Toggle
                  </button>

                  <button
                    onClick={() => startEdit(task)}
                    className="bg-yellow-500 hover:bg-yellow-600 text-white px-2 py-1 rounded"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => deleteTask(task.id)}
                    className="bg-red-500 hover:bg-red-600 text-white px-2 py-1 rounded"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
        </div>

      </div>
    </div>
  );
}

export default Dashboard;