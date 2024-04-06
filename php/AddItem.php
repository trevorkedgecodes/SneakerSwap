<?php

namespace php;

require_once "SQLConnection.php"; // Make sure the path matches where SQLConnection is located relative to this file

class AddItem
{

    public static function handlePostRequest($itemData)
    {
        if (!self::validateData($itemData)) {
            echo json_encode(["result" => "fail", "message" => "Invalid or incomplete data provided"]);
            return;
        }

        $db = new SQLConnection();
        $conn = $db->getConnection();

        // Assume 'items' table exists
        // (username, shoe_name, material, brand, price, size, shoe_condition)
        $stmt = $conn->prepare("INSERT INTO collection (username, data) VALUES (?, ?)");

        if ($stmt === false) {
            echo(json_encode(["result" => "fail", "message" => "Database preparation error"]));
            return;
        }
//        unset($itemData["username"]);
//        unset($itemData["image"]);

        $itemData = json_encode($itemData);

        $stmt->bind_param("ss", $itemData['username'], $itemData);

        if ($stmt->execute()) {
            echo json_encode(["result" => "success", "message" => "Item added to collection"]);
        } else {
            echo json_encode(["result" => "fail", "message" => "Failed to add item"]);
        }

        $stmt->close();
    }

//    public static function handlePostRequest($itemData)
//    {
//        if (!self::validateData($itemData)) {
//            echo json_encode(["result" => "fail", "message" => "Invalid or incomplete data provided"]);
//            return;
//        }
//
//        $db = new SQLConnection();
//        $conn = $db->getConnection();
//
//        // Assume 'items' table exists
//        // (username, shoe_name, material, brand, price, size, shoe_condition)
//        $stmt = $conn->prepare("INSERT INTO items (username, shoe_name, material, brand, price, size, shoe_condition) VALUES (?, ?, ?, ?, ?, ?, ?)");
//
//        if ($stmt === false) {
//            echo(json_encode(["result" => "fail", "message" => "Database preparation error"]));
//            return;
//        }
//
//        $stmt->bind_param("ssssdis", $itemData['username'], $itemData['shoe_name'], $itemData['material'], $itemData['brand'], $itemData['price'], $itemData['size'], $itemData['shoe_condition']);
//
//        if ($stmt->execute()) {
//            echo json_encode(["result" => "success", "message" => "Item added to collection"]);
//        } else {
//            echo json_encode(["result" => "fail", "message" => "Failed to add item"]);
//        }
//
//        $stmt->close();
//    }

    private static function validateData($data)
    {
        // Ensure all required fields are set and are not empty.
        $requiredFields = ['username', 'shoe_name', 'material', 'brand', 'price', 'size', 'condition'];
        foreach ($requiredFields as $field) {
            if (!isset($data[$field]) || empty($data[$field])) {
                return false;
            }
        }
        return true;
    }
}

//if($_SERVER['REQUEST_METHOD'] === 'POST') {
//    $data = json_decode(file_get_contents('php://input'), true); // Assuming JSON payload
////    AddItem::handlePostRequest($data);
//} else {
//    echo json_encode(["result" => "fail", "message" => "Invalid request method"]);
//}
?>
