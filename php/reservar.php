<?php
require_once 'conexion.php';

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Content-Type');

$response = ['success' => false, 'message' => ''];

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Obtener datos JSON
    $input = file_get_contents('php://input');
    $data = json_decode($input, true);
    
    // Para debugging
    error_log("Datos recibidos: " . print_r($data, true));
    error_log("Input raw: " . $input);
    
    if (!$data) {
        $response['message'] = 'Datos no válidos o JSON mal formado';
        error_log("JSON decode falló");
        echo json_encode($response);
        exit;
    }
    
    // Obtener y limpiar datos de reserva - CORREGIDO: usar 'metodoPago' igual que en el formulario
    $nombre = limpiarDatos($data['nombre'] ?? '', $conn);
    $email = limpiarDatos($data['email'] ?? '', $conn);
    $telefono = limpiarDatos($data['telefono'] ?? '', $conn);
    $fecha = limpiarDatos($data['fecha'] ?? '', $conn);
    $hora = limpiarDatos($data['hora'] ?? '', $conn);
    $personas = intval($data['personas'] ?? 1);
    $comentario = isset($data['comentario']) ? limpiarDatos($data['comentario'], $conn) : '';
    $metodo_pago = limpiarDatos($data['metodoPago'] ?? '', $conn); // CORREGIDO: 'metodoPago'
    
    error_log("Datos procesados:");
    error_log("Nombre: $nombre");
    error_log("Email: $email");
    error_log("Teléfono: $telefono");
    error_log("Fecha: $fecha");
    error_log("Hora: $hora");
    error_log("Personas: $personas");
    error_log("Método pago: $metodo_pago");
    
    // Validar datos
    $errores = [];
    if (empty($nombre)) $errores[] = 'Nombre es obligatorio';
    if (empty($email)) $errores[] = 'Email es obligatorio';
    if (empty($telefono)) $errores[] = 'Teléfono es obligatorio';
    if (empty($fecha)) $errores[] = 'Fecha es obligatoria';
    if (empty($hora)) $errores[] = 'Hora es obligatoria';
    if (empty($metodo_pago)) $errores[] = 'Método de pago es obligatorio';
    
    if (!empty($errores)) {
        $response['message'] = implode(', ', $errores);
        echo json_encode($response);
        exit;
    }
    
    // Validar email
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $response['message'] = 'El email ingresado no es válido.';
        echo json_encode($response);
        exit;
    }
    
    // Validar fecha
    $fecha_actual = date('Y-m-d');
    if ($fecha < $fecha_actual) {
        $response['message'] = 'La fecha de reserva debe ser futura.';
        echo json_encode($response);
        exit;
    }
    
    // Validar método de pago
    if (!in_array($metodo_pago, ['Yape', 'Tarjeta'])) {
        $response['message'] = 'Método de pago no válido.';
        echo json_encode($response);
        exit;
    }
    
    // Generar código de reserva único
    $codigo_reserva = generarCodigoReserva();
    
    // Iniciar transacción
    $conn->begin_transaction();
    
    try {
        // Insertar reserva en la base de datos
        $sql = "INSERT INTO reservas (nombre, email, telefono, fecha, hora, personas, comentario, metodo_pago, codigo_reserva) 
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)";
        
        error_log("SQL: $sql");
        error_log("Parámetros: $nombre, $email, $telefono, $fecha, $hora, $personas, $comentario, $metodo_pago, $codigo_reserva");
        
        $stmt = $conn->prepare($sql);
        if (!$stmt) {
            throw new Exception("Error al preparar la consulta: " . $conn->error);
        }
        
        // CORRECCIÓN: 9 parámetros = 9 tipos en bind_param
        // s=string, i=integer
        // Tipos: nombre(s), email(s), telefono(s), fecha(s), hora(s), personas(i), comentario(s), metodo_pago(s), codigo_reserva(s)
        // Total: s s s s s i s s s = "sssssisss" (9 caracteres)
        $resultado_bind = $stmt->bind_param("sssssisss", 
            $nombre, 
            $email, 
            $telefono, 
            $fecha, 
            $hora, 
            $personas, 
            $comentario, 
            $metodo_pago, 
            $codigo_reserva
        );
        
        if (!$resultado_bind) {
            throw new Exception("Error al vincular parámetros: " . $stmt->error);
        }
        
        if (!$stmt->execute()) {
            throw new Exception("Error al ejecutar la consulta: " . $stmt->error);
        }
        
        $id_reserva = $stmt->insert_id;
        $stmt->close();
        
        error_log("Reserva insertada con ID: $id_reserva");
        
        // Calcular monto del anticipo (50% - simulado)
        $monto_anticipo = 50.00;
        
        // Registrar el pago
        $sql_pago = "INSERT INTO pagos (id_reserva, monto, metodo_pago, estado) 
                     VALUES (?, ?, ?, 'Pendiente')";
        
        $stmt_pago = $conn->prepare($sql_pago);
        if (!$stmt_pago) {
            throw new Exception("Error al preparar consulta de pago: " . $conn->error);
        }
        
        $stmt_pago->bind_param("ids", $id_reserva, $monto_anticipo, $metodo_pago);
        
        if (!$stmt_pago->execute()) {
            throw new Exception("Error al registrar el pago: " . $stmt_pago->error);
        }
        
        $id_pago = $stmt_pago->insert_id;
        $stmt_pago->close();
        
        error_log("Pago registrado con ID: $id_pago");
        
        // Confirmar transacción
        $conn->commit();
        
        // Preparar respuesta
        $response['success'] = true;
        $response['message'] = 'Reserva registrada exitosamente';
        $response['reserva'] = [
            'id' => $id_reserva,
            'codigo' => $codigo_reserva,
            'nombre' => $nombre,
            'fecha' => $fecha,
            'hora' => $hora,
            'personas' => $personas,
            'metodo_pago' => $metodo_pago,
            'monto_anticipo' => $monto_anticipo
        ];
        
        error_log("Reserva exitosa: " . json_encode($response));
        
    } catch (Exception $e) {
        // Revertir transacción en caso de error
        $conn->rollback();
        $response['message'] = $e->getMessage();
        error_log("Error en reserva: " . $e->getMessage());
    }
} else {
    $response['message'] = 'Método no permitido. Se esperaba POST';
}

echo json_encode($response);

if (isset($conn) && $conn) {
    $conn->close();
}
?>