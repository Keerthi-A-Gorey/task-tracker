import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";
import { Badge } from "../../components/ui/badge";
import { Card } from "../../components/ui/card";
import { Mail, MapPin } from "lucide-react";

interface UserProfileCardProps {
  name: string;
  email: string;
  role: string;
  location: string;
  avatar?: string;
  tasksCompleted: number;
  tasksTotal: number;
}

export function UserProfileCard({
  name,
  email,
  role,
  location,
  avatar,
  tasksCompleted,
  tasksTotal,
}: UserProfileCardProps) {
  const safeName = name || "User";
  const safeEmail = email || "user@example.com";

  const initials = safeName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();

  const completionPercentage = Math.round((tasksCompleted / tasksTotal) * 100);

  return (
    <Card className="p-6 shadow-card hover:shadow-card-hover transition-shadow duration-300">
      <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4">
        <Avatar className="h-16 w-16 ring-2 ring-primary/10">
          <AvatarImage src={avatar} alt={safeName} />
          <AvatarFallback className="bg-primary text-primary-foreground text-lg font-medium">
            {initials}
          </AvatarFallback>
        </Avatar>
        
        <div className="flex-1 text-center sm:text-left">
          <h3 className="text-lg font-semibold text-foreground">{safeName}</h3>
          <Badge variant="secondary" className="mt-1 mb-2">
            {role}
          </Badge>
          
          <div className="flex flex-col gap-1 text-sm text-muted-foreground">
            <div className="flex items-center justify-center sm:justify-start gap-2">
              <Mail className="h-3.5 w-3.5" />
              <span>{safeEmail}</span>
            </div>
            <div className="flex items-center justify-center sm:justify-start gap-2">
              <MapPin className="h-3.5 w-3.5" />
              <span>{location}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-5 pt-5 border-t border-border">
        <div className="flex items-center justify-between text-sm mb-2">
          <span className="text-muted-foreground">Task Progress</span>
          <span className="font-medium text-foreground">
            {tasksCompleted}/{tasksTotal}
          </span>
        </div>
        <div className="h-2 bg-secondary rounded-full overflow-hidden">
          <div
            className="h-full gradient-primary rounded-full transition-all duration-500"
            style={{ width: `${completionPercentage}%` }}
          />
        </div>
      </div>
    </Card>
  );
}
