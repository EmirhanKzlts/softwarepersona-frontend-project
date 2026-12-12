import { useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import { MdModeEditOutline, MdOutlineDone } from "react-icons/md";
import { FaTrash } from "react-icons/fa6";
import { IoClose } from "react-icons/io5";

function App() {
  const [description, setDescription] = useState("");
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem("todos");
    return savedTodos ? JSON.parse(savedTodos) : [];
  });
  const [editingTodo, setEditingTodo] = useState(null);
  const [editedText, setEditedText] = useState("");
  const [filter, setFilter] = useState("all");

  // Save todos to localStorage
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  // Todo statistics
  const totalTodos = todos.length;

  const completedTodos = todos.filter((todo) => todo.completed).length;

  const progress =
    totalTodos === 0 ? 0 : Math.round((completedTodos / totalTodos) * 100);

  // Filter todos
  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });

  // Add todo
  const onSubmitForm = async (e) => {
    e.preventDefault();

    if (!description.trim()) {
      toast.error("Description is required");
    }

    const newTodo = {
      todo_id: crypto.randomUUID(),
      description: description.trim(),
      completed: false,
    };

    setTodos((prevTodos) => [...prevTodos, newTodo]);
    setDescription("");

    toast.success("Todo added successfully!");
  };

  // Edit todo
  const saveEdit = (id) => {
    if (!editedText.trim()) {
      toast.error("Description is required.");
      return;
    }

    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.todo_id === id
          ? { ...todo, description: editedText.trim() }
          : todo,
      ),
    );

    setEditingTodo(null);
    setEditedText("");

    toast.success("Todo updated successfully!");
  };

  // Delete todo
  const deleteTodo = (id) => {
    setTodos((prevTodos) => prevTodos.filter((todo) => todo.todo_id !== id));

    toast.success("Todo deleted successfully!");
  };

  // Toggle completed
  const toggleCompleted = (id) => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.todo_id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  };

  return (
    <>
      <Toaster position="top-center" />

      <div className="min-h-screen bg-slate-100 py-10 px-4">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <header className="mb-8">
            <h1 className="text-4xl font-bold text-slate-800">TODO APP</h1>
            <p className="text-slate-500 mt-2">
              Stay organized. Get things done.
            </p>
          </header>

          {/* Your Progress */}
          <section className="bg-white rounded-2xl shadow-sm p-6 mb-6">
            <div className="flex justify-between items-center mb-5">
              <div>
                <h2 className="text-xl font-bold text-slate-800">
                  Your Progress
                </h2>
                <p className="text-sm text-slate-500 mt-1">
                  Keep up the good work!
                </p>
              </div>

              <span className="text-3xl font-bold text-blue-600">
                {progress}%
              </span>
            </div>

            {/* Progress bar */}
            <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-blue-500 rounded-full transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="flex justify-between mt-3 text-sm text-slate-500">
              <span>{completedTodos} completed</span>
              <span>{totalTodos} total tasks</span>
            </div>
          </section>

          {/* Filters */}
          <section className="bg-white rounded-xl shadow-sm p-2 mb-6 flex gap-2">
            {["all", "active", "completed"].map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setFilter(item)}
                className={`flex-1 py-3 rounded-lg font-medium capitalize transition-colors
                  ${
                    filter === item
                      ? "bg-blue-600 text-white shadow-sm"
                      : "text-slate-500 hover:bg-slate-100"
                  }`}
              >
                {item}
              </button>
            ))}
          </section>

          {/* Add Todo */}
          <section className="bg-white rounded-2xl shadow-sm p-6">
            <h2 className="text-xl font-bold text-slate-800 mb-4">My Tasks</h2>

            <form onSubmit={onSubmitForm} className="flex gap-2 mb-6">
              <input
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="What needs to be done?"
                maxLength={255}
                className="flex-1 min-w-0 border border-slate-200 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-300"
              />

              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white px-5 rounded-lg font-medium transition-colors"
              >
                Add Task
              </button>
            </form>

            {/* Todo List */}
            {filteredTodos.length === 0 ? (
              <div className="text-center py-10">
                <p className="text-slate-400">
                  {totalTodos === 0
                    ? "No tasks available. Add a new task!"
                    : filter === "active"
                      ? "No active tasks!"
                      : filter === "completed"
                        ? "No completed tasks!"
                        : "No tasks found!"}
                </p>
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                {filteredTodos.map((todo) => (
                  <div
                    key={todo.todo_id}
                    className="border border-slate-100 rounded-xl p-4 hover:border-slate-200 transition-colors"
                  >
                    {editingTodo === todo.todo_id ? (
                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          value={editedText}
                          onChange={(e) => setEditedText(e.target.value)}
                          maxLength={255}
                          className="flex-1 min-w-0 border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-300"
                        />

                        <button
                          type="button"
                          onClick={() => saveEdit(todo.todo_id)}
                          className="p-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
                        >
                          <MdOutlineDone size={20} />
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            setEditingTodo(null);
                            setEditedText("");
                          }}
                          className="p-2 bg-slate-500 text-white rounded-lg hover:bg-slate-600"
                        >
                          <IoClose size={20} />
                        </button>
                      </div>
                    ) : (
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3 min-w-0">
                          <button
                            type="button"
                            onClick={() => toggleCompleted(todo.todo_id)}
                            className={`shrink-0 w-6 h-6 border-2 rounded-full flex items-center justify-center transition-colors
                              ${
                                todo.completed
                                  ? "bg-green-500 border-green-500 text-white"
                                  : "border-slate-300 hover:border-blue-500"
                              }`}
                          >
                            {todo.completed && <MdOutlineDone size={16} />}
                          </button>

                          <span
                            className={`wrap-break-word ${
                              todo.completed
                                ? "line-through text-slate-400"
                                : "text-slate-700"
                            }`}
                          >
                            {todo.description}
                          </span>
                        </div>

                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            onClick={() => {
                              setEditingTodo(todo.todo_id);
                              setEditedText(todo.description);
                            }}
                            className="p-2 text-blue-500 hover:bg-blue-50 rounded-lg transition-colors"
                          >
                            <MdModeEditOutline size={20} />
                          </button>

                          <button
                            type="button"
                            onClick={() => deleteTodo(todo.todo_id)}
                            className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                          >
                            <FaTrash size={17} />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </>
  );
}

export default App;
