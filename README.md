# Chazuta Ancestral

Chazuta Ancestral es una página web moderna, elegante y cálida diseñada como un catálogo digital interactivo para la promoción y visibilización de la cerámica artesanal del distrito de Chazuta, San Martín, Perú.

## Sobre el proyecto

La plataforma funciona como una ventana de difusión cultural y catálogo de productos que permite a los usuarios explorar las piezas de alfarería tradicional, comprender su procedencia, valorar el trabajo hecho a mano y conocer a las asociaciones de artesanos locales. Al tratarse de un catálogo informativo y cultural, el sitio web no realiza transacciones comerciales ni cuenta con pasarela de pagos.

## Contexto de investigación

Este desarrollo web se ha realizado en el marco de la investigación científica:

“Social media marketing para la promoción de cerámica en las asociaciones artesanales del distrito Chazuta”

La plataforma constituye el resultado de la actividad de diseño, maquetación e implementación de un catálogo digital interactivo de productos cerámicos, concebido como herramienta tecnológica para el fortalecimiento de la promoción de la artesanía local en medios digitales.

## Objetivo de la plataforma

El objetivo primordial del sitio es valorizar la cerámica chazutina mediante la exposición organizada de sus obras, transmitiendo la tradición cultural y facilitando el contacto directo entre los potenciales interesados y los gremios productores para impulsar el desarrollo socioeconómico de la zona.

## Asociaciones consideradas

La plataforma integra a las dos asociaciones de artesanos más representativas de la localidad, cuyos datos y descripciones provienen de la información preliminar provista por el equipo:

- **Centro Artesanal Yana Rumi**: Asociación de maestras alfareras dedicadas al modelado tradicional y a la transferencia intergeneracional de saberes.
- **Wasichay – Artesanía Ancestral Chazutina**: Colectivo familiar centrado en preservar la iconografía geométrica ancestral inspirada en la cosmovisión amazónica.

## Funcionalidades

El sitio web está implementado como una Single Page Application (SPA) y cuenta con las siguientes funcionalidades operativas:

- **Catálogo de productos interactivo**: Exposición visual de las piezas artesanales en una cuadrícula responsiva.
- **Filtros en frontend**: Segmentación inmediata de los productos por categorías a través de controles interactivos (pills).
- **Detalle de productos en modal**: Lightbox que despliega la ficha técnica de cada pieza (técnica, asociación que la elabora y disponibilidad).
- **Información detallada de asociaciones**: Fichas expandibles mediante un modal dedicado donde se expone la reseña de cada asociación, su propósito y técnicas.
- **Galería de imágenes con Lightbox**: Cuadrícula de fotos sobre el proceso de taller que permite navegación interactiva a pantalla completa (Anterior, Siguiente y Cerrar).
- **Navegación fluida y responsiva**: Navbar superior persistente con scroll suave anclado a cada sección y soporte para móviles mediante menú hamburguesa desplegable.
- **Formulario de contacto visual**: Formulario con campos de Nombre, Correo y Mensaje que intercepta el envío y muestra un aviso informando sobre la futura implementación del módulo.

## Tecnologías utilizadas

El proyecto está construido sobre las siguientes dependencias de software:

- **React (v19.2.8)**: Librería base para la construcción de interfaces de usuario mediante componentes.
- **React DOM (v19.2.8)**: Punto de entrada para el renderizado en el navegador.
- **Lucide React (v1.31.0)**: Set de iconos vectoriales ligeros.
- **Vite (v8.2.0)**: Entorno y herramienta de empaquetado para el frontend.
- **Oxlint (v1.75.0)**: Herramienta de análisis estático del código (linter).

## Estructura del proyecto

La organización de los archivos en el repositorio se distribuye de la siguiente manera:

```text
chazuta-ancestral/
├── index.html
├── package.json
├── vite.config.js
├── README.md
├── create_placeholders.py
├── copy_assets.py
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── assets/
    │   └── images/
    │       ├── img_1.jpg
    │       ├── img_2.jpg
    │       ├── img_3.jpg
    │       ├── img_14.jpg
    │       └── [img_4.jpg a img_20.jpg (archivos dummy)]
    ├── data/
    │   ├── products.js
    │   └── associations.js
    └── components/
        ├── Navbar.jsx
        ├── Hero.jsx
        ├── Tradition.jsx
        ├── ProductCatalog.jsx
        ├── ProductCard.jsx
        ├── ProductModal.jsx
        ├── FeaturedSection.jsx
        ├── Associations.jsx
        ├── ChazutaSection.jsx
        ├── Gallery.jsx
        ├── Contact.jsx
        └── ImageWithFallback.jsx
```

## Componentes principales

- **`Navbar`**: Controla el menú superior, el estado del scroll (transparencia y sombra) y el menú hamburguesa móvil.
- **`Hero`**: Renderiza la cabecera promocional de bienvenida con los botones de llamada a la acción.
- **`Tradition`**: Presenta la reseña histórica de la alfarería tradicional y sus tres pilares organizacionales.
- **`ProductCatalog`**, **`ProductCard`** y **`ProductModal`**: Módulos responsables de renderizar el catálogo completo, la visualización de la tarjeta del producto con transiciones al hacer hover, y la ventana emergente con especificaciones técnicas detalladas.
- **`FeaturedSection`**: Espacio destacado con el lema del proyecto y una composición fotográfica.
- **`Associations`**: Tarjetas de las asociaciones Yana Rumi y Wasichay, enlazadas a un modal detallado sobre sus procesos y propósitos.
- **`ChazutaSection`**: Presenta el contexto geográfico de Chazuta y tres tarjetas con los conceptos de Cultura, Patrimonio y Artesanía.
- **`Gallery`**: Cuadrícula de fotos con un visualizador Lightbox que permite hojear las imágenes.
- **`Contact`**: Formulario visual para el envío de mensajes e información de correo y redes sociales.
- **`ImageWithFallback`**: Componente de seguridad que intercepta las imágenes no cargadas o archivos de 1x1 píxeles y renderiza en su lugar un placeholder SVG estilizado con iconografía tradicional de Chazuta.

## Gestión de productos

Los productos se administran en formato de arreglo de objetos en el archivo `src/data/products.js`. Para modificar el catálogo se debe editar este archivo añadiendo, eliminando o modificando elementos con el siguiente formato:

```javascript
{
  id: 1,
  name: "Tinaja tradicional",
  category: "Tradicional",
  image: img_3,
  description: "Pieza artesanal de arcilla inspirada en las formas tradicionales de la alfarería chazutina...",
  association: "Centro Artesanal Yana Rumi",
  technique: "Elaboración manual con técnica de modelado por acordes y quema a campo abierto.",
  available: true
}
```

Las categorías válidas para el filtrado son: `"Tradicional"`, `"Utilitaria"` y `"Decorativa"`.

## Gestión de imágenes

Las imágenes se guardan en el directorio `src/assets/images/` y se importan estáticamente en los archivos de datos (`products.js` y `associations.js`).
El proyecto sigue una nomenclatura secuencial (`img_1.jpg` a `img_20.jpg`):

- **`img_1.jpg`**: Composición del Hero.
- **`img_2.jpg`**: Foto de manos trabajando en arcilla para la sección de historia.
- **`img_3.jpg`**: Producto "Tinaja tradicional".
- **`img_14.jpg`**: Paisaje del río Huallaga en Chazuta.
- **`img_4.jpg` a `img_10.jpg`**: Productos del catálogo.
- **`img_11.jpg`**: Imagen decorativa de la sección lema.
- **`img_12.jpg` y `img_13.jpg`**: Fotografías de las asociaciones.
- **`img_15.jpg` a `img_20.jpg`**: Galería de fotos del taller.

*Nota:* Los archivos no generados aún están inicializados como imágenes vacías de 1x1 píxeles en el disco. Al guardar sobre ellos las fotografías definitivas con el mismo nombre y extensión, la interfaz las cargará automáticamente sin requerir cambios de código.

## Categorías

Las categorías de clasificación de cerámica implementadas en la plataforma son:

- **Tradicional**
- **Utilitaria**
- **Decorativa**

## Instalación

Para configurar el entorno local e instalar las dependencias del proyecto, ejecute el siguiente comando en la raíz del proyecto:

```bash
npm install
```

## Ejecución en desarrollo

Para iniciar el servidor de desarrollo local con recarga rápida (HMR), ejecute:

```bash
npm run dev
```

## Compilación

Para generar los archivos estáticos de producción optimizados en el directorio `dist/`, ejecute:

```bash
npm run build
```

## Vista previa de producción

Para levantar localmente la versión de producción previamente compilada y validar su correcto funcionamiento, ejecute:

```bash
npm run preview
```

## Personalización

- **Textos de las secciones**: Modificar las etiquetas directamente dentro del código JSX de cada componente en `src/components/`.
- **Nuevos productos**: Editar el listado en `src/data/products.js` cuidando importar previamente el recurso de imagen.
- **Fotografías**: Reemplazar los archivos correspondientes en `src/assets/images/` respetando los nombres de archivo y extensiones `img_X.jpg`.
- **Datos de contacto**: Modificar las constantes al inicio del archivo `src/components/Contact.jsx` (`CONTACT_EMAIL`, `SOCIAL_FACEBOOK`, `SOCIAL_INSTAGRAM`).

## Información temporal

Ciertos datos en la plataforma son demostrativos para asegurar la integridad de la interfaz antes del trabajo de campo:

- **Imágenes secundarias y de galería**: Inicializadas como archivos dummy de 1x1 píxeles (sustituidas en la UI por placeholders vectoriales de grecas).
- **Descripciones técnicas e historias expandidas**: Textos descriptivos de muestra estructurados para simular el contenido real de los talleres.
- **Correo de contacto**: Se utiliza de manera provisional `contacto@chazutaancestral.pe`.
- **Enlaces a redes sociales**: Direccionan temporalmente a `#`.

## Alcance

### Incluye
- Interfaz interactiva de página única (SPA).
- Catálogo de productos completo con ficha detallada en modal.
- Filtro dinámico en el cliente.
- Galería fotográfica integrada con visor Lightbox.
- Modales de información extendida de asociaciones artesanas.
- Formulario de contacto integrado con simulación de envío y notificación.
- Fallback automático para imágenes no disponibles.

### No incluye
- Carrito de compras ni selección de cantidades.
- Pasarela de pago ni cobros electrónicos.
- Autenticación de usuarios, perfiles ni registros.
- Panel de administración web para subir productos (el catálogo es estático en frontend).
- Backend, API REST externa ni bases de datos de servidor.

## Consideraciones académicas

Esta herramienta web ha sido diseñada exclusivamente como un recurso de soporte interactivo para evaluar la efectividad de las estrategias de marketing digital y promoción en redes sociales dentro del ecosistema artesanal de Chazuta.

## Créditos

- **Universidad Nacional de San Martín**
- **Facultad de Ciencias Económicas**
- **San Martín – Perú**

## Nota sobre el contenido artesanal

Toda la información referente a las piezas cerámicas, iconografías, técnicas y nombres de las maestras y maestros artesanos mostrada en esta plataforma está sujeta a derechos de autor y propiedad intelectual colectiva. Su uso y difusión externa debe contar con la expresa autorización de las asociaciones involucradas, respetando su identidad cultural y patrimonio.
