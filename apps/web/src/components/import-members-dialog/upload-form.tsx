"use client";

import { Textarea } from "@repo/ui/components/textarea";
import { cn } from "@repo/ui/lib/utils";
import { Download, Upload } from "lucide-react";
import { useRef, useState } from "react";

import { downloadTemplate } from "./parse-csv";

type UploadFormProps = {
  csvText: string;
  onCsvTextChange: (text: string) => void;
  onFileRead: (text: string) => void;
};

const UploadForm = ({ csvText, onCsvTextChange, onFileRead }: UploadFormProps) => {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";

    if (!file) {
      return;
    }

    const text = await file.text();
    onFileRead(text);
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files.item(0);

    if (file === null) {
      return;
    }

    const text = await file.text();
    onFileRead(text);
  };

  return (
    <div className="flex flex-col gap-4 py-2">
      <button
        aria-label="Upload CSV file: drop a file here or click to browse"
        className={cn(
          "flex flex-col items-center justify-center gap-2 rounded-lg border border-dashed px-6 py-8 text-center transition-colors outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50",
          isDragging ? "border-foreground bg-muted" : "border-input hover:bg-muted/50",
        )}
        onClick={() => fileInputRef.current?.click()}
        onDragLeave={() => {
          setIsDragging(false);
        }}
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDrop={(e) => {
          void handleDrop(e);
        }}
        type="button"
      >
        <Upload className="size-5 text-muted-foreground" />
        <div>
          <p className="text-sm font-medium">Drop a CSV file here, or click to browse</p>
          <p className="mt-0.5 text-xs text-muted-foreground">
            Accepts .csv files and tab-separated spreadsheet pastes
          </p>
        </div>
      </button>
      <input
        accept=".csv,text/csv,text/plain"
        aria-label="CSV file"
        className="sr-only"
        onChange={(e) => {
          void handleFileUpload(e);
        }}
        ref={fileInputRef}
        tabIndex={-1}
        type="file"
      />

      <div className="flex items-center gap-3">
        <div className="h-px flex-1 bg-border" />
        <span className="text-xs text-muted-foreground">or paste below</span>
        <div className="h-px flex-1 bg-border" />
      </div>

      <Textarea
        aria-label="Paste CSV data here"
        className="resize-none"
        onChange={(e) => {
          onCsvTextChange(e.target.value);
        }}
        placeholder={`name,timezone,title,work_start,work_end\nAlice Johnson,America/New_York,Engineering Lead,9,17`}
        spellCheck={false}
        value={csvText}
      />

      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5">
        <button
          className="flex shrink-0 items-center gap-1.5 text-xs whitespace-nowrap text-muted-foreground underline-offset-2 hover:text-foreground hover:underline"
          onClick={downloadTemplate}
          type="button"
        >
          <Download className="size-3.5" />
          Download template
        </button>
        <p className="min-w-0 text-xs text-muted-foreground">
          Columns: name, timezone, title, work_start, work_end
        </p>
      </div>
    </div>
  );
};

export { UploadForm };
