import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";
import MentorCard from "@/components/mentors/MentorCard";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Filter } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { Mentor } from "@shared/schema";

export default function Mentors() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");
  const [sortBy, setSortBy] = useState("popular");
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const { data: mentors = [], isLoading } = useQuery<Mentor[]>({
    queryKey: ["/api/mentors"],
  });

  const followMutation = useMutation({
    mutationFn: (mentorId: string) => apiRequest("POST", `/api/mentors/${mentorId}/follow`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/mentors"] });
      toast({
        title: "Success",
        description: "Mentor followed successfully!",
      });
    },
  });

  const unfollowMutation = useMutation({
    mutationFn: (mentorId: string) => apiRequest("POST", `/api/mentors/${mentorId}/unfollow`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/mentors"] });
      toast({
        title: "Success",
        description: "Mentor unfollowed successfully!",
      });
    },
  });

  const handleFollowToggle = (mentorId: string, currentlyFollowed: boolean) => {
    if (currentlyFollowed) {
      unfollowMutation.mutate(mentorId);
    } else {
      followMutation.mutate(mentorId);
    }
  };

  const filteredMentors = mentors
    .filter((mentor) => {
      const matchesSearch = mentor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           mentor.specialty.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = filterCategory === "all" || mentor.specialty.toLowerCase().includes(filterCategory.toLowerCase());
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "rating":
          return (b.rating || 0) - (a.rating || 0);
        case "reviews":
          return (b.reviewCount || 0) - (a.reviewCount || 0);
        case "name":
          return a.name.localeCompare(b.name);
        default: // popular
          return (b.rating || 0) * (b.reviewCount || 0) - (a.rating || 0) * (a.reviewCount || 0);
      }
    });

  const recentMentors = mentors.slice(0, 4);
  const categories = Array.from(new Set(mentors.map((mentor) => mentor.specialty)));

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      
      <div className="flex-1 flex flex-col min-h-screen">
        <Header />
        
        <main className="flex-1 p-8 bg-background">
          <div className="mb-8">
            <h1 className="text-2xl font-semibold text-foreground mb-6">Explore Mentors</h1>

            <div className="flex items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-4 flex-1">
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input
                    placeholder="Search mentors..."
                    className="pl-10"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    data-testid="input-search-mentors"
                  />
                </div>
                
                <Select value={filterCategory} onValueChange={setFilterCategory}>
                  <SelectTrigger className="w-40" data-testid="select-category">
                    <Filter className="w-4 h-4 mr-2" />
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    {categories.map((category) => (
                      <SelectItem key={category} value={category.toLowerCase()}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-40" data-testid="select-sort">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="popular">Sort By: Popular</SelectItem>
                  <SelectItem value="rating">Sort By: Rating</SelectItem>
                  <SelectItem value="reviews">Sort By: Reviews</SelectItem>
                  <SelectItem value="name">Sort By: Name</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Recent Mentors */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-foreground mb-4">Recent Mentors</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {recentMentors.map((mentor) => (
                <div key={mentor.id} className="text-center">
                  <div className="relative mb-3">
                    <img
                      src={mentor.avatar || `https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face`}
                      alt={mentor.name}
                      className="w-20 h-20 rounded-full object-cover mx-auto mb-2"
                    />
                  </div>
                  <h3 className="font-semibold text-foreground">{mentor.name}</h3>
                  <p className="text-sm text-muted-foreground mb-2">{mentor.specialty}</p>
                  <button 
                    className={`text-sm px-4 py-1 rounded-full transition-colors ${
                      mentor.isFollowed 
                        ? "bg-green-100 text-green-700" 
                        : "bg-primary text-primary-foreground hover:bg-primary/90"
                    }`}
                    onClick={() => handleFollowToggle(mentor.id, mentor.isFollowed || false)}
                    data-testid={`button-follow-recent-${mentor.id}`}
                  >
                    {mentor.isFollowed ? "Followed" : "+ Follow"}
                  </button>
                  <div className="text-xs text-muted-foreground mt-1">
                    ★ {((mentor.rating || 0) / 10).toFixed(1)} ({mentor.reviewCount} Reviews)
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* All Mentors */}
          <div>
            <h2 className="text-xl font-semibold text-foreground mb-4">
              All Mentors ({filteredMentors.length})
            </h2>
            
            {isLoading ? (
              <div className="text-center py-8 text-muted-foreground">
                Loading mentors...
              </div>
            ) : filteredMentors.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                No mentors found matching your criteria.
              </div>
            ) : (
              <div className="space-y-4">
                {filteredMentors.map((mentor) => (
                  <MentorCard
                    key={mentor.id}
                    mentor={mentor}
                    onFollowToggle={handleFollowToggle}
                  />
                ))}
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
