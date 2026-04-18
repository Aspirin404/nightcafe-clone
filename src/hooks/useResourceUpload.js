import { useState, useCallback, useRef } from 'react'
import { supabase } from '../integrations/supabase/client'

const UPLOAD_CONFIG = {
  maxFileSizeMB: 10,
  allowedExtensions: ['jpg', 'jpeg', 'png', 'gif', 'webp'],
}

export function useResourceUpload() {
  const [isUploading, setIsUploading] = useState(false)
  const [error, setError] = useState(null)
  const [resourcePath, setResourcePath] = useState(null)
  const [previewUrl, setPreviewUrl] = useState(null)
  const previewUrlRef = useRef(null)

  const validateFile = useCallback((file) => {
    const maxSizeBytes = UPLOAD_CONFIG.maxFileSizeMB * 1024 * 1024
    if (file.size > maxSizeBytes) {
      return `File too large. Max: ${UPLOAD_CONFIG.maxFileSizeMB}MB`
    }
    const ext = file.name.split('.').pop()?.toLowerCase()
    if (!ext || !UPLOAD_CONFIG.allowedExtensions.includes(ext)) {
      return `Unsupported type. Allowed: ${UPLOAD_CONFIG.allowedExtensions.join(', ')}`
    }
    return null
  }, [])

  const uploadFile = useCallback(async (file) => {
    if (previewUrlRef.current) {
      URL.revokeObjectURL(previewUrlRef.current)
      previewUrlRef.current = null
    }

    const newPreviewUrl = URL.createObjectURL(file)
    previewUrlRef.current = newPreviewUrl
    setPreviewUrl(newPreviewUrl)
    setIsUploading(true)
    setError(null)
    setResourcePath(null)

    try {
      const validationError = validateFile(file)
      if (validationError) throw new Error(validationError)

      const { data, error: invokeError } = await supabase.functions.invoke(
        'upload-resource-4aa0e359487a',
        { body: { file_name: file.name, file_size: file.size } }
      )

      if (invokeError) {
        if (invokeError.context) {
          try {
            const errorBody = await invokeError.context.json()
            throw new Error(errorBody.message || 'Failed to get upload URL')
          } catch (e) {
            if (e.message && !e.message.includes('json')) throw e
          }
        }
        throw new Error(invokeError.message || '请求失败')
      }

      if (!data?.success || !data.upload_url || !data.resource_path) {
        throw new Error(data?.message || 'Failed to get upload URL')
      }

      const uploadResponse = await fetch(data.upload_url, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/octet-stream' },
        body: file,
      })

      if (!uploadResponse.ok) throw new Error('Upload failed')

      setResourcePath(data.resource_path)
      return data.resource_path
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Upload failed'
      setError(msg)
      return null
    } finally {
      setIsUploading(false)
    }
  }, [validateFile])

  const reset = useCallback(() => {
    if (previewUrlRef.current) {
      URL.revokeObjectURL(previewUrlRef.current)
      previewUrlRef.current = null
    }
    setIsUploading(false)
    setError(null)
    setResourcePath(null)
    setPreviewUrl(null)
  }, [])

  return { isUploading, error, resourcePath, previewUrl, uploadFile, reset, validateFile }
}
