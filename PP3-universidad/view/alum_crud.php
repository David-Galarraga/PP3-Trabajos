<?php
session_start();
if (!isset($_SESSION['ID_usuario'])) {
    header("Location: login.php");
    exit();
}
?>
<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Gestionar Alumnos</title>
</head>

<body>
    <a href="panel.php">Volver al panel</a> <br> <br>
    <a href="logout.php">Cerrar Sesión</a>
</body>

</html>