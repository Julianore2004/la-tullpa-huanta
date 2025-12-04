document.addEventListener('DOMContentLoaded', function() {
    const formComentario = document.getElementById('formComentario');
    
    if (formComentario) {
        formComentario.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            // Validar formulario
            if (!formComentario.checkValidity()) {
                Swal.fire({
                    icon: 'error',
                    title: 'Formulario incompleto',
                    text: 'Por favor, completa todos los campos obligatorios.',
                });
                return;
            }
            
            // Obtener datos del formulario
            const nombre = document.getElementById('nombreComentario').value.trim();
            const email = document.getElementById('emailComentario').value.trim();
            const comentario = document.getElementById('comentarioTexto').value.trim();
            
            // Obtener calificación
            const ratingInputs = document.querySelectorAll('input[name="calificacion"]:checked');
            let calificacion = 5; // Valor por defecto
            if (ratingInputs.length > 0) {
                calificacion = parseInt(ratingInputs[0].value);
            }
            
            // Validar datos
            if (!nombre || !comentario) {
                Swal.fire({
                    icon: 'error',
                    title: 'Datos incompletos',
                    text: 'El nombre y el comentario son obligatorios.',
                });
                return;
            }
            
            // Enviar comentario al servidor
            try {
                const response = await fetch('php/comentarios.php', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        nombre: nombre,
                        email: email || '',
                        comentario: comentario,
                        calificacion: calificacion
                    })
                });
                
                const data = await response.json();
                
                if (data.success) {
                    // Mostrar mensaje de éxito
                    Swal.fire({
                        icon: 'success',
                        title: '¡Comentario enviado!',
                        text: 'Tu comentario ha sido publicado exitosamente.',
                        confirmButtonColor: '#57cc99'
                    });
                    
                    // Limpiar formulario
                    formComentario.reset();
                    
                    // Desmarcar estrellas
                    document.querySelectorAll('input[name="calificacion"]').forEach(input => {
                        input.checked = false;
                    });
                    
                    // Agregar el nuevo comentario a la lista
                    agregarComentarioALista(data.comentario);
                    
                } else {
                    throw new Error(data.message || 'Error al enviar comentario');
                }
            } catch (error) {
                console.error('Error:', error);
                Swal.fire({
                    icon: 'error',
                    title: 'Error',
                    text: 'Hubo un problema al enviar tu comentario. Por favor, intenta nuevamente.',
                });
            }
        });
        
        // Manejar clic en estrellas
        const ratingLabels = document.querySelectorAll('.rating label');
        ratingLabels.forEach(label => {
            label.addEventListener('click', function() {
                // Remover color activo de todas las estrellas
                ratingLabels.forEach(l => {
                    l.style.color = '';
                });
                
                // Colorear estrellas hasta la seleccionada
                const starId = this.getAttribute('for');
                const starValue = document.getElementById(starId).value;
                
                ratingLabels.forEach(l => {
                    const labelFor = l.getAttribute('for');
                    const labelValue = document.getElementById(labelFor).value;
                    
                    if (labelValue <= starValue) {
                        l.style.color = '#ffc107';
                    } else {
                        l.style.color = '#ddd';
                    }
                });
            });
        });
    }
});

// Función para agregar comentario a la lista
function agregarComentarioALista(comentarioData) {
    const comentariosList = document.getElementById('comentariosList');
    if (!comentariosList) return;
    
    // Crear estrellas
    let estrellas = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= comentarioData.calificacion) {
            estrellas += '<i class="fas fa-star"></i>';
        } else {
            estrellas += '<i class="far fa-star"></i>';
        }
    }
    
    const nuevoComentario = document.createElement('div');
    nuevoComentario.className = 'comentario-item';
    nuevoComentario.innerHTML = `
        <div class="comentario-header">
            <div class="comentario-user">
                <h4>${comentarioData.nombre}</h4>
                <div class="comentario-date">${comentarioData.fecha_formateada}</div>
            </div>
            <div class="comentario-rating">
                ${estrellas}
            </div>
        </div>
        <div class="comentario-text">
            ${comentarioData.comentario}
        </div>
    `;
    
    // Agregar al inicio de la lista
    comentariosList.insertBefore(nuevoComentario, comentariosList.firstChild);
    
    // Si era el primer comentario, remover el mensaje de "no hay comentarios"
    if (comentariosList.children.length === 1 && comentariosList.firstChild.classList.contains('loading')) {
        comentariosList.innerHTML = '';
        comentariosList.appendChild(nuevoComentario);
    }
}