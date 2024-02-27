<?php

// Enable CORS (Cross-Origin Resource Sharing) for all domains (*)
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: *");

// Handle POST request
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Read the raw POST data
    $data = file_get_contents('php://input');

    // Decode JSON data
    $formData = json_decode($data, true);

    // Process the data (you can customize this part based on your requirements)
    $email = $formData['Email'];
    $password = $formData['Password'];
    $username = $formData['Username'];

    // Assume some processing here...

    // Send a JSON response
    $response = [
        'success' => true,
        'message' => 'Form data received successfully.',
    ];

    header('Content-Type: application/json');
    echo json_encode($response);
} else {
    // Handle other HTTP methods if needed
    http_response_code(405); // Method Not Allowed
    echo json_encode(['error' => 'Method Not Allowed']);
}
?>