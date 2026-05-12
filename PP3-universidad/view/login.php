<?php
require_once '../control/usuarioController.php';

$error = "";

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $email = $_POST['email'];
    $password = $_POST['password'];

    $userObj = new Usuario();
    $datosUsuario = $userObj->login($email, $password);

    // TESTEO:
    if (!$datosUsuario) {
        echo "Fallo en la validación. Email ingresado: " . $email;
    }

    if ($datosUsuario) {
        // guarda datos en la sesión
        session_start();
        $_SESSION['ID_usuario'] = $datosUsuario['ID_usuario'];
        $_SESSION['user_name'] = $datosUsuario['nombre'];

        header("Location: panel.php"); // redirigir tras exito
        exit();
    } else {
        $error = "Email o contraseña incorrectos.";
    }
}
?>
<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <title>Login de Usuario</title>
</head>

<body>
    <h2>Iniciar Sesión</h2>
    <?php if ($error) echo "<p style='color:red;'>$error</p>"; ?>
    <form method="POST" action="">
        <input type="email" name="email" placeholder="Correo electrónico" required><br><br>
        <input type="password" name="password" placeholder="Contraseña" required><br><br>
        <button type="submit">Entrar</button>
    </form>
</body>

</html>