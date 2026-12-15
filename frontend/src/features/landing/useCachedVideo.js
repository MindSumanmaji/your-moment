import { useState, useEffect } from 'react'

// Global cache to persist Blob URLs across component mounts
const blobCache = new Map();

/**
 * Custom React hook that fetches a video from Cache Storage or network,
 * converts it into a local Blob URL, and caches it for subsequent visits.
 * 
 * @param {string} videoUrl - The original remote video URL.
 * @returns {string} The cached local Blob URL, or the fallback network URL.
 */
export function useCachedVideo(videoUrl) {
  const [src, setSrc] = useState(() => {
    if (!videoUrl) return '';
    return blobCache.get(videoUrl) || videoUrl;
  });

  useEffect(() => {
    if (!videoUrl) return

    // If already in the global cache, we can skip fetching/matching entirely
    if (blobCache.has(videoUrl)) {
      setSrc(blobCache.get(videoUrl));
      return;
    }

    let active = true
    let blobUrl = null

    const loadVideo = async () => {
      try {
        if ('caches' in window) {
          const cache = await caches.open('momentcrafter-video-cache')
          const cachedResponse = await cache.match(videoUrl)

          if (cachedResponse) {
            const blob = await cachedResponse.blob()
            if (active) {
              blobUrl = URL.createObjectURL(blob)
              blobCache.set(videoUrl, blobUrl)
              setSrc(blobUrl)
            }
            return
          }

          // Cache-miss: Fetch from network and cache in background
          const response = await fetch(videoUrl)
          
          if (!response.ok) {
            throw new Error(`Failed to fetch video: ${response.statusText}`)
          }

          const responseClone = response.clone()
          cache.put(videoUrl, responseClone).catch(err => {
            console.error('Failed to cache video response:', err)
          })
        }
      } catch (error) {
        console.error('Error loading/caching video:', error)
      }
    }

    loadVideo()

    return () => {
      active = false
      // We do not revoke the blob URL here so that it stays valid in the global blobCache
      // for subsequent slides or loops.
    }
  }, [videoUrl])

  return src
}
