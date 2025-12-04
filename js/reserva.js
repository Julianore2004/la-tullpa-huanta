document.addEventListener('DOMContentLoaded', function() {
    const formReserva = document.getElementById('formReserva');
    
    if (formReserva) {
        // Establecer fecha mínima como hoy
        const fechaInput = document.getElementById('fecha');
        const hoy = new Date().toISOString().split('T')[0];
        fechaInput.min = hoy;
        
        // Establecer fecha por defecto (mañana)
        const manana = new Date();
        manana.setDate(manana.getDate() + 1);
        const mananaFormatted = manana.toISOString().split('T')[0];
        fechaInput.value = mananaFormatted;
        
        // Establecer hora por defecto (19:00)
        const horaInput = document.getElementById('hora');
        horaInput.value = '19:00';
        
        // Seleccionar Yape por defecto
        document.getElementById('yape').checked = true;
        
        // Manejar el envío del formulario de reserva
        formReserva.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            console.log('Formulario enviado');
            
            // Validar formulario
            if (!formReserva.checkValidity()) {
                Swal.fire({
                    icon: 'error',
                    title: 'Formulario incompleto',
                    text: 'Por favor, completa todos los campos obligatorios.',
                });
                return;
            }
            
            // Obtener datos del formulario
            const formData = new FormData(formReserva);
            const datosReserva = Object.fromEntries(formData.entries());
            
            console.log('Datos del formulario:', datosReserva);
            
            // Validar fecha
            const fechaSeleccionada = new Date(datosReserva.fecha);
            const hoy = new Date();
            hoy.setHours(0, 0, 0, 0);
            
            if (fechaSeleccionada < hoy) {
                Swal.fire({
                    icon: 'error',
                    title: 'Fecha inválida',
                    text: 'Por favor, selecciona una fecha futura.',
                });
                return;
            }
            
            // Mostrar confirmación
            Swal.fire({
                title: 'Confirmar Reserva',
                html: `
                    <div style="text-align: left; padding: 10px;">
                        <p><strong>Nombre:</strong> ${datosReserva.nombre}</p>
                        <p><strong>Email:</strong> ${datosReserva.email}</p>
                        <p><strong>Teléfono:</strong> ${datosReserva.telefono}</p>
                        <p><strong>Fecha:</strong> ${datosReserva.fecha}</p>
                        <p><strong>Hora:</strong> ${datosReserva.hora}</p>
                        <p><strong>Personas:</strong> ${datosReserva.personas}</p>
                        <p><strong>Método de pago:</strong> ${datosReserva.metodoPago}</p>
                        ${datosReserva.comentario ? `<p><strong>Comentario:</strong> ${datosReserva.comentario}</p>` : ''}
                    </div>
                    <p>Para confirmar tu reserva, debes realizar el anticipo del 50% mediante ${datosReserva.metodoPago}.</p>
                `,
                icon: 'question',
                showCancelButton: true,
                confirmButtonColor: '#1a5f7a',
                cancelButtonColor: '#6c757d',
                confirmButtonText: 'Confirmar Reserva',
                cancelButtonText: 'Cancelar',
                showLoaderOnConfirm: true,
                preConfirm: async () => {
                    try {
                        console.log('Enviando datos al servidor:', datosReserva);
                        
                        const response = await fetch('php/reservar.php', {
                            method: 'POST',
                            headers: {
                                'Content-Type': 'application/json',
                            },
                            body: JSON.stringify(datosReserva)
                        });
                        
                        console.log('Respuesta recibida, status:', response.status);
                        
                        if (!response.ok) {
                            throw new Error(`HTTP error! status: ${response.status}`);
                        }
                        
                        const data = await response.json();
                        console.log('Datos de respuesta:', data);
                        
                        if (!data.success) {
                            throw new Error(data.message || 'Error al procesar la reserva');
                        }
                        
                        return data;
                    } catch (error) {
                        console.error('Error en preConfirm:', error);
                        Swal.showValidationMessage(`Error: ${error.message}`);
                        return null;
                    }
                }
            }).then(async (result) => {
                if (result.isConfirmed && result.value) {
                    const data = result.value;
                    
                    // Mostrar confirmación con detalles de pago
                    const metodoPagoHTML = data.reserva.metodo_pago === 'Yape' ? 
                        `<p><strong>Para completar tu reserva:</strong><br>
                         Realiza el pago del 50% (S/ ${data.reserva.monto_anticipo.toFixed(2)}) al Yape:<br>
                         <strong>961 349 697 (La Tullpa Restaurante)</strong><br>
                         Envía el comprobante al WhatsApp para confirmar tu pago.</p>` :
                        `<p><strong>Para completar tu reserva:</strong><br>
                         Te contactaremos para enviarte un enlace seguro para realizar el pago del 50% (S/ ${data.reserva.monto_anticipo.toFixed(2)}) con tarjeta.</p>`;
                    
                    Swal.fire({
                        title: '¡Reserva Exitosa!',
                        html: `
                            <div style="text-align: left; padding: 10px;">
                                <p>Tu reserva ha sido registrada exitosamente.</p>
                                <p><strong>Número de reserva:</strong> ${data.reserva.codigo}</p>
                                <p><strong>Nombre:</strong> ${data.reserva.nombre}</p>
                                <p><strong>Fecha:</strong> ${data.reserva.fecha}</p>
                                <p><strong>Hora:</strong> ${data.reserva.hora}</p>
                                <p><strong>Personas:</strong> ${data.reserva.personas}</p>
                                <p>Recibirás un correo de confirmación con los detalles.</p>
                            </div>
                            ${metodoPagoHTML}
                            <p style="margin-top: 20px; color: #666; font-size: 0.9em;">
                                <i class="fas fa-info-circle"></i> Guarda tu número de reserva: <strong>${data.reserva.codigo}</strong>
                            </p>
                        `,
                        icon: 'success',
                        confirmButtonColor: '#57cc99',
                        confirmButtonText: 'Entendido',
                        width: 600
                    }).then(() => {
                        // Limpiar formulario
                        formReserva.reset();
                        
                        // Restablecer valores por defecto
                        const manana = new Date();
                        manana.setDate(manana.getDate() + 1);
                        const mananaFormatted = manana.toISOString().split('T')[0];
                        fechaInput.value = mananaFormatted;
                        horaInput.value = '19:00';
                        document.getElementById('yape').checked = true;
                        document.getElementById('terminos').checked = false;
                    });
                    
                } else if (result.dismiss === Swal.DismissReason.cancel) {
                    console.log('Reserva cancelada por el usuario');
                }
            }).catch(error => {
                console.error('Error general:', error);
                Swal.fire({
                    icon: 'error',
                    title: 'Error',
                    text: 'Hubo un problema al procesar tu reserva. Por favor, intenta nuevamente.',
                });
            });
        });
        
        // Validar fecha en tiempo real
        fechaInput.addEventListener('change', function() {
            const fechaSeleccionada = new Date(this.value);
            const hoy = new Date();
            hoy.setHours(0, 0, 0, 0);
            
            if (fechaSeleccionada < hoy) {
                Swal.fire({
                    icon: 'warning',
                    title: 'Fecha inválida',
                    text: 'Por favor, selecciona una fecha futura.',
                });
                
                // Restablecer a mañana
                const manana = new Date();
                manana.setDate(manana.getDate() + 1);
                const mananaFormatted = manana.toISOString().split('T')[0];
                this.value = mananaFormatted;
            }
        });
    }
});