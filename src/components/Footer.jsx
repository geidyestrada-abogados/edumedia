import { Heart, Github, Mail } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-50 dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About */}
          <div>
            <h3 className="font-display font-bold text-lg mb-3 text-gray-900 dark:text-white">
              EduMedia
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              Plataforma educativa multimedia diseñada para estudiantes de enseñanza media.
              Crea, edita y aprende con nuestras herramientas interactivas.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display font-bold text-lg mb-3 text-gray-900 dark:text-white">
              Enlaces Rápidos
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="/recursos" className="text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                  Tutoriales
                </a>
              </li>
              <li>
                <a href="/recursos" className="text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                  Guías de uso
                </a>
              </li>
              <li>
                <a href="/contacto" className="text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                  Soporte
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display font-bold text-lg mb-3 text-gray-900 dark:text-white">
              Contacto
            </h3>
            <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 text-sm mb-2">
              <Mail size={16} />
              <span>soporte@edumedia.edu</span>
            </div>
            <div className="flex space-x-3 mt-4">
              <a
                href="#"
                className="p-2 bg-gray-200 dark:bg-gray-700 rounded-lg hover:bg-primary-100 dark:hover:bg-primary-900/30 transition-colors"
                aria-label="GitHub"
              >
                <Github size={20} className="text-gray-700 dark:text-gray-300" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-700">
          <p className="text-center text-sm text-gray-600 dark:text-gray-400 flex items-center justify-center gap-1">
            © {currentYear} EduMedia. Hecho con <Heart size={16} className="text-red-500" fill="currentColor" /> para estudiantes
          </p>
          <p className="text-center text-sm text-gray-600 dark:text-gray-400 flex items-center justify-center gap-1">© Rayden La Hoz García</p>
        </div>
      </div>
    </footer>
  )
}
