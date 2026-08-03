"use client";

import { useEffect, useMemo, useState } from "react";

import {
  Plus,
  Search,
  Calendar,
  Flag,
  CheckCircle2,
  Clock3,
  Loader2,
  Trash2,
  Pencil,
} from "lucide-react";

type Task = {
  id: string;
  title: string;
  description: string | null;
  priority: string;
  status: string;
  dueDate: string | null;
  createdAt: string;
};

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>([]);

  const [loading, setLoading] = useState(true);

  const [saving, setSaving] = useState(false);

  const [loadingStatus, setLoadingStatus] = useState("");

  const [deletingId, setDeletingId] = useState("");

  const [search, setSearch] = useState("");

  const [showModal, setShowModal] = useState(false);

  const [title, setTitle] = useState("");

  const [description, setDescription] = useState("");

  const [priority, setPriority] = useState("MEDIUM");

  const [status, setStatus] = useState("PLANNING");

  const [dueDate, setDueDate] = useState("");

  async function fetchTasks() {
    try {
      const response = await fetch("/api/tasks", {
        credentials: "include",
      });

      const data = await response.json();

      if (data.success) {
        setTasks(data.tasks);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchTasks();
  }, []);

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) =>
      task.title.toLowerCase().includes(search.toLowerCase())
    );
  }, [tasks, search]);

  const planningTasks = filteredTasks.filter(
    (task) => task.status === "PLANNING"
  );

  const progressTasks = filteredTasks.filter(
    (task) => task.status === "PROGRESS"
  );

  const completedTasks = filteredTasks.filter(
    (task) => task.status === "COMPLETE"
  );

  async function handleCreateTask() {
    if (!title.trim()) return;

    setSaving(true);

    try {
      const response = await fetch("/api/tasks", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          title,
          description,
          priority,
          status,
          dueDate: dueDate || null,
        }),
      });

      const data = await response.json();

      if (data.success) {
        setTitle("");
        setDescription("");
        setPriority("MEDIUM");
        setStatus("PLANNING");
        setDueDate("");

        setShowModal(false);

        fetchTasks();
      }
    } catch (error) {
      console.log(error);
    } finally {
      setSaving(false);
    }
  }

  async function handleStatusChange(
    id: string,
    newStatus: string
  ) {
    try {
      setLoadingStatus(id);

      const response = await fetch(`/api/tasks/${id}`, {
        method: "PATCH",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          status: newStatus,
        }),
      });

      const data = await response.json();

      if (data.success) {
        fetchTasks();
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoadingStatus("");
    }
  }

  async function handleDeleteTask(id: string) {
    if (!confirm("Delete this task?")) return;

    try {
      setDeletingId(id);

      const response = await fetch(`/api/tasks/${id}`, {
        method: "DELETE",
      });

      const data = await response.json();

      if (data.success) {
        fetchTasks();
      }
    } catch (error) {
      console.log(error);
    } finally {
      setDeletingId("");
    }
  }

  return (
    <div className="min-h-screen bg-slate-100 p-8">

      {/* Header */}

      <div className="flex items-center justify-between">

        <div>

          <h1 className="text-4xl font-bold text-slate-900">
            My Tasks
          </h1>

          <p className="mt-2 text-slate-500">
            Organize your work and track every task.
          </p>

        </div>

        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 font-semibold text-white hover:bg-violet-700"
        >
          <Plus size={18} />

          Add Task
        </button>

      </div>

      {/* Stats */}

      <div className="mt-8 grid grid-cols-4 gap-5">

        <div className="rounded-2xl bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">
            Total Tasks
          </p>

          <h2 className="mt-2 text-3xl font-bold">
            {tasks.length}
          </h2>
        </div>

        <div className="rounded-2xl bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">
            Planning
          </p>

          <h2 className="mt-2 text-3xl font-bold">
            {planningTasks.length}
          </h2>
        </div>

        <div className="rounded-2xl bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">
            In Progress
          </p>

          <h2 className="mt-2 text-3xl font-bold text-cyan-600">
            {progressTasks.length}
          </h2>
        </div>

        <div className="rounded-2xl bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">
            Completed
          </p>

          <h2 className="mt-2 text-3xl font-bold text-green-600">
            {completedTasks.length}
          </h2>
        </div>

      </div>

      {/* Search */}

      <div className="relative mt-8">

        <Search
          size={18}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
        />

        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search tasks..."
          className="h-12 w-full rounded-xl border border-slate-300 bg-white pl-11 pr-4 outline-none"
        />

      </div>
            {/* Add Task Modal */}

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">

          <div className="w-full max-w-2xl rounded-3xl bg-white p-8 shadow-2xl">

            <div className="mb-6 flex items-center justify-between">

              <div>

                <h2 className="text-2xl font-bold text-slate-900">
                  Create New Task
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Fill in the information below.
                </p>

              </div>

              <button
                onClick={() => setShowModal(false)}
                className="text-3xl leading-none text-slate-400 hover:text-red-500"
              >
                ×
              </button>

            </div>

            <div className="space-y-5">

              <div>

                <label className="mb-2 block text-sm font-semibold">
                  Task Title
                </label>

                <input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Enter task title..."
                  className="h-12 w-full rounded-xl border border-slate-300 px-4 outline-none focus:border-violet-500"
                />

              </div>

              <div>

                <label className="mb-2 block text-sm font-semibold">
                  Description
                </label>

                <textarea
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Task description..."
                  className="w-full rounded-xl border border-slate-300 p-4 outline-none focus:border-violet-500"
                />

              </div>

              <div className="grid grid-cols-3 gap-4">

                <div>

                  <label className="mb-2 block text-sm font-semibold">
                    Priority
                  </label>

                  <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value)}
                    className="h-12 w-full rounded-xl border border-slate-300 px-3"
                  >
                    <option value="LOW">Low</option>
                    <option value="MEDIUM">Medium</option>
                    <option value="HIGH">High</option>
                  </select>

                </div>

                <div>

                  <label className="mb-2 block text-sm font-semibold">
                    Status
                  </label>

                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="h-12 w-full rounded-xl border border-slate-300 px-3"
                  >
                    <option value="PLANNING">Planning</option>
                    <option value="PROGRESS">In Progress</option>
                    <option value="COMPLETE">Completed</option>
                  </select>

                </div>

                <div>

                  <label className="mb-2 block text-sm font-semibold">
                    Due Date
                  </label>

                  <input
                    type="date"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                    className="h-12 w-full rounded-xl border border-slate-300 px-3"
                  />

                </div>

              </div>

              <div className="flex justify-end gap-3 pt-4">

                <button
                  onClick={() => setShowModal(false)}
                  className="rounded-xl border border-slate-300 px-5 py-3 font-medium"
                >
                  Cancel
                </button>

                <button
                  onClick={handleCreateTask}
                  disabled={saving}
                  className="flex items-center rounded-xl bg-violet-600 px-6 py-3 font-semibold text-white hover:bg-violet-700 disabled:opacity-60"
                >
                  {saving ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Saving...
                    </>
                  ) : (
                    "Create Task"
                  )}
                </button>

              </div>

            </div>

          </div>

        </div>
      )}

      {/* Tasks Sections */}

      {loading ? (

        <div className="flex h-72 items-center justify-center">

          <Loader2 className="h-10 w-10 animate-spin text-violet-600" />

        </div>

      ) : (

        <div className="mt-8 space-y-8">

        {/* ================= PLANNING ================= */}

<section>

  <h2 className="mb-4 text-xl font-bold text-slate-900">
    📋 PLANNING ({planningTasks.length})
  </h2>

  <div className="space-y-4">

    {planningTasks.length === 0 ? (

      <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-slate-500">
        No planning tasks found.
      </div>

    ) : (

      planningTasks.map((task) => (

        <div
          key={task.id}
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
        >

          <div className="flex items-start justify-between">

            <div>

              <h3 className="text-lg font-bold text-slate-900">
                {task.title}
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                {task.description || "No description"}
              </p>

            </div>

            <div className="flex items-center gap-2">

              <select
                value={task.status}
                disabled={loadingStatus === task.id}
                onChange={(e) =>
                  handleStatusChange(task.id, e.target.value)
                }
                className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
              >
                <option value="PLANNING">
                  Planning
                </option>

                <option value="PROGRESS">
                  In Progress
                </option>

                <option value="COMPLETE">
                  Completed
                </option>

              </select>

              <button
                className="rounded-lg p-2 hover:bg-slate-100"
              >
                <Pencil size={18} />
              </button>

              <button
                disabled={deletingId === task.id}
                onClick={() => handleDeleteTask(task.id)}
                className="rounded-lg p-2 text-red-500 hover:bg-red-50"
              >
                {deletingId === task.id ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Trash2 size={18} />
                )}
              </button>

            </div>

          </div>

          <div className="mt-5 flex flex-wrap gap-3">

            <span className="flex items-center gap-2 rounded-full bg-violet-100 px-3 py-2 text-sm font-medium text-violet-700">
              <Flag size={14} />
              {task.priority}
            </span>

            <span className="flex items-center gap-2 rounded-full bg-slate-100 px-3 py-2 text-sm">
              <Calendar size={14} />
              {task.dueDate
                ? new Date(task.dueDate).toLocaleDateString()
                : "No Due Date"}
            </span>

            <span className="rounded-full bg-yellow-100 px-3 py-2 text-sm font-medium text-yellow-700">
              Planning
            </span>

          </div>

        </div>

      ))

    )}

  </div>

</section>

{/* ================= IN PROGRESS ================= */}

<section>

  <h2 className="mb-4 text-xl font-bold text-cyan-700">
    🚀 IN PROGRESS ({progressTasks.length})
  </h2>

  <div className="space-y-4">

    {progressTasks.length === 0 ? (

      <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-slate-500">
        No tasks in progress.
      </div>

    ) : (

      progressTasks.map((task) => (

        <div
          key={task.id}
          className="rounded-2xl border border-cyan-200 bg-white p-5 shadow-sm"
        >

          <div className="flex items-start justify-between">

            <div>

              <h3 className="text-lg font-bold text-slate-900">
                {task.title}
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                {task.description || "No description"}
              </p>

            </div>

            <div className="flex items-center gap-2">

              <select
                value={task.status}
                disabled={loadingStatus === task.id}
                onChange={(e) =>
                  handleStatusChange(task.id, e.target.value)
                }
                className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
              >
                <option value="PLANNING">
                  Planning
                </option>

                <option value="PROGRESS">
                  In Progress
                </option>

                <option value="COMPLETE">
                  Completed
                </option>

              </select>

              <button
                className="rounded-lg p-2 hover:bg-slate-100"
              >
                <Pencil size={18} />
              </button>

              <button
                disabled={deletingId === task.id}
                onClick={() => handleDeleteTask(task.id)}
                className="rounded-lg p-2 text-red-500 hover:bg-red-50"
              >
                {deletingId === task.id ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Trash2 size={18} />
                )}
              </button>

            </div>

          </div>

          <div className="mt-5 flex flex-wrap gap-3">

            <span className="rounded-full bg-cyan-100 px-3 py-2 text-sm font-medium text-cyan-700">
              <Flag size={14} />
              {task.priority}
            </span>

            <span className="rounded-full bg-slate-100 px-3 py-2 text-sm">
              <Calendar size={14} />
              {task.dueDate
                ? new Date(task.dueDate).toLocaleDateString()
                : "No Due Date"}
            </span>

            <span className="rounded-full bg-cyan-100 px-3 py-2 text-sm font-medium text-cyan-700">
              In Progress
            </span>

          </div>

        </div>

      ))

    )}

  </div>

</section>
          {/* ================= COMPLETED ================= */}

          <section>

            <h2 className="mb-4 text-xl font-bold text-green-700">
              ✅ COMPLETED ({completedTasks.length})
            </h2>

            <div className="space-y-4">

              {completedTasks.length === 0 ? (

                <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-slate-500">
                  No completed tasks.
                </div>

              ) : (

                completedTasks.map((task) => (

                  <div
                    key={task.id}
                    className="rounded-2xl border border-green-200 bg-white p-5 shadow-sm"
                  >

                    <div className="flex items-start justify-between">

                      <div>

                        <h3 className="text-lg font-bold text-slate-900">
                          {task.title}
                        </h3>

                        <p className="mt-2 text-sm text-slate-500">
                          {task.description || "No description"}
                        </p>

                      </div>

                      <div className="flex items-center gap-2">

                        <select
                          value={task.status}
                          disabled={loadingStatus === task.id}
                          onChange={(e) =>
                            handleStatusChange(task.id, e.target.value)
                          }
                          className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
                        >
                          <option value="PLANNING">
                            Planning
                          </option>

                          <option value="PROGRESS">
                            In Progress
                          </option>

                          <option value="COMPLETE">
                            Completed
                          </option>

                        </select>

                        <button
                          disabled={deletingId === task.id}
                          onClick={() => handleDeleteTask(task.id)}
                          className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                        >
                          {deletingId === task.id ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                          ) : (
                            <Trash2 size={18} />
                          )}
                        </button>

                      </div>

                    </div>

                    <div className="mt-5 flex flex-wrap gap-3">

                      <span className="rounded-full bg-green-100 px-3 py-2 text-sm font-medium text-green-700">
                        Completed
                      </span>

                      <span className="rounded-full bg-slate-100 px-3 py-2 text-sm">
                        {task.dueDate
                          ? new Date(task.dueDate).toLocaleDateString()
                          : "No Due Date"}
                      </span>

                    </div>

                  </div>

                ))

              )}

            </div>

          </section>

        </div>

      )}

    </div>

  );

}