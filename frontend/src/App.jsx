import { useState } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";

function App() {
  const [refresh, setRefresh] = useState(false);
  const reloadTasks = () => setRefresh(!refresh);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      {/* Header */}
      <header className="bg-white border-b">
        <div className="max-w-6xl mx-auto px-6 py-6">
          <h1 className="text-3xl font-semibold">
            Task Management Dashboard
          </h1>
          <p className="text-sm text-gray-600 mt-1">
            Internal tool to manage and track tasks
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-6 py-8 space-y-8">
        <TaskForm onTaskAdded={reloadTasks} />
        <TaskList refresh={refresh} />
      </main>
    </div>
  );
}

export default App;
