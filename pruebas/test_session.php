<?php
session_start();
$_SESSION['test'] = "Hola";
echo "Sesión guardada. <a href='test_session_2.php'>Verificar</a>";
