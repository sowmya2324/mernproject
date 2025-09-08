import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Search, Send } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { insertMessageSchema, type InsertMessage, type Message } from "@shared/schema";

interface ConversationUser {
  id: string;
  name: string;
  avatar: string;
  isOnline: boolean;
  lastMessage?: string;
  lastMessageTime?: Date;
  unreadCount?: number;
}

export default function Messages() {
  const [selectedUserId, setSelectedUserId] = useState<string | null>("user-1");
  const [newMessage, setNewMessage] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const { user } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Mock conversation users - in a real app, this would come from an API
  const conversationUsers: ConversationUser[] = [
    {
      id: "user-1",
      name: "Angelie Crison",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=150&h=150&fit=crop&crop=face",
      isOnline: true,
      lastMessage: "Thank you very much. I'm glad.",
      lastMessageTime: new Date(Date.now() - 60000), // 1 minute ago
      unreadCount: 0,
    },
    {
      id: "user-2",
      name: "Jakob Saris",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      isOnline: false,
      lastMessage: "You: Sure! let me tell you about w...",
      lastMessageTime: new Date(Date.now() - 2 * 60000), // 2 minutes ago
      unreadCount: 0,
    },
    {
      id: "user-3",
      name: "Emery Korsgard",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      isOnline: false,
      lastMessage: "Thank You are very helpful..",
      lastMessageTime: new Date(Date.now() - 3 * 60000), // 3 minutes ago
      unreadCount: 0,
    },
    {
      id: "user-4",
      name: "Jeremy Zucker",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      isOnline: false,
      lastMessage: "You: Sure! let me teach you about..",
      lastMessageTime: new Date(Date.now() - 4 * 60000), // 4 minutes ago
      unreadCount: 0,
    },
    {
      id: "user-5",
      name: "Nadia Lauren",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face",
      isOnline: false,
      lastMessage: "Is there anything I can help? Just..",
      lastMessageTime: new Date(Date.now() - 5 * 60000), // 5 minutes ago
      unreadCount: 0,
    },
  ];

  // Mock messages for the selected conversation
  const mockMessages = selectedUserId === "user-1" ? [
    {
      id: "msg-1",
      senderId: "user-1",
      receiverId: user?.id || "",
      content: "Morning Angelie, I have a question about My Task",
      isRead: true,
      createdAt: new Date(Date.now() - 10 * 60000),
    },
    {
      id: "msg-2",
      senderId: user?.id || "",
      receiverId: "user-1", 
      content: "Yes sure, Any problem with your assignment?",
      isRead: true,
      createdAt: new Date(Date.now() - 8 * 60000),
    },
    {
      id: "msg-3",
      senderId: "user-1",
      receiverId: user?.id || "",
      content: "Thank you very much. I'm glad.",
      isRead: true,
      createdAt: new Date(Date.now() - 60000),
    },
  ] : [];

  const { data: messages = mockMessages, isLoading } = useQuery<Message[]>({
    queryKey: ["/api/messages", selectedUserId],
    enabled: !!selectedUserId,
  });

  const sendMessageMutation = useMutation({
    mutationFn: (data: InsertMessage) => apiRequest("POST", "/api/messages", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/messages"] });
      setNewMessage("");
      toast({
        title: "Success",
        description: "Message sent successfully!",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to send message",
        variant: "destructive",
      });
    },
  });

  const handleSendMessage = () => {
    if (!newMessage.trim() || !selectedUserId) return;
    
    sendMessageMutation.mutate({
      senderId: user?.id || "",
      receiverId: selectedUserId,
      content: newMessage,
    });
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const selectedUser = conversationUsers.find(u => u.id === selectedUserId);
  
  const filteredUsers = conversationUsers.filter(user =>
    user.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      
      <div className="flex-1 flex flex-col min-h-screen">
        <Header />
        
        <div className="flex-1 flex">
          {/* Conversations List */}
          <div className="w-80 border-r border-border bg-card">
            <div className="p-4 border-b border-border">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  placeholder="Search Name"
                  className="pl-10"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  data-testid="input-search-conversations"
                />
              </div>
            </div>
            
            <ScrollArea className="flex-1">
              <div className="p-2">
                {filteredUsers.map((conversationUser) => (
                  <div
                    key={conversationUser.id}
                    className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-colors hover:bg-muted ${
                      selectedUserId === conversationUser.id ? "bg-muted" : ""
                    }`}
                    onClick={() => setSelectedUserId(conversationUser.id)}
                    data-testid={`conversation-${conversationUser.id}`}
                  >
                    <div className="relative">
                      <img
                        src={conversationUser.avatar}
                        alt={conversationUser.name}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                      {conversationUser.isOnline && (
                        <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white"></div>
                      )}
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h4 className="font-medium text-foreground truncate">
                          {conversationUser.name}
                        </h4>
                        <span className="text-xs text-muted-foreground">
                          {conversationUser.lastMessageTime?.toLocaleTimeString('en-US', { 
                            hour: '2-digit', 
                            minute: '2-digit' 
                          })}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground truncate">
                        {conversationUser.lastMessage}
                      </p>
                    </div>
                    
                    {conversationUser.unreadCount && conversationUser.unreadCount > 0 && (
                      <Badge className="bg-primary text-primary-foreground text-xs">
                        {conversationUser.unreadCount}
                      </Badge>
                    )}
                  </div>
                ))}
              </div>
            </ScrollArea>
          </div>

          {/* Chat Area */}
          <div className="flex-1 flex flex-col">
            {selectedUser ? (
              <>
                {/* Chat Header */}
                <div className="p-4 border-b border-border bg-card">
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <img
                        src={selectedUser.avatar}
                        alt={selectedUser.name}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                      {selectedUser.isOnline && (
                        <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                      )}
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">{selectedUser.name}</h3>
                      <p className="text-sm text-muted-foreground">
                        {selectedUser.isOnline ? "Online" : "Offline"}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Messages */}
                <ScrollArea className="flex-1 p-4">
                  <div className="space-y-4">
                    <div className="text-center">
                      <span className="text-sm text-muted-foreground bg-muted px-3 py-1 rounded-full">
                        Today
                      </span>
                    </div>
                    
                    {messages.map((message) => {
                      const isOwn = message.senderId === user?.id;
                      return (
                        <div
                          key={message.id}
                          className={`flex ${isOwn ? "justify-end" : "justify-start"}`}
                        >
                          <div
                            className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                              isOwn
                                ? "bg-primary text-primary-foreground"
                                : "bg-muted text-foreground"
                            }`}
                            data-testid={`message-${message.id}`}
                          >
                            <p className="text-sm">{message.content}</p>
                            <p className={`text-xs mt-1 ${
                              isOwn ? "text-primary-foreground/80" : "text-muted-foreground"
                            }`}>
                              {message.createdAt?.toLocaleTimeString('en-US', { 
                                hour: '2-digit', 
                                minute: '2-digit' 
                              })}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </ScrollArea>

                {/* Message Input */}
                <div className="p-4 border-t border-border bg-card">
                  <div className="flex items-center gap-2">
                    <Input
                      placeholder="Type a message..."
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      onKeyPress={handleKeyPress}
                      className="flex-1"
                      data-testid="input-new-message"
                    />
                    <Button
                      onClick={handleSendMessage}
                      disabled={!newMessage.trim() || sendMessageMutation.isPending}
                      size="icon"
                      data-testid="button-send-message"
                    >
                      <Send className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center">
                <div className="text-center text-muted-foreground">
                  <h3 className="text-lg font-semibold mb-2">Select a conversation</h3>
                  <p>Choose a conversation from the list to start messaging</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
