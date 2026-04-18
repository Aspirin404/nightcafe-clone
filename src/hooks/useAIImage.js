import { useState, useCallback } from 'react'
import { supabase } from '../integrations/supabase/client'

const FALLBACK_MESSAGES = {
  authentication_error: '认证失败，请刷新页面重试。',
  rate_limit_error: '请求过于频繁，请稍后再试。',
  invalid_request_error: '无效请求，请修改后重试。',
  overloaded_error: '服务繁忙，请稍后再试。',
  insufficient_credits: 'AI额度已用完，请联系站长。',
  permission_error: 'AI功能未开启，请联系站长。',
  api_error: '服务暂时不可用，请稍后重试。',
  internal_error: '服务出错，请稍后重试。',
}

function getUserMessage(code, backendMessage) {
  if (backendMessage) return backendMessage
  return FALLBACK_MESSAGES[code] || '服务暂时不可用。'
}

async function downloadImageFile(url, filename) {
  const response = await fetch(url)
  const blob = await response.blob()
  const blobUrl = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = blobUrl
  link.download = filename
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(blobUrl)
}

export function useAIImage() {
  const [images, setImages] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)

  const generateImage = useCallback(async (options) => {
    setIsLoading(true)
    setError(null)
    setImages([])

    try {
      const { data, error: invokeError } = await supabase.functions.invoke(
        'ai-image-4aa0e359487a',
        { body: options }
      )

      if (invokeError) {
        if (invokeError.context) {
          try {
            const errorBody = await invokeError.context.json()
            throw new Error(getUserMessage(errorBody.code || 'api_error', errorBody.message))
          } catch (e) {
            if (e.message && !e.message.includes('json')) throw e
          }
        }
        throw new Error(invokeError.message || '请求失败')
      }

      if (!data) throw new Error('未收到响应数据')

      if (data.success === false) {
        throw new Error(getUserMessage(data.code || 'api_error', data.message))
      }

      if (data.success === true) {
        setImages(data.images || [])
        return data.images || []
      }

      throw new Error('图片生成失败，请重试。')
    } catch (err) {
      const msg = err instanceof Error ? err.message : '生成图片失败'
      setError(msg)
      return null
    } finally {
      setIsLoading(false)
    }
  }, [])

  const downloadImage = useCallback(async (index, customFilename) => {
    if (index < 0 || index >= images.length) return
    const filename = customFilename || `ai-image-${Date.now()}-${index + 1}.png`
    await downloadImageFile(images[index].url, filename)
  }, [images])

  const clearImages = useCallback(() => {
    setImages([])
    setError(null)
  }, [])

  return { images, isLoading, error, generateImage, downloadImage, clearImages }
}
