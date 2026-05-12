<?php
session_start();

if (!isset($_SESSION['ID_usuario'])) {
    header("Location: login.php"); 
    exit();
}
?>
