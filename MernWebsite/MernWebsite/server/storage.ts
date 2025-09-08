import { type User, type InsertUser, type Task, type InsertTask, type Mentor, type InsertMentor, type Message, type InsertMessage } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, user: Partial<User>): Promise<User | undefined>;

  // Task methods
  getTasks(): Promise<Task[]>;
  getTask(id: string): Promise<Task | undefined>;
  getTasksByUserId(userId: string): Promise<Task[]>;
  createTask(task: InsertTask): Promise<Task>;
  updateTask(id: string, task: Partial<Task>): Promise<Task | undefined>;
  deleteTask(id: string): Promise<boolean>;

  // Mentor methods
  getMentors(): Promise<Mentor[]>;
  getMentor(id: string): Promise<Mentor | undefined>;
  createMentor(mentor: InsertMentor): Promise<Mentor>;
  updateMentor(id: string, mentor: Partial<Mentor>): Promise<Mentor | undefined>;

  // Message methods
  getMessages(userId: string): Promise<Message[]>;
  getConversation(userId1: string, userId2: string): Promise<Message[]>;
  createMessage(message: InsertMessage): Promise<Message>;
  markMessageAsRead(id: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private tasks: Map<string, Task>;
  private mentors: Map<string, Mentor>;
  private messages: Map<string, Message>;

  constructor() {
    this.users = new Map();
    this.tasks = new Map();
    this.mentors = new Map();
    this.messages = new Map();
    this.seedData();
  }

  private seedData() {
    // Create demo user
    const demoUser: User = {
      id: "demo-user",
      username: "dennis.nzioki",
      email: "dennis@example.com",
      password: "$2a$10$YourHashedPasswordHere", // In real app, this would be hashed
      fullName: "Dennis Nzioki",
      role: "Project Manager",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      createdAt: new Date(),
    };
    this.users.set(demoUser.id, demoUser);

    // Create sample tasks
    const sampleTasks: Task[] = [
      {
        id: "task-1",
        title: "Creating Awesome Mobile Apps",
        description: "Design and develop a mobile application with modern UI/UX",
        status: "in_progress",
        priority: "high",
        category: "UI/UX Designer",
        progress: 90,
        dueDate: new Date(Date.now() + 24 * 60 * 60 * 1000), // Tomorrow
        timeSpent: 60,
        estimatedTime: 600,
        assignedTo: demoUser.id,
        createdBy: demoUser.id,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: "task-2",
        title: "Creating Mobile App Design",
        description: "Create wireframes and mockups for mobile app",
        status: "in_progress",
        priority: "high",
        category: "UI UX Design",
        progress: 75,
        dueDate: new Date(Date.now() + 93 * 24 * 60 * 60 * 1000),
        timeSpent: 140,
        estimatedTime: 600,
        assignedTo: demoUser.id,
        createdBy: demoUser.id,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: "task-3",
        title: "Creating Perfect Website",
        description: "Develop responsive website with modern design",
        status: "in_progress",
        priority: "medium",
        category: "Web Developer",
        progress: 85,
        dueDate: new Date(Date.now() + 94 * 24 * 60 * 60 * 1000),
        timeSpent: 140,
        estimatedTime: 600,
        assignedTo: demoUser.id,
        createdBy: demoUser.id,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ];

    sampleTasks.forEach(task => this.tasks.set(task.id, task));

    // Create sample mentors
    const sampleMentors: Mentor[] = [
      {
        id: "mentor-1",
        name: "Curious George",
        specialty: "UI UX Design",
        avatar: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=150&h=150&fit=crop&crop=face",
        rating: 47, // 4.7
        reviewCount: 750,
        isFollowed: false,
        bio: "Experienced UI/UX designer with 10+ years in the industry",
        createdAt: new Date(),
      },
      {
        id: "mentor-2",
        name: "Abraham Lincoln",
        specialty: "3D Design",
        avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&h=150&fit=crop&crop=face",
        rating: 49, // 4.9
        reviewCount: 510,
        isFollowed: true,
        bio: "3D design expert specializing in architectural visualization",
        createdAt: new Date(),
      },
      {
        id: "mentor-3",
        name: "Jessica Jane",
        specialty: "Web Developer",
        avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=150&h=150&fit=crop&crop=face",
        rating: 47, // 4.7
        reviewCount: 750,
        isFollowed: false,
        bio: "Full-stack developer with expertise in modern web technologies",
        createdAt: new Date(),
      },
      {
        id: "mentor-4",
        name: "David Chen",
        specialty: "Frontend Developer",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
        rating: 48, // 4.8
        reviewCount: 640,
        isFollowed: false,
        bio: "Frontend specialist focusing on React and modern JavaScript",
        createdAt: new Date(),
      },
    ];

    sampleMentors.forEach(mentor => this.mentors.set(mentor.id, mentor));
  }

  // User methods
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.email === email);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      ...insertUser,
      role: insertUser.role ?? "user",
      avatar: insertUser.avatar ?? null,
      id, 
      createdAt: new Date() 
    };
    this.users.set(id, user);
    return user;
  }

  async updateUser(id: string, userData: Partial<User>): Promise<User | undefined> {
    const user = this.users.get(id);
    if (!user) return undefined;
    
    const updatedUser = { ...user, ...userData };
    this.users.set(id, updatedUser);
    return updatedUser;
  }

  // Task methods
  async getTasks(): Promise<Task[]> {
    return Array.from(this.tasks.values());
  }

  async getTask(id: string): Promise<Task | undefined> {
    return this.tasks.get(id);
  }

  async getTasksByUserId(userId: string): Promise<Task[]> {
    return Array.from(this.tasks.values()).filter(
      task => task.assignedTo === userId || task.createdBy === userId
    );
  }

  async createTask(insertTask: InsertTask): Promise<Task> {
    const id = randomUUID();
    const task: Task = { 
      ...insertTask,
      status: insertTask.status ?? "todo",
      description: insertTask.description ?? null,
      progress: insertTask.progress ?? 0,
      dueDate: insertTask.dueDate ?? null,
      timeSpent: insertTask.timeSpent ?? 0,
      estimatedTime: insertTask.estimatedTime ?? null,
      assignedTo: insertTask.assignedTo ?? null,
      id, 
      createdAt: new Date(),
      updatedAt: new Date()
    };
    this.tasks.set(id, task);
    return task;
  }

  async updateTask(id: string, taskData: Partial<Task>): Promise<Task | undefined> {
    const task = this.tasks.get(id);
    if (!task) return undefined;
    
    const updatedTask = { 
      ...task, 
      ...taskData, 
      updatedAt: new Date() 
    };
    this.tasks.set(id, updatedTask);
    return updatedTask;
  }

  async deleteTask(id: string): Promise<boolean> {
    return this.tasks.delete(id);
  }

  // Mentor methods
  async getMentors(): Promise<Mentor[]> {
    return Array.from(this.mentors.values());
  }

  async getMentor(id: string): Promise<Mentor | undefined> {
    return this.mentors.get(id);
  }

  async createMentor(insertMentor: InsertMentor): Promise<Mentor> {
    const id = randomUUID();
    const mentor: Mentor = { 
      ...insertMentor,
      avatar: insertMentor.avatar ?? null,
      rating: insertMentor.rating ?? null,
      reviewCount: insertMentor.reviewCount ?? 0,
      isFollowed: insertMentor.isFollowed ?? false,
      bio: insertMentor.bio ?? null,
      id, 
      createdAt: new Date() 
    };
    this.mentors.set(id, mentor);
    return mentor;
  }

  async updateMentor(id: string, mentorData: Partial<Mentor>): Promise<Mentor | undefined> {
    const mentor = this.mentors.get(id);
    if (!mentor) return undefined;
    
    const updatedMentor = { ...mentor, ...mentorData };
    this.mentors.set(id, updatedMentor);
    return updatedMentor;
  }

  // Message methods
  async getMessages(userId: string): Promise<Message[]> {
    return Array.from(this.messages.values()).filter(
      message => message.senderId === userId || message.receiverId === userId
    );
  }

  async getConversation(userId1: string, userId2: string): Promise<Message[]> {
    return Array.from(this.messages.values()).filter(
      message => 
        (message.senderId === userId1 && message.receiverId === userId2) ||
        (message.senderId === userId2 && message.receiverId === userId1)
    ).sort((a, b) => a.createdAt!.getTime() - b.createdAt!.getTime());
  }

  async createMessage(insertMessage: InsertMessage): Promise<Message> {
    const id = randomUUID();
    const message: Message = { 
      ...insertMessage,
      isRead: insertMessage.isRead ?? false,
      id, 
      createdAt: new Date() 
    };
    this.messages.set(id, message);
    return message;
  }

  async markMessageAsRead(id: string): Promise<boolean> {
    const message = this.messages.get(id);
    if (!message) return false;
    
    message.isRead = true;
    this.messages.set(id, message);
    return true;
  }
}

export const storage = new MemStorage();
