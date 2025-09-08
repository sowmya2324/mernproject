import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Star } from "lucide-react";
import { type Mentor } from "@shared/schema";

interface MentorCardProps {
  mentor: Mentor;
  onFollowToggle?: (mentorId: string, isFollowed: boolean) => void;
}

export default function MentorCard({ mentor, onFollowToggle }: MentorCardProps) {
  const rating = (mentor.rating || 0) / 10; // Convert from integer to decimal

  const handleFollowToggle = () => {
    onFollowToggle?.(mentor.id, !mentor.isFollowed);
  };

  return (
    <Card className="task-card-hover" data-testid={`mentor-card-${mentor.id}`}>
      <CardContent className="p-6">
        <div className="flex items-center gap-4">
          <img
            src={mentor.avatar || `https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face`}
            alt={mentor.name}
            className="w-16 h-16 rounded-full object-cover"
          />
          
          <div className="flex-1">
            <h3 className="font-semibold text-foreground mb-1">{mentor.name}</h3>
            <p className="text-sm text-muted-foreground mb-2">{mentor.specialty}</p>
            
            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center gap-1 text-muted-foreground">
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <span>{rating.toFixed(1)} ({mentor.reviewCount} Reviews)</span>
              </div>
              
              {mentor.bio && (
                <p className="text-xs text-muted-foreground truncate flex-1">{mentor.bio}</p>
              )}
            </div>
          </div>
          
          <Button
            variant={mentor.isFollowed ? "secondary" : "default"}
            size="sm"
            onClick={handleFollowToggle}
            data-testid={`button-follow-${mentor.id}`}
          >
            {mentor.isFollowed ? "Followed" : "+ Follow"}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
