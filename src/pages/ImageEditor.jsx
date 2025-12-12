import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { fabric } from 'fabric'
import { 
  Upload, Download, RotateCw, Crop, Type, Sliders, Palette, 
  Save, Trash2, Undo, Redo, ZoomIn, ZoomOut
} from 'lucide-react'

export default function ImageEditor() {
  const canvasRef = useRef(null)
  const fabricCanvasRef = useRef(null)
  const fileInputRef = useRef(null)
  const location = useLocation()
  
  const [brightness, setBrightness] = useState(0)
  const [contrast, setContrast] = useState(0)
  const [saturation, setSaturation] = useState(0)
  const [activeFilter, setActiveFilter] = useState(null)
  const [history, setHistory] = useState([])
  const [historyStep, setHistoryStep] = useState(-1)

  useEffect(() => {
    if (!canvasRef.current) return
    
    const canvas = new fabric.Canvas(canvasRef.current, {
      width: 800,
      height: 600,
      backgroundColor: '#f3f4f6'
    })
    fabricCanvasRef.current = canvas

    // Load image from library if provided
    if (location.state?.file) {
      fabric.Image.fromURL(location.state.file.url, (img) => {
        const scale = Math.min(
          canvas.width / img.width,
          canvas.height / img.height
        ) * 0.9
        
        img.scale(scale)
        img.center()
        canvas.add(img)
        canvas.renderAll()
      }, { crossOrigin: 'anonymous' })
    }

    return () => {
      canvas.dispose()
    }
  }, [])

  const loadImageFromUrl = (url) => {
    fabric.Image.fromURL(url, (img) => {
      const canvas = fabricCanvasRef.current
      const scale = Math.min(
        canvas.width / img.width,
        canvas.height / img.height
      ) * 0.9
      
      img.scale(scale)
      img.center()
      canvas.add(img)
      canvas.renderAll()
      saveHistory()
    }, { crossOrigin: 'anonymous' })
  }

  const handleFileUpload = (e) => {
    const file = e.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        loadImageFromUrl(event.target.result)
      }
      reader.readAsDataURL(file)
    }
  }

  const saveHistory = () => {
    const canvas = fabricCanvasRef.current
    const json = canvas.toJSON()
    const newHistory = history.slice(0, historyStep + 1)
    newHistory.push(json)
    setHistory(newHistory)
    setHistoryStep(newHistory.length - 1)
  }

  const undo = () => {
    if (historyStep > 0) {
      const canvas = fabricCanvasRef.current
      const prevState = history[historyStep - 1]
      canvas.loadFromJSON(prevState, () => {
        canvas.renderAll()
        setHistoryStep(historyStep - 1)
      })
    }
  }

  const redo = () => {
    if (historyStep < history.length - 1) {
      const canvas = fabricCanvasRef.current
      const nextState = history[historyStep + 1]
      canvas.loadFromJSON(nextState, () => {
        canvas.renderAll()
        setHistoryStep(historyStep + 1)
      })
    }
  }

  const applyBrightness = (value) => {
    setBrightness(value)
    applyFilters()
  }

  const applyContrast = (value) => {
    setContrast(value)
    applyFilters()
  }

  const applySaturation = (value) => {
    setSaturation(value)
    applyFilters()
  }

  const applyFilters = () => {
    const canvas = fabricCanvasRef.current
    const activeObject = canvas.getActiveObject()
    
    if (activeObject && activeObject.type === 'image') {
      activeObject.filters = []
      
      if (brightness !== 0) {
        activeObject.filters.push(new fabric.Image.filters.Brightness({
          brightness: brightness / 100
        }))
      }
      
      if (contrast !== 0) {
        activeObject.filters.push(new fabric.Image.filters.Contrast({
          contrast: contrast / 100
        }))
      }
      
      if (saturation !== 0) {
        activeObject.filters.push(new fabric.Image.filters.Saturation({
          saturation: saturation / 100
        }))
      }
      
      activeObject.applyFilters()
      canvas.renderAll()
    }
  }

  const applyPresetFilter = (filterType) => {
    const canvas = fabricCanvasRef.current
    const activeObject = canvas.getActiveObject()
    
    if (activeObject && activeObject.type === 'image') {
      activeObject.filters = []
      
      switch(filterType) {
        case 'grayscale':
          activeObject.filters.push(new fabric.Image.filters.Grayscale())
          break
        case 'sepia':
          activeObject.filters.push(new fabric.Image.filters.Sepia())
          break
        case 'invert':
          activeObject.filters.push(new fabric.Image.filters.Invert())
          break
        case 'blur':
          activeObject.filters.push(new fabric.Image.filters.Blur({ blur: 0.5 }))
          break
      }
      
      activeObject.applyFilters()
      canvas.renderAll()
      setActiveFilter(filterType)
      saveHistory()
    }
  }

  const addText = () => {
    const canvas = fabricCanvasRef.current
    const text = new fabric.IText('Texto aquí', {
      left: 100,
      top: 100,
      fontFamily: 'Arial',
      fontSize: 30,
      fill: '#000000'
    })
    canvas.add(text)
    canvas.setActiveObject(text)
    canvas.renderAll()
    saveHistory()
  }

  const rotateImage = () => {
    const canvas = fabricCanvasRef.current
    const activeObject = canvas.getActiveObject()
    if (activeObject) {
      activeObject.rotate((activeObject.angle + 90) % 360)
      canvas.renderAll()
      saveHistory()
    }
  }

  const cropImage = () => {
    const canvas = fabricCanvasRef.current
    const activeObject = canvas.getActiveObject()
    if (activeObject && activeObject.type === 'image') {
      const cropped = activeObject.toDataURL({
        format: 'png',
        quality: 1
      })
      canvas.clear()
      loadImageFromUrl(cropped)
    }
  }

  const clearCanvas = () => {
    if (confirm('¿Estás seguro de limpiar el canvas?')) {
      fabricCanvasRef.current.clear()
      fabricCanvasRef.current.backgroundColor = '#f3f4f6'
      fabricCanvasRef.current.renderAll()
      setBrightness(0)
      setContrast(0)
      setSaturation(0)
      setActiveFilter(null)
      saveHistory()
    }
  }

  const downloadImage = () => {
    const canvas = fabricCanvasRef.current
    const dataURL = canvas.toDataURL({
      format: 'png',
      quality: 1
    })
    const link = document.createElement('a')
    link.download = `edumedia-image-${Date.now()}.png`
    link.href = dataURL
    link.click()
  }

  const saveToLibrary = () => {
    const canvas = fabricCanvasRef.current
    const dataURL = canvas.toDataURL({
      format: 'png',
      quality: 1
    })
    
    const mediaLibrary = JSON.parse(localStorage.getItem('mediaLibrary') || '[]')
    const newFile = {
      id: Date.now(),
      name: `edited-image-${Date.now()}.png`,
      type: 'image',
      size: dataURL.length,
      url: dataURL,
      uploadDate: new Date().toISOString()
    }
    
    mediaLibrary.push(newFile)
    localStorage.setItem('mediaLibrary', JSON.stringify(mediaLibrary))
    alert('¡Imagen guardada en la biblioteca!')
  }

  const zoomIn = () => {
    const canvas = fabricCanvasRef.current
    canvas.setZoom(canvas.getZoom() * 1.1)
  }

  const zoomOut = () => {
    const canvas = fabricCanvasRef.current
    canvas.setZoom(canvas.getZoom() / 1.1)
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="section-title">Editor de Imágenes</h1>
        <p className="section-subtitle mb-8">
          Edita tus imágenes con herramientas profesionales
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
                  Cargar Imagen
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
                <button
                  onClick={saveToLibrary}
                  className="btn btn-outline w-full flex items-center justify-center gap-2"
                >
                  <Save size={18} />
                  Guardar
                </button>
                <button
                  onClick={downloadImage}
                  className="btn btn-outline w-full flex items-center justify-center gap-2"
                >
                  <Download size={18} />
                  Descargar
                </button>
              </div>
            </div>

            {/* History */}
            <div className="card">
              <h3 className="font-bold text-lg mb-4 text-gray-900 dark:text-white">Historial</h3>
              <div className="flex gap-2">
                <button
                  onClick={undo}
                  disabled={historyStep <= 0}
                  className="btn btn-outline flex-1 flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <Undo size={18} />
                  Deshacer
                </button>
                <button
                  onClick={redo}
                  disabled={historyStep >= history.length - 1}
                  className="btn btn-outline flex-1 flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <Redo size={18} />
                  Rehacer
                </button>
              </div>
            </div>

            {/* Tools */}
            <div className="card">
              <h3 className="font-bold text-lg mb-4 text-gray-900 dark:text-white">Herramientas</h3>
              <div className="space-y-2">
                <button
                  onClick={rotateImage}
                  className="btn btn-outline w-full flex items-center justify-center gap-2"
                >
                  <RotateCw size={18} />
                  Rotar 90°
                </button>
                <button
                  onClick={cropImage}
                  className="btn btn-outline w-full flex items-center justify-center gap-2"
                >
                  <Crop size={18} />
                  Recortar
                </button>
                <button
                  onClick={addText}
                  className="btn btn-outline w-full flex items-center justify-center gap-2"
                >
                  <Type size={18} />
                  Añadir Texto
                </button>
                <button
                  onClick={clearCanvas}
                  className="btn btn-outline w-full flex items-center justify-center gap-2 text-red-600 border-red-600 hover:bg-red-50"
                >
                  <Trash2 size={18} />
                  Limpiar
                </button>
              </div>
            </div>

            {/* Adjustments */}
            <div className="card">
              <h3 className="font-bold text-lg mb-4 text-gray-900 dark:text-white flex items-center gap-2">
                <Sliders size={20} />
                Ajustes
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                    Brillo: {brightness}
                  </label>
                  <input
                    type="range"
                    min="-100"
                    max="100"
                    value={brightness}
                    onChange={(e) => applyBrightness(Number(e.target.value))}
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                    Contraste: {contrast}
                  </label>
                  <input
                    type="range"
                    min="-100"
                    max="100"
                    value={contrast}
                    onChange={(e) => applyContrast(Number(e.target.value))}
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                    Saturación: {saturation}
                  </label>
                  <input
                    type="range"
                    min="-100"
                    max="100"
                    value={saturation}
                    onChange={(e) => applySaturation(Number(e.target.value))}
                    className="w-full"
                  />
                </div>
              </div>
            </div>

            {/* Filters */}
            <div className="card">
              <h3 className="font-bold text-lg mb-4 text-gray-900 dark:text-white flex items-center gap-2">
                <Palette size={20} />
                Filtros
              </h3>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => applyPresetFilter('grayscale')}
                  className={`btn ${activeFilter === 'grayscale' ? 'btn-primary' : 'btn-outline'}`}
                >
                  Escala de Grises
                </button>
                <button
                  onClick={() => applyPresetFilter('sepia')}
                  className={`btn ${activeFilter === 'sepia' ? 'btn-primary' : 'btn-outline'}`}
                >
                  Sepia
                </button>
                <button
                  onClick={() => applyPresetFilter('invert')}
                  className={`btn ${activeFilter === 'invert' ? 'btn-primary' : 'btn-outline'}`}
                >
                  Invertir
                </button>
                <button
                  onClick={() => applyPresetFilter('blur')}
                  className={`btn ${activeFilter === 'blur' ? 'btn-primary' : 'btn-outline'}`}
                >
                  Desenfoque
                </button>
              </div>
            </div>
          </div>

          {/* Canvas */}
          <div className="lg:col-span-3">
            <div className="card">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-lg text-gray-900 dark:text-white">Canvas</h3>
                <div className="flex gap-2">
                  <button onClick={zoomIn} className="btn btn-outline p-2">
                    <ZoomIn size={20} />
                  </button>
                  <button onClick={zoomOut} className="btn btn-outline p-2">
                    <ZoomOut size={20} />
                  </button>
                </div>
              </div>
              <div className="flex justify-center bg-gray-100 dark:bg-gray-700 rounded-lg p-4 overflow-auto">
                <canvas ref={canvasRef} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
