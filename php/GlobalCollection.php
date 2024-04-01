<?php

namespace php;

require_once "SQLConnection.php"; // Ensure this path is correct

class GlobalCollection
{
    public static function fetchAllItems()
    {
        $db = new SQLConnection();
        $conn = $db->getConnection();
        $query = "SELECT * FROM items";

        $result = $conn->query($query);

        if ($result->num_rows > 0) {
            $items = [];

            while ($row = $result->fetch_assoc()) {
                $items[] = $row;
            }

            echo json_encode($items);
        } else {
            echo json_encode(["result" => "fail", "message" => "No items found"]);
        }

        $conn->close();
    }
}

// Call the function based on the request method
if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    GlobalCollection::fetchAllItems();
} else {
    echo json_encode(["result" => "fail", "message" => "Invalid request method"]);
}
?>