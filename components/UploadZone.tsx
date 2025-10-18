"use client";

import { useState, useCallback } from "react";
import { DocumentTextIcon, ArrowUpTrayIcon } from "@heroicons/react/24/outline";

interface UploadZoneProps {
  onFileSelect: (file: File) => void;
  onTextPaste: (text: string) => void;
}

export function UploadZone({ onFileSelect, onTextPaste }: UploadZoneProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [mode, setMode] = useState<"upload" | "paste">("upload");
  const [pastedText, setPastedText] = useState("");

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const file = e.dataTransfer.files[0];
    if (file && (file.type === "application/pdf" || file.type === "application/vnd.openxmlformats-officedocument.wordprocessingml.document" || file.type === "text/plain")) {
      onFileSelect(file);
    }
  }, [onFileSelect]);

  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onFileSelect(file);
    }
  }, [onFileSelect]);

  const handleTextSubmit = () => {
    if (pastedText.trim()) {
      onTextPaste(pastedText);
      setPastedText("");
    }
  };

  return (
    <div className="w-full">
      <div className="flex gap-2 mb-4">
        <button
          onClick={() => setMode("upload")}
          className={`flex-1 px-4 py-2 rounded-lg font-medium transition-colors ${
            mode === "upload"
              ? "bg-blue-500 text-white"
              : "bg-gray-800 text-gray-400 hover:bg-gray-700"
          }`}
        >
          Upload File
        </button>
        <button
          onClick={() => setMode("paste")}
          className={`flex-1 px-4 py-2 rounded-lg font-medium transition-colors ${
            mode === "paste"
              ? "bg-blue-500 text-white"
              : "bg-gray-800 text-gray-400 hover:bg-gray-700"
          }`}
        >
          Paste Text
        </button>
      </div>

      {mode === "upload" ? (
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
            isDragging
              ? "border-blue-500 bg-blue-500 bg-opacity-10"
              : "border-gray-700 bg-gray-800"
          }`}
        >
          <DocumentTextIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-300 mb-2">
            Drag and drop your manuscript here
          </p>
          <p className="text-sm text-gray-500 mb-4">
            Supports .pdf, .docx, .txt files
          </p>
          <label className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 cursor-pointer transition-colors">
            <ArrowUpTrayIcon className="h-5 w-5" />
            Choose File
            <input
              type="file"
              accept=".pdf,.docx,.txt"
              onChange={handleFileInput}
              className="hidden"
            />
          </label>
        </div>
      ) : (
        <div className="bg-gray-800 rounded-lg p-4">
          <textarea
            value={pastedText}
            onChange={(e) => setPastedText(e.target.value)}
            placeholder="Paste your manuscript text here..."
            className="w-full h-64 bg-gray-900 text-white rounded-lg p-4 border border-gray-700 focus:border-blue-500 focus:outline-none resize-none"
          />
          <button
            onClick={handleTextSubmit}
            disabled={!pastedText.trim()}
            className="mt-4 w-full px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:bg-gray-700 disabled:text-gray-500 disabled:cursor-not-allowed transition-colors"
          >
            Scan Citations
          </button>
        </div>
      )}
    </div>
  );
}
