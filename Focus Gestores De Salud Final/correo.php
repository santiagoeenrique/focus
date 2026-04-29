
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
    <script src="https://cdn.jsdelivr.net/npm/sweetalert2@11"></script>
</head>
<body>
    <script>
    function enviar(){
            Swal.fire({
            title: "Good job!",
            text: "You clicked the button!",
            icon: "success",
            confirmButtonText: "ok"
        });
        }
    </script>

<?php
    $destinatario = 'focusgestoresdesalud@gmail.com';

    $nombre = $_POST['nombre'];
    $email = $_POST['email'];
    $phone = $_POST['numero'];
    $ase = $_POST['dni'];
    $edad = $_POST['edad'];

    $header = "Enviado desde la pagina Focus Salud";
$mensajeCompleto = "\nNombre: " . $nombre . "\nEmail: " . $email . "\nTelefono: " . $phone . "\nNúmero de DNI: " . $ase . "\nEdad " . $edad;

    mail($destinatario, $asunto, $mensajeCompleto, $header);
    echo "<script>enviar()</script>";
    echo "<script> setTimeout(\"location.href='index.html'\",1000)</script>";
?>
</body>
</html>