import { useState, useRef, useCallback } from 'react'
import { supabase } from '../integrations/supabase/client'

const FALLBACK_MESSAGES = {
  authentication_error: '认证失败，请刷新页面重试。',
  rate_limit_error: '请求过于频繁，请稍后再试。',
  invalid_request_error: '无效请求，请修改后重试。',
  overloaded_error: '服务繁忙，请稍后再试。',
  insufficient_credits: 'AI额度已用完，请联系站长。',
  permission_error: 'AI功能未开启，请联系站长。',
  api_error: '服务暂时不可用，请稍后重试。',
}

function getUserMessage(code, backendMessage) {
  if (backendMessage) return backendMessage
  return FALLBACK_MESSAGES[code] || '服务暂时不可用。'
}

async function downloadVideoFile(url, filename) {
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

export function useAIVideo() {
  const [videos, setVideos] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)
  const [progress, setProgress] = useState(null)
  const cancelledRef = useRef(false)

  const generateVideo = useCallback(async (options) => {
    setIsLoading(true)
    setError(null)
    setVideos([])
    setProgress('Submitting video generation task...')
    cancelledRef.current = false

    try {
      const { data: submitData, error: submitError } = await supabase.functions.invoke(
        'ai-video-submit-4aa0e359487a',
        { body: options }
      )

      if (submitError) {
        if (submitError.context) {
          try {
            const errorBody = await submitError.context.json()
            throw new Error(getUserMessage(errorBody.code, errorBody.message))
          } catch (e) {
            if (e.message && !e.message.includes('json')) throw e
          }
        }
        throw new Error(submitError.message || '提交任务失败')
      }

      if (!submitData?.success || !submitData?.task_id) {
        throw new Error(submitData?.message || '提交任务失败')
      }

      const taskId = submitData.task_id
      setProgress('Video is being generated, please wait...')

      const maxAttempts = 60
      const pollInterval = 15000

      for (let attempt = 1; attempt <= maxAttempts; attempt++) {
        if (cancelledRef.current) throw new Error('已取消生成')

        await new Promise(r => setTimeout(r, pollInterval))
        setProgress(`Generating video... (${attempt}/${maxAttempts})`)

        const { data: statusData, error: statusError } = await supabase.functions.invoke(
          'ai-video-status-4aa0e359487a',
          { body: { task_id: taskId } }
        )

        if (statusError) {
          if (statusError.context) {
            try {
              const errorBody = await statusError.context.json()
              throw new Error(getUserMessage(errorBody.code, errorBody.message))
            } catch (e) {
              if (e.message && !e.message.includes('json')) throw e
            }
          }
          throw new Error(statusError.message || '查询状态失败')
        }

        if (statusData?.status === 'succeed') {
          setVideos(statusData.videos || [])
          setProgress(null)
          return statusData.videos || []
        }

        if (statusData?.status === 'failed') {
          throw new Error(statusData.message || '视频生成失败')
        }
      }

      throw new Error('生成超时，请重试。')
    } catch (err) {
      const msg = err instanceof Error ? err.message : '生成视频失败'
      setError(msg)
      setProgress(null)
      return null
    } finally {
      setIsLoading(false)
    }
  }, [])

  const downloadVideo = useCallback(async (index, customFilename) => {
    if (index < 0 || index >= videos.length) return
    const filename = customFilename || `ai-video-${Date.now()}-${index + 1}.mp4`
    await downloadVideoFile(videos[index].url, filename)
  }, [videos])

  const cancelGeneration = useCallback(() => {
    cancelledRef.current = true
  }, [])

  const clearVideos = useCallback(() => {
    setVideos([])
    setError(null)
    setProgress(null)
  }, [])

  return { videos, isLoading, error, progress, generateVideo, downloadVideo, cancelGeneration, clearVideos }
}
