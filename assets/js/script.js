/**
 * ==========================================
 * TECHSTORE - JavaScript personalizado
 * ==========================================
 * Proyecto: E-commerce TechStore
 * Bootcamp Full Stack Python - Módulo 2
 * Descripción: Funcionalidades jQuery para la tienda online TechStore
 * Tecnologías: jQuery 3.6, Bootstrap 5.3
 * Autor: Bootcamp Student
 * Fecha: 2024
 * ==========================================
 */

// Esperar a que el DOM esté completamente cargado
$(document).ready(function() {

    console.log('TechStore JavaScript cargado correctamente');

    // ==========================================
    // 1. VARIABLES GLOBALES
    // ==========================================
    let carrito = [];
    let carritoCount = 0;

    // ==========================================
    // 2. INICIALIZACIÓN
    // ==========================================

    /**
     * Cargar carrito desde localStorage al iniciar
     */
    function inicializarCarrito() {
        const carritoGuardado = localStorage.getItem('techstore_carrito');
        if (carritoGuardado) {
            carrito = JSON.parse(carritoGuardado);
            carritoCount = carrito.length;
            actualizarContadorCarrito();
        }
    }

    // Inicializar carrito al cargar la página
    inicializarCarrito();

    // ==========================================
    // 3. ANIMACIONES DE ENTRADA
    // ==========================================

    /**
     * Animación fade-in para las tarjetas de productos
     * Se ejecuta cuando las cards entran en el viewport
     */
    function animarProductCards() {
        $('.product-card').each(function(index) {
            const card = $(this);
            // Añadir opacidad 0 inicialmente
            card.css('opacity', '0');

            // Animar con delay progresivo
            setTimeout(function() {
                card.animate({
                    opacity: 1
                }, 600, 'swing');
            }, index * 100);
        });
    }

    // Ejecutar animación de cards
    if ($('.product-card').length > 0) {
        animarProductCards();
    }

    // ==========================================
    // 4. CARRITO DE COMPRAS
    // ==========================================

    /**
     * Actualizar el contador del carrito en el navbar
     */
    function actualizarContadorCarrito() {
        $('#carrito-count').text(carritoCount);

        // Animación de pulso al actualizar
        $('#carrito-count').addClass('animate__animated animate__pulse');
        setTimeout(function() {
            $('#carrito-count').removeClass('animate__animated animate__pulse');
        }, 1000);
    }

    /**
     * Agregar producto al carrito
     */
    $('.btn-add-cart').on('click', function(e) {
        e.preventDefault();

        // Obtener datos del producto desde los atributos data
        const nombreProducto = $(this).data('name');
        const precioProducto = parseFloat($(this).data('price'));
        const cantidad = $('#product-quantity').length > 0 ? parseInt($('#product-quantity').val()) : 1;

        // Crear objeto producto
        const producto = {
            id: Date.now(), // ID único basado en timástamp
            nombre: nombreProducto,
            precio: precioProducto,
            cantidad: cantidad,
            subtotal: precioProducto * cantidad
        };

        // Agregar al array del carrito
        carrito.push(producto);
        carritoCount += cantidad;

        // Guardar en localStorage
        localStorage.setItem('techstore_carrito', JSON.stringify(carrito));

        // Actualizar contador
        actualizarContadorCarrito();

        // mástrar toast de confirmación
        mostrarToast(`${nombreProducto} agregado al carrito`, 'success');

        // Efecto visual en el botón
        const btnOriginal = $(this);
        btnOriginal.html('<i class="fas fa-check me-2"></i>¡Agregado!');
        btnOriginal.addClass('btn-success').removeClass('btn-primary');

        setTimeout(function() {
            btnOriginal.html('<i class="fas fa-cart-plus me-2"></i>Agregar al Carrito');
            btnOriginal.addClass('btn-primary').removeClass('btn-success');
        }, 2000);
    });

    /**
     * mástrar contenido del carrito en el modal
     */
    $('#carritoModal').on('show.bs.modal', function() {
        actualizarVistaCarrito();
    });

    /**
     * Actualizar la vista del carrito en el modal
     */
    function actualizarVistaCarrito() {
        const carritoItems = $('#carrito-items');
        const carritoTotal = $('#carrito-total');

        // Si el carrito está vacíoo
        if (carrito.length === 0) {
            carritoItems.html(`
                <div class="text-center py-5 text-muted">
                    <i class="fas fa-shopping-cart fa-3x mb-3"></i>
                    <p>Tu carrito está vacíoo</p>
                    <p class="small">¡Agrega productos increíbles!</p>
                </div>
            `);
            carritoTotal.addClass('d-none');
            return;
        }

        // Generar HTML de items del carrito
        let html = '<div class="list-group">';
        let total = 0;

        carrito.forEach(function(item, index) {
            total += item.subtotal;
            html += `
                <div class="list-group-item">
                    <div class="row align-items-center">
                        <div class="col-md-6">
                            <h6 class="mb-1">${item.nombre}</h6>
                            <small class="text-muted">Cantidad: ${item.cantidad}</small>
                        </div>
                        <div class="col-md-4 text-md-end">
                            <strong class="text-primary">$${item.subtotal.toFixed(0)}</strong>
                        </div>
                        <div class="col-md-2 text-md-end">
                            <button class="btn btn-sm btn-danger btn-remove-item" data-index="${index}">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </div>
                </div>
            `;
        });

        html += '</div>';
        carritoItems.html(html);

        // mástrar total
        $('#total-precio').text('$' + total.toFixed(0));
        carritoTotal.removeClass('d-none');

        // Agregar evento a botones de eliminar
        $('.btn-remove-item').on('click', function() {
            const index = $(this).data('index');
            eliminarDelCarrito(index);
        });
    }

    /**
     * Eliminar producto del carrito
     */
    function eliminarDelCarrito(index) {
        const productoEliminado = carrito[index];
        carritoCount -= productoEliminado.cantidad;
        carrito.splice(index, 1);

        // Actualizar localStorage
        localStorage.setItem('techstore_carrito', JSON.stringify(carrito));

        // Actualizar vistas
        actualizarContadorCarrito();
        actualizarVistaCarrito();

        mostrarToast('Producto eliminado del carrito', 'warning');
    }

    /**
     * Proceder al checkout (simulado)
     */
    $('#btn-checkout').on('click', function() {
        if (carrito.length === 0) {
            mostrarToast('Tu carrito está vacíoo', 'warning');
            return;
        }

        // Simulación de checkout
        const total = carrito.reduce((sum, item) => sum + item.subtotal, 0);

        mostrarToast(`Procesando compra por $${total.toFixed(0)}...`, 'info');

        setTimeout(function() {
            mostrarToast('¡Compra realizada con éxito! Gracias por tu compra.', 'success');

            // Vaciar carrito
            carrito = [];
            carritoCount = 0;
            localStorage.removeItem('techstore_carrito');

            // Actualizar vistas
            actualizarContadorCarrito();
            actualizarVistaCarrito();

            // Cerrar modal
            setTimeout(function() {
                $('#carritoModal').modal('hide');
            }, 2000);
        }, 1500);
    });

    // ==========================================
    // 5. Notificaciones toast
    // ==========================================

    /**
     * mástrar notificación toast
     * @param {string} mensaje - Mensaje a mástrar
     * @param {string} tipo - Tipo de toast: success, warning, danger, info
     */
    function mostrarToast(mensaje, tipo = 'success') {
        const toast = $('#cartToast');
        const toastBody = $('#toast-mássage');

        // Configurar colores según tipo
        const colores = {
            'success': 'bg-success',
            'warning': 'bg-warning',
            'danger': 'bg-danger',
            'info': 'bg-info'
        };

        // Remover clases anteriores y agregar nueva
        toast.removeClass('bg-success bg-warning bg-danger bg-info');
        toast.addClass(colores[tipo] || colores.success);

        // Configurar mensaje
        toastBody.text(mensaje);

        // mástrar toast usando Bootstrap 5
        const bsToast = new bootstrap.Toast(toast[0], {
            animation: true,
            autohide: true,
            delay: 3000
        });
        bsToast.show();
    }

    // ==========================================
    // 6. Scroll suave
    // ==========================================

    /**
     * Scroll suave para enlaces internos
     */
    $('a.smooth-scroll, a[href^="#"]').on('click', function(e) {
        const target = $(this).attr('href');

        // Solo aplicar si es un ancla (#)
        if (target.indexOf('#') === 0 && target.length > 1) {
            const targetElement = $(target);

            if (targetElement.length) {
                e.preventDefault();

                $('html, body').animate({
                    scrollTop: targetElement.offset().top - 80
                }, 800, 'swing');
            }
        }
    });

    // ==========================================
    // 7. Efectos al pasar el mouse en productos
    // ==========================================

    /**
     * Efectos extra al pasar el mouse en las tarjetas
     */
    $('.product-card').hover(
        function() {
            // Al entrar el mouse
            $(this).find('.btn-outline-primary').fadeIn(200);
        },
        function() {
            // Al salir el mouse
            $(this).find('.btn-outline-primary').fadeIn(200);
        }
    );

    // ==========================================
    // 8. Detalle de producto - galería de miniaturas
    // ==========================================

    /**
     * Cambiar imagen principal al hacer click en miniaturas
     */
    $('.miniatura-image').on('click', function() {
        const newImage = $(this).data('image');

        // Actualizar imagen principal con efecto de desvanecido
        $('#mainProductImage').fadeOut(200, function() {
            $(this).attr('src', newImage).fadeIn(200);
        });

        // Actualizar clase active
        $('.miniatura-image').removeClass('active');
        $(this).addClass('active');
    });

    // ==========================================
    // 9. Selector de cantidad (detalle de producto)
    // ==========================================

    /**
     * Incrementar cantidad
     */
    $('#qty-increase').on('click', function() {
        const input = $('#product-quantity');
        const currentVal = parseInt(input.val());
        const maxVal = parseInt(input.attr('max'));

        if (currentVal < maxVal) {
            input.val(currentVal + 1);
        }
    });

    /**
     * Decrementar cantidad
     */
    $('#qty-decrease').on('click', function() {
        const input = $('#product-quantity');
        const currentVal = parseInt(input.val());
        const minVal = parseInt(input.attr('min'));

        if (currentVal > minVal) {
            input.val(currentVal - 1);
        }
    });

    // ==========================================
    // 10. Formulario de newsletter
    // ==========================================

    /**
     * Validación y envío del formulario de newsletter
     */
    $('#newsletter-form').on('submit', function(e) {
        e.preventDefault();

        const emailInput = $(this).find('input[type="email"]');
        const email = emailInput.val();

        // Validación básica
        if (email && validarEmail(email)) {
            mostrarToast('¡Gracias por suscribirte! Recibirás nuestras ofertas.', 'success');
            emailInput.val(''); // Limpiar input
        } else {
            mostrarToast('Por favor ingresa un email válido', 'warning');
        }
    });

    /**
     * Validar formato de email
     */
    function validarEmail(email) {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    }

    // ==========================================
    // 11. Efecto de scroll en el navbar
    // ==========================================

    /**
     * Cambiar estilo del navbar al hacer scroll
     */
    $(window).on('scroll', function() {
        const navbar = $('.custom-navbar');

        if ($(window).scrollTop() > 50) {
            navbar.addClass('navbar-scrolled');
            navbar.css('box-shadow', '0 4px 12px rgba(0, 0, 0, 0.15)');
        } else {
            navbar.removeClass('navbar-scrolled');
            navbar.css('box-shadow', '0 4px 6px rgba(0, 0, 0, 0.1)');
        }
    });

    // ==========================================
    // 12. carga diferida DE IMÁGENES (Opcional)
    // ==========================================

    /**
     * Implementación básica de carga diferida para imágenes
     */
    function lazyLoadImages() {
        const images = $('img[data-src]');

        images.each(function() {
            const img = $(this);
            const src = img.data('src');

            // Crear observer para detectar cuando la imagen entra en viewport
            const observer = new IntersectionObserver(function(entries) {
                entries.forEach(function(entry) {
                    if (entry.isIntersecting) {
                        img.attr('src', src);
                        img.removeAttr('data-src');
                        observer.unobserve(entry.target);
                    }
                });
            });

            observer.observe(img[0]);
        });
    }

    // Inicializar carga diferida si hay imágenes con data-src
    if ($('img[data-src]').length > 0) {
        lazyLoadImages();
    }

    // ==========================================
    // 13. Búsqueda en tiempo real (pendiente)
    // ==========================================

    /**
     * Filtrar productos en tiempo real mientras se escribe
     * Esta es una funcionalidad preparada para futuras implementaciones
     */
    $('#search-input').on('keyup', function() {
        const searchTerm = $(this).val().toLowerCase();

        $('.product-card').each(function() {
            const productName = $(this).find('.card-title').text().toLowerCase();
            const productDesc = $(this).find('.card-text').text().toLowerCase();

            if (productName.includes(searchTerm) || productDesc.includes(searchTerm)) {
                $(this).parent().fadeIn(300);
            } else {
                $(this).parent().fadeOut(300);
            }
        });
    });

    // ==========================================
    // 14. Tooltips de Bootstrap
    // ==========================================

    /**
     * Inicializar todos los tooltips de Bootstrap
     */
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    const tooltipList = tooltipTriggerList.map(function(tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });

    // ==========================================
    // 15. Popovers de Bootstrap
    // ==========================================

    /**
     * Inicializar todos los popovers de Bootstrap
     */
    const popoverTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="popover"]'));
    const popoverList = popoverTriggerList.map(function(popoverTriggerEl) {
        return new bootstrap.Popover(popoverTriggerEl);
    });

    // ==========================================
    // 16. Animaciones al hacer scroll
    // ==========================================

    /**
     * Revelar elementos al hacer scroll
     */
    function revelarElementos() {
        const elementos = $('.fade-in-scroll');

        elementos.each(function() {
            const elementTop = $(this).offset().top;
            const elementBottom = elementTop + $(this).outerHeight();
            const viewportTop = $(window).scrollTop();
            const viewportBottom = viewportTop + $(window).height();

            if (elementBottom > viewportTop && elementTop < viewportBottom) {
                $(this).addClass('visible');
            }
        });
    }

    // Ejecutar al hacer scroll
    $(window).on('scroll', revelarElementos);

    // Ejecutar al cargar
    revelarElementos();

    // ==========================================
    // 17. Contador animado (estadísticas)
    // ==========================================

    /**
     * Animar números en las estadísticas
     */
    function animarContadores() {
        $('.stat-box h3').each(function() {
            const elemento = $(this);
            const textoOriginal = elemento.text();
            const numero = parseInt(textoOriginal.replace(/\D/g, ''));

            if (!isNaN(numero)) {
                let contador = 0;
                const incremento = numero / 50; // Dividir en 50 pasos

                const intervalo = setInterval(function() {
                    contador += incremento;

                    if (contador >= numero) {
                        elemento.text(textoOriginal);
                        clearInterval(intervalo);
                    } else {
                        elemento.text(Math.floor(contador) + (textoOriginal.includes('+') ? '+' : '') + (textoOriginal.includes('%') ? '%' : ''));
                    }
                }, 30);
            }
        });
    }

    // Ejecutar animación de contadores si existen en la página
    if ($('.stat-box').length > 0) {
        // Ejecutar cuando la sección sea visible
        $(window).on('scroll', function() {
            const statSection = $('.stat-box').first();
            if (statSection.length) {
                const statTop = statSection.offset().top;
                const windowBottom = $(window).scrollTop() + $(window).height();

                if (windowBottom > statTop && !statSection.hasClass('counted')) {
                    statSection.addClass('counted');
                    animarContadores();
                }
            }
        });
    }

    // ==========================================
    // 18. Cierre automático del menú móvil
    // ==========================================

    /**
     * Cerrar menú móvil al hacer click en un link
     */
    $('.navbar-nav .nav-link').on('click', function() {
        if ($(window).width() < 992) {
            $('.navbar-collapse').collapse('hide');
        }
    });

    // ==========================================
    // 19. Botón volver arriba (idea futura)
    // ==========================================

    /**
     * mástrar/ocultar botón de volver arriba
     */
    function toggleBackToTop() {
        const backToTop = $('#back-to-top');

        if ($(window).scrollTop() > 300) {
            backToTop.fadeIn(300);
        } else {
            backToTop.fadeOut(300);
        }
    }

    $(window).on('scroll', toggleBackToTop);

    /**
     * Click en botón volver arriba
     */
    $('#back-to-top').on('click', function(e) {
        e.preventDefault();
        $('html, body').animate({
            scrollTop: 0
        }, 800, 'swing');
    });

    // ==========================================
    // 20. Logs y debug
    // ==========================================

    /**
     * Log de información útil para desarrollo
     */
    console.log('='.repeat(50));
    console.log('TechStore E-commerce - Módulo 2');
    console.log('Bootcamp Full Stack Python');
    console.log('='.repeat(50));
    console.log('jQuery Version:', $.fn.jquery);
    console.log('Productos en carrito:', carritoCount);
    console.log('='.repeat(50));

}); // Fin de document.ready


/**
 * ==========================================
 * FUNCIONES GLOBALES (fuera de document.ready)
 * ==========================================
 */

/**
 * Función para formatear precios
 */
function formatearPrecio(precio) {
    return '$' + precio.toFixed(0).replace(/\d(?=(\d{3})+\.)/g, '$&,');
}

/**
 * Función para validar formularios
 */
function validarFormulario(formulario) {
    let valido = true;

    formulario.find('input[required], textarea[required], select[required]').each(function() {
        if (!$(this).val()) {
            $(this).addClass('is-invalid');
            valido = false;
        } else {
            $(this).removeClass('is-invalid');
        }
    });

    return valido;
}

/**
 * Función para obtener parámetros de la URL
 */
function obtenerParametroURL(nombre) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(nombre);
}

// ==========================================
// FIN DEL ARCHIVO
// ==========================================














