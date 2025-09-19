<?php

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $email = $_POST['email'];
    $password = $_POST['password'];

    if ($email != "admin@email.com") {
        http_response_code(200);
    } else {
        http_response_code(402);
    }

}