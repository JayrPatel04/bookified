"use client"

import LoadingOverlay from "@/components/LoadingOverlay"
import VoiceSelector from "@/components/VoiceSelector"
import { FileUploadField, ImageIcon, UploadIcon } from "@/components/FileUploadField"
import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import {
  ACCEPTED_IMAGE_TYPES,
  ACCEPTED_PDF_TYPES,
} from "@/lib/constants"
import { UploadSchema, uploadFormDefaultValues, type UploadFormInput } from "@/lib/zod"
import { zodResolver } from "@hookform/resolvers/zod"
import React, { useState } from "react"
import { useForm } from "react-hook-form"

const UploadForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false)

  const form = useForm<UploadFormInput>({
    resolver: zodResolver(UploadSchema),
    defaultValues: uploadFormDefaultValues,
  })

  const onSubmit = async (values: UploadFormInput) => {
    if (!values.pdfFile) return

    setIsSubmitting(true)

    try {
      const formData = new FormData()
      formData.append("pdfFile", values.pdfFile)
      if (values.coverImage) {
        formData.append("coverImage", values.coverImage)
      }
      formData.append("title", values.title)
      formData.append("author", values.author)
      formData.append("voice", values.voice)

      const response = await fetch("/api/books", {
        method: "POST",
        body: formData,
      })

      if (!response.ok) {
        throw new Error("Failed to upload book")
      }
    } catch (error) {
      console.error(error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <>
      {isSubmitting && <LoadingOverlay />}

      <div className="new-book-wrapper">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <FileUploadField
              control={form.control}
              name="pdfFile"
              label="Book PDF File"
              acceptTypes={ACCEPTED_PDF_TYPES}
              disabled={isSubmitting}
              icon={UploadIcon}
              placeholder="Click to upload PDF"
              hint="PDF file (max 50MB)"
            />

            <FileUploadField
              control={form.control}
              name="coverImage"
              label="Cover Image (Optional)"
              acceptTypes={ACCEPTED_IMAGE_TYPES}
              disabled={isSubmitting}
              icon={ImageIcon}
              placeholder="Click to upload cover image"
              hint="Leave empty to auto-generate from PDF"
            />

            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="form-label">Title</FormLabel>
                  <FormControl>
                    <input
                      {...field}
                      type="text"
                      placeholder="ex: Rich Dad Poor Dad"
                      disabled={isSubmitting}
                      className="form-input"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="author"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="form-label">Author Name</FormLabel>
                  <FormControl>
                    <input
                      {...field}
                      type="text"
                      placeholder="ex: Robert Kiyosaki"
                      disabled={isSubmitting}
                      className="form-input"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="voice"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="form-label">Choose Assistant Voice</FormLabel>
                  <FormControl>
                    <VoiceSelector
                      value={field.value}
                      onChange={field.onChange}
                      disabled={isSubmitting}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button
              type="submit"
              disabled={isSubmitting}
              className="form-btn"
            >
              Begin Synthesis
            </Button>
          </form>
        </Form>
      </div>
    </>
  )
}

export default UploadForm
