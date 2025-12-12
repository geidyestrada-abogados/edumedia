# 🚀 Inicio Rápido - EduMedia

## Para Iniciar el Proyecto

### Opción 1: Comando Directo
```bash
cd c:/xampp/htdocs/rayweb/multimedia-edu
npm run dev
```

### Opción 2: Script de Windows
Haz doble clic en `iniciar.bat` (si lo creaste)

## URLs de Acceso

Una vez iniciado el servidor, abre tu navegador en:
- **Local**: http://localhost:3000
- **Red Local**: http://192.168.100.5:3000 (desde otros dispositivos en tu red)

## Estructura de Navegación

### Páginas Principales
1. **Inicio** (`/`) - Página de bienvenida
2. **Biblioteca** (`/biblioteca`) - Gestión de archivos multimedia
3. **Editor de Imágenes** (`/editor-imagenes`) - Edición de fotos
4. **Editor de Audio** (`/editor-audio`) - Edición de sonido
5. **Editor de Video** (`/editor-video`) - Edición de videos
6. **Recursos** (`/recursos`) - Tutoriales y guías
7. **Contacto** (`/contacto`) - Formulario de contacto

## Características Principales

### 🎨 Editor de Imágenes
- Cargar imágenes (JPG, PNG, GIF, WebP)
- Ajustar brillo, contraste y saturación
- Aplicar filtros (escala de grises, sepia, invertir, desenfoque)
- Rotar 90° y recortar
- Añadir texto personalizado
- Deshacer/Rehacer cambios
- Guardar en biblioteca o descargar

### 🎵 Editor de Audio
- Cargar archivos de audio (MP3, WAV, OGG)
- Visualización de forma de onda
- Controles de reproducción completos
- Ajustar volumen (0-100%)
- Cambiar velocidad (0.5x - 2x)
- Recortar fragmentos
- Exportar como WAV

### 🎬 Editor de Video
- Cargar videos (MP4, WebM, OGV)
- Reproducción con controles avanzados
- Añadir texto con posicionamiento personalizado
- Capturar frames como imágenes
- Ajustar volumen y velocidad
- Múltiples overlays de texto

### 📚 Biblioteca Multimedia
- Subir archivos (drag & drop o click)
- Filtrar por tipo (imagen/audio/video)
- Buscar por nombre
- Vista previa de archivos
- Editar, descargar o eliminar
- Todo guardado localmente

### 🎓 Recursos Educativos
- 6 tutoriales completos expandibles
- Consejos rápidos para mejorar
- Enlaces a recursos externos
- Categorización por nivel de dificultad

## Atajos de Teclado

### Navegación
- `Tab` - Navegar entre elementos
- `Enter` - Activar botones/enlaces
- `Esc` - Cerrar modales

### Editores
- `Ctrl + Z` - Deshacer (donde esté disponible)
- `Ctrl + Y` - Rehacer (donde esté disponible)
- `Espacio` - Play/Pause en editores de audio/video

## Modo Claro/Oscuro

Haz clic en el icono de sol/luna en la barra de navegación para cambiar entre temas.

## Almacenamiento

- Todos los archivos se guardan en **localStorage** de tu navegador
- Máximo recomendado: 50MB por archivo
- Los datos **NO** se envían a ningún servidor
- Para limpiar datos: Abre DevTools > Application > Local Storage > Clear

## Solución de Problemas

### El servidor no inicia
```bash
# Limpia caché y reinstala
npm cache clean --force
npm install
npm run dev
```

### Error de puerto ocupado
```bash
# Cambia el puerto en vite.config.js
server: {
  port: 3001  // Cambia a otro puerto
}
```

### Archivos no se guardan
- Verifica que tu navegador permita localStorage
- Comprueba el espacio disponible en el navegador
- Intenta con archivos más pequeños

### Rendimiento lento
- Cierra otras pestañas del navegador
- Usa archivos menores a 50MB
- Limpia la biblioteca regularmente
- Actualiza tu navegador

## Comandos Útiles

```bash
# Instalar dependencias
npm install

# Iniciar desarrollo
npm run dev

# Construir para producción
npm run build

# Vista previa de producción
npm run preview

# Limpiar caché
npm cache clean --force
```

## Requisitos del Sistema

- **Node.js**: 16 o superior
- **npm**: 7 o superior
- **Navegador**: Chrome 90+, Firefox 88+, Safari 14+, Edge 90+
- **RAM**: Mínimo 4GB (recomendado 8GB)
- **Espacio en disco**: ~500MB para node_modules

## Tecnologías Utilizadas

- **React 18** - Framework de UI
- **Vite** - Build tool ultrarrápido
- **TailwindCSS** - Estilos utility-first
- **Fabric.js** - Canvas para edición de imágenes
- **Wavesurfer.js** - Visualización de audio
- **Video.js** - Reproductor de video
- **Lucide React** - Iconos modernos

## Accesibilidad

- ✅ Navegación por teclado completa
- ✅ Etiquetas ARIA apropiadas
- ✅ Alto contraste (WCAG AA)
- ✅ Skip links para lectores de pantalla
- ✅ Textos alternativos en imágenes

## Privacidad y Seguridad

- 🔒 Sin recopilación de datos
- 🔒 Sin tracking ni analytics
- 🔒 Archivos guardados localmente
- 🔒 Sin registro ni login requerido
- 🔒 Sin conexión a servidores externos

## Soporte

Para ayuda adicional:
- Revisa la sección **Recursos** en la aplicación
- Consulta las **FAQs** en Contacto
- Lee el **README.md** completo

## Licencia

MIT License - Código abierto y gratuito

---

**¡Disfruta creando contenido multimedia educativo! 🎨🎵🎬**
