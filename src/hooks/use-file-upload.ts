import * as React from 'react';

export interface FileWithPreview {
  id: string;
  file: File;
  preview?: string;
}

export function formatBytes(bytes: number, decimals = 2): string {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(dm))} ${sizes[i]}`;
}

export function useFileUpload(options: {
  maxFiles?: number;
  maxSize?: number;
  accept?: string;
  multiple?: boolean;
} = {}) {
  const [files, setFiles] = React.useState<FileWithPreview[]>([]);
  const [isDragging, setIsDragging] = React.useState(false);
  const [errors, setErrors] = React.useState<string[]>([]);
  const inputRef = React.useRef<HTMLInputElement | null>(null);

  const addFiles = React.useCallback((list: FileList | File[]) => {
    const arr = Array.from(list);
    const mapped = arr.slice(0, options.maxFiles || 5).map((file, i) => ({
      id: `${file.name}-${Date.now()}-${i}`,
      file,
      preview: file.type.startsWith('image/') ? URL.createObjectURL(file) : undefined,
    }));
    setFiles(mapped);
    setErrors([]);
  }, [options.maxFiles]);

  const removeFile = React.useCallback((id: string) => {
    setFiles((prev) => prev.filter((f) => f.id !== id));
  }, []);

  const clearFiles = React.useCallback(() => setFiles([]), []);
  const openFileDialog = React.useCallback(() => inputRef.current?.click(), []);

  const handleDragEnter = (e: React.DragEvent) => { e.preventDefault(); setIsDragging(true); };
  const handleDragLeave = (e: React.DragEvent) => { e.preventDefault(); setIsDragging(false); };
  const handleDragOver = (e: React.DragEvent) => { e.preventDefault(); };
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer?.files?.length) addFiles(e.dataTransfer.files);
  };
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.length) addFiles(e.target.files);
  };

  const getInputProps = () => ({
    ref: inputRef,
    type: 'file' as const,
    accept: options.accept,
    multiple: options.multiple,
    onChange: handleFileChange,
    className: 'sr-only',
  });

  return [
    { files, isDragging, errors },
    {
      addFiles,
      removeFile,
      clearFiles,
      openFileDialog,
      handleDragEnter,
      handleDragLeave,
      handleDragOver,
      handleDrop,
      getInputProps,
    },
  ] as const;
}

export default useFileUpload;
