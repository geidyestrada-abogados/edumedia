export default function Test() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
          Página de Prueba
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400">
          Si ves esto, React está funcionando correctamente.
        </p>
        <div className="mt-8 p-6 bg-white dark:bg-gray-800 rounded-lg shadow-lg">
          <h2 className="text-2xl font-bold mb-4">Estado del Sistema:</h2>
          <ul className="space-y-2">
            <li className="text-green-600">✓ React cargado</li>
            <li className="text-green-600">✓ TailwindCSS funcionando</li>
            <li className="text-green-600">✓ Tema oscuro/claro activo</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
