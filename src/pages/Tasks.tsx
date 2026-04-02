import React, { useEffect, useState, useCallback } from "react";

import { FaPen, FaTrash, FaCheck } from "react-icons/fa6";
import AddTodo from "../components/AddTodo";
import EditTodoModal from "../components/EditTodoModal";
import { useAuth } from "../context/useAuth";
import { supabase } from "../lib/supabaseClient";
import { message, Spin } from "antd";

interface Task {
  id: string;
  title: string;
  is_completed: boolean;
  created_at: string;
}

const Tasks: React.FC = () => {
  const { user } = useAuth();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editLoading, setEditLoading] = useState(false);
  const [fetchLoading, setFetchLoading] = useState(true);

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return "just now";
    if (diffMins < 60) return `${diffMins} min${diffMins > 1 ? "s" : ""} ago`;
    if (diffHours < 24)
      return `${diffHours} hour${diffHours > 1 ? "s" : ""} ago`;
    if (diffDays < 30) return `${diffDays} day${diffDays > 1 ? "s" : ""} ago`;

    return date.toLocaleDateString();
  };

  const toggleComplete = async (id: string) => {
    const task = tasks.find((t) => t.id === id);
    if (!task) return;

    try {
      const { error } = await supabase
        .from("todos")
        .update({ is_completed: !task.is_completed })
        .eq("id", id);

      if (error) throw error;

      setTasks(
        tasks.map((t) =>
          t.id === id ? { ...t, is_completed: !t.is_completed } : t,
        ),
      );
      message.success(task.is_completed ? "Task unmarked!" : "Task completed!");
    } catch (error) {
      console.error("Error updating task:", error);
      message.error("Failed to update task");
    }
  };

  const handleDelete = async (id: string) => {
    try {
      const { error } = await supabase.from("todos").delete().eq("id", id);

      if (error) throw error;

      setTasks(tasks.filter((task) => task.id !== id));
      message.success("Task deleted!");
    } catch (error) {
      console.error("Error deleting task:", error);
      message.error("Failed to delete task");
    }
  };

  const handleEditOpen = (task: Task) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };

  const handleEditSave = async (newTitle: string) => {
    if (!editingTask) return;

    setEditLoading(true);
    try {
      const { error } = await supabase
        .from("todos")
        .update({ title: newTitle })
        .eq("id", editingTask.id);

      if (error) throw error;

      setTasks(
        tasks.map((task) =>
          task.id === editingTask.id ? { ...task, title: newTitle } : task,
        ),
      );
      message.success("Task updated successfully!");
      setIsModalOpen(false);
      setEditingTask(null);
    } catch (error) {
      console.error("Error updating task:", error);
      message.error("Failed to update task");
    } finally {
      setEditLoading(false);
    }
  };

  const handleEditCancel = () => {
    setIsModalOpen(false);
    setEditingTask(null);
  };

  const handleFetchTodos = useCallback(async () => {
    if (!user) {
      setFetchLoading(false);
      return;
    }
    setFetchLoading(true);
    try {
      const { data, error } = await supabase
        .from("todos")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });
      if (error) {
        message.error(error.message);
      } else {
        setTasks(data || []);
      }
    } catch {
      message.error("Failed to load todos");
    } finally {
      setFetchLoading(false);
    }
  }, [user]);

  useEffect(() => {
    if (user) {
      handleFetchTodos();
    }
  }, [user, handleFetchTodos]);

  return (
    <>
      {/* todos */}
      <div className="flex-1 overflow-y-auto flex items-center justify-center flex-col gap-10 py-10 relative z-10">
        <h1 className="text-3xl font-bold text-[#00FF82]">Todos</h1>
        <AddTodo fetchTodos={handleFetchTodos} />
        {/* Todo List */}
        <div className="w-4/12 bg-[#FFFFFF0A] p-2 rounded-lg flex flex-col gap-3 max-h-96 overflow-y-auto min-h-50">
          <Spin spinning={fetchLoading}>
            {!fetchLoading &&
              (tasks.length === 0 ? (
                <p className="text-white/50 text-center py-8">
                  No todos yet. Add one above!
                </p>
              ) : (
                tasks.map((task) => (
                  <div
                    key={task.id}
                    className={`flex justify-between rounded-lg p-3 gap-2 border-2 transition-all duration-200 ${task.is_completed
                      ? "bg-[#00FF82]/10 border-[#00FF82]/40"
                      : "bg-[#FFFFFF0A] border-[#00FF82]/20 hover:border-[#00FF82]"
                      }`}
                  >
                    <div className="flex-1 flex flex-col">
                      <p
                        className={`text-sm ${task.is_completed
                          ? "text-white/50 line-through"
                          : "text-white"
                          }`}
                      >
                        {task.title}
                      </p>
                      <p className="text-[#00FF82]/60 text-xs mt-1">
                        {formatDate(task.created_at)}
                      </p>
                    </div>
                    <div className="flex gap-3 items-center">
                      <button
                        onClick={() => toggleComplete(task.id)}
                        className={`group relative flex items-center justify-center w-6 h-6 rounded-full border-2 transition-all duration-300 ease-out shrink-0 ${task.is_completed
                          ? "bg-[#00FF82] border-[#00FF82] shadow-[0_0_12px_rgba(0,255,130,0.6)]"
                          : "bg-[#FFFFFF0A] border-[#00FF82]/30 hover:border-[#00FF82] hover:shadow-[0_0_8px_rgba(0,255,130,0.3)] hover:scale-105"
                          }`}
                      >
                        <FaCheck
                          className={`text-[12px] transition-all duration-300 ${task.is_completed
                            ? "text-[#131517] scale-100 opacity-100"
                            : "text-[#00FF82] scale-50 opacity-0 group-hover:scale-75 group-hover:opacity-40"
                            }`}
                        />
                      </button>
                      <button
                        onClick={() => handleEditOpen(task)}
                        className="text-[#00FF82]/50 hover:text-[#00FF82] hover:scale-110 transition-all duration-200"
                      >
                        <FaPen className="text-[15px]" />
                      </button>
                      <button
                        onClick={() => handleDelete(task.id)}
                        className="text-[#00FF82]/50 hover:text-[#FF3366] hover:scale-110 transition-all duration-200"
                      >
                        <FaTrash className="text-[15px]"/>
                      </button>
                    </div>
                  </div>
                ))
              ))}
          </Spin>
        </div>
      </div>

      {/* Edit Todo Modal */}
      <EditTodoModal
        open={isModalOpen}
        task={editingTask}
        onSave={handleEditSave}
        onCancel={handleEditCancel}
        loading={editLoading}
      />

      <style>{`

        /* Hide scrollbar for Chrome, Safari and Opera */
        .overflow-y-auto::-webkit-scrollbar {
          width: 8px;
        }
        
        .overflow-y-auto::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.05);
          border-radius: 10px;
        }
        
        .overflow-y-auto::-webkit-scrollbar-thumb {
          background: rgba(0, 255, 130, 0.4);
          border-radius: 10px;
          transition: background 0.3s;
        }
        
        .overflow-y-auto::-webkit-scrollbar-thumb:hover {
          background: rgba(0, 255, 130, 0.7);
        }
        
        /* Hide scrollbar for Firefox */
        .overflow-y-auto {
          scrollbar-width: thin;
          scrollbar-color: rgba(0, 255, 130, 0.4) rgba(255, 255, 255, 0.05);
        }
      `}</style>
    </>
  );
};

export default Tasks;
