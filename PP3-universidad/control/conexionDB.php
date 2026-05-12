<?php
class DB
{
    public function conexion()
    {
        $servidor = "localhost";
        $usuario = "david";
        $contrasena = "1234";
        $base_datos = "PP3DB";

        $conexion = mysqli_connect($servidor, $usuario, $contrasena, $base_datos);

        if (!$conexion) {
            die("Conexión fallida: " . mysqli_connect_error());
        }

        return $conexion;
    }
}
