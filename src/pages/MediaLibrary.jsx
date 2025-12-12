import { useState, useEffect } from 'react'
import { Upload, Image, Music, Video, Trash2, Download, Edit, Search, Filter } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function MediaLibrary() {
  const [mediaFiles, setMediaFiles] = useState([])
  const [filter, setFilter] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    loadMediaFiles()
  }, [])

  const loadMediaFiles = () => {
    const saved = localStorage.getItem('mediaLibrary')
    if (saved) {
      setMediaFiles(JSON.parse(saved))
    }
  }

  const saveMediaFiles = (files) => {
    localStorage.setItem('mediaLibrary', JSON.stringify(files))
    setMediaFiles(files)
  }

  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files)
    const newFiles = files.map(file => ({
      id: Date.now() + Math.random(),
      name: file.name,
      type: file.type.split('/')[0],
      size: file.size,
      url: URL.createObjectURL(file),
      uploadDate: new Date().toISOString()
    }))
    saveMediaFiles([...mediaFiles, ...newFiles])
  }

  const deleteFile = (id) => {
    if (confirm('¿Estás seguro de eliminar este archivo?')) {
      const updated = mediaFiles.filter(f => f.id !== id)
      saveMediaFiles(updated)
    }
  }

  const downloadFile = (file) => {
    const a = document.createElement('a')
    a.href = file.url
    a.download = file.name
    a.click()
  }

  const getFilteredFiles = () => {
    let filtered = mediaFiles

    if (filter !== 'all') {
      filtered = filtered.filter(f => f.type === filter)
    }

    if (searchTerm) {
      filtered = filtered.filter(f => 
        f.name.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    return filtered
  }

  const getEditorLink = (type) => {
    switch(type) {
      case 'image': return '/editor-imagenes'
      case 'audio': return '/editor-audio'
      case 'video': return '/editor-video'
      default: return '#'
    }
  }

  const getIcon = (type) => {
    switch(type) {
      case 'image': return <Image className="text-blue-500" size={24} />
      case 'audio': return <Music className="text-purple-500" size={24} />
      case 'video': return <Video className="text-red-500" size={24} />
      default: return <Image className="text-gray-500" size={24} />
    }
  }

  const formatFileSize = (bytes) => {
    if (bytes < 1024) return bytes + ' B'
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB'
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB'
  }

  const filteredFiles = getFilteredFiles()

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="section-title">Biblioteca Multimedia</h1>
          <p className="section-subtitle">
            Gestiona todos tus archivos multimedia en un solo lugar
          </p>
        </div>

        {/* Upload Section */}
        <div className="card mb-8">
          <label className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
            <div className="flex flex-col items-center justify-center pt-5 pb-6">
              <Upload className="w-12 h-12 mb-3 text-gray-400" />
              <p className="mb-2 text-sm text-gray-500 dark:text-gray-400">
                <span className="font-semibold">Click para subir</span> o arrastra archivos aquí
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Imágenes, Audio o Video (MAX. 50MB)
              </p>
            </div>
            <input
              type="file"
              className="hidden"
              multiple
              accept="image/*,audio/*,video/*"
              onChange={handleFileUpload}
            />
          </label>
        </div>

        {/* Filters */}
        <div className="card mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Buscar archivos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input pl-10"
              />
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setFilter('all')}
                className={`btn ${filter === 'all' ? 'btn-primary' : 'btn-outline'}`}
              >
                Todos
              </button>
              <button
                onClick={() => setFilter('image')}
                className={`btn ${filter === 'image' ? 'btn-primary' : 'btn-outline'}`}
              >
                <Image size={18} />
              </button>
              <button
                onClick={() => setFilter('audio')}
                className={`btn ${filter === 'audio' ? 'btn-primary' : 'btn-outline'}`}
              >
                <Music size={18} />
              </button>
              <button
                onClick={() => setFilter('video')}
                className={`btn ${filter === 'video' ? 'btn-primary' : 'btn-outline'}`}
              >
                <Video size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* Files Grid */}
        {filteredFiles.length === 0 ? (
          <div className="card text-center py-12">
            <Filter className="w-16 h-16 mx-auto mb-4 text-gray-400" />
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
              No hay archivos
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              {searchTerm ? 'No se encontraron archivos con ese nombre' : 'Sube tu primer archivo para comenzar'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredFiles.map(file => (
              <div key={file.id} className="card group hover:shadow-xl transition-all">
                {/* Preview */}
                <div className="relative h-48 bg-gray-100 dark:bg-gray-700 rounded-lg mb-4 overflow-hidden">
                  {file.type === 'image' ? (
                    <img src={file.url} alt={file.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="flex items-center justify-center h-full">
                      {getIcon(file.type)}
                    </div>
                  )}
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all flex items-center justify-center opacity-0 group-hover:opacity-100">
                    <div className="flex gap-2">
                      <Link
                        to={getEditorLink(file.type)}
                        state={{ file }}
                        className="p-2 bg-white rounded-lg hover:bg-gray-100 transition-colors"
                        title="Editar"
                      >
                        <Edit size={20} className="text-gray-900" />
                      </Link>
                      <button
                        onClick={() => downloadFile(file)}
                        className="p-2 bg-white rounded-lg hover:bg-gray-100 transition-colors"
                        title="Descargar"
                      >
                        <Download size={20} className="text-gray-900" />
                      </button>
                      <button
                        onClick={() => deleteFile(file.id)}
                        className="p-2 bg-white rounded-lg hover:bg-red-100 transition-colors"
                        title="Eliminar"
                      >
                        <Trash2 size={20} className="text-red-600" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Info */}
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white truncate mb-1">
                    {file.name}
                  </h3>
                  <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
                    <span>{formatFileSize(file.size)}</span>
                    <span>{new Date(file.uploadDate).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
