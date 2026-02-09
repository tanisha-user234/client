"use client";

import { useState, useCallback } from "react";
import { Upload, FileText, X, CheckCircle } from "lucide-react";
import { useDropzone } from "react-dropzone"; // Need to install react-dropzone or just use standard input
// usage of react-dropzone requires installation. I will use standard input for now to avoid dependency hell if install fails.

export default function ResumeUpload({ onUpload }: { onUpload: (file: File) => void }) {
    const [file, setFile] = useState<File | null>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const selectedutils = e.target.files[0];
            setFile(selectedutils);
            onUpload(selectedutils);
        }
    };

    const removeFile = () => {
        setFile(null);
    };

    return (
        <div className="w-full">
            {!file ? (
                <label className="flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-lg cursor-pointer hover:bg-slate-800/50 border-slate-600 hover:border-blue-500 transition-all">
                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                        <Upload className="w-10 h-10 mb-3 text-slate-400" />
                        <p className="mb-2 text-sm text-slate-400">
                            <span className="font-semibold">Click to upload</span> or drag and drop
                        </p>
                        <p className="text-xs text-slate-500">PDF (MAX. 5MB)</p>
                    </div>
                    <input
                        type="file"
                        className="hidden"
                        accept=".pdf"
                        onChange={handleFileChange}
                    />
                </label>
            ) : (
                <div className="flex items-center justify-between p-4 border rounded-lg bg-slate-800/50 border-slate-700">
                    <div className="flex items-center space-x-4">
                        <div className="p-2 bg-blue-500/20 rounded-lg">
                            <FileText className="text-blue-400" size={24} />
                        </div>
                        <div>
                            <p className="font-medium text-slate-200">{file.name}</p>
                            <p className="text-xs text-slate-400">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                        </div>
                    </div>
                    <button
                        onClick={removeFile}
                        className="p-1 hover:bg-slate-700 rounded-full transition-colors"
                    >
                        <X size={20} className="text-slate-400" />
                    </button>
                </div>
            )}
        </div>
    );
}
