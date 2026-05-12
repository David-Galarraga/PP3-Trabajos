<?php
session_start();
if (!isset($_SESSION['ID_usuario'])) {
    header("Location: login.php"); 
    exit();
}
?>
<!DOCTYPE html>
<html>

<head>
    <title>Panel Principal</title>
</head>

<body>
    <h1>Bienvenido, <?php echo $_SESSION['user_name']; ?></h1>
    <p>Este es el panel de control</p>

    <a href="alum_crud.php">Gestionar Alumnos</a>
    <br><br>
    <a href="logout.php">Cerrar Sesión</a>
</body>

</html> 