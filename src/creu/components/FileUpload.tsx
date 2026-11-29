// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import { forwardRef, useRef, useState } from 'react';
import type { DragEvent, HTMLAttributes, KeyboardEvent as ReactKeyboardEvent, ReactNode } from 'react';
import { IconFile, IconUpload, IconX } from './icons';
import './FileUpload.css';

export interface FileUploadProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange' | 'defaultValue'> {
  /** Allows picking several files at once. */
  multiple?: boolean;
  /** File type filter, e.g. "image/*" or ".pdf,.docx". */
  accept?: string;
  /** Files — controlled mode. */
  value?: File[];
  /** Initial files — uncontrolled mode. */
  defaultValue?: File[];
  /** Called on every list change (drag & drop, picking, removal). */
  onValueChange?: (files: File[]) => void;
  /** Disables the dropzone. */
  disabled?: boolean;
  /** Text inside the dropzone. */
  label?: ReactNode;
}

const crossIcon = <IconX size={12} />;

export const formatFileSize = (bytes: number) => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};

/** File Upload — a dropzone with a dotted border: dragging over
 *  floods it with soft green, clicking presses it in (inset). Below sits a list
 *  of files with remove buttons. */
export const FileUpload = forwardRef<HTMLDivElement, FileUploadProps>(function FileUpload(
  { multiple, accept, value, defaultValue = [], onValueChange, disabled, label = 'Drop files here or click to browse', className, ...rest },
  ref,
) {
  const [internalFiles, setInternalFiles] = useState<File[]>(defaultValue);
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const files = value !== undefined ? value : internalFiles;

  const commit = (next: File[]) => {
    if (value === undefined) setInternalFiles(next);
    onValueChange?.(next);
  };

  const addFiles = (incoming: FileList | null) => {
    if (!incoming || incoming.length === 0) return;
    const selected = Array.from(incoming);
    commit(multiple ? [...files, ...selected] : [selected[0]]);
    if (inputRef.current) inputRef.current.value = '';
  };

  const removeOne = (target: File) => {
    commit(files.filter((file) => file !== target));
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setDragging(false);
    if (disabled) return;
    addFiles(event.dataTransfer.files);
  };

  const handleKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (disabled) return;
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      inputRef.current?.click();
    }
  };

  const classes = ['creu-file-upload'];
  if (className) classes.push(className);

  return (
    <div ref={ref} className={classes.join(' ')} data-disabled={disabled || undefined} {...rest}>
      <div
        role="button"
        tabIndex={disabled ? -1 : 0}
        className={[
          'creu-file-upload__dropzone',
          dragging ? 'creu-file-upload__dropzone--dragging' : '',
        ].filter(Boolean).join(' ')}
        aria-label={typeof label === 'string' ? label : 'Upload files'}
        onClick={() => !disabled && inputRef.current?.click()}
        onKeyDown={handleKeyDown}
        onDragOver={(event) => {
          event.preventDefault();
          if (!disabled) setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
      >
        <IconUpload size={16} className="creu-file-upload__icon" />
        <span className="creu-file-upload__label">{label}</span>
        <input
          ref={inputRef}
          type="file"
          hidden
          multiple={multiple}
          accept={accept}
          disabled={disabled}
          onChange={(event) => addFiles(event.target.files)}
        />
      </div>

      {files.length > 0 ? (
        <ul className="creu-file-upload__list">
          {files.map((file, index) => (
            <li key={`${file.name}-${index}`} className="creu-file-upload__item">
              <span className="creu-file-upload__doc" aria-hidden="true"><IconFile size={16} /></span>
              <span className="creu-file-upload__name" title={file.name}>{file.name}</span>
              <span className="creu-file-upload__size">{formatFileSize(file.size)}</span>
              <button
                type="button"
                className="creu-file-upload__remove"
                aria-label={`Remove ${file.name}`}
                disabled={disabled}
                onClick={() => removeOne(file)}
              >
                {crossIcon}
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
});
