"use client"

import { cn } from "@/lib/utils"
import type { FileUploadFieldProps } from "@/types"
import { ImageIcon, Upload, X } from "lucide-react"
import React, { useRef } from "react"
import type { FieldValues } from "react-hook-form"
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"

function FileUploadField<T extends FieldValues>({
  control,
  name,
  label,
  acceptTypes,
  disabled = false,
  icon,
  placeholder,
  hint,
}: FileUploadFieldProps<T>) {
  const inputRef = useRef<HTMLInputElement>(null)
  const Icon = icon

  return (
    <FormField
      control={control}
      name={name}
      render={({ field: { value, onChange, ...field } }) => {
        const file = value as File | undefined
        const hasFile = file instanceof File

        const handleFileChange = (selectedFile: File | undefined) => {
          onChange(selectedFile)
        }

        return (
          <FormItem>
            <FormLabel className="form-label">{label}</FormLabel>
            <FormControl>
              <div
                role="button"
                tabIndex={disabled ? -1 : 0}
                onClick={() => !disabled && inputRef.current?.click()}
                onKeyDown={(event) => {
                  if (disabled) return
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault()
                    inputRef.current?.click()
                  }
                }}
                className={cn(
                  "upload-dropzone border border-dashed border-[var(--border-medium)]",
                  hasFile && "upload-dropzone-uploaded"
                )}
              >
                <input
                  {...field}
                  ref={inputRef}
                  type="file"
                  accept={acceptTypes.join(",")}
                  disabled={disabled}
                  className="hidden"
                  onChange={(event) => {
                    const selectedFile = event.target.files?.[0]
                    handleFileChange(selectedFile)
                  }}
                />

                {hasFile ? (
                  <div className="flex items-center gap-3 px-4">
                    <span className="upload-dropzone-text truncate">{file.name}</span>
                    <button
                      type="button"
                      className="upload-dropzone-remove shrink-0"
                      aria-label="Remove file"
                      onClick={(event) => {
                        event.stopPropagation()
                        handleFileChange(undefined)
                        if (inputRef.current) {
                          inputRef.current.value = ""
                        }
                      }}
                    >
                      <X className="size-5" />
                    </button>
                  </div>
                ) : (
                  <>
                    <Icon className="upload-dropzone-icon" />
                    <p className="upload-dropzone-text">{placeholder}</p>
                    <p className="upload-dropzone-hint">{hint}</p>
                  </>
                )}
              </div>
            </FormControl>
            <FormMessage />
          </FormItem>
        )
      }}
    />
  )
}

export { FileUploadField, Upload as UploadIcon, ImageIcon }
