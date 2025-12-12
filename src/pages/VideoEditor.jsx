import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { 
  Upload, Play, Pause, Volume2, Download, Save, 
  Type, Scissors, Trash2, SkipBack, SkipForward
} from 'lucide-react'

export default function VideoEditor() {
  const videoRef = useRef(null)
  const fileInputRef = useRef(null)
  const objectUrlRef = useRef(null)
  const location = useLocation()

  const [videoLoaded, setVideoLoaded] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(1)
  const [playbackRate, setPlaybackRate] = useState(1)
  const [textOverlays, setTextOverlays] = useState([])
  const [newText, setNewText] = useState('')
  const [textPosition, setTextPosition] = useState({ x: 50, y: 50 })
  const [videoSrc, setVideoSrc] = useState('')

  const setNativeSource = (src) => {
    if (!src) return
    setVideoSrc(src)
  }

  useEffect(() => {
    // Load video from library if provided
    if (location.state?.file?.url) {
      setNativeSource(location.state.file.url)
    }

    return () => {
      if (objectUrlRef.current) {
        URL.revokeObjectURL(objectUrlRef.current)
        objectUrlRef.current = null
      }
    }
  }, [])

  useEffect(() => {
    const el = videoRef.current
    if (!el) return

    const onLoadedMetadata = () => {
      setDuration(el.duration || 0)
      setVideoLoaded(true)
      setCurrentTime(el.currentTime || 0)
      el.volume = volume
      el.playbackRate = playbackRate
    }
    const onTimeUpdate = () => {
      setCurrentTime(el.currentTime || 0)
    }
    const onPlay = () => setIsPlaying(true)
    const onPause = () => setIsPlaying(false)

    el.addEventListener('loadedmetadata', onLoadedMetadata)
    el.addEventListener('timeupdate', onTimeUpdate)
    el.addEventListener('play', onPlay)
    el.addEventListener('pause', onPause)

    return () => {
      el.removeEventListener('loadedmetadata', onLoadedMetadata)
      el.removeEventListener('timeupdate', onTimeUpdate)
      el.removeEventListener('play', onPlay)
      el.removeEventListener('pause', onPause)
    }
  }, [videoSrc, volume, playbackRate])

  const handleFileUpload = (e) => {
    const file = e.target.files[0]
    if (file) {
      if (objectUrlRef.current) {
        URL.revokeObjectURL(objectUrlRef.current)
        objectUrlRef.current = null
      }
      const url = URL.createObjectURL(file)
      objectUrlRef.current = url
      setNativeSource(url)
    }
  }

  const togglePlayPause = () => {
    const el = videoRef.current
    if (!el) return
    if (el.paused) {
      el.play()
    } else {
      el.pause()
    }
  }

  const skipBackward = () => {
    const el = videoRef.current
    if (!el) return
    el.currentTime = Math.max(0, el.currentTime - 5)
  }

  const skipForward = () => {
    const el = videoRef.current
    if (!el) return
    el.currentTime = Math.min(el.duration || 0, el.currentTime + 5)
  }

  const handleVolumeChange = (value) => {
    const vol = value / 100
    setVolume(vol)
    if (videoRef.current) videoRef.current.volume = vol
  }

  const handlePlaybackRateChange = (rate) => {
    setPlaybackRate(rate)
    if (videoRef.current) videoRef.current.playbackRate = rate
  }

  const handleSeek = (value) => {
    const el = videoRef.current
    if (!el) return
    el.currentTime = Number(value)
  }

  const addTextOverlay = () => {
    if (newText.trim()) {
      const overlay = {
        id: Date.now(),
        text: newText,
        x: textPosition.x,
        y: textPosition.y,
        startTime: currentTime,
        endTime: currentTime + 5,
        fontSize: 24,
        color: '#ffffff'
      }
      setTextOverlays([...textOverlays, overlay])
      setNewText('')
      alert('Texto añadido al video')
    }
  }

  const removeTextOverlay = (id) => {
    setTextOverlays(textOverlays.filter(t => t.id !== id))
  }

  const captureFrame = () => {
    if (videoRef.current) {
      const video = videoRef.current
      const canvas = document.createElement('canvas')
      canvas.width = video.videoWidth
      canvas.height = video.videoHeight
      const ctx = canvas.getContext('2d')
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height)
      
      canvas.toBlob((blob) => {
        const url = URL.createObjectURL(blob)
        const link = document.createElement('a')
        link.download = `frame-${Date.now()}.png`
        link.href = url
        link.click()
      })
    }
  }

  const downloadVideo = () => {
    if (!videoSrc) return
    const link = document.createElement('a')
    link.download = `edumedia-video-${Date.now()}.mp4`
    link.href = videoSrc
    link.click()
  }

  const saveToLibrary = () => {
    if (!videoSrc) return

    fetch(videoSrc)
      .then(res => res.blob())
      .then(blob => {
        const reader = new FileReader()
        reader.onloadend = () => {
          const mediaLibrary = JSON.parse(localStorage.getItem('mediaLibrary') || '[]')
          const newFile = {
            id: Date.now(),
            name: `edited-video-${Date.now()}.mp4`,
            type: 'video',
            size: blob.size,
            url: reader.result,
            uploadDate: new Date().toISOString()
          }
          
          mediaLibrary.push(newFile)
          localStorage.setItem('mediaLibrary', JSON.stringify(mediaLibrary))
          alert('¡Video guardado en la biblioteca!')
        }
        reader.readAsDataURL(blob)
      })
      .catch(err => {
        console.error('Error saving video:', err)
        alert('Error al guardar el video')
      })
  }

  const clearVideo = () => {
    if (confirm('¿Estás seguro de limpiar el video?')) {
      if (videoRef.current) {
        videoRef.current.pause()
        videoRef.current.removeAttribute('src')
        videoRef.current.load()
      }
      setVideoSrc('')
      setVideoLoaded(false)
      setIsPlaying(false)
      setCurrentTime(0)
      setDuration(0)
      setTextOverlays([])
    }
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="section-title">Editor de Video</h1>
        <p className="section-subtitle mb-8">
          Edita tus videos con herramientas profesionales
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Toolbar */}
          <div className="lg:col-span-1 space-y-4">
            {/* File Operations */}
            <div className="card">
              <h3 className="font-bold text-lg mb-4 text-gray-900 dark:text-white">Archivo</h3>
              <div className="space-y-2">
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="btn btn-primary w-full flex items-center justify-center gap-2"
                >
                  <Upload size={18} />
                  Cargar Video
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="video/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
                <button
                  onClick={saveToLibrary}
                  disabled={!videoLoaded}
                  className="btn btn-outline w-full flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <Save size={18} />
                  Guardar
                </button>
                <button
                  onClick={downloadVideo}
                  disabled={!videoLoaded}
                  className="btn btn-outline w-full flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <Download size={18} />
                  Descargar
                </button>
              </div>
            </div>

            {/* Tools */}
            <div className="card">
              <h3 className="font-bold text-lg mb-4 text-gray-900 dark:text-white">Herramientas</h3>
              <div className="space-y-2">
                <button
                  onClick={captureFrame}
                  disabled={!videoLoaded}
                  className="btn btn-outline w-full flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <Scissors size={18} />
                  Capturar Frame
                </button>
                <button
                  onClick={clearVideo}
                  className="btn btn-outline w-full flex items-center justify-center gap-2 text-red-600 border-red-600 hover:bg-red-50"
                >
                  <Trash2 size={18} />
                  Limpiar
                </button>
              </div>
            </div>

            {/* Text Overlay */}
            <div className="card">
              <h3 className="font-bold text-lg mb-4 text-gray-900 dark:text-white flex items-center gap-2">
                <Type size={20} />
                Añadir Texto
              </h3>
              <div className="space-y-3">
                <input
                  type="text"
                  placeholder="Escribe tu texto..."
                  value={newText}
                  onChange={(e) => setNewText(e.target.value)}
                  className="input"
                  disabled={!videoLoaded}
                />
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1">
                      Posición X
                    </label>
                    <input
                      type="number"
                      min="0"
                      max="100"
                      value={textPosition.x}
                      onChange={(e) => setTextPosition({ ...textPosition, x: Number(e.target.value) })}
                      className="input text-sm"
                      disabled={!videoLoaded}
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1">
                      Posición Y
                    </label>
                    <input
                      type="number"
                      min="0"
                      max="100"
                      value={textPosition.y}
                      onChange={(e) => setTextPosition({ ...textPosition, y: Number(e.target.value) })}
                      className="input text-sm"
                      disabled={!videoLoaded}
                    />
                  </div>
                </div>
                <button
                  onClick={addTextOverlay}
                  disabled={!videoLoaded || !newText.trim()}
                  className="btn btn-primary w-full disabled:opacity-50"
                >
                  Añadir Texto
                </button>
              </div>
            </div>

            {/* Text Overlays List */}
            {textOverlays.length > 0 && (
              <div className="card">
                <h3 className="font-bold text-lg mb-4 text-gray-900 dark:text-white">
                  Textos Añadidos
                </h3>
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {textOverlays.map(overlay => (
                    <div key={overlay.id} className="flex items-center justify-between p-2 bg-gray-100 dark:bg-gray-700 rounded">
                      <div className="flex-1 truncate text-sm">
                        <div className="font-medium text-gray-900 dark:text-white truncate">
                          {overlay.text}
                        </div>
                        <div className="text-xs text-gray-500 dark:text-gray-400">
                          {formatTime(overlay.startTime)} - {formatTime(overlay.endTime)}
                        </div>
                      </div>
                      <button
                        onClick={() => removeTextOverlay(overlay.id)}
                        className="ml-2 p-1 text-red-600 hover:bg-red-100 dark:hover:bg-red-900/30 rounded"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Volume Control */}
            <div className="card">
              <h3 className="font-bold text-lg mb-4 text-gray-900 dark:text-white flex items-center gap-2">
                <Volume2 size={20} />
                Volumen
              </h3>
              <div className="space-y-2">
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={volume * 100}
                  onChange={(e) => handleVolumeChange(Number(e.target.value))}
                  className="w-full"
                  disabled={!videoLoaded}
                />
                <div className="text-center text-sm text-gray-600 dark:text-gray-400">
                  {Math.round(volume * 100)}%
                </div>
              </div>
            </div>

            {/* Playback Speed */}
            <div className="card">
              <h3 className="font-bold text-lg mb-4 text-gray-900 dark:text-white">
                Velocidad
              </h3>
              <div className="grid grid-cols-4 gap-2">
                {[0.5, 1, 1.5, 2].map(rate => (
                  <button
                    key={rate}
                    onClick={() => handlePlaybackRateChange(rate)}
                    className={`btn ${playbackRate === rate ? 'btn-primary' : 'btn-outline'} text-xs`}
                    disabled={!videoLoaded}
                  >
                    {rate}x
                  </button>
                ))}
              </div>
            </div>

            {/* Info */}
            <div className="card">
              <h3 className="font-bold text-lg mb-4 text-gray-900 dark:text-white">
                Información
              </h3>
              <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                <div className="flex justify-between">
                  <span>Duración:</span>
                  <span className="font-mono">{formatTime(duration)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Tiempo actual:</span>
                  <span className="font-mono">{formatTime(currentTime)}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Video Player */}
          <div className="lg:col-span-3">
            <div className="card">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-lg text-gray-900 dark:text-white">
                  Reproductor de Video
                </h3>
              </div>
              
              {/* Video Container */}
              <div className="relative bg-black rounded-lg overflow-hidden mb-4">
                <div className="relative w-full aspect-video">
                  <video
                    ref={videoRef}
                    className="absolute inset-0 w-full h-full"
                    style={{ objectFit: 'contain' }}
                    playsInline
                    preload="auto"
                    src={videoSrc || undefined}
                  />
                </div>
                
                {/* Text Overlays */}
                {textOverlays.map(overlay => {
                  if (currentTime >= overlay.startTime && currentTime <= overlay.endTime) {
                    return (
                      <div
                        key={overlay.id}
                        className="absolute pointer-events-none"
                        style={{
                          left: `${overlay.x}%`,
                          top: `${overlay.y}%`,
                          transform: 'translate(-50%, -50%)',
                          fontSize: `${overlay.fontSize}px`,
                          color: overlay.color,
                          textShadow: '2px 2px 4px rgba(0,0,0,0.8)',
                          fontWeight: 'bold'
                        }}
                      >
                        {overlay.text}
                      </div>
                    )
                  }
                  return null
                })}
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={togglePlayPause}
                  disabled={!videoLoaded}
                  className="btn btn-primary p-3 disabled:opacity-50"
                  title={isPlaying ? 'Pausar' : 'Reproducir'}
                >
                  {isPlaying ? <Pause size={22} /> : <Play size={22} />}
                </button>

                <button
                  onClick={skipBackward}
                  disabled={!videoLoaded}
                  className="btn btn-outline p-3 disabled:opacity-50"
                  title="Retroceder 5s"
                >
                  <SkipBack size={22} />
                </button>

                <input
                  type="range"
                  min={0}
                  max={Math.max(0, duration)}
                  step={0.01}
                  value={Math.min(currentTime, duration || 0)}
                  onChange={(e) => handleSeek(e.target.value)}
                  className="w-full"
                  disabled={!videoLoaded}
                  aria-label="Barra de progreso"
                />

                <button
                  onClick={skipForward}
                  disabled={!videoLoaded}
                  className="btn btn-outline p-3 disabled:opacity-50"
                  title="Avanzar 5s"
                >
                  <SkipForward size={22} />
                </button>

                <div className="text-sm text-gray-600 dark:text-gray-400 font-mono whitespace-nowrap">
                  {formatTime(currentTime)} / {formatTime(duration)}
                </div>
              </div>

              {/* Instructions */}
              {!videoLoaded && (
                <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                  <h4 className="font-semibold text-blue-900 dark:text-blue-300 mb-2">
                    Instrucciones:
                  </h4>
                  <ul className="text-sm text-blue-800 dark:text-blue-400 space-y-1">
                    <li>• Carga un archivo de video para comenzar</li>
                    <li>• Usa los controles para reproducir y ajustar el video</li>
                    <li>• Añade texto personalizado en cualquier momento</li>
                    <li>• Captura frames individuales como imágenes</li>
                    <li>• Ajusta el volumen y la velocidad de reproducción</li>
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
