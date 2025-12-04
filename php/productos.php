<?php
require_once 'conexion.php';

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');

$response = ['success' => false, 'message' => ''];

// Obtener todos los productos
if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $categoria = isset($_GET['categoria']) ? limpiarDatos($_GET['categoria'], $conn) : 'all';
    
    $sql = "SELECT * FROM productos WHERE disponible = 1";
    
    // Mapear categorías de URL a categorías de base de datos
    $categoriaMap = [
        'especial' => 'Especial',
        'plato-principal' => 'Plato Principal',
        'entrada' => 'Entrada',
        'postre' => 'Postre',
        'bebida' => 'Bebida'
    ];
    
    if ($categoria !== 'all' && isset($categoriaMap[$categoria])) {
        $categoria_db = $categoriaMap[$categoria];
        $sql .= " AND categoria = ?";
    }
    
    $sql .= " ORDER BY 
        CASE categoria 
            WHEN 'Especial' THEN 1
            WHEN 'Plato Principal' THEN 2
            WHEN 'Entrada' THEN 3
            WHEN 'Postre' THEN 4
            WHEN 'Bebida' THEN 5
            ELSE 6
        END,
        nombre";
    
    if ($categoria !== 'all' && isset($categoriaMap[$categoria])) {
        $stmt = $conn->prepare($sql);
        $stmt->bind_param("s", $categoria_db);
        $stmt->execute();
        $result = $stmt->get_result();
    } else {
        $result = $conn->query($sql);
    }
    
    $productos = [];
    if ($result->num_rows > 0) {
        while($row = $result->fetch_assoc()) {
            // Formatear precio
            $row['precio_formateado'] = 'S/ ' . number_format($row['precio'], 2);
            
            // Traducir categoría al español para mostrar
            $categorias_es = [
                'Especial' => 'Especial',
                'Plato Principal' => 'Plato Principal',
                'Entrada' => 'Entrada',
                'Postre' => 'Postre',
                'Bebida' => 'Bebida'
            ];
            $row['categoria_es'] = $categorias_es[$row['categoria']] ?? $row['categoria'];
            
            $productos[] = $row;
        }
    }
    
    $response['success'] = true;
    $response['productos'] = $productos;
} else {
    $response['message'] = 'Método no permitido.';
}

echo json_encode($response);

if (isset($stmt)) {
    $stmt->close();
}
$conn->close();
?>