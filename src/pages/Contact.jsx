import { useState } from 'react'
import { Mail, MessageSquare, Send, CheckCircle, AlertCircle, HelpCircle, Bug, Lightbulb } from 'lucide-react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    category: 'general',
    message: ''
  })
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    // Validate form
    if (!formData.name || !formData.email || !formData.message) {
      setError(true)
      setTimeout(() => setError(false), 3000)
      return
    }

    // In a real app, you would send this to a server
    console.log('Form submitted:', formData)
    
    // Save to localStorage for demo purposes
    const contacts = JSON.parse(localStorage.getItem('contacts') || '[]')
    contacts.push({
      ...formData,
      date: new Date().toISOString()
    })
    localStorage.setItem('contacts', JSON.stringify(contacts))
    
    setSubmitted(true)
    setFormData({
      name: '',
      email: '',
      subject: '',
      category: 'general',
      message: ''
    })
    
    setTimeout(() => setSubmitted(false), 5000)
  }

  const categories = [
    { value: 'general', label: 'Consulta General', icon: MessageSquare },
    { value: 'help', label: 'Ayuda / Soporte', icon: HelpCircle },
    { value: 'bug', label: 'Reportar Error', icon: Bug },
    { value: 'suggestion', label: 'Sugerencia', icon: Lightbulb }
  ]

  const faqs = [
    {
      question: '¿Cómo puedo guardar mis proyectos?',
      answer: 'Usa el botón "Guardar" en cada editor para almacenar tu trabajo en la biblioteca multimedia. Los archivos se guardan localmente en tu navegador.'
    },
    {
      question: '¿Puedo usar EduMedia sin conexión?',
      answer: 'Una vez cargada la aplicación, muchas funciones funcionan sin conexión. Sin embargo, necesitas conexión para cargar la página inicialmente.'
    },
    {
      question: '¿Qué formatos de archivo son compatibles?',
      answer: 'Imágenes: JPG, PNG, GIF, WebP. Audio: MP3, WAV, OGG. Video: MP4, WebM, OGV.'
    },
    {
      question: '¿Hay límite de tamaño para los archivos?',
      answer: 'Recomendamos archivos menores a 50MB para un rendimiento óptimo. Los archivos muy grandes pueden causar problemas de memoria.'
    },
    {
      question: '¿Mis archivos son privados?',
      answer: 'Sí, todos tus archivos se guardan localmente en tu dispositivo. No se suben a ningún servidor externo.'
    },
    {
      question: '¿Puedo exportar mis proyectos?',
      answer: 'Sí, usa el botón "Descargar" en cada editor para exportar tu trabajo editado a tu computadora.'
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="section-title">Contacto y Soporte</h1>
        <p className="section-subtitle mb-12">
          ¿Tienes preguntas o necesitas ayuda? Estamos aquí para ti
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="card">
              <h2 className="text-2xl font-display font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                <Mail size={28} />
                Envíanos un Mensaje
              </h2>

              {submitted && (
                <div className="mb-6 p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg flex items-center gap-3">
                  <CheckCircle className="text-green-600 dark:text-green-400" size={24} />
                  <div>
                    <div className="font-semibold text-green-900 dark:text-green-300">
                      ¡Mensaje enviado!
                    </div>
                    <div className="text-sm text-green-700 dark:text-green-400">
                      Te responderemos pronto a tu correo electrónico.
                    </div>
                  </div>
                </div>
              )}

              {error && (
                <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg flex items-center gap-3">
                  <AlertCircle className="text-red-600 dark:text-red-400" size={24} />
                  <div>
                    <div className="font-semibold text-red-900 dark:text-red-300">
                      Error
                    </div>
                    <div className="text-sm text-red-700 dark:text-red-400">
                      Por favor completa todos los campos requeridos.
                    </div>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Nombre *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="input"
                      placeholder="Tu nombre completo"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="input"
                      placeholder="tu@email.com"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="category" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Categoría
                  </label>
                  <select
                    id="category"
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    className="input"
                  >
                    {categories.map(cat => (
                      <option key={cat.value} value={cat.value}>
                        {cat.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Asunto
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="input"
                    placeholder="Breve descripción del tema"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Mensaje *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="input resize-none"
                    placeholder="Describe tu consulta o problema en detalle..."
                  />
                </div>

                <button
                  type="submit"
                  className="btn btn-primary w-full md:w-auto px-8 py-3 flex items-center justify-center gap-2"
                >
                  <Send size={20} />
                  Enviar Mensaje
                </button>
              </form>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Contact Info */}
            <div className="card">
              <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-4">
                Información de Contacto
              </h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Mail className="text-primary-600 dark:text-primary-400 mt-1" size={20} />
                  <div>
                    <div className="font-medium text-gray-900 dark:text-white">Email</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      soporte@edumedia.edu
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MessageSquare className="text-primary-600 dark:text-primary-400 mt-1" size={20} />
                  <div>
                    <div className="font-medium text-gray-900 dark:text-white">Tiempo de Respuesta</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      24-48 horas hábiles
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div className="card">
              <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-4">
                Enlaces Rápidos
              </h3>
              <div className="space-y-2">
                <a
                  href="/recursos"
                  className="block p-3 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
                >
                  <div className="font-medium text-gray-900 dark:text-white">
                    Tutoriales
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    Aprende a usar las herramientas
                  </div>
                </a>
                <a
                  href="/biblioteca"
                  className="block p-3 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
                >
                  <div className="font-medium text-gray-900 dark:text-white">
                    Biblioteca
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    Gestiona tus archivos
                  </div>
                </a>
              </div>
            </div>

            {/* Support Hours */}
            <div className="card bg-gradient-to-br from-primary-50 to-secondary-50 dark:from-primary-900/20 dark:to-secondary-900/20">
              <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-2">
                Horario de Soporte
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Lunes a Viernes: 9:00 - 18:00<br />
                Sábados: 10:00 - 14:00<br />
                Domingos: Cerrado
              </p>
            </div>
          </div>
        </div>

        {/* FAQs */}
        <div className="mt-12">
          <h2 className="text-2xl font-display font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
            <HelpCircle size={28} />
            Preguntas Frecuentes
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {faqs.map((faq, index) => (
              <div key={index} className="card">
                <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-2">
                  {faq.question}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
