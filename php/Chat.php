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

        if($user === "") {
            $stmt = $conn->prepare("SELECT fromUser FROM chat WHERE toUser = ?");
            $stmt->bind_param("s",$to);
        }else {
            $stmt = $conn->prepare("SELECT * FROM chat WHERE fromUser = ? AND toUser = ?");
            $stmt->bind_param("ss",$user,$to);
        }
        if ($stmt === false) {
            self::createChatTable();
            echo(json_encode(["result" => "fail", "message" => "Database preparation error"]));
            return;
        }
        $stmt->execute();
        //$stmt->store_result();
        //$stmt->bind_result($to,$from,$result);
        $result = $stmt->get_result()->fetch_all(MYSQLI_ASSOC);
        if($user === ""){
            $result = array_values(array_unique($result,SORT_REGULAR));
        }
        echo(json_encode($result));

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