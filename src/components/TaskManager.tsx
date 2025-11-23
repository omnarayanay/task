"use client";

import { useState, useEffect } from "react";
import { Task } from "@/types";
import { TaskItem } from "./TaskItem";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Plus, LogOut } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { signOut } from "next-auth/react";

export function TaskManager() {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [newTask, setNewTask] = useState("");
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        fetchTasks();
    }, []);

    const fetchTasks = async () => {
        try {
            const res = await fetch("/api/tasks");
            if (res.ok) {
                const data = await res.json();
                setTasks(data);
            }
        } catch (error) {
            console.error("Failed to fetch tasks", error);
        } finally {
            setIsLoading(false);
        }
    };

    const addTask = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!newTask.trim()) return;

        try {
            const res = await fetch("/api/tasks", {
                method: "POST",
                body: JSON.stringify({ text: newTask.trim() }),
            });

            if (res.ok) {
                const task = await res.json();
                setTasks([task, ...tasks]);
                setNewTask("");
            }
        } catch (error) {
            console.error("Failed to add task", error);
        }
    };

    const toggleTask = async (id: string) => {
        const task = tasks.find((t) => t.id === id);
        if (!task) return;

        // Optimistic update
        setTasks(
            tasks.map((t) =>
                t.id === id ? { ...t, completed: !t.completed } : t
            )
        );

        try {
            await fetch("/api/tasks", {
                method: "PUT",
                body: JSON.stringify({ id, completed: !task.completed }),
            });
        } catch (error) {
            // Revert on error
            setTasks(
                tasks.map((t) =>
                    t.id === id ? { ...t, completed: task.completed } : t
                )
            );
        }
    };

    const deleteTask = async (id: string) => {
        // Optimistic update
        const previousTasks = [...tasks];
        setTasks(tasks.filter((t) => t.id !== id));

        try {
            await fetch(`/api/tasks?id=${id}`, {
                method: "DELETE",
            });
        } catch (error) {
            setTasks(previousTasks);
        }
    };

    if (isLoading) {
        return <div className="text-center text-muted-foreground">Loading tasks...</div>;
    }

    return (
        <div className="w-full max-w-md space-y-8">
            <div className="flex items-center justify-between">
                <div className="space-y-1">
                    <h1 className="text-4xl font-bold tracking-tight bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent">
                        Tasks
                    </h1>
                    <p className="text-muted-foreground">Stay organized and focused.</p>
                </div>
                <Button variant="ghost" size="icon" onClick={() => signOut()}>
                    <LogOut className="h-5 w-5" />
                </Button>
            </div>

            <form onSubmit={addTask} className="flex gap-2">
                <Input
                    value={newTask}
                    onChange={(e) => setNewTask(e.target.value)}
                    placeholder="Add a new task..."
                    className="bg-white/5 border-white/10 focus-visible:ring-primary/50"
                />
                <Button type="submit" size="icon" className="shrink-0">
                    <Plus className="h-5 w-5" />
                </Button>
            </form>

            <div className="space-y-4">
                <AnimatePresence mode="popLayout">
                    {tasks.length === 0 ? (
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="text-center text-sm text-muted-foreground py-8"
                        >
                            No tasks yet. Add one to get started.
                        </motion.p>
                    ) : (
                        tasks.map((task) => (
                            <TaskItem
                                key={task.id}
                                task={task}
                                onToggle={toggleTask}
                                onDelete={deleteTask}
                            />
                        ))
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}
