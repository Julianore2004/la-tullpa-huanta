-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Servidor: 127.0.0.1
-- Tiempo de generación: 04-12-2025 a las 06:52:30
-- Versión del servidor: 10.4.32-MariaDB
-- Versión de PHP: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de datos: `la_tullpa_restaurante`
--

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `comentarios`
--

CREATE TABLE `comentarios` (
  `id` int(11) NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `email` varchar(100) DEFAULT NULL,
  `comentario` text NOT NULL,
  `calificacion` int(11) DEFAULT NULL CHECK (`calificacion` >= 1 and `calificacion` <= 5),
  `fecha` timestamp NOT NULL DEFAULT current_timestamp(),
  `aprobado` tinyint(1) DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `comentarios`
--

INSERT INTO `comentarios` (`id`, `nombre`, `email`, `comentario`, `calificacion`, `fecha`, `aprobado`) VALUES
(1, 'María González', 'maria.g@email.com', 'Excelente servicio y la comida espectacular. El ceviche es el mejor que he probado en Huanta.', 5, '2025-12-04 00:44:54', 1),
(2, 'Carlos Rodríguez', 'carlos.r@email.com', 'Ambiente muy acogedor y la atención fue de primera. Volveré pronto con mi familia.', 4, '2025-12-04 00:44:54', 1),
(3, 'Ana Martínez', 'ana.m@email.com', 'Los mariscos frescos y bien preparados. El precio acorde a la calidad. Recomendado!', 5, '2025-12-04 00:44:54', 1),
(4, 'Luis Fernández', 'luis.f@email.com', 'Buena relación calidad-precio. El tiradito de pescado es una delicia.', 4, '2025-12-04 00:44:54', 1),
(5, 'Sofía Vargas', 'sofia.v@email.com', 'Perfecto para una cena especial. La presentación de los platos es impecable.', 5, '2025-12-04 00:44:54', 1),
(6, 'Jorge Silva', 'jorge.s@email.com', 'El servicio rápido y la comida deliciosa. Me encantó el arroz con mariscos.', 4, '2025-12-04 00:44:54', 1),
(7, 'Elena Torres', 'elena.t@email.com', 'Muy buena atención y los precios accesibles. El ambiente es muy familiar.', 5, '2025-12-04 00:44:54', 1),
(8, 'Roberto Díaz', 'roberto.d@email.com', 'La comida casera y sabrosa. El chupe de camarones es excelente.', 4, '2025-12-04 00:44:54', 1),
(9, 'Carmen Ruiz', 'carmen.r@email.com', 'Todo estuvo perfecto. Desde la reserva hasta el postre. Muy recomendable.', 5, '2025-12-04 00:44:54', 1),
(10, 'Pedro Sánchez', 'pedro.s@email.com', 'Buen lugar para disfrutar en familia. Los niños amaron los postres.', 4, '2025-12-04 00:44:54', 1),
(11, 'Hotel Emperador', 'julianore79@gmail.com', 'xxx', 4, '2025-12-04 00:49:18', 1),
(12, 'AS', 'admin@gmail.com', 'a', 1, '2025-12-04 03:55:24', 1);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `pagos`
--

CREATE TABLE `pagos` (
  `id` int(11) NOT NULL,
  `id_reserva` int(11) NOT NULL,
  `monto` decimal(8,2) NOT NULL,
  `metodo_pago` enum('Yape','Tarjeta') NOT NULL,
  `estado` enum('Pendiente','Completado','Rechazado') DEFAULT 'Pendiente',
  `codigo_transaccion` varchar(100) DEFAULT NULL,
  `fecha_pago` timestamp NULL DEFAULT NULL,
  `fecha_creacion` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `pagos`
--

INSERT INTO `pagos` (`id`, `id_reserva`, `monto`, `metodo_pago`, `estado`, `codigo_transaccion`, `fecha_pago`, `fecha_creacion`) VALUES
(1, 1, 50.00, 'Yape', 'Pendiente', NULL, NULL, '2025-12-04 01:04:56'),
(2, 2, 50.00, 'Tarjeta', 'Pendiente', NULL, NULL, '2025-12-04 03:55:01');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `productos`
--

CREATE TABLE `productos` (
  `id` int(11) NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `descripcion` text DEFAULT NULL,
  `precio` decimal(8,2) NOT NULL,
  `categoria` enum('Entrada','Plato Principal','Postre','Bebida','Especial') NOT NULL,
  `imagen` varchar(500) DEFAULT NULL,
  `disponible` tinyint(1) DEFAULT 1,
  `fecha_creacion` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `productos`
--

INSERT INTO `productos` (`id`, `nombre`, `descripcion`, `precio`, `categoria`, `imagen`, `disponible`, `fecha_creacion`) VALUES
(1, 'Picanha Argentina 300gr', 'Jugosa picanha argentina de 300gr a la parrilla, acompañada de papas fritas, ensalada fresca, cremas, chorizo y medallón de piña a la parrilla', 65.00, 'Especial', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSHSlcy3oWJcdkTJ-QZU5QNYpVZkkpGHFx_sw&s', 1, '2025-12-04 03:47:57'),
(2, 'Bife Argentino 300gr', 'Tierno bife argentino de 300gr a la parrilla con papas fritas, ensalada, cremas y chorizo', 60.00, 'Especial', 'https://tofuu.getjusto.com/orioneat-local/resized2/2f8Q5EKp78YArEDRR-x-1984.webp', 1, '2025-12-04 03:47:57'),
(3, 'Entraña Argentina', 'Entraña argentina a la parrilla (aprox. 300gr), jugosa y llena de sabor, con guarnición clásica: papas fritas, ensalada y chorizo', 70.00, 'Especial', 'https://www.carnescarrasquilla.es/wp-content/uploads/2022/04/Entrana-de-ternera-que-es-y-como-prepararla-Carnes-Carrasquilla.jpg', 1, '2025-12-04 03:47:57'),
(4, 'Alitas Fuego Tullpa', '6 alitas en nuestra salsa picante extrema Tullpa', 15.00, 'Entrada', 'https://lahorape09e13.zapwp.com/wp-content/uploads/2024/06/alitas-de-pollo-picantes.jpg', 1, '2025-12-04 03:47:57'),
(5, 'Alitas Agridulce', '6 alitas bañadas en salsa agridulce oriental', 18.00, 'Entrada', 'https://cdn0.recetasgratis.net/es/posts/5/8/2/alitas_de_pollo_agridulces_33285_600_square.jpg', 1, '2025-12-04 03:47:57'),
(6, 'Alitas Infierno', '6 alitas en salsa ultra picante \"Infierno\"', 20.00, 'Entrada', 'https://rivercafeelche.wordpress.com/wp-content/uploads/2012/11/alitas_infierno3.jpg?w=848', 1, '2025-12-04 03:47:57'),
(7, 'Alitas BBQ', '6 alitas con salsa barbacoa ahumada', 16.00, 'Entrada', 'https://d1uz88p17r663j.cloudfront.net/original/93b56cd92fabe8db2070b53dea9bb1a5_alitas_bbq_con_aji%E2%95%A0%C3%BC_chombo1.jpg', 1, '2025-12-04 03:47:57'),
(8, 'Alitas Broster', '6 alitas apanadas y fritas estilo broster crocante', 16.00, 'Entrada', 'https://img-global.cpcdn.com/recipes/a620ad588ac8a124/680x781f0.5_0.489273_1.0q80/alitas-tipo-broster-a-mi-estilo-foto-principal.jpg', 1, '2025-12-04 03:47:57'),
(9, 'Alitas Búfalo', '6 alitas clásicas en salsa búfalo con toque picante', 17.00, 'Entrada', 'https://comidasperuanas.net/wp-content/uploads/2023/11/Receta-de-Alitas-Buffalo.jpg', 1, '2025-12-04 03:47:57'),
(10, 'Alitas en Salsa de Maracuyá', '6 alitas con salsa agridulce de maracuyá', 17.00, 'Entrada', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJoTff8cvJykgxL3Vki35D0VURHKnJsc8HAg&s', 1, '2025-12-04 03:47:57'),
(11, 'Alitas Acevichadas', '6 alitas en crema de ají con toque de limón', 16.00, 'Entrada', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRumn6mOdmnmAnqqFtc4SrsNb1QQLiJoVi83g&s', 1, '2025-12-04 03:47:57'),
(12, 'Alitas Rancheras', '6 alitas en salsa ranchera con especias mexicanas', 20.00, 'Entrada', 'https://newmansown.com/wp-content/uploads/2024/05/SOUTHWEST-RANCH-WINGS-1124x1124.jpg', 1, '2025-12-04 03:47:57'),
(13, 'Ceviche Especial', 'Ceviche de pescado premium con pulpo y conchas negras', 40.00, 'Plato Principal', 'https://trexperienceperu.com/sites/default/files/2024-05/ceviche.jpg', 1, '2025-12-04 03:47:57'),
(14, 'Dúo Marino', 'Ceviche clásico + chicharrón de pescado', 30.00, 'Plato Principal', 'https://cdn.cuponidad.pe/images/Deals/trioduoamarlorenzo-582.gif', 1, '2025-12-04 03:47:57'),
(15, 'Trío Marino', 'Ceviche + chicharrón de pescado + arroz con mariscos', 45.00, 'Plato Principal', 'https://labarra12cevicheria.com.pe/wp-content/uploads/2023/10/14.jpg', 1, '2025-12-04 03:47:57'),
(16, 'Arroz con Mariscos', 'Arroz con mezcla de mariscos frescos al estilo peruano', 35.00, 'Plato Principal', 'https://elcomercio.pe/resizer/v2/NEE6QF2DE5D7VIM3CTX3SBU6FI.jpg?auth=037183f52f17642c7cbb50888a9fa5a3d558d446b7ebe7cdd42775a7c495c137&width=1200&height=800&quality=75&smart=true', 1, '2025-12-04 03:47:57'),
(17, 'Chicharrón de Pescado', 'Trozos de pescado apanado y frito, con yuca y zarza criolla', 30.00, 'Plato Principal', 'https://i.ytimg.com/vi/TaTLMSrT8ao/maxresdefault.jpg', 1, '2025-12-04 03:47:57'),
(18, 'Lomo Fino', 'Lomo fino a la parrilla 250gr con guarnición a elegir', 40.00, 'Plato Principal', 'https://tucsonfoods.pe/wp-content/uploads/2024/03/LOMO-FINO-COCIDO-1.png', 1, '2025-12-04 03:47:57'),
(19, 'Pechuga a la Parrilla', 'Pechuga de pollo marinada a la parrilla con guarnición', 25.00, 'Plato Principal', 'https://tofuu.getjusto.com/orioneat-local/resized2/GyK6HDrnuoeM8cGx3-800-x.webp', 1, '2025-12-04 03:47:57'),
(20, 'Chuleta a la Parrilla', 'Chuleta de cerdo a la parrilla con guarnición', 25.00, 'Plato Principal', 'https://elchaparral.com.pe/archivos/producto/27-29-chuleta-a-la-parrilla-muestra.webp', 1, '2025-12-04 03:47:57'),
(21, 'Bisteck a lo Pobre', 'Bisteck apanado con huevo frito, plátano, hot dog, arroz y papas fritas', 28.00, 'Plato Principal', 'https://chewinghappiness.com/wp-content/uploads/2020/01/Bistec-a-lo-pobre-overhead-shot-500x375.jpg', 1, '2025-12-04 03:47:57'),
(22, 'Chicharrón de Pollo', 'Trozo de pollo apanado y frito con papas fritas y ensalada', 18.00, 'Plato Principal', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTC0lpoqIEV0s12s5nJ5MeRNRNe4izkyruEZA&s', 1, '2025-12-04 03:47:57'),
(23, 'Trilogía de Alitas', '18 alitas: 6 búfalo + 6 BBQ + 6 agridulce', 28.00, 'Plato Principal', 'https://cdn.sistemasyaqha.com/establishment/101/img/items/2171_TRILOGIA%20DE%20ALITAS.jpeg', 1, '2025-12-04 03:47:57'),
(24, 'Ronda de Alitas', '24 alitas en 4 sabores a elección', 35.00, 'Plato Principal', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSu1l-0mWRzf1SXX0VqCF1M7vhgfmvF6n8yAg&s', 1, '2025-12-04 03:47:57'),
(25, 'Brochetas de Pollo con Champiñones', '2 brochetas de pollo y champiñones a la parrilla', 20.00, 'Entrada', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRNKmfqO1ACVkepWZLj1vC8VghT3aNoGbWQJQ&s', 1, '2025-12-04 03:47:57'),
(26, 'Chaufa con Alitas Broster', 'Arroz chaufa + 4 alitas broster', 20.00, 'Plato Principal', 'https://img.freepik.com/fotos-premium/alitas-papas-fritas-arroz-chaufa-comida-china-peruana_191371-579.jpg', 1, '2025-12-04 03:47:57'),
(27, 'Chaufa Amazónico', 'Arroz chaufa con plátano frito y cecina', 20.00, 'Plato Principal', 'https://i.ytimg.com/vi/Jqls09smGMY/maxresdefault.jpg', 1, '2025-12-04 03:47:57'),
(28, 'Chaufa Especial', 'Arroz chaufa con pollo, carne y camarón', 17.00, 'Plato Principal', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRecJGRDME6Ce55P5AolTXbjM8X_OCh8z1nHA&sixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', 1, '2025-12-04 03:47:57'),
(29, 'Fetuccini a la Alfredo', 'Pasta fetuccini en crema alfredo con queso parmesano', 20.00, 'Plato Principal', 'https://images.aws.nestle.recipes/resized/9b4efce99a8e2ce753269cb25a77126a_fetuccini-alfredo_1200_628.jpg', 1, '2025-12-04 03:47:57'),
(30, 'Fetuccini a la Alfredo con Lomo Fino', 'Fetuccini alfredo con trozos de lomo fino a la parrilla', 35.00, 'Plato Principal', 'https://media-cdn.tripadvisor.com/media/photo-m/1280/1a/cd/a7/81/lomo-fino-con-fetuccini.jpg', 1, '2025-12-04 03:47:57'),
(31, 'Fetuccini a la Huancaína con Lomo Fino', 'Fetuccini en crema huancaína con lomo saltado encima', 28.00, 'Plato Principal', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRRHyp6qOBUDm-7REq15H2zg3jBBXMk14KpEQ&s', 1, '2025-12-04 03:47:57'),
(32, 'Lomo en Salsa de Champiñones', 'Lomo fino en salsa cremosa de champiñones', 20.00, 'Plato Principal', 'https://www.pequerecetas.com/wp-content/uploads/2018/06/lomo-cerdo-en-salsa-de-champinones.jpg', 1, '2025-12-04 03:47:57'),
(33, 'Lomo Saltado', 'Clásico lomo saltado peruano con papas fritas y arroz', 20.00, 'Plato Principal', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5d2WmhIwlO03iUiDw40mQkNYqcR02iiZ0oA&s', 1, '2025-12-04 03:47:57'),
(34, 'Anticucho de Corazón', '2 anticuchos de corazón de res con papas doradas y choclo', 17.00, 'Entrada', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTHe-u3SR5UQdUAOCmxpz-vwIVGYLPz3sWQ8Q&s', 1, '2025-12-04 03:47:57'),
(35, 'Sopa de Kion', 'Caldo de pollo con kion, verduras y fideos', 15.00, 'Entrada', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5nfnP7wfcHolymIdBQlXbeAFRFnuAGJDL3Q&s', 1, '2025-12-04 03:47:57'),
(36, 'Sopa de Pollo', 'Caldo de pollo casero con verduras y fideos', 15.00, 'Entrada', 'https://www.comida-peruana.com/base/stock/Recipe/sopa-de-pollo-peruana/sopa-de-pollo-peruana_web.jpg.webp', 1, '2025-12-04 03:47:57'),
(37, 'Jugo de Papaya', 'Jugo natural de papaya recién licuado', 8.00, 'Bebida', 'https://comedera.com/wp-content/uploads/sites/9/2022/06/Batido-de-papaya-con-platano-shutterstock_496926694.jpg', 1, '2025-12-04 03:47:57'),
(38, 'Jugo de Piña', 'Jugo natural de piña', 10.00, 'Bebida', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTAjJIued0gx95MivLdWD37AWSuyn-6Tc6a8_jLat6CxAPWQFlEs6Z7uPTAcsvSIIABZdI&usqp=CAU', 1, '2025-12-04 03:47:57'),
(39, 'Jugo de Frutos Rojos', 'Jugo natural de fresa, mora y frambuesa', 10.00, 'Bebida', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvW_8XaQyPcIsk5yp6Eoy4h49p-gzJgZGb3A&s', 1, '2025-12-04 03:47:57'),
(40, 'Café Pasado', 'Café negro tradicional pasado', 5.00, 'Bebida', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRyM49CmP3CjSsW1qWUbXZ99vr1_2McC18fPg&s', 1, '2025-12-04 03:47:57'),
(41, 'Café Irlandés', 'Café con whisky, crema y azúcar morena', 15.00, 'Bebida', 'https://imag.bonviveur.com/coctel-de-cafe-irlandes-cerca.jpg', 1, '2025-12-04 03:47:57'),
(42, 'Calientito de Hierbas Andinas', 'Infusión caliente de muña, cedrón y anís', 10.00, 'Bebida', 'https://licoreria247.pe/wp-content/uploads/2020/08/Dise%C3%B1o-sin-t%C3%ADtulo-2.jpg', 1, '2025-12-04 03:47:57'),
(43, 'Suspiro Limeño', 'Dulce tradicional de manjarblanco y merengue italiano', 12.00, 'Postre', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQPCnzENgUKEyzsPxSkkaJqhZgnSjsLmvjcbA&s', 1, '2025-12-04 03:47:57'),
(44, 'Mazamorra Morada', 'Postre tradicional peruano de maíz morado con frutas', 10.00, 'Postre', 'https://comedera.com/wp-content/uploads/sites/9/2022/06/Mazamorra-morada-shutterstock_1530917543.jpg?w=500&h=500&crop=1', 1, '2025-12-04 03:47:57');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `reservas`
--

CREATE TABLE `reservas` (
  `id` int(11) NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `email` varchar(100) NOT NULL,
  `telefono` varchar(20) NOT NULL,
  `fecha` date NOT NULL,
  `hora` time NOT NULL,
  `personas` int(11) NOT NULL,
  `comentario` text DEFAULT NULL,
  `metodo_pago` enum('Yape','Tarjeta') NOT NULL,
  `confirmacion_pago` tinyint(1) DEFAULT 0,
  `codigo_reserva` varchar(20) DEFAULT NULL,
  `fecha_creacion` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `reservas`
--

INSERT INTO `reservas` (`id`, `nombre`, `email`, `telefono`, `fecha`, `hora`, `personas`, `comentario`, `metodo_pago`, `confirmacion_pago`, `codigo_reserva`, `fecha_creacion`) VALUES
(1, 'Hotel Emperador', 'julianore79@gmail.com', '985461327', '2025-12-05', '19:00:00', 1, '', 'Yape', 0, 'TULLPA-PQPQZW', '2025-12-04 01:04:56'),
(2, 'Hotel Emperador', 'julianore79@gmail.com', '54325230', '2025-12-05', '19:00:00', 1, 's', 'Tarjeta', 0, 'TULLPA-0V51OC', '2025-12-04 03:55:01');

--
-- Índices para tablas volcadas
--

--
-- Indices de la tabla `comentarios`
--
ALTER TABLE `comentarios`
  ADD PRIMARY KEY (`id`);

--
-- Indices de la tabla `pagos`
--
ALTER TABLE `pagos`
  ADD PRIMARY KEY (`id`),
  ADD KEY `id_reserva` (`id_reserva`);

--
-- Indices de la tabla `productos`
--
ALTER TABLE `productos`
  ADD PRIMARY KEY (`id`);

--
-- Indices de la tabla `reservas`
--
ALTER TABLE `reservas`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `codigo_reserva` (`codigo_reserva`);

--
-- AUTO_INCREMENT de las tablas volcadas
--

--
-- AUTO_INCREMENT de la tabla `comentarios`
--
ALTER TABLE `comentarios`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=13;

--
-- AUTO_INCREMENT de la tabla `pagos`
--
ALTER TABLE `pagos`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT de la tabla `productos`
--
ALTER TABLE `productos`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=45;

--
-- AUTO_INCREMENT de la tabla `reservas`
--
ALTER TABLE `reservas`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- Restricciones para tablas volcadas
--

--
-- Filtros para la tabla `pagos`
--
ALTER TABLE `pagos`
  ADD CONSTRAINT `pagos_ibfk_1` FOREIGN KEY (`id_reserva`) REFERENCES `reservas` (`id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
            