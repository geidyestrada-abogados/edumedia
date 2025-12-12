import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import WaveSurfer from 'wavesurfer.js'
import RegionsPlugin from 'wavesurfer.js/dist/plugins/regions.js'
import { 
  Upload, Play, Pause, SkipBack, SkipForward, Volume2, 
  Download, Save, Scissors, Trash2, Volume1, VolumeX, MousePointerClick, RotateCcw
} from 'lucide-react'

export default function AudioEditor() {
  const waveformRef = useRef(null)
  const wavesurferRef = useRef(null)
  const fileInputRef = useRef(null)
  const regionPlayIntervalRef = useRef(null)
  const location = useLocation()

  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(1)
  const [playbackRate, setPlaybackRate] = useState(1)
  const [audioLoaded, setAudioLoaded] = useState(false)
  const [regions, setRegions] = useState([])
  const [regionPlugin, setRegionPlugin] = useState(null)
  const [isTrimmed, setIsTrimmed] = useState(false)
  const [originalDuration, setOriginalDuration] = useState(0)
  const [originalAudioUrl, setOriginalAudioUrl] = useState(null)
  const [trimmedAudioUrl, setTrimmedAudioUrl] = useState(null)

  useEffect(() => {
    if (!waveformRef.current) return

    // Crear plugin de regiones
    const wsRegions = RegionsPlugin.create()
    setRegionPlugin(wsRegions)

    const wavesurfer = WaveSurfer.create({
      container: waveformRef.current,
      waveColor: '#4F46E5',
      progressColor: '#818CF8',
      cursorColor: '#312E81',
      barWidth: 2,
      barRadius: 3,
      cursorWidth: 2,
      height: 150,
      barGap: 2,
      responsive: true,
      normalize: true,
      plugins: [wsRegions]
    })

    wavesurferRef.current = wavesurfer

    wavesurfer.on('ready', () => {
      const dur = wavesurfer.getDuration()
      setDuration(dur)
      setCurrentTime(0)
      // Guardar duración original solo la primera vez que se carga el audio base
      setOriginalDuration((prev) => (prev === 0 ? dur : prev))
      setAudioLoaded(true)
    })

    wavesurfer.on('audioprocess', () => {
      setCurrentTime(wavesurfer.getCurrentTime())
    })

    wavesurfer.on('finish', () => {
      setIsPlaying(false)
    })

    // Escuchar eventos de regiones
    wsRegions.on('region-created', (region) => {
      setRegions(wsRegions.getRegions())
    })

    wsRegions.on('region-updated', (region) => {
      setRegions(wsRegions.getRegions())
    })

    wsRegions.on('region-removed', (region) => {
      setRegions(wsRegions.getRegions())
    })

    // Load audio from library if provided
    if (location.state?.file) {
      setOriginalAudioUrl(location.state.file.url)
      wavesurfer.load(location.state.file.url)
    }

    return () => {
      if (regionPlayIntervalRef.current) {
        clearInterval(regionPlayIntervalRef.current)
        regionPlayIntervalRef.current = null
      }
      wavesurfer.destroy()
    }
  }, [])

  const handleFileUpload = (e) => {
    const file = e.target.files[0]
    if (file) {
      const url = URL.createObjectURL(file)
      setOriginalAudioUrl(url)
      if (trimmedAudioUrl) {
        URL.revokeObjectURL(trimmedAudioUrl)
        setTrimmedAudioUrl(null)
      }
      setIsTrimmed(false)
      setOriginalDuration(0)
      wavesurferRef.current.load(url)
    }
  }

  const restoreOriginal = () => {
    if (originalAudioUrl && isTrimmed) {
      if (confirm('¿Deseas restaurar el audio original? Se perderán los cambios del recorte.')) {
        wavesurferRef.current.load(originalAudioUrl)
        setIsTrimmed(false)
        if (trimmedAudioUrl) {
          URL.revokeObjectURL(trimmedAudioUrl)
          setTrimmedAudioUrl(null)
        }
        regionPlugin.clearRegions()
        setRegions([])
        alert('✓ Audio original restaurado')
      }
    }
  }

  const stopRegionPlayback = () => {
    if (regionPlayIntervalRef.current) {
      clearInterval(regionPlayIntervalRef.current)
      regionPlayIntervalRef.current = null
    }
  }

  const togglePlayPause = () => {
    stopRegionPlayback()
    wavesurferRef.current.playPause()
    setIsPlaying(!isPlaying)
  }

  const skipBackward = () => {
    const currentTime = wavesurferRef.current.getCurrentTime()
    wavesurferRef.current.seekTo((currentTime - 5) / duration)
  }

  const skipForward = () => {
    const currentTime = wavesurferRef.current.getCurrentTime()
    wavesurferRef.current.seekTo((currentTime + 5) / duration)
  }

  const handleVolumeChange = (value) => {
    const vol = value / 100
    setVolume(vol)
    wavesurferRef.current.setVolume(vol)
  }

  const handlePlaybackRateChange = (value) => {
    setPlaybackRate(value)
    wavesurferRef.current.setPlaybackRate(value)
  }

  const addRegion = () => {
    if (!regionPlugin || !audioLoaded) {
      alert('Por favor, carga un audio primero')
      return
    }

    // Limpiar regiones anteriores
    regionPlugin.clearRegions()

    // Crear una región en el centro del audio
    const start = duration * 0.25
    const end = duration * 0.75

    const region = regionPlugin.addRegion({
      start: start,
      end: end,
      color: 'rgba(139, 92, 246, 0.3)',
      drag: true,
      resize: true
    })

    // Configurar reproducción en loop de la región
    region.on('click', () => {
      region.play()
    })

    alert('✓ Región creada!\n\n• Arrástrala y redimensiónala con el mouse\n• Usa el botón "Reproducir Región" para escuchar solo esa parte')
  }

  const playRegion = () => {
    const regionsList = regionPlugin?.getRegions()
    if (regionsList && regionsList.length > 0) {
      const region = regionsList[0]
      
      // Detener reproducción actual
      wavesurferRef.current.pause()

      stopRegionPlayback()
      
      // Reproducir desde el inicio de la región hasta el final
      wavesurferRef.current.setTime(region.start)
      wavesurferRef.current.play()
      
      // Pausar cuando llegue al final de la región
      regionPlayIntervalRef.current = setInterval(() => {
        const currentTime = wavesurferRef.current.getCurrentTime()
        if (currentTime >= region.end) {
          wavesurferRef.current.pause()
          wavesurferRef.current.setTime(region.start)
          setIsPlaying(false)
          stopRegionPlayback()
        }
      }, 50)
      
      setIsPlaying(true)
    } else {
      alert('⚠️ Por favor, crea una región primero')
    }
  }

  const clearRegions = () => {
    stopRegionPlayback()
    if (regionPlugin) {
      regionPlugin.clearRegions()
      setRegions([])
    }
  }

  const trimAudio = async () => {
    const regionsList = regionPlugin?.getRegions()
    if (!regionsList || regionsList.length === 0) {
      alert('⚠️ Por favor, crea una región primero usando el botón "Crear Región".\n\nLuego podrás arrastrarla y redimensionarla para seleccionar la parte del audio que quieres recortar.')
      return
    }

    try {
      const region = regionsList[0]
      const start = region.start
      const end = region.end
      
      // Obtener el buffer de audio original
      const originalBuffer = wavesurferRef.current.getDecodedData()
      if (!originalBuffer) {
        alert('Error: No se pudo obtener el audio')
        return
      }

      const sampleRate = originalBuffer.sampleRate
      const numberOfChannels = originalBuffer.numberOfChannels
      
      // Calcular los índices de inicio y fin
      const startSample = Math.floor(start * sampleRate)
      const endSample = Math.floor(end * sampleRate)
      const newLength = endSample - startSample

      // Crear un nuevo AudioBuffer con la región recortada
      const audioContext = new (window.AudioContext || window.webkitAudioContext)()
      const trimmedBuffer = audioContext.createBuffer(
        numberOfChannels,
        newLength,
        sampleRate
      )

      // Copiar los datos de cada canal
      for (let channel = 0; channel < numberOfChannels; channel++) {
        const originalData = originalBuffer.getChannelData(channel)
        const trimmedData = trimmedBuffer.getChannelData(channel)
        
        for (let i = 0; i < newLength; i++) {
          trimmedData[i] = originalData[startSample + i]
        }
      }

      // Convertir el buffer recortado a WAV
      const wav = audioBufferToWav(trimmedBuffer, { float32: true })
      const blob = new Blob([wav], { type: 'audio/wav' })
      const url = URL.createObjectURL(blob)

      if (trimmedAudioUrl) {
        URL.revokeObjectURL(trimmedAudioUrl)
      }
      setTrimmedAudioUrl(url)

      // Limpiar regiones y cargar el audio recortado
      stopRegionPlayback()
      regionPlugin.clearRegions()
      setRegions([])
      setIsTrimmed(true)
      
      // Cargar el nuevo audio recortado en wavesurfer
      await wavesurferRef.current.load(url)
      
      alert(`✓ Audio recortado exitosamente!\n\nDuración original: ${originalDuration.toFixed(2)}s\nDuración recortada: ${(end - start).toFixed(2)}s\n\nAhora puedes reproducir, guardar o descargar el audio recortado.`)
      
    } catch (error) {
      console.error('Error al recortar audio:', error)
      alert('Error al recortar el audio. Por favor, intenta de nuevo.')
    }
  }

  const downloadAudio = async () => {
    try {
      const audioBuffer = wavesurferRef.current.getDecodedData()
      if (!audioBuffer) {
        alert('Error: No hay audio para descargar')
        return
      }
      
      const wav = audioBufferToWav(audioBuffer, { float32: true })
      const blob = new Blob([wav], { type: 'audio/wav' })
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.download = `edumedia-audio-${Date.now()}.wav`
      link.href = url
      link.click()
      URL.revokeObjectURL(url)
      
      alert('✓ Audio descargado exitosamente!')
    } catch (error) {
      console.error('Error downloading audio:', error)
      alert('Error al descargar el audio')
    }
  }

  const saveToLibrary = async () => {
    try {
      const audioBuffer = wavesurferRef.current.getDecodedData()
      if (!audioBuffer) {
        alert('Error: No hay audio para guardar')
        return
      }
      
      const wav = audioBufferToWav(audioBuffer, { float32: true })
      const blob = new Blob([wav], { type: 'audio/wav' })
      const reader = new FileReader()
      
      reader.onloadend = () => {
        const mediaLibrary = JSON.parse(localStorage.getItem('mediaLibrary') || '[]')
        const newFile = {
          id: Date.now(),
          name: `edited-audio-${Date.now()}.wav`,
          type: 'audio',
          size: blob.size,
          url: reader.result,
          uploadDate: new Date().toISOString()
        }
        
        mediaLibrary.push(newFile)
        localStorage.setItem('mediaLibrary', JSON.stringify(mediaLibrary))
        alert('✓ Audio guardado en la biblioteca!')
      }
      
      reader.readAsDataURL(blob)
    } catch (error) {
      console.error('Error saving audio:', error)
      alert('Error al guardar el audio')
    }
  }

  const clearAudio = () => {
    if (confirm('¿Estás seguro de limpiar el audio?')) {
      stopRegionPlayback()
      wavesurferRef.current.empty()
      setAudioLoaded(false)
      setIsPlaying(false)
      setCurrentTime(0)
      setDuration(0)
      setIsTrimmed(false)
      setOriginalDuration(0)
      if (trimmedAudioUrl) {
        URL.revokeObjectURL(trimmedAudioUrl)
        setTrimmedAudioUrl(null)
      }
    }
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const getVolumeIcon = () => {
    if (volume === 0) return <VolumeX size={20} />
    if (volume < 0.5) return <Volume1 size={20} />
    return <Volume2 size={20} />
  }

  // Helper function to convert AudioBuffer to WAV
  // float32=true usa WAV IEEE float (32-bit) para evitar pérdida adicional por cuantización
  const audioBufferToWav = (buffer, { float32 = false } = {}) => {
    const bytesPerSample = float32 ? 4 : 2
    const formatCode = float32 ? 3 : 1 // 3 = IEEE float, 1 = PCM
    const bitsPerSample = float32 ? 32 : 16
    const length = buffer.length * buffer.numberOfChannels * bytesPerSample + 44
    const arrayBuffer = new ArrayBuffer(length)
    const view = new DataView(arrayBuffer)
    const channels = []
    let offset = 0
    let pos = 0

    // Write WAV header
    const setUint16 = (data) => {
      view.setUint16(pos, data, true)
      pos += 2
    }
    const setUint32 = (data) => {
      view.setUint32(pos, data, true)
      pos += 4
    }

    // RIFF identifier
    setUint32(0x46464952)
    // file length
    setUint32(length - 8)
    // RIFF type
    setUint32(0x45564157)
    // format chunk identifier
    setUint32(0x20746d66)
    // format chunk length
    setUint32(16)
    // sample format (raw)
    setUint16(formatCode)
    // channel count
    setUint16(buffer.numberOfChannels)
    // sample rate
    setUint32(buffer.sampleRate)
    // byte rate (sample rate * block align)
    setUint32(buffer.sampleRate * bytesPerSample * buffer.numberOfChannels)
    // block align (channel count * bytes per sample)
    setUint16(buffer.numberOfChannels * bytesPerSample)
    // bits per sample
    setUint16(bitsPerSample)
    // data chunk identifier
    setUint32(0x61746164)
    // data chunk length
    setUint32(length - pos - 4)

    // Write interleaved data
    for (let i = 0; i < buffer.numberOfChannels; i++) {
      channels.push(buffer.getChannelData(i))
    }

    while (pos < length) {
      for (let i = 0; i < buffer.numberOfChannels; i++) {
        let sample = channels[i][offset]
        sample = Math.max(-1, Math.min(1, sample))

        if (float32) {
          view.setFloat32(pos, sample, true)
          pos += 4
        } else {
          const intSample = sample < 0 ? sample * 0x8000 : sample * 0x7FFF
          view.setInt16(pos, intSample, true)
          pos += 2
        }
      }
      offset++
    }

    return arrayBuffer
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="section-title">Editor de Audio</h1>
        <p className="section-subtitle mb-8">
          Edita tus archivos de audio con herramientas profesionales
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
                  Cargar Audio
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="audio/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
                <button
                  onClick={saveToLibrary}
                  disabled={!audioLoaded}
                  className="btn btn-outline w-full flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <Save size={18} />
                  Guardar
                </button>
                <button
                  onClick={downloadAudio}
                  disabled={!audioLoaded}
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
                  onClick={addRegion}
                  disabled={!audioLoaded || isTrimmed}
                  className="btn btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <MousePointerClick size={18} />
                  Crear Región
                </button>
                <button
                  onClick={playRegion}
                  disabled={!audioLoaded || regions.length === 0 || isTrimmed}
                  className="btn btn-outline w-full flex items-center justify-center gap-2 disabled:opacity-50"
                  title="Reproduce solo la región seleccionada"
                >
                  <Play size={18} />
                  Reproducir Región
                </button>
                <button
                  onClick={trimAudio}
                  disabled={!audioLoaded || regions.length === 0 || isTrimmed}
                  className="btn btn-outline w-full flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <Scissors size={18} />
                  Recortar Región
                </button>
                {isTrimmed && (
                  <button
                    onClick={restoreOriginal}
                    className="btn btn-outline w-full flex items-center justify-center gap-2 text-blue-600 border-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20"
                  >
                    <RotateCcw size={18} />
                    Restaurar Original
                  </button>
                )}
                <button
                  onClick={clearRegions}
                  disabled={regions.length === 0}
                  className="btn btn-outline w-full flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <Trash2 size={18} />
                  Limpiar Regiones
                </button>
                <button
                  onClick={clearAudio}
                  className="btn btn-outline w-full flex items-center justify-center gap-2 text-red-600 border-red-600 hover:bg-red-50 dark:hover:bg-red-900/20"
                >
                  <Trash2 size={18} />
                  Limpiar Todo
                </button>
              </div>
            </div>

            {/* Volume Control */}
            <div className="card">
              <h3 className="font-bold text-lg mb-4 text-gray-900 dark:text-white flex items-center gap-2">
                {getVolumeIcon()}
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
                  disabled={!audioLoaded}
                />
                <div className="text-center text-sm text-gray-600 dark:text-gray-400">
                  {Math.round(volume * 100)}%
                </div>
              </div>
            </div>

            {/* Playback Speed */}
            <div className="card">
              <h3 className="font-bold text-lg mb-4 text-gray-900 dark:text-white">
                Velocidad de Reproducción
              </h3>
              <div className="space-y-2">
                <input
                  type="range"
                  min="0.5"
                  max="2"
                  step="0.1"
                  value={playbackRate}
                  onChange={(e) => handlePlaybackRateChange(Number(e.target.value))}
                  className="w-full"
                  disabled={!audioLoaded}
                />
                <div className="text-center text-sm text-gray-600 dark:text-gray-400">
                  {playbackRate.toFixed(1)}x
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    onClick={() => handlePlaybackRateChange(0.5)}
                    className="btn btn-outline text-xs"
                    disabled={!audioLoaded}
                  >
                    0.5x
                  </button>
                  <button
                    onClick={() => handlePlaybackRateChange(1)}
                    className="btn btn-outline text-xs"
                    disabled={!audioLoaded}
                  >
                    1x
                  </button>
                  <button
                    onClick={() => handlePlaybackRateChange(1.5)}
                    className="btn btn-outline text-xs"
                    disabled={!audioLoaded}
                  >
                    1.5x
                  </button>
                </div>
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

          {/* Waveform */}
          <div className="lg:col-span-3">
            <div className="card">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-lg text-gray-900 dark:text-white">
                  Forma de Onda
                </h3>
                {isTrimmed && (
                  <span className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 text-sm font-medium rounded-full flex items-center gap-2">
                    <Scissors size={14} />
                    Audio Recortado
                  </span>
                )}
              </div>
              
              {/* Waveform Container */}
              <div className="bg-gray-100 dark:bg-gray-700 rounded-lg p-4 mb-4">
                <div ref={waveformRef} />
              </div>

              {/* Playback Controls */}
              <div className="flex items-center justify-center gap-4">
                <button
                  onClick={skipBackward}
                  disabled={!audioLoaded}
                  className="btn btn-outline p-3 disabled:opacity-50"
                  title="Retroceder 5s"
                >
                  <SkipBack size={24} />
                </button>
                
                <button
                  onClick={togglePlayPause}
                  disabled={!audioLoaded}
                  className="btn btn-primary p-4 disabled:opacity-50"
                >
                  {isPlaying ? <Pause size={28} /> : <Play size={28} />}
                </button>
                
                <button
                  onClick={skipForward}
                  disabled={!audioLoaded}
                  className="btn btn-outline p-3 disabled:opacity-50"
                  title="Avanzar 5s"
                >
                  <SkipForward size={24} />
                </button>
              </div>

              {/* Region Info */}
              {audioLoaded && regions.length > 0 && (
                <div className="mt-6 p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                  <h4 className="font-semibold text-purple-900 dark:text-purple-300 mb-2 flex items-center gap-2">
                    <MousePointerClick size={18} />
                    Región Seleccionada
                  </h4>
                  <div className="text-sm text-purple-800 dark:text-purple-300 space-y-1">
                    <p>✓ Puedes <strong>arrastrar</strong> la región para moverla</p>
                    <p>✓ Puedes <strong>redimensionar</strong> desde los bordes</p>
                    <p>✓ Usa el botón "Recortar Región" cuando estés listo</p>
                  </div>
                </div>
              )}

              {/* Instructions */}
              {!audioLoaded && (
                <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                  <h4 className="font-semibold text-blue-900 dark:text-blue-300 mb-2">
                    📖 Cómo usar el editor:
                  </h4>
                  <ul className="text-sm text-blue-800 dark:text-blue-400 space-y-2">
                    <li><strong>1.</strong> Carga un archivo de audio</li>
                    <li><strong>2.</strong> Usa el botón <strong>"Crear Región"</strong> para seleccionar una parte del audio</li>
                    <li><strong>3.</strong> Arrastra y redimensiona la región morada con el mouse</li>
                    <li><strong>4.</strong> Haz clic en <strong>"Recortar Región"</strong> cuando estés listo</li>
                    <li><strong>5.</strong> Ajusta volumen y velocidad según necesites</li>
                  </ul>
                </div>
              )}
              
              {audioLoaded && regions.length === 0 && (
                <div className="mt-6 p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                  <h4 className="font-semibold text-yellow-900 dark:text-yellow-300 mb-2">
                    💡 Consejo:
                  </h4>
                  <p className="text-sm text-yellow-800 dark:text-yellow-400">
                    Haz clic en el botón <strong>"Crear Región"</strong> en el panel izquierdo para seleccionar la parte del audio que quieres recortar.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
