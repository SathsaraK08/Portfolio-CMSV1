'use client'

import { useState, useRef, useCallback } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Upload, X, Image as ImageIcon, Crop, Loader2 } from 'lucide-react'
import Image from 'next/image'
import { uploadImage, deleteImage } from '@/lib/supabase-storage'
import { cn } from '@/lib/utils'

interface ModernImageUploadProps {
  value?: string | null
  onChange: (url: string | null) => void
  label?: string
  placeholder?: string
  disabled?: boolean
  aspectRatio?: 'square' | 'portrait' | 'landscape' | 'auto'
  maxSize?: number // in MB
  className?: string
}

export function ModernImageUpload({
  value,
  onChange,
  label = "Image",
  placeholder = "Enter image URL or upload file",
  disabled = false,
  aspectRatio = 'auto',
  maxSize = 5,
  className
}: ModernImageUploadProps) {
  const [isUploading, setIsUploading] = useState(false)
  const [previewUrl, setPreviewUrl] = useState<string | null>(value || null)
  const [dragActive, setDragActive] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const getAspectRatioClass = () => {
    switch (aspectRatio) {
      case 'square': return 'aspect-square'
      case 'portrait': return 'aspect-[3/4]'
      case 'landscape': return 'aspect-[4/3]'
      default: return 'aspect-auto min-h-[200px]'
    }
  }

  const validateFile = (file: File): string | null => {
    if (!file.type.startsWith('image/')) {
      return 'Please select an image file'
    }
    if (file.size > maxSize * 1024 * 1024) {
      return `File size must be less than ${maxSize}MB`
    }
    return null
  }

  const handleFileUpload = async (file: File) => {
    const error = validateFile(file)
    if (error) {
      alert(error)
      return
    }

    setIsUploading(true)
    try {
      const imageUrl = await uploadImage(file, 'portfolio-images')
      setPreviewUrl(imageUrl)
      onChange(imageUrl)
    } catch (error) {
      console.error('Upload error:', error)
      alert('Failed to upload image. Please try again.')
    } finally {
      setIsUploading(false)
    }
  }

  const handleFileSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      await handleFileUpload(file)
    }
  }

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }, [])

  const handleDrop = useCallback(async (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    
    if (disabled || isUploading) return

    const files = e.dataTransfer.files
    if (files && files[0]) {
      await handleFileUpload(files[0])
    }
  }, [disabled, isUploading])

  const handleUrlChange = (url: string) => {
    setPreviewUrl(url || null)
    onChange(url || null)
  }

  const handleRemove = async () => {
    if (previewUrl && previewUrl.includes('supabase')) {
      try {
        await deleteImage(previewUrl, 'portfolio-images')
      } catch (error) {
        console.error('Failed to delete image:', error)
      }
    }
    
    setPreviewUrl(null)
    onChange(null)
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  return (
    <div className={cn("space-y-4", className)}>
      <Label htmlFor="image-upload" className="text-sm font-medium">
        {label}
      </Label>
      
      {/* URL Input */}
      <div className="flex gap-2">
        <Input
          id="image-upload"
          type="url"
          placeholder={placeholder}
          value={value || ''}
          onChange={(e) => handleUrlChange(e.target.value)}
          disabled={disabled || isUploading}
          className="flex-1"
        />
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => fileInputRef.current?.click()}
          disabled={disabled || isUploading}
          className="shrink-0"
        >
          {isUploading ? (
            <Loader2 className="h-4 w-4 animate-spin mr-2" />
          ) : (
            <Upload className="h-4 w-4 mr-2" />
          )}
          {isUploading ? 'Uploading...' : 'Upload'}
        </Button>
      </div>

      {/* Hidden File Input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileSelect}
        className="hidden"
        disabled={disabled || isUploading}
      />

      {/* Image Preview */}
      {previewUrl ? (
        <div className="relative group">
          <div className={cn(
            "relative border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden bg-gray-50 dark:bg-gray-900",
            getAspectRatioClass()
          )}>
            <Image
              src={previewUrl}
              alt="Preview"
              fill
              className="object-cover transition-transform group-hover:scale-105"
              onError={() => {
                setPreviewUrl(null)
                onChange(null)
              }}
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
          </div>
          
          {/* Remove Button */}
          <Button
            type="button"
            variant="destructive"
            size="sm"
            className="absolute top-2 right-2 h-8 w-8 rounded-full p-0 opacity-0 group-hover:opacity-100 transition-opacity"
            onClick={handleRemove}
            disabled={disabled || isUploading}
          >
            <X className="h-4 w-4" />
          </Button>

          {/* Image Info Overlay */}
          <div className="absolute bottom-2 left-2 right-2 bg-black/50 backdrop-blur-sm rounded-lg p-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <p className="text-white text-xs truncate">
              {previewUrl.split('/').pop()}
            </p>
          </div>
        </div>
      ) : (
        /* Upload Area */
        <div
          className={cn(
            "border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all duration-200",
            getAspectRatioClass(),
            dragActive 
              ? "border-blue-500 bg-blue-50 dark:bg-blue-950/20" 
              : "border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500",
            disabled && "opacity-50 cursor-not-allowed"
          )}
          onClick={() => !disabled && !isUploading && fileInputRef.current?.click()}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <div className="flex flex-col items-center justify-center space-y-4">
            {isUploading ? (
              <Loader2 className="h-12 w-12 text-blue-500 animate-spin" />
            ) : (
              <div className="relative">
                <ImageIcon className="h-12 w-12 text-gray-400" />
                <Upload className="h-6 w-6 text-blue-500 absolute -bottom-1 -right-1 bg-white dark:bg-gray-900 rounded-full p-1" />
              </div>
            )}
            
            <div className="space-y-2">
              <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                {isUploading ? 'Uploading...' : 'Drop your image here, or click to browse'}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                PNG, JPG, GIF up to {maxSize}MB
              </p>
              {aspectRatio !== 'auto' && (
                <p className="text-xs text-blue-600 dark:text-blue-400 flex items-center justify-center gap-1">
                  <Crop className="h-3 w-3" />
                  Recommended: {aspectRatio} aspect ratio
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
