"use client";

import { Task } from "@/types";
import { Button } from "@/components/ui/button";
import { Trash2, Check } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface TaskItemProps {
    task: Task;
    onToggle: (id: string) => void;
    onDelete: (id: string) => void;
}

export function TaskItem({ task, onToggle, onDelete }: TaskItemProps) {
    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, x: -10 }}
            className={cn(
                "group flex items-center justify-between rounded-xl border border-white/5 bg-white/5 p-4 backdrop-blur-sm transition-all hover:bg-white/10",
                task.completed && "opacity-50"
            )}
        >
            <div className="flex items-center gap-4">
                <button
                    onClick={() => onToggle(task.id)}
                    className={cn(
                        "flex h-6 w-6 items-center justify-center rounded-full border-2 transition-colors",
                        task.completed
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-muted-foreground/50 hover:border-primary"
                    )}
                >
                    {task.completed && <Check className="h-3.5 w-3.5" />}
                </button>
                <span
                    className={cn(
                        "text-sm font-medium transition-all",
                        task.completed ? "text-muted-foreground line-through" : "text-foreground"
                    )}
                >
                    {task.text}
                </span>
            </div>
            <Button
                variant="ghost"
                size="icon"
                onClick={() => onDelete(task.id)}
                className="opacity-0 transition-opacity group-hover:opacity-100 text-destructive hover:text-destructive hover:bg-destructive/10"
            >
                <Trash2 className="h-4 w-4" />
            </Button>
        </motion.div>
    );
}
