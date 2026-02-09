"use client";

import { useState } from "react";
import ResumeUpload from "../components/ResumeUpload";
import { ArrowRight, Loader2, Play } from "lucide-react";
import { motion } from "framer-motion";

export default function ResumeAnalysisPage() {
    const [file, setFile] = useState<File | null>(null);
    const [jobDescription, setJobDescription] = useState("");
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [result, setResult] = useState<any>(null);

    const handleAnalyze = async () => {
        if (!file || !jobDescription) return;
        setIsAnalyzing(true);

        // Simulate API call
        setTimeout(() => {
            setIsAnalyzing(false);
            setResult({
                score: 75,
                missingSkills: ["Docker", "Kubernetes", "GraphQL"],
                strengths: ["React", "Fastify", "TypeScript"],
                suggestions: [
                    "Add metrics to your project descriptions.",
                    "Highlight your experience with scalable systems.",
                ]
            });
        }, 2000);
    };

    return (
        <div className="p-8 max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400 mb-8">
                Resume Audit
            </h1>

            <div className="grid gap-8">
                {/* Input Section */}
                <section className="space-y-6 glass-card p-6 rounded-xl">
                    <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                        <span className="flex items-center justify-center w-6 h-6 rounded-full bg-blue-500/20 text-blue-400 text-sm">1</span>
                        Upload Resume
                    </h2>
                    <ResumeUpload onUpload={setFile} />

                    <h2 className="text-xl font-semibold mb-4 mt-8 flex items-center gap-2">
                        <span className="flex items-center justify-center w-6 h-6 rounded-full bg-blue-500/20 text-blue-400 text-sm">2</span>
                        Job Description
                    </h2>
                    <textarea
                        className="w-full h-40 bg-slate-900/50 border border-slate-700 rounded-lg p-4 focus:ring-2 focus:ring-blue-500 focus:outline-none resize-none"
                        placeholder="Paste the job description here..."
                        value={jobDescription}
                        onChange={(e) => setJobDescription(e.target.value)}
                    />

                    <button
                        onClick={handleAnalyze}
                        disabled={!file || !jobDescription || isAnalyzing}
                        className={`w-full py-4 rounded-lg font-bold text-lg flex items-center justify-center gap-2 transition-all ${!file || !jobDescription
                                ? "bg-slate-700 text-slate-500 cursor-not-allowed"
                                : "bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white shadow-lg hover:shadow-blue-500/25"
                            }`}
                    >
                        {isAnalyzing ? (
                            <>
                                <Loader2 className="animate-spin" /> Analyzing...
                            </>
                        ) : (
                            <>
                                Start Gap Analysis <ArrowRight size={20} />
                            </>
                        )}
                    </button>
                </section>

                {/* Results Section */}
                {result && (
                    <motion.section
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="glass-card p-6 rounded-xl border-t-4 border-t-blue-500"
                    >
                        <div className="flex items-center justify-between mb-8">
                            <h2 className="text-2xl font-bold">Analysis Report</h2>
                            <div className="text-4xl font-black text-blue-400">{result.score}/100</div>
                        </div>

                        <div className="grid md:grid-cols-2 gap-8">
                            <div>
                                <h3 className="text-red-400 font-semibold mb-3 flex items-center gap-2">Missing Skills</h3>
                                <div className="flex flex-wrap gap-2">
                                    {result.missingSkills.map((skill: string) => (
                                        <span key={skill} className="px-3 py-1 rounded-full bg-red-500/10 text-red-400 text-sm border border-red-500/20">
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <h3 className="text-green-400 font-semibold mb-3">Matched Skills</h3>
                                <div className="flex flex-wrap gap-2">
                                    {result.strengths.map((skill: string) => (
                                        <span key={skill} className="px-3 py-1 rounded-full bg-green-500/10 text-green-400 text-sm border border-green-500/20">
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="mt-8">
                            <h3 className="text-slate-200 font-semibold mb-3">Action Plan</h3>
                            <ul className="space-y-2">
                                {result.suggestions.map((suggestion: string, i: number) => (
                                    <li key={i} className="flex items-start gap-2 text-slate-400">
                                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-500 flex-shrink-0" />
                                        {suggestion}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="mt-8 flex justify-end">
                            <button className="px-6 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg text-white font-medium transition-colors">
                                Save Report
                            </button>
                            <button className="ml-4 px-6 py-2 bg-blue-600 hover:bg-blue-500 rounded-lg text-white font-medium transition-colors flex items-center gap-2">
                                <Play size={16} fill="currentColor" /> Go to Gym
                            </button>
                        </div>
                    </motion.section>
                )}
            </div>
        </div>
    );
}
