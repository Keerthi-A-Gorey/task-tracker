import { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { DashboardHeader } from "../components/dashboard/DashboardHeader";
import { UserProfileCard } from "../components/dashboard/UserProfileCard";
import { TaskForm } from "../components/dashboard/TaskForm";
import type { TaskFormData } from "../components/dashboard/TaskForm";
import { TaskList } from "../components/dashboard/TaskList";
import { SearchInput } from "../components/dashboard/SearchInput";
import { FilterDropdown } from "../components/dashboard/FilterDropdown";
import type { FilterValue } from "../components/dashboard/FilterDropdown";
import type { Task } from "../components/dashboard/TaskCard";
import api from "../services/api";

export default function Dashboard() {
  const navigate = useNavigate();

  const [tasks, setTasks] = useState<Task[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [filter, setFilter] = useState<FilterValue>("all");
  const [profile, setProfile] = useState<any>(null);

useEffect(() => {
  const fetchProfile = async () => {
    const res = await api.get("/auth/profile");
    setProfile(res.data);
  };
  fetchProfile();
}, []);

  // ✅ Fetch tasks from backend
  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const res = await api.get("/tasks");
        setTasks(res.data);
      } catch (err) {
        console.error(err);
        // token invalid / expired
        localStorage.removeItem("token");
        navigate("/login");
      }
    };

    fetchTasks();
  }, [navigate]);

  // ✅ Add task
  const handleAddTask = async (taskData: TaskFormData) => {
    try {
      const res = await api.post("/tasks", taskData);
      setTasks((prev) => [res.data, ...prev]);
    } catch (err) {
      console.error(err);
    }
  };

  // ✅ Toggle complete (update)
  const handleToggleComplete = async (_id: string, completed: boolean) => {
    try {
      const res = await api.put(`/tasks/${_id}`, { completed: !completed });
      setTasks((prev) =>
        prev.map((t) => (t._id === _id ? res.data : t))
      );
    } catch (err) {
      console.error(err);
    }
  };

  // ✅ Delete task
  const handleDeleteTask = async (_id: string) => {
    try {
      await api.delete(`/tasks/${_id}`);
      setTasks((prev) => prev.filter((t:any) => t._id !== _id));
    } catch (err) {
      console.error(err);
    }
  };

  // ✅ Search + filter
  const filteredTasks = useMemo(() => {
    return tasks.filter((task: any) => {
      const matchesSearch =
        task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (task.description || "")
          .toLowerCase()
          .includes(searchQuery.toLowerCase());

      let matchesFilter = true;
      switch (filter) {
        case "active":
          matchesFilter = !task.completed;
          break;
        case "completed":
          matchesFilter = task.completed;
          break;
        case "high":
        case "medium":
        case "low":
          matchesFilter = task.priority === filter;
          break;
      }

      return matchesSearch && matchesFilter;
    });
  }, [tasks, searchQuery, filter]);

  const completedCount = tasks.filter((t: any) => t.completed).length;

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />

      <main className="container py-6 lg:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          {/* Left Column */}
          <div className="lg:col-span-4 space-y-6">
            <UserProfileCard
              name={profile?.email?.split("@")[0]}
              email={profile?.email}
              role="Frontend Intern"
              location="India"
              avatar=""
              tasksCompleted={completedCount}
              tasksTotal={tasks.length}
            />
            <TaskForm onSubmit={handleAddTask} />
          </div>

          {/* Right Column */}
          <div className="lg:col-span-8">
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <div className="flex-1">
                <SearchInput value={searchQuery} onChange={setSearchQuery} />
              </div>
              <FilterDropdown value={filter} onValueChange={setFilter} />
            </div>

            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-foreground">Tasks</h2>
              <span className="text-sm text-muted-foreground">
                {filteredTasks.length}{" "}
                {filteredTasks.length === 1 ? "task" : "tasks"}
              </span>
            </div>

            <TaskList
              tasks={filteredTasks}
              onToggleComplete={(_id: string, completed: boolean) =>
                handleToggleComplete(_id, completed)
              }
              onDelete={handleDeleteTask}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
