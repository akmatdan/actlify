import React from "react";
import { Task, User } from "@prisma/client";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";

const KANBAN_COLUMNS = ["To do", "In progress", "In review", "Done"];

interface TaskWithUser extends Task {
  User: User | null;
}

interface ListViewProps {
  tasks: TaskWithUser[];
  onEditTaskClick: (task: TaskWithUser) => void;
  onDeleteTaskClick: (taskId: string) => void;
}

const ListView: React.FC<ListViewProps> = ({
  tasks,
  onEditTaskClick,
  onDeleteTaskClick,
}) => {
  const getPriorityColor = (priority: string) => {
    switch (priority.toLowerCase()) {
      case "high":
        return "bg-destructive text-destructive-foreground";
      case "medium":
        return "bg-yellow-500 text-black";
      case "low":
        return "bg-secondary text-secondary-foreground";
      default:
        return "bg-primary text-primary-foreground";
    }
  };

  return (
    <div className="w-full overflow-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Title</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Priority</TableHead>
            <TableHead>Type</TableHead>
            <TableHead>Estimation</TableHead>
            <TableHead>Created</TableHead>
            <TableHead className="w-[50px]"></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {tasks.map((task) => (
            <TableRow
              key={task.id}
              className="group cursor-pointer hover:bg-muted/50"
            >
              <TableCell
                className="font-medium"
                onClick={() => onEditTaskClick(task)}
              >
                {task.title}
              </TableCell>
              <TableCell onClick={() => onEditTaskClick(task)}>
                <Badge variant="outline">
                  {KANBAN_COLUMNS.find(
                    (status) =>
                      status.toLowerCase() === task.status?.toLowerCase()
                  ) || task.status}
                </Badge>
              </TableCell>
              <TableCell onClick={() => onEditTaskClick(task)}>
                <Badge className={getPriorityColor(task.priority)}>
                  {task.priority}
                </Badge>
              </TableCell>
              <TableCell onClick={() => onEditTaskClick(task)}>
                {task.type || "-"}
              </TableCell>
              <TableCell onClick={() => onEditTaskClick(task)}>
                {task.estimation || "-"}
              </TableCell>
              <TableCell onClick={() => onEditTaskClick(task)}>
                {format(new Date(task.createdAt), "MMM d, yyyy")}
              </TableCell>
              <TableCell className="p-2">
                <Button
                  variant="ghost"
                  size="icon"
                  className="opacity-0 group-hover:opacity-100 h-8 w-8"
                  onClick={(e) => {
                    e.stopPropagation();
                    onDeleteTaskClick(task.id);
                  }}
                >
                  <Trash2 className="h-4 w-4 text-destructive" />
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default ListView;
