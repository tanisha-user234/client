"use client";

import Link from "next/link";
import {
  FileText,
  Dumbbell,
  Code,
  Users,
  BrainCircuit,
  ArrowRight
} from "lucide-react";
import { motion } from "framer-motion";

const modules = [
  {
    title: "Resume Audit",
    description: "AI-powered gap analysis against your target job description.",
    icon: FileText,
    href: "/analysis",
    color: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  },
  {
    title: "Practice Gym",
    description: "Train with role-specific questions and coding challenges.",
    icon: Dumbbell,
    href: "/gym",
    color: "bg-purple-500/10 text-purple-400 border-purple-500/20",
  },
  {
    title: "Technical Round",
    description: "Deep dive into your stack (React, Node, etc.).",
    icon: Code,
    href: "/gym/technical",
    color: "bg-green-500/10 text-green-400 border-green-500/20",
  },
  {
    title: "Behavioral",
    description: "Prepare for HR rounds with AI feedback.",
    icon: Users,
    href: "/gym/behavioral",
    color: "bg-orange-500/10 text-orange-400 border-orange-500/20",
  },
];

export default function Dashboard() {
  return (
    <div className="p-8 max-w-7xl mx-auto">
      <header className="mb-12">
        <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">
          AI Interview Coach
        </h1>
        <p className="text-muted-foreground mt-2 text-lg">
          Your personalized path to cracking the interview.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {modules.map((module, index) => (
          <Link href={module.href} key={index}>
            <motion.div
              whileHover={{ scale: 1.02 }}
              className={`p-6 rounded-xl border ${module.color} backdrop-blur-sm transition-all h-full glass-card hover:bg-slate-800/50 cursor-pointer`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`p-3 rounded-lg ${module.color.split(" ")[0]} ${module.color.split(" ")[1]}`}>
                  <module.icon size={24} />
                </div>
                <ArrowRight className="text-muted-foreground/50" size={20} />
              </div>
              <h3 className="text-xl font-semibold mb-2">{module.title}</h3>
              <p className="text-muted-foreground">{module.description}</p>
            </motion.div>
          </Link>
        ))}
      </div>
    </div>
  );
}
