# Luzzo Moda – Frontend E-commerce de Poleras Premium

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![Bootstrap](https://img.shields.io/badge/Bootstrap_5.3-563D7C?style=for-the-badge&logo=bootstrap&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![jQuery](https://img.shields.io/badge/jQuery_3.6-0769AD?style=for-the-badge&logo=jquery&logoColor=white)

---

## 📋 Descripción del proyecto

**Luzzo Moda** es un **e-commerce frontend** especializado en poleras de lujo para hombre, confeccionadas en **algodón pima 100%**.  
El objetivo del sitio es presentar un catálogo de productos, una ficha de producto detallada y canales de contacto claros, con un diseño moderno y responsive.

Este proyecto corresponde al **Módulo 2 – Fundamentos de Desarrollo Front-End** del **Bootcamp “Desarrollo de Aplicaciones Full Stack Python Trainee (PF1478)”** y forma parte del portafolio académico del curso.

---

## 🎯 Objetivos de aprendizaje

El proyecto busca demostrar las competencias del módulo en:

- ✅ Uso de **HTML5 semántico** para estructurar un sitio multi-página.  
- ✅ Aplicación de **CSS3 y Bootstrap 5** para lograr un diseño responsive mobile-first.  
- ✅ Implementación de **JavaScript básico y jQuery** para interacciones en la interfaz.  
- ✅ Organización de **assets** (CSS, JS, imágenes) y rutas relativas.  
- ✅ Uso de **Git y GitHub** como sistema de control de versiones y portafolio.

---

## ✨ Funcionalidades principales

- **Home (`index.html`)**
  - Hero principal con presentación de la marca y llamado a la acción.
  - Catálogo de 6 poleras premium en grilla responsive.
  - Navbar fija con navegación a las distintas secciones/páginas.
  - Footer con datos de contacto y redes sociales.

- **Página “Nosotros” (`nosotros.html`)**
  - Historia y propuesta de valor de Luzzo Moda.
  - Énfasis en la calidad del algodón pima y el enfoque en detalle.

- **Página de Producto (`producto.html`)**
  - Ficha de producto con imagen destacada, descripción y características.
  - Sección de reseñas y valoración del producto.

- **Página de Contacto (`contacto.html`)**
  - Formulario de contacto para consultas comerciales.
  - Campos básicos (nombre, correo, mensaje) con estructura lista para validaciones.

- **Interactividad (JS / jQuery)**
  - Manejo básico del DOM para algunas interacciones (por ejemplo, botones, navegación o componentes Bootstrap).
  - Base preparada para futuras mejoras como carrito de compras y mensajes dinámicos.

---

## 🛠 Tecnologías y herramientas

**Frontend**

- HTML5 semántico  
- CSS3 (Flexbox, Grid, media queries)  
- Bootstrap 5.3 (CDN)  
- JavaScript (ES6+)  
- jQuery 3.6  

**Herramientas de desarrollo**

- Visual Studio Code  
- Chrome DevTools  
- Git & GitHub  

---

## 📁 Estructura del proyecto

```bash
2025Py-M2-Ecommerce-Frontend/
│
├── index.html          # Página principal (hero + catálogo)
├── nosotros.html       # Página de presentación de la marca
├── producto.html       # Detalle de producto
├── contacto.html       # Formulario de contacto
│
├── assets/
│   ├── css/
│   │   └── styles.css  # Estilos personalizados y ajustes sobre Bootstrap
│   │
│   ├── js/
│   │   └── script.js   # Interacciones básicas con JS/jQuery
│   │
│   └── img/            # Imágenes de productos y recursos gráficos
│       ├── polera-blanca.jpg
│       ├── polera-negra.jpg
│       ├── polera-henley.jpg
│       ├── polera-rayas.jpg
│       ├── polera-oversize.jpg
│       ├── polera-oliva.jpg
│       └── fabrica-pima.jpg
│
└── .gitignore          # Configuración de archivos ignorados por Git
