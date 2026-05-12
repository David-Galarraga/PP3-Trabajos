<?php
require_once 'conexionDB.php';

class Usuario {
    private $db;
    private $con;

    public function __construct() {
    $this->db = new DB();
    $this->con = $this->db->conexion();
    }

    public function create($nombre, $email, $password) {
        $passHash = password_hash($password, PASSWORD_BCRYPT);
        $sql = "INSERT INTO usuarios (nombre, email, password) VALUES ('$nombre', '$email', '$passHash')";
        return mysqli_query($this->con, $sql);
    }

    public function list() {
        $sql = "SELECT * FROM usuarios";
        return mysqli_query($this->con, $sql);
    }

    public function update($id, $nombre, $email) {
        $sql = "UPDATE usuarios SET nombre='$nombre', email='$email' WHERE id=$id";
        return mysqli_query($this->con, $sql);
    }

    public function delete($id) {
        $sql = "DELETE FROM usuarios WHERE ID_usuario=$id";
        return mysqli_query($this->con, $sql);
    }

    public function login($email, $password) {
        $sql = "SELECT * FROM usuarios WHERE email = '$email'";
        $resultado = mysqli_query($this->con, $sql);
        if ($resultado && mysqli_num_rows($resultado) > 0) {
            $usuario = mysqli_fetch_assoc($resultado);

            if (password_verify($password, $usuario['password'])) {
                return $usuario; 
            }
        }
        return false; 
    }
}