import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../components/ui/select";
import { Filter } from "lucide-react";

export type FilterValue = "all" | "active" | "completed" | "high" | "medium" | "low";

interface FilterDropdownProps {
  value: FilterValue;
  onValueChange: (value: FilterValue) => void;
}

export function FilterDropdown({ value, onValueChange }: FilterDropdownProps) {
  return (
    <Select value={value} onValueChange={onValueChange}>
      <SelectTrigger className="w-full sm:w-[180px]">
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-muted-foreground" />
          <SelectValue placeholder="Filter tasks" />
        </div>
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="all">All Tasks</SelectItem>
        <SelectItem value="active">Active</SelectItem>
        <SelectItem value="completed">Completed</SelectItem>
        <SelectItem value="high">High Priority</SelectItem>
        <SelectItem value="medium">Medium Priority</SelectItem>
        <SelectItem value="low">Low Priority</SelectItem>
      </SelectContent>
    </Select>
  );
}
