"use client";

import { useState, useCallback, useRef } from "react";
import { MAX_FILE_SIZE } from "@/lib/constants";

interface FileItem {
  id: string;
  file: File;
  status: "pending" | "converting" | "done" | "error";
  progress: number;
  result?: Blob;
  resultUrl?: string;
  error?: string;
  resultFilename?: string;
}

interface ConverterWidgetProps {
  format: string;
  formatName: string;
}

export default function ConverterWidget({ format, formatName }: ConverterWidgetProps) {
  const [files, setFiles] = useState<FileItem[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [quality, setQuality] = useState(92);
  const [showSettings, setShowSettings] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const hasQualitySetting = ["jpg", "webp"].includes(format);

  const addFiles = useCallback((newFiles: FileList | File[]) => {
    const items: FileItem[] = Array.from(newFiles)
      .filter((f) => {
        const ext = f.name.toLowerCase();
        return ext.endsWith(".heic") || ext.endsWith(".heif");
      })
      .filter((f) => f.size <= MAX_FILE_SIZE)
      .map((f) => ({
        id: crypto.randomUUID(),
        file: f,
        status: "pending" as const,
        progress: 0,
      }));

    if (items.length === 0) {
      alert("Please select valid HEIC or HEIF files (max 50MB each).");
      return;
    }

    setFiles((prev) => [...prev, ...items]);
  }, []);

  const removeFile = (id: string) => {
    setFiles((prev) => {
      const item = prev.find((f) => f.id === id);
      if (item?.resultUrl) URL.revokeObjectURL(item.resultUrl);
      return prev.filter((f) => f.id !== id);
    });
  };

  const convertAll = async () => {
    const pending = files.filter((f) => f.status === "pending" || f.status === "error");
    if (pending.length === 0) return;

    for (const item of pending) {
      setFiles((prev) =>
        prev.map((f) => (f.id === item.id ? { ...f, status: "converting", progress: 30 } : f))
      );

      try {
        const formData = new FormData();
        formData.append("file", item.file);
        formData.append("format", format);
        if (hasQualitySetting) {
          formData.append("quality", String(quality));
        }

        const res = await fetch("/api/convert", {
          method: "POST",
          body: formData,
        });

        setFiles((prev) =>
          prev.map((f) => (f.id === item.id ? { ...f, progress: 70 } : f))
        );

        if (!res.ok) {
          const err = await res.json().catch(() => ({ error: "Conversion failed" }));
          throw new Error(err.error || "Conversion failed");
        }

        const blob = await res.blob();
        const resultUrl = URL.createObjectURL(blob);
        const baseName = item.file.name.replace(/\.(heic|heif)$/i, "");
        const resultFilename = `${baseName}.${format}`;

        setFiles((prev) =>
          prev.map((f) =>
            f.id === item.id
              ? { ...f, status: "done", progress: 100, result: blob, resultUrl, resultFilename }
              : f
          )
        );
      } catch (e: any) {
        setFiles((prev) =>
          prev.map((f) =>
            f.id === item.id ? { ...f, status: "error", progress: 0, error: e.message } : f
          )
        );
      }
    }
  };

  const downloadFile = (item: FileItem) => {
    if (!item.resultUrl || !item.resultFilename) return;
    const a = document.createElement("a");
    a.href = item.resultUrl;
    a.download = item.resultFilename;
    a.click();
  };

  const downloadAllAsZip = async () => {
    const doneFiles = files.filter((f) => f.status === "done" && f.result);
    if (doneFiles.length === 0) return;

    const JSZip = (await import("jszip")).default;
    const zip = new JSZip();

    for (const item of doneFiles) {
      if (item.result && item.resultFilename) {
        zip.file(item.resultFilename, item.result);
      }
    }

    const content = await zip.generateAsync({ type: "blob" });
    const url = URL.createObjectURL(content);
    const a = document.createElement("a");
    a.href = url;
    a.download = `heic-to-${format}-converted.zip`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const reset = () => {
    files.forEach((f) => {
      if (f.resultUrl) URL.revokeObjectURL(f.resultUrl);
    });
    setFiles([]);
  };

  const doneCount = files.filter((f) => f.status === "done").length;
  const isConverting = files.some((f) => f.status === "converting");

  // Drag handlers
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };
  const handleDragLeave = () => setIsDragging(false);
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files.length) addFiles(e.dataTransfer.files);
  };

  // Empty state
  if (files.length === 0) {
    return (
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`flex min-h-[280px] cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed p-8 transition-all ${
          isDragging
            ? "border-[var(--color-primary)] bg-[var(--color-primary)]/5"
            : "border-[var(--widget-border)] hover:border-[var(--color-primary)]/50"
        }`}
        onClick={() => inputRef.current?.click()}
      >
        <svg className="mb-4 h-12 w-12 text-[var(--muted)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
        </svg>
        <p className="mb-1 text-lg font-medium">Drag & drop HEIC files here</p>
        <p className="mb-4 text-sm text-[var(--muted)]">or</p>
        <button className="rounded-lg bg-[var(--color-primary)] px-6 py-2.5 text-sm font-medium text-white hover:bg-[var(--color-primary-hover)] transition-colors">
          Browse Files
        </button>
        <p className="mt-3 text-xs text-[var(--muted)]">Accepts .heic and .heif files (max 50MB each)</p>
        <input
          ref={inputRef}
          type="file"
          accept=".heic,.heif"
          multiple
          className="hidden"
          onChange={(e) => e.target.files && addFiles(e.target.files)}
        />
      </div>
    );
  }

  // Files loaded / converting / done
  return (
    <div className="rounded-2xl border border-[var(--widget-border)] bg-[var(--widget-bg)] p-6">
      {/* File list */}
      <div className="space-y-3 mb-4">
        {files.map((item) => (
          <div
            key={item.id}
            className="flex items-center gap-3 rounded-lg border border-[var(--card-border)] bg-[var(--card-bg)] p-3"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--color-primary)]/10 text-[var(--color-primary)]">
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <div className="flex-1 min-w-0">
              <p className="truncate text-sm font-medium">{item.file.name}</p>
              <p className="text-xs text-[var(--muted)]">
                {(item.file.size / 1024 / 1024).toFixed(1)} MB
                {item.status === "converting" && " — Converting..."}
                {item.status === "done" && " — Done"}
                {item.status === "error" && ` — ${item.error}`}
              </p>
              {item.status === "converting" && (
                <div className="mt-1 h-1.5 w-full rounded-full bg-[var(--card-border)]">
                  <div
                    className="h-1.5 rounded-full bg-[var(--color-primary)] transition-all duration-500"
                    style={{ width: `${item.progress}%` }}
                  />
                </div>
              )}
            </div>
            <div className="flex items-center gap-2">
              {item.status === "done" && (
                <button
                  onClick={() => downloadFile(item)}
                  className="rounded-lg bg-green-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-green-700 transition-colors"
                >
                  Download
                </button>
              )}
              {item.status === "error" && (
                <span className="text-xs text-red-500">Failed</span>
              )}
              <button
                onClick={() => removeFile(item.id)}
                className="p-1 text-[var(--muted)] hover:text-red-500 transition-colors"
                aria-label="Remove file"
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Settings */}
      {hasQualitySetting && (
        <div className="mb-4">
          <button
            onClick={() => setShowSettings(!showSettings)}
            className="flex items-center gap-1 text-sm font-medium text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
          >
            <svg className={`h-4 w-4 transition-transform ${showSettings ? "rotate-90" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            Settings
          </button>
          {showSettings && (
            <div className="mt-3 rounded-lg border border-[var(--card-border)] bg-[var(--card-bg)] p-4">
              <label className="flex items-center justify-between text-sm">
                <span>Quality: {quality}%</span>
              </label>
              <input
                type="range"
                min="10"
                max="100"
                value={quality}
                onChange={(e) => setQuality(Number(e.target.value))}
                className="mt-2 w-full accent-[var(--color-primary)]"
              />
            </div>
          )}
        </div>
      )}

      {/* Action buttons */}
      <div className="flex flex-wrap items-center gap-3">
        <button
          onClick={convertAll}
          disabled={isConverting || files.every((f) => f.status === "done")}
          className="rounded-lg bg-[var(--color-primary)] px-6 py-2.5 text-sm font-medium text-white hover:bg-[var(--color-primary-hover)] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {isConverting ? "Converting..." : `Convert to ${formatName}`}
        </button>

        {doneCount > 1 && (
          <button
            onClick={downloadAllAsZip}
            className="rounded-lg bg-[var(--color-accent)] px-5 py-2.5 text-sm font-medium text-white hover:bg-[var(--color-accent-hover)] transition-colors"
          >
            Download All as ZIP
          </button>
        )}

        <button
          onClick={() => inputRef.current?.click()}
          className="rounded-lg border border-[var(--card-border)] px-4 py-2.5 text-sm font-medium text-[var(--muted)] hover:border-[var(--color-primary)] hover:text-[var(--foreground)] transition-colors"
        >
          + Add More
        </button>

        {doneCount > 0 && (
          <button
            onClick={reset}
            className="ml-auto text-sm text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
          >
            Convert more files
          </button>
        )}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept=".heic,.heif"
        multiple
        className="hidden"
        onChange={(e) => e.target.files && addFiles(e.target.files)}
      />
    </div>
  );
}
