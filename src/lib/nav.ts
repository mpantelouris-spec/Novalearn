import type { LucideIcon } from "lucide-react";
import {
  Award,
  Bell,
  BookMarked,
  BookOpen,
  Bot,
  Brain,
  Gamepad2,
  GraduationCap,
  LayoutDashboard,
  MessageSquare,
  School,
  Settings,
  Sparkles,
  Trophy,
  Users,
} from "lucide-react";

export type NavItem = {
  href: string;
  label: string;
  icon?: LucideIcon;
  children?: { href: string; label: string }[];
};

export const primaryNav: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/curriculum", label: "Curriculum" },
  { href: "/learn", label: "Learn", icon: BookMarked },
  { href: "/subjects", label: "AI & Digital Intelligence" },
  {
    href: "/year/1",
    label: "Year Groups",
    children: [1, 2, 3, 4, 5, 6].map((y) => ({ href: `/year/${y}`, label: `Year ${y}` })),
  },
  { href: "/coding", label: "Coding Hub", icon: Bot },
  { href: "/games", label: "Game World", icon: Gamepad2 },
  { href: "/ai-tutor", label: "AI Tutor", icon: Sparkles },
  { href: "/quiz-arena", label: "Quiz Arena", icon: Trophy },
  { href: "/pricing", label: "Pricing" },
];

export const hubNav: NavItem[] = [
  { href: "/homework", label: "Homework Portal", icon: BookOpen },
  { href: "/lesson-viewer", label: "Lesson viewer", icon: BookOpen },
  { href: "/portfolio", label: "Portfolio", icon: GraduationCap },
  { href: "/achievements", label: "Achievements", icon: Award },
  { href: "/leaderboards", label: "Leaderboards", icon: Trophy },
  { href: "/certificates", label: "Certificates", icon: Award },
  { href: "/ai/study-planner", label: "AI Study Planner", icon: Brain },
  { href: "/ai/homework-helper", label: "AI Homework Helper", icon: Sparkles },
  { href: "/ai/story-generator", label: "AI Story Generator", icon: Bot },
  { href: "/school", label: "School Management", icon: School },
  { href: "/messages", label: "Messages", icon: MessageSquare },
  { href: "/notifications", label: "Notifications", icon: Bell },
];

export const accountNav: NavItem[] = [
  { href: "/dashboard/student", label: "Student", icon: LayoutDashboard },
  { href: "/dashboard/teacher", label: "Teacher (all lessons)", icon: Users },
  { href: "/dashboard/parent", label: "Parent", icon: Users },
  { href: "/dashboard/admin", label: "Admin", icon: Settings },
  { href: "/login", label: "Login" },
  { href: "/register", label: "Register" },
  { href: "/settings", label: "Settings", icon: Settings },
  { href: "/settings/accessibility", label: "Accessibility" },
];
