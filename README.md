# EduMedia - Plataforma Multimedia Educativa

Una plataforma web moderna y completa diseñada para estudiantes de enseñanza media, que permite editar imágenes, audio y video directamente desde el navegador.

## 🌟 Características

### Editores Multimedia
- **Editor de Imágenes**: Recortar, ajustar brillo/contraste, aplicar filtros, añadir texto
- **Editor de Audio**: Cortar fragmentos, ajustar volumen, cambiar velocidad de reproducción
- **Editor de Video**: Recortar, añadir texto, capturar frames, ajustar volumen

### Funcionalidades Adicionales
- 📚 Biblioteca multimedia para organizar archivos
- 🎓 Recursos educativos con tutoriales completos
- 🌓 Modo claro/oscuro
- 💾 Almacenamiento local (tus archivos nunca salen de tu dispositivo)
- 📱 Diseño responsivo y accesible
- ♿ Cumple con estándares WCAG AA

## 🚀 Instalación

### Requisitos Previos
- Node.js 16+ instalado
- npm o yarn

### Pasos de Instalación

1. **Navega al directorio del proyecto**
```bash
cd c:/xampp/htdocs/rayweb/multimedia-edu
```

2. **Instala las dependencias**
```bash
npm install
```

3. **Inicia el servidor de desarrollo**
```bash
npm run dev
```

4. **Abre tu navegador**
La aplicación se abrirá automáticamente en `http://localhost:3000`

## 🛠️ Tecnologías Utilizadas

### Frontend
- **React 18** - Biblioteca de UI
- **React Router** - Navegación
- **Vite** - Build tool y dev server
- **TailwindCSS** - Estilos y diseño responsivo

### Librerías de Edición
- **Fabric.js** - Editor de imágenes con canvas
- **Wavesurfer.js** - Visualización y edición de audio
- **Video.js** - Reproductor y editor de video

### Iconos y UI
- **Lucide React** - Iconos modernos
- **Google Fonts** - Tipografías (Inter, Poppins)

## 📁 Estructura del Proyecto

```
multimedia-edu/
├── src/
│   ├── components/         # Componentes reutilizables
│   │   ├── Navbar.jsx     # Barra de navegación
│   │   └── Footer.jsx     # Pie de página
│   ├── pages/             # Páginas de la aplicación
│   │   ├── Home.jsx       # Página de inicio
│   │   ├── MediaLibrary.jsx    # Biblioteca multimedia
│   │   ├── ImageEditor.jsx     # Editor de imágenes
│   │   ├── AudioEditor.jsx     # Editor de audio
│   │   ├── VideoEditor.jsx     # Editor de video
│   │   ├── Resources.jsx       # Recursos educativos
│   │   └── Contact.jsx         # Contacto y soporte
│   ├── context/           # Contextos de React
│   │   └── ThemeContext.jsx    # Tema claro/oscuro
│   ├── App.jsx            # Componente principal
│   ├── main.jsx           # Punto de entrada
│   └── index.css          # Estilos globales
├── public/                # Archivos estáticos
├── index.html             # HTML principal
├── package.json           # Dependencias
├── vite.config.js         # Configuración de Vite
├── tailwind.config.js     # Configuración de Tailwind
└── README.md              # Este archivo
```

## 🎨 Características de Diseño

### Paleta de Colores
- **Primario**: Azul (#0ea5e9) - Confianza y profesionalismo
- **Secundario**: Púrpura (#d946ef) - Creatividad y energía
- **Fondo claro**: Blanco y grises suaves
- **Fondo oscuro**: Grises oscuros con buen contraste

### Tipografía
- **Headings**: Poppins (600-800)
- **Body**: Inter (300-700)
- Tamaños optimizados para lectura en pantalla

### Accesibilidad
- Contraste WCAG AA compliant
- Navegación por teclado
- Etiquetas ARIA apropiadas
- Textos alternativos
- Skip links para lectores de pantalla

## 📖 Uso de los Editores

### Editor de Imágenes
1. Carga una imagen desde tu dispositivo o biblioteca
2. Selecciona la imagen en el canvas
3. Ajusta brillo, contraste y saturación con los sliders
4. Aplica filtros predefinidos (escala de grises, sepia, etc.)
5. Añade texto personalizado
6. Rota o recorta la imagen
7. Guarda en la biblioteca o descarga

### Editor de Audio
1. Carga un archivo de audio
2. Visualiza la forma de onda
3. Reproduce y navega por el audio
4. Ajusta el volumen y velocidad de reproducción
5. Selecciona regiones para recortar
6. Guarda o descarga el resultado

### Editor de Video
1. Carga un video desde tu dispositivo
2. Reproduce y navega por el contenido
3. Añade texto en posiciones personalizadas
4. Captura frames como imágenes
5. Ajusta volumen y velocidad
6. Guarda o descarga el video editado

## 💾 Almacenamiento

Todos los archivos se guardan localmente en el navegador usando:
- **localStorage** para metadatos
- **IndexedDB** (implícito) para archivos grandes
- Tus datos nunca se envían a servidores externos

## 🔧 Scripts Disponibles

```bash
# Desarrollo
npm run dev          # Inicia servidor de desarrollo

# Producción
npm run build        # Construye para producción
npm run preview      # Preview del build de producción
```

## 🌐 Navegadores Compatibles

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Opera 76+

## 📝 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Para cambios importantes:
1. Fork el proyecto
2. Crea una rama para tu feature
3. Commit tus cambios
4. Push a la rama
5. Abre un Pull Request

## 📧 Soporte

¿Necesitas ayuda? Contacta a través de:
- Email: soporte@edumedia.edu
- Sección de Contacto en la aplicación

## 🎓 Para Educadores

Esta plataforma es ideal para:
- Clases de informática y multimedia
- Proyectos de artes visuales
- Creación de contenido educativo
- Desarrollo de habilidades digitales

## 🔒 Privacidad

- No recopilamos datos personales
- No hay tracking ni analytics
- Todos los archivos permanecen en tu dispositivo
- No se requiere registro ni login

## ⚡ Rendimiento

Para mejor rendimiento:
- Usa archivos menores a 50MB
- Cierra pestañas no utilizadas
- Limpia la biblioteca regularmente
- Usa navegadores actualizados

## 🎯 Roadmap Futuro

- [ ] Colaboración en tiempo real
- [ ] Más filtros y efectos
- [ ] Exportación en múltiples formatos
- [ ] Plantillas prediseñadas
- [ ] Integración con servicios en la nube
- [ ] Modo offline completo (PWA)

---

Desarrollado con ❤️ para estudiantes
