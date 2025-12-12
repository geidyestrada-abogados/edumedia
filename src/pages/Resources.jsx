import { useState } from 'react'
import { BookOpen, Video, FileText, Lightbulb, ChevronDown, ChevronUp, ExternalLink } from 'lucide-react'

export default function Resources() {
  const [expandedSection, setExpandedSection] = useState(null)

  const toggleSection = (id) => {
    setExpandedSection(expandedSection === id ? null : id)
  }

  const tutorials = [
    {
      id: 1,
      title: 'Introducción a la Edición de Imágenes',
      category: 'Imágenes',
      icon: FileText,
      difficulty: 'Principiante',
      duration: '10 min',
      content: `
        <h3>Conceptos Básicos</h3>
        <p>La edición de imágenes es el proceso de modificar fotografías o gráficos digitales. En EduMedia, puedes:</p>
        <ul>
          <li><strong>Recortar:</strong> Elimina partes no deseadas de la imagen</li>
          <li><strong>Ajustar brillo y contraste:</strong> Mejora la iluminación de tus fotos</li>
          <li><strong>Aplicar filtros:</strong> Da estilo único a tus imágenes</li>
          <li><strong>Añadir texto:</strong> Crea memes o infografías</li>
        </ul>
        
        <h3>Pasos para Editar una Imagen</h3>
        <ol>
          <li>Carga tu imagen usando el botón "Cargar Imagen"</li>
          <li>Selecciona la imagen en el canvas haciendo clic sobre ella</li>
          <li>Usa los controles de la barra lateral para ajustar brillo, contraste y saturación</li>
          <li>Aplica filtros predefinidos con un solo clic</li>
          <li>Guarda tu trabajo en la biblioteca o descárgalo</li>
        </ol>
        
        <h3>Consejos Profesionales</h3>
        <ul>
          <li>Usa el historial (Deshacer/Rehacer) para experimentar sin miedo</li>
          <li>Los filtros en escala de grises son perfectos para fotos artísticas</li>
          <li>Ajusta el brillo antes que el contraste para mejores resultados</li>
        </ul>
      `
    },
    {
      id: 2,
      title: 'Edición de Audio para Principiantes',
      category: 'Audio',
      icon: FileText,
      difficulty: 'Principiante',
      duration: '15 min',
      content: `
        <h3>Fundamentos del Audio Digital</h3>
        <p>El audio digital se representa como una forma de onda. En EduMedia puedes visualizar y editar estas ondas fácilmente.</p>
        
        <h3>Herramientas Disponibles</h3>
        <ul>
          <li><strong>Reproducción:</strong> Escucha tu audio antes de editarlo</li>
          <li><strong>Control de volumen:</strong> Ajusta la intensidad del sonido</li>
          <li><strong>Velocidad de reproducción:</strong> Acelera o ralentiza el audio</li>
          <li><strong>Recorte:</strong> Selecciona y extrae partes específicas</li>
        </ul>
        
        <h3>Cómo Editar Audio</h3>
        <ol>
          <li>Carga tu archivo de audio (MP3, WAV, etc.)</li>
          <li>Espera a que se cargue la forma de onda</li>
          <li>Usa los controles de reproducción para navegar</li>
          <li>Ajusta el volumen según necesites</li>
          <li>Guarda o descarga tu audio editado</li>
        </ol>
        
        <h3>Mejores Prácticas</h3>
        <ul>
          <li>Siempre escucha el audio completo antes de editar</li>
          <li>Usa velocidades lentas para identificar partes específicas</li>
          <li>Mantén el volumen en niveles moderados para evitar distorsión</li>
        </ul>
      `
    },
    {
      id: 3,
      title: 'Creación de Videos Educativos',
      category: 'Video',
      icon: Video,
      difficulty: 'Intermedio',
      duration: '20 min',
      content: `
        <h3>Planificación de tu Video</h3>
        <p>Antes de comenzar a editar, planifica el contenido de tu video:</p>
        <ul>
          <li>Define el objetivo del video</li>
          <li>Crea un guion o esquema</li>
          <li>Prepara los materiales necesarios</li>
        </ul>
        
        <h3>Edición Básica de Video</h3>
        <ol>
          <li>Carga tu video en el editor</li>
          <li>Revisa el contenido completo</li>
          <li>Añade texto en momentos clave para explicar conceptos</li>
          <li>Ajusta el volumen si es necesario</li>
          <li>Captura frames importantes como imágenes</li>
        </ol>
        
        <h3>Añadiendo Texto Efectivo</h3>
        <ul>
          <li><strong>Títulos:</strong> Coloca texto en la parte superior para títulos</li>
          <li><strong>Subtítulos:</strong> Usa la parte inferior para subtítulos</li>
          <li><strong>Énfasis:</strong> Añade texto en el centro para destacar puntos importantes</li>
        </ul>
        
        <h3>Consejos para Videos Educativos</h3>
        <ul>
          <li>Mantén los videos cortos (5-10 minutos)</li>
          <li>Usa texto claro y legible</li>
          <li>Añade pausas para que los espectadores procesen la información</li>
          <li>Revisa el video completo antes de compartirlo</li>
        </ul>
      `
    },
    {
      id: 4,
      title: 'Composición y Diseño Visual',
      category: 'Imágenes',
      icon: Lightbulb,
      difficulty: 'Intermedio',
      duration: '12 min',
      content: `
        <h3>Principios de Composición</h3>
        <p>Una buena composición hace que tus imágenes sean más atractivas y efectivas:</p>
        
        <h3>Regla de los Tercios</h3>
        <p>Divide tu imagen en 9 partes iguales con dos líneas horizontales y dos verticales. Coloca elementos importantes en las intersecciones.</p>
        
        <h3>Balance y Simetría</h3>
        <ul>
          <li><strong>Balance simétrico:</strong> Elementos iguales a ambos lados</li>
          <li><strong>Balance asimétrico:</strong> Elementos diferentes pero equilibrados</li>
        </ul>
        
        <h3>Uso del Color</h3>
        <ul>
          <li>Colores cálidos (rojo, naranja) transmiten energía</li>
          <li>Colores fríos (azul, verde) transmiten calma</li>
          <li>Alto contraste llama la atención</li>
          <li>Colores complementarios crean armonía</li>
        </ul>
        
        <h3>Tipografía Efectiva</h3>
        <ul>
          <li>Usa fuentes legibles</li>
          <li>Limita a 2-3 tipos de fuente por diseño</li>
          <li>Asegura buen contraste entre texto y fondo</li>
          <li>El tamaño importa: texto muy pequeño es ilegible</li>
        </ul>
      `
    },
    {
      id: 5,
      title: 'Optimización de Archivos Multimedia',
      category: 'General',
      icon: FileText,
      difficulty: 'Avanzado',
      duration: '15 min',
      content: `
        <h3>¿Por qué Optimizar?</h3>
        <p>Los archivos optimizados se cargan más rápido, ocupan menos espacio y mantienen buena calidad.</p>
        
        <h3>Optimización de Imágenes</h3>
        <ul>
          <li><strong>Formato:</strong> JPEG para fotos, PNG para gráficos con transparencia</li>
          <li><strong>Resolución:</strong> 1920x1080 es suficiente para web</li>
          <li><strong>Compresión:</strong> Reduce el tamaño sin perder mucha calidad</li>
        </ul>
        
        <h3>Optimización de Audio</h3>
        <ul>
          <li><strong>Bitrate:</strong> 128-192 kbps es bueno para voz</li>
          <li><strong>Formato:</strong> MP3 para compatibilidad universal</li>
          <li><strong>Mono vs Estéreo:</strong> Mono para podcasts, estéreo para música</li>
        </ul>
        
        <h3>Optimización de Video</h3>
        <ul>
          <li><strong>Resolución:</strong> 720p o 1080p para web</li>
          <li><strong>Formato:</strong> MP4 con codec H.264</li>
          <li><strong>Frame rate:</strong> 30 fps es estándar</li>
          <li><strong>Bitrate:</strong> 5-10 Mbps para 1080p</li>
        </ul>
        
        <h3>Mejores Prácticas</h3>
        <ul>
          <li>Siempre guarda una copia del archivo original</li>
          <li>Prueba diferentes configuraciones</li>
          <li>Considera tu audiencia y plataforma de distribución</li>
        </ul>
      `
    },
    {
      id: 6,
      title: 'Accesibilidad en Contenido Multimedia',
      category: 'General',
      icon: Lightbulb,
      difficulty: 'Intermedio',
      duration: '10 min',
      content: `
        <h3>¿Qué es la Accesibilidad?</h3>
        <p>Hacer que tu contenido sea accesible significa que todos pueden usarlo, incluyendo personas con discapacidades.</p>
        
        <h3>Accesibilidad en Imágenes</h3>
        <ul>
          <li>Usa alto contraste entre texto y fondo</li>
          <li>No uses solo color para transmitir información</li>
          <li>Añade descripciones textuales cuando compartas</li>
        </ul>
        
        <h3>Accesibilidad en Audio</h3>
        <ul>
          <li>Habla claramente y a velocidad moderada</li>
          <li>Evita música de fondo muy alta</li>
          <li>Proporciona transcripciones cuando sea posible</li>
        </ul>
        
        <h3>Accesibilidad en Video</h3>
        <ul>
          <li>Añade subtítulos para todo el diálogo</li>
          <li>Usa texto grande y legible</li>
          <li>Describe elementos visuales importantes verbalmente</li>
          <li>Evita efectos que puedan causar convulsiones (destellos rápidos)</li>
        </ul>
        
        <h3>Beneficios</h3>
        <ul>
          <li>Alcanza una audiencia más amplia</li>
          <li>Mejora la experiencia para todos</li>
          <li>Cumple con estándares educativos</li>
          <li>Demuestra inclusividad</li>
        </ul>
      `
    }
  ]

  const quickTips = [
    {
      title: 'Organiza tus Archivos',
      description: 'Usa nombres descriptivos y mantén tu biblioteca multimedia ordenada para encontrar archivos fácilmente.'
    },
    {
      title: 'Experimenta sin Miedo',
      description: 'Usa las funciones de deshacer y rehacer. Siempre puedes volver atrás si algo no sale como esperabas.'
    },
    {
      title: 'Guarda Frecuentemente',
      description: 'Guarda tu trabajo en la biblioteca regularmente para no perder tus progresos.'
    },
    {
      title: 'Aprende de Otros',
      description: 'Observa contenido multimedia profesional y analiza qué técnicas usan.'
    },
    {
      title: 'Practica Regularmente',
      description: 'La mejor forma de mejorar es practicando. Crea proyectos pequeños frecuentemente.'
    },
    {
      title: 'Pide Retroalimentación',
      description: 'Comparte tu trabajo con compañeros y profesores para obtener opiniones constructivas.'
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="section-title">Recursos Educativos</h1>
        <p className="section-subtitle mb-12">
          Aprende a crear contenido multimedia increíble con nuestros tutoriales y guías
        </p>

        {/* Quick Tips */}
        <div className="mb-12">
          <h2 className="text-2xl font-display font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
            <Lightbulb className="text-yellow-500" size={28} />
            Consejos Rápidos
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {quickTips.map((tip, index) => (
              <div key={index} className="card hover:shadow-xl transition-all">
                <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-2">
                  {tip.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {tip.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Tutorials */}
        <div>
          <h2 className="text-2xl font-display font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
            <BookOpen className="text-primary-500" size={28} />
            Tutoriales Completos
          </h2>
          <div className="space-y-4">
            {tutorials.map((tutorial) => {
              const Icon = tutorial.icon
              const isExpanded = expandedSection === tutorial.id
              
              return (
                <div key={tutorial.id} className="card">
                  <button
                    onClick={() => toggleSection(tutorial.id)}
                    className="w-full flex items-center justify-between text-left"
                  >
                    <div className="flex items-center gap-4 flex-1">
                      <div className="p-3 bg-primary-100 dark:bg-primary-900/30 rounded-lg">
                        <Icon className="text-primary-600 dark:text-primary-400" size={24} />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-1">
                          {tutorial.title}
                        </h3>
                        <div className="flex flex-wrap gap-3 text-sm text-gray-600 dark:text-gray-400">
                          <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded">
                            {tutorial.category}
                          </span>
                          <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded">
                            {tutorial.difficulty}
                          </span>
                          <span className="px-2 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded">
                            {tutorial.duration}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="ml-4">
                      {isExpanded ? (
                        <ChevronUp className="text-gray-400" size={24} />
                      ) : (
                        <ChevronDown className="text-gray-400" size={24} />
                      )}
                    </div>
                  </button>
                  
                  {isExpanded && (
                    <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                      <div 
                        className="prose prose-sm dark:prose-invert max-w-none tutorial-content"
                        dangerouslySetInnerHTML={{ __html: tutorial.content }}
                      />
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>

        {/* External Resources */}
        <div className="mt-12 card bg-gradient-to-r from-primary-50 to-secondary-50 dark:from-primary-900/20 dark:to-secondary-900/20">
          <h2 className="text-2xl font-display font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <ExternalLink size={28} />
            Recursos Externos Recomendados
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Amplía tus conocimientos con estos recursos adicionales:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <a
              href="https://www.youtube.com/results?search_query=edicion+de+imagenes+tutorial"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-4 bg-white dark:bg-gray-800 rounded-lg hover:shadow-lg transition-all"
            >
              <Video className="text-red-500" size={24} />
              <div>
                <div className="font-semibold text-gray-900 dark:text-white">
                  Tutoriales en YouTube
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  Videos educativos sobre edición multimedia
                </div>
              </div>
            </a>
            <a
              href="https://www.canva.com/learn/design-learn-hub/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-4 bg-white dark:bg-gray-800 rounded-lg hover:shadow-lg transition-all"
            >
              <BookOpen className="text-purple-500" size={24} />
              <div>
                <div className="font-semibold text-gray-900 dark:text-white">
                  Canva Design School
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  Aprende principios de diseño visual
                </div>
              </div>
            </a>
          </div>
        </div>
      </div>

      <style jsx>{`
        .tutorial-content h3 {
          font-size: 1.25rem;
          font-weight: 700;
          margin-top: 1.5rem;
          margin-bottom: 0.75rem;
          color: var(--tw-prose-headings);
        }
        
        .tutorial-content p {
          margin-bottom: 1rem;
          line-height: 1.75;
        }
        
        .tutorial-content ul,
        .tutorial-content ol {
          margin-bottom: 1rem;
          padding-left: 1.5rem;
        }
        
        .tutorial-content li {
          margin-bottom: 0.5rem;
        }
        
        .tutorial-content strong {
          font-weight: 600;
          color: var(--tw-prose-bold);
        }
      `}</style>
    </div>
  )
}
