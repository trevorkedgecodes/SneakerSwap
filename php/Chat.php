<?php

namespace php;

require_once "SQLConnection.php";

class Chat
{
    public static function addChat(string $user, string $to, string $message)
    {
        $db = new SQLConnection();
        $conn = $db->getConnection();

        // Assume 'items' table exists
        // (username, shoe_name, material, brand, price, size, shoe_condition)
        $stmt = $conn->prepare("INSERT INTO chat (fromUser, toUser, message) VALUES (?, ?, ?)");

        if ($stmt === false) {
            self::createChatTable();
            echo(json_encode(["result" => "fail", "message" => "Database preparation error"]));
            return;
        }
        $stmt->bind_param("sss",$user,$to,$message);
        $stmt->execute();
        echo(json_encode(["result" => "success", "message" => "Chat message was sent"]));
        $stmt->close();
    }

    public static function getChat(string $user, string $to)
    {
        $db = new SQLConnection();
        $conn = $db->getConnection();

        // This SQL should fetch messages where the current user is either the sender or the receiver
        $stmt = $conn->prepare("SELECT * FROM chat WHERE (fromUser = ? AND toUser = ?) OR (fromUser = ? AND toUser = ?)");


        if ($stmt === false) {
            self::createChatTable();
            echo(json_encode(["result" => "fail", "message" => "Database preparation error"]));
            return;
        }

        $stmt->bind_param("ssss", $user, $to, $to, $user);  // Notice the parameters order change for the second condition
        $stmt->execute();
        $result = $stmt->get_result()->fetch_all(MYSQLI_ASSOC);
        echo json_encode($result);
    }
    
    public static function priorChatPartners(string $currentUser)
    {
        $db = new SQLConnection();
        $conn = $db->getConnection();

        // Query to find all users who have either sent or received a message to/from the current user
        $stmt = $conn->prepare("
            SELECT DISTINCT fromUser AS user FROM chat WHERE toUser = ?
            UNION
            SELECT DISTINCT toUser AS user FROM chat WHERE fromUser = ?
        ");

        if ($stmt === false) {
            self::createChatTable();
            echo(json_encode(["result" => "fail", "message" => "Database preparation error"]));
            return;
        }

        $stmt->bind_param("ss", $currentUser, $currentUser);
        $stmt->execute();
        $result = $stmt->get_result()->fetch_all(MYSQLI_ASSOC);
        
        // Return unique users only
        $uniqueUsers = array_unique(array_column($result, 'user'));
        
        echo(json_encode(array_values($uniqueUsers)));
        $stmt->close();
    }

    public static function createChatTable()
    {
        $db = new SQLConnection();
        $conn = $db->getConnection();
        $stmt = $conn->prepare(
            "CREATE TABLE chat (
    fromUser TEXT NOT NULL,
    toUser TEXT NOT NULL,
    message TEXT NOT NULL
    )");
        $stmt->execute();
        $stmt->close();
    }

}

?>