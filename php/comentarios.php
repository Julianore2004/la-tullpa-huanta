<?php
require_once 'conexion.php';

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');

$response = ['success' => false, 'message' => ''];

// Obtener comentarios
if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $sql = "SELECT * FROM comentarios WHERE aprobado = 1 ORDER BY fecha DESC LIMIT 10";
    $result = $conn->query($sql);
    
    $comentarios = [];
    if ($result->num_rows > 0) {
        while($row = $result->fetch_assoc()) {
            // Formatear fecha
            $fecha = new DateTime($row['fecha']);
            $row['fecha_formateada'] = $fecha->format('d M, Y');
            
            // Generar estrellas
            $row['estrellas'] = str_repeat('★', $row['calificacion']) . str_repeat('☆', 5 - $row['calificacion']);
            
            $comentarios[] = $row;
        }
    }
    
    $response['success'] = true;
    $response['comentarios'] = $comentarios;
}

// Agregar nuevo comentario
elseif ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);
    
    if (!$data) {
        $response['message'] = 'Datos no válidos';
        echo json_encode($response);
        exit;
    }
    
    $nombre = limpiarDatos($data['nombre'] ?? '', $conn);
    $email = isset($data['email']) ? limpiarDatos($data['email'], $conn) : '';
    $comentario = limpiarDatos($data['comentario'] ?? '', $conn);
    $calificacion = intval($data['calificacion'] ?? 5);
    
    // Validar datos
    if (empty($nombre) || empty($comentario)) {
        $response['message'] = 'Nombre y comentario son obligatorios';
        echo json_encode($response);
        exit;
    }
    
    if ($calificacion < 1 || $calificacion > 5) {
        $calificacion = 5;
    }
    
    // Insertar comentario
    $sql = "INSERT INTO comentarios (nombre, email, comentario, calificacion, aprobado) 
            VALUES (?, ?, ?, ?, 1)";
    
    $stmt = $conn->prepare($sql);
    $stmt->bind_param("sssi", $nombre, $email, $comentario, $calificacion);
    
    if ($stmt->execute()) {
        $id_comentario = $stmt->insert_id;
        
        // Obtener el comentario recién insertado
        $sql_select = "SELECT * FROM comentarios WHERE id = ?";
        $stmt_select = $conn->prepare($sql_select);
        $stmt_select->bind_param("i", $id_comentario);
        $stmt_select->execute();
        $result = $stmt_select->get_result();
        
        if ($row = $result->fetch_assoc()) {
            // Formatear fecha
            $fecha = new DateTime($row['fecha']);
            $row['fecha_formateada'] = $fecha->format('d M, Y');
            
            // Generar estrellas
            $row['estrellas'] = str_repeat('★', $row['calificacion']) . str_repeat('☆', 5 - $row['calificacion']);
            
            $response['success'] = true;
            $response['message'] = 'Comentario agregado exitosamente';
            $response['comentario'] = $row;
        }
        
        $stmt_select->close();
    } else {
        $response['message'] = 'Error al agregar comentario: ' . $stmt->error;
    }
    
    $stmt->close();
}

echo json_encode($response);
$conn->close();
?>