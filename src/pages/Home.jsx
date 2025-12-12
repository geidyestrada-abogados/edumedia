import { Link } from 'react-router-dom'
import { Image, Music, Video, Library, Sparkles, Zap, Shield, Users } from 'lucide-react'

export default function Home() {
  const features = [
    {
      icon: Image,
      title: 'Editor de Imágenes',
      description: 'Recorta, ajusta y aplica filtros a tus imágenes con herramientas profesionales.',
      color: 'from-blue-500 to-cyan-500',
      link: '/editor-imagenes'
    },
    {
      icon: Music,
      title: 'Editor de Audio',
      description: 'Edita tus archivos de audio, ajusta volumen y aplica efectos de sonido.',
      color: 'from-purple-500 to-pink-500',
      link: '/editor-audio'
    },
    {
      icon: Video,
      title: 'Editor de Video',
      description: 'Crea y edita videos, combina clips y añade texto de manera sencilla.',
      color: 'from-orange-500 to-red-500',
      link: '/editor-video'
    },
    {
      icon: Library,
      title: 'Biblioteca Multimedia',
      description: 'Organiza y gestiona todos tus proyectos multimedia en un solo lugar.',
      color: 'from-green-500 to-emerald-500',
      link: '/biblioteca'
    }
  ]

  const benefits = [
    {
      icon: Sparkles,
      title: 'Fácil de Usar',
      description: 'Interfaz intuitiva diseñada especialmente para estudiantes'
    },
    {
      icon: Zap,
      title: 'Rápido y Eficiente',
      description: 'Herramientas optimizadas para un rendimiento excepcional'
    },
    {
      icon: Shield,
      title: 'Seguro y Privado',
      description: 'Tus archivos se guardan localmente en tu dispositivo'
    },
    {
      icon: Users,
      title: 'Aprende Haciendo',
      description: 'Tutoriales y recursos educativos integrados'
    }
  ]

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-50 via-secondary-50 to-primary-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-display font-bold text-gray-900 dark:text-white mb-6">
              Crea, Edita y Aprende
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-secondary-600">
                Contenido Multimedia
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
              Plataforma educativa completa con herramientas profesionales de edición
              de imágenes, audio y video. Todo en tu navegador.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/biblioteca"
                className="btn btn-primary text-lg px-8 py-3 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                Comenzar Ahora
              </Link>
              <Link
                to="/recursos"
                className="btn btn-outline text-lg px-8 py-3 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                Ver Tutoriales
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-title">Herramientas Multimedia</h2>
            <p className="section-subtitle">
              Todo lo que necesitas para crear contenido educativo impresionante
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <Link
                  key={index}
                  to={feature.link}
                  className="group card hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300"
                >
                  <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <Icon className="text-white" size={32} />
                  </div>
                  <h3 className="text-xl font-display font-bold text-gray-900 dark:text-white mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    {feature.description}
                  </p>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-title">¿Por qué EduMedia?</h2>
            <p className="section-subtitle">
              Diseñado pensando en estudiantes como tú
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon
              return (
                <div key={index} className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 mb-4">
                    <Icon size={32} />
                  </div>
                  <h3 className="text-lg font-display font-bold text-gray-900 dark:text-white mb-2">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    {benefit.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-secondary-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-6">
            ¿Listo para empezar a crear?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Únete a miles de estudiantes que ya están creando contenido increíble
          </p>
          <Link
            to="/biblioteca"
            className="inline-block bg-white text-primary-600 px-8 py-3 rounded-lg font-bold text-lg hover:bg-gray-100 transform hover:scale-105 transition-all shadow-xl"
          >
            Comenzar Gratis
          </Link>
        </div>
      </section>
    </div>
  )
}
