"use client";

import { CommonUploadStyled } from "@/styles/StyledComponents/CommonUploadStyled";
import UploadIcon from "@/ui/Icons/UploadIcon";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import InsertDriveFileOutlinedIcon from "@mui/icons-material/InsertDriveFileOutlined";
import { Box, IconButton, Typography } from "@mui/material";
import React, { useRef, useState, type ChangeEvent, type DragEvent } from "react";

export interface CommonUploadProps {
  value?: File | null;
  onChange?: (file: File | null) => void;
  accept?: string;
  maxSizeMB?: number;
  title?: string;
  browseText?: string;
  subtitle?: string;
  error?: boolean;
  helperText?: string;
  disabled?: boolean;
  name?: string;
  id?: string;
}

const formatFileSize = (bytes: number): string => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
};

const isAcceptedFile = (file: File, accept?: string): boolean => {
  if (!accept) return true;
  const acceptedTypes = accept
    .split(",")
    .map((item) => item.trim().toLowerCase())
    .filter(Boolean);

  if (acceptedTypes.length === 0) return true;

  const fileName = file.name.toLowerCase();
  const fileType = file.type.toLowerCase();

  return acceptedTypes.some((type) => {
    if (type.startsWith(".")) {
      return fileName.endsWith(type);
    }
    if (type.endsWith("/*")) {
      const baseType = type.slice(0, -1);
      return fileType.startsWith(baseType);
    }
    return fileType === type;
  });
};

const CommonUpload = ({
  value,
  onChange,
  accept = ".pdf,.doc,.docx",
  maxSizeMB = 5,
  title = "Drag & drop your document here, or",
  browseText = "browse",
  subtitle,
  error = false,
  helperText,
  disabled = false,
  name,
  id,
}: CommonUploadProps) => {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [internalFile, setInternalFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [validationError, setValidationError] = useState<string>("");

  const isControlled = value !== undefined;
  const selectedFile = isControlled ? value : internalFile;

  const hasError = Boolean(error || validationError);
  const displayHelperText = validationError || helperText;
  const defaultSubtitle =
    subtitle ??
    `Supported: ${accept.replace(/\./g, "").toUpperCase().replace(/,/g, ", ")} (Max ${maxSizeMB}MB)`;

  const updateFile = (file: File | null) => {
    if (!isControlled) {
      setInternalFile(file);
    }
    onChange?.(file);
  };

  const handleFileSelection = (file: File | null) => {
    if (!file || disabled) return;

    if (!isAcceptedFile(file, accept)) {
      setValidationError(`Invalid file type. Allowed: ${accept}`);
      return;
    }

    if (maxSizeMB && file.size > maxSizeMB * 1024 * 1024) {
      setValidationError(`File size must be less than ${maxSizeMB}MB`);
      return;
    }

    setValidationError("");
    updateFile(file);
  };

  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] ?? null;
    handleFileSelection(file);
  };

  const handleDragOver = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    if (!disabled && !isDragging) {
      setIsDragging(true);
    }
  };

  const handleDragLeave = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragging(false);
    if (disabled) return;

    const file = event.dataTransfer.files?.[0] ?? null;
    handleFileSelection(file);
  };

  const handleRemoveFile = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.stopPropagation();
    if (disabled) return;

    setValidationError("");
    updateFile(null);
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  return (
    <CommonUploadStyled
      isDragging={isDragging}
      hasError={hasError}
      hasFile={Boolean(selectedFile)}
      disabled={disabled}
    >
      <Box
        className="uploadDropzone"
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <input
          ref={inputRef}
          id={id}
          name={name}
          type="file"
          accept={accept}
          disabled={disabled}
          onChange={handleInputChange}
          className="uploadInput"
          aria-label={title}
        />

        {selectedFile ? (
          <Box className="filePreviewRow">
            <Box className="fileInfo">
              <Box className="fileIconWrap">
                <InsertDriveFileOutlinedIcon fontSize="small" />
              </Box>
              <Box className="fileMeta">
                <Typography className="fileName" title={selectedFile.name}>
                  {selectedFile.name}
                </Typography>
                <Typography className="fileSize">
                  {formatFileSize(selectedFile.size)}
                </Typography>
              </Box>
            </Box>
            <IconButton
              type="button"
              size="small"
              className="removeFileBtn"
              onClick={handleRemoveFile}
              disabled={disabled}
              aria-label="Remove uploaded file"
            >
              <CloseRoundedIcon fontSize="small" />
            </IconButton>
          </Box>
        ) : (
          <Box className="uploadBox">
            <Box className="uploadIconWrap">
              <UploadIcon size={24} />
            </Box>
            <Typography className="uploadText">
              {title} <span>{browseText}</span>
            </Typography>
            <Typography className="uploadSubtext">{defaultSubtitle}</Typography>
          </Box>
        )}
      </Box>

      {displayHelperText && (
        <Typography className="uploadHelperText">{displayHelperText}</Typography>
      )}
    </CommonUploadStyled>
  );
};

export default CommonUpload;
