document.addEventListener('DOMContentLoaded', function() {
    // Menu toggle para mobile
    const menuToggle = document.getElementById('menuToggle');
    const nav = document.querySelector('.nav');
    
    if (menuToggle && nav) {
        menuToggle.addEventListener('click', function() {
            nav.classList.toggle('active');
        });
        
        // Cerrar menu al hacer clic en enlace
        const navLinks = nav.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                nav.classList.remove('active');
            });
        });
    }
    
    // Cargar menú de productos (NUEVA VERSIÓN)
    cargarMenu();
    
    // Cargar comentarios
    cargarComentarios();
    
    // Inicializar banner slider
    initBannerSlider();
    
    // Smooth scroll para enlaces internos
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            
            // Solo para enlaces internos
            if (href !== '#') {
                e.preventDefault();
                
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);
                
                if (targetElement) {
                    // Calcular posición considerando el header fijo
                    const headerHeight = document.querySelector('.header').offsetHeight;
                    const targetPosition = targetElement.offsetTop - headerHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
});

// ==================== FUNCIONES DEL MENÚ (NUEVA VERSIÓN) ====================

// Función para cargar y mostrar productos por categorías
async function cargarMenu() {
    const menuGrid = document.getElementById('menuGrid');
    if (!menuGrid) return;

    try {
        const response = await fetch('php/productos.php');
        const data = await response.json();
        
        if (data.success && data.productos.length > 0) {
            // Agrupar productos por categoría
            const productosPorCategoria = agruparPorCategoria(data.productos);
            
            // Generar HTML organizado por categorías
            menuGrid.innerHTML = generarMenuPorCategorias(productosPorCategoria);
            
            // Inicializar filtros
            inicializarFiltros();
        } else {
            menuGrid.innerHTML = '<div class="loading">No hay productos disponibles en este momento.</div>';
        }
    } catch (error) {
        console.error('Error al cargar el menú:', error);
        menuGrid.innerHTML = '<div class="loading">Error al cargar el menú. Por favor, intente más tarde.</div>';
    }
}

// Función para agrupar productos por categoría
function agruparPorCategoria(productos) {
    const categorias = {};
    
    // Definir orden de las categorías
    const ordenCategorias = ['Especial', 'Plato Principal', 'Entrada', 'Postre', 'Bebida'];
    
    // Inicializar categorías
    ordenCategorias.forEach(categoria => {
        categorias[categoria] = [];
    });
    
    // Agrupar productos
    productos.forEach(producto => {
        if (categorias[producto.categoria]) {
            categorias[producto.categoria].push(producto);
        } else {
            categorias[producto.categoria] = [producto];
        }
    });
    
    return categorias;
}

// Función para generar icono según categoría
function obtenerIconoCategoria(categoria) {
    const iconos = {
        'Especial': 'fas fa-crown',
        'Plato Principal': 'fas fa-utensils',
        'Entrada': 'fas fa-appetizer',
        'Postre': 'fas fa-ice-cream',
        'Bebida': 'fas fa-glass-martini-alt'
    };
    
    return iconos[categoria] || 'fas fa-utensils';
}

// Función para generar nombre de categoría en español
function obtenerNombreCategoriaES(categoria) {
    const nombres = {
        'Especial': 'Especialidades',
        'Plato Principal': 'Platos Principales',
        'Entrada': 'Entradas y Aperitivos',
        'Postre': 'Postres',
        'Bebida': 'Bebidas'
    };
    
    return nombres[categoria] || categoria;
}

// Función para generar el HTML del menú por categorías
function generarMenuPorCategorias(productosPorCategoria) {
    let html = '';
    
    for (const [categoria, productos] of Object.entries(productosPorCategoria)) {
        if (productos.length === 0) continue;
        
        const icono = obtenerIconoCategoria(categoria);
        const nombreCategoria = obtenerNombreCategoriaES(categoria);
        
        html += `
            <div class="menu-category-section" data-category="${categoria.toLowerCase().replace(' ', '-')}">
                <h3 class="category-title">
                    <i class="${icono}"></i>
                    ${nombreCategoria}
                    <span class="category-count">${productos.length}</span>
                </h3>
                <div class="menu-grid-category">
                    ${productos.map(producto => crearProductoCard(producto)).join('')}
                </div>
            </div>
        `;
    }
    
    return html;
}

// Función para crear tarjeta de producto (actualizada)
function crearProductoCard(producto) {
    const esEspecial = producto.categoria === 'Especial';
    
    return `
        <div class="menu-item" data-category="${producto.categoria.toLowerCase().replace(' ', '-')}">
            ${esEspecial ? '<div class="menu-special">Especial</div>' : ''}
            <div class="menu-img" style="background-image: url('${producto.imagen}');"></div>
            <div class="menu-content">
                <h3>${producto.nombre}</h3>
                <p class="menu-desc">${producto.descripcion}</p>
                <div style="margin-top: auto;">
                    <div class="menu-price">${producto.precio_formateado}</div>
                    <div class="menu-category">${producto.categoria_es}</div>
                </div>
            </div>
        </div>
    `;
}

// Función para inicializar filtros
function inicializarFiltros() {
    const categoryBtns = document.querySelectorAll('.category-btn');
    const categorySections = document.querySelectorAll('.menu-category-section');
    
    categoryBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remover clase active de todos los botones
            categoryBtns.forEach(b => b.classList.remove('active'));
            
            // Agregar clase active al botón clickeado
            this.classList.add('active');
            
            // Filtrar categorías
            const categoria = this.dataset.category;
            
            categorySections.forEach(section => {
                if (categoria === 'all') {
                    section.style.display = 'block';
                } else {
                    const sectionCategory = section.dataset.category;
                    section.style.display = sectionCategory === categoria ? 'block' : 'none';
                }
            });
            
            // Scroll suave a la primera categoría visible
            setTimeout(() => {
                const primeraCategoriaVisible = document.querySelector('.menu-category-section[style*="display: block"]');
                if (primeraCategoriaVisible) {
                    const headerHeight = document.querySelector('.header').offsetHeight;
                    const sectionPosition = primeraCategoriaVisible.offsetTop - headerHeight - 20;
                    window.scrollTo({
                        top: sectionPosition,
                        behavior: 'smooth'
                    });
                }
            }, 300);
        });
    });
}

// Función para filtrar productos por categoría (mantenida para compatibilidad)
async function filtrarProductos(categoria) {
    const menuGrid = document.getElementById('menuGrid');
    if (!menuGrid) return;
    
    try {
        let url = 'php/productos.php';
        if (categoria !== 'all') {
            url += `?categoria=${categoria}`;
        }
        
        const response = await fetch(url);
        const data = await response.json();
        
        if (data.success && data.productos.length > 0) {
            const productosPorCategoria = agruparPorCategoria(data.productos);
            menuGrid.innerHTML = generarMenuPorCategorias(productosPorCategoria);
            inicializarFiltros();
        } else {
            menuGrid.innerHTML = `<div class="loading">No hay productos en la categoría seleccionada.</div>`;
        }
    } catch (error) {
        console.error('Error al filtrar productos:', error);
        menuGrid.innerHTML = '<div class="loading">Error al cargar los productos.</div>';
    }
}

// ==================== FUNCIONES DE COMENTARIOS ====================

// Función para cargar comentarios
async function cargarComentarios() {
    const comentariosList = document.getElementById('comentariosList');
    if (!comentariosList) return;
    
    try {
        const response = await fetch('php/comentarios.php');
        const data = await response.json();
        
        if (data.success && data.comentarios.length > 0) {
            comentariosList.innerHTML = '';
            
            data.comentarios.forEach(comentario => {
                const comentarioItem = crearComentarioItem(comentario);
                comentariosList.appendChild(comentarioItem);
            });
        } else {
            comentariosList.innerHTML = '<div class="loading">No hay comentarios aún. Sé el primero en comentar.</div>';
        }
    } catch (error) {
        console.error('Error al cargar comentarios:', error);
        comentariosList.innerHTML = '<div class="loading">Error al cargar los comentarios.</div>';
    }
}

// Función para crear item de comentario
function crearComentarioItem(comentario) {
    const div = document.createElement('div');
    div.className = 'comentario-item';
    
    // Crear estrellas de calificación
    let estrellas = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= comentario.calificacion) {
            estrellas += '<i class="fas fa-star"></i>';
        } else {
            estrellas += '<i class="far fa-star"></i>';
        }
    }
    
    div.innerHTML = `
        <div class="comentario-header">
            <div class="comentario-user">
                <h4>${comentario.nombre}</h4>
                <div class="comentario-date">${comentario.fecha_formateada}</div>
            </div>
            <div class="comentario-rating">
                ${estrellas}
            </div>
        </div>
        <div class="comentario-text">
            ${comentario.comentario}
        </div>
    `;
    
    return div;
}

// ==================== FUNCIONES DEL BANNER ====================

// Funcionalidad del banner slider
function initBannerSlider() {
    const indicators = document.querySelectorAll('.indicator');
    const arrows = document.querySelectorAll('.hero-arrow');
    const bannerContent = document.querySelector('.banner-content');
    const bannerImage = document.querySelector('.banner-image img');
    
    if (!indicators.length || !bannerContent || !bannerImage) return;
    
    // Datos de los slides del banner
     const slides = [
        {
            title: "Pescados & Mariscos Frescos",
            subtitle: "Disfruta de los mejores sabores del mar en Huanta",
            image: "https://static.wixstatic.com/media/9755d8_9da01b77896a4dc993a82c9ae1bc9fc1~mv2.jpg/v1/fill/w_640,h_434,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/9755d8_9da01b77896a4dc993a82c9ae1bc9fc1~mv2.jpg",
            features: [
                "Productos del día",
                "Cocina tradicional",
                "Ambiente familiar"
            ]
        },
        {
            title: "Ceviche Tradicional Peruano",
            subtitle: "Preparado con pescado fresco y limón de Pica",
            image: "https://cdn0.recetasgratis.net/es/posts/7/4/1/ceviche_peruano_18147_orig.jpg",
            features: [
                "Pescado del día",
                "Ingredientes naturales",
                "Receta ancestral"
            ]
        },
        {
            title: "Especialidades de la Casa",
            subtitle: "Platos únicos creados por nuestro chef",
            image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            features: [
                "Creatividad culinaria",
                "Presentación impecable",
                "Sabores únicos"
            ]
        }
    ];
    
    
    let currentSlide = 0;
    
    // Función para cambiar slide
    function changeSlide(slideIndex) {
        // Validar índice
        if (slideIndex < 0) slideIndex = slides.length - 1;
        if (slideIndex >= slides.length) slideIndex = 0;
        
        currentSlide = slideIndex;
        const slide = slides[slideIndex];
        
        // Actualizar contenido
        bannerContent.querySelector('.banner-title').textContent = slide.title;
        bannerContent.querySelector('.banner-subtitle').textContent = slide.subtitle;
        
        // Actualizar features
        const featuresContainer = bannerContent.querySelector('.banner-features');
        featuresContainer.innerHTML = '';
        slide.features.forEach(feature => {
            const span = document.createElement('span');
            span.innerHTML = `<i class="fas fa-check"></i> ${feature}`;
            featuresContainer.appendChild(span);
        });
        
        // Actualizar imagen con efecto fade
        bannerImage.style.opacity = '0';
        setTimeout(() => {
            bannerImage.src = slide.image;
            bannerImage.alt = slide.title;
            bannerImage.style.opacity = '1';
        }, 300);
        
        // Actualizar indicadores
        indicators.forEach((indicator, index) => {
            indicator.classList.toggle('active', index === slideIndex);
        });
    }
    
    // Event listeners para indicadores
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
            changeSlide(index);
        });
    });
    
    // Event listeners para flechas
    arrows.forEach(arrow => {
        arrow.addEventListener('click', () => {
            if (arrow.classList.contains('hero-arrow-left')) {
                changeSlide(currentSlide - 1);
            } else {
                changeSlide(currentSlide + 1);
            }
        });
    });
    
    // Cambio automático cada 5 segundos
    let slideInterval = setInterval(() => {
        changeSlide(currentSlide + 1);
    }, 5000);
    
    // Pausar slider cuando el mouse está sobre él
    const heroSection = document.querySelector('.hero');
    heroSection.addEventListener('mouseenter', () => {
        clearInterval(slideInterval);
    });
    
    heroSection.addEventListener('mouseleave', () => {
        slideInterval = setInterval(() => {
            changeSlide(currentSlide + 1);
        }, 5000);
    });
    
    // Inicializar con el primer slide
    changeSlide(0);
}



// Llamar a la función cuando el DOM esté cargado
document.addEventListener('DOMContentLoaded', function() {
    initBannerSlider();
});