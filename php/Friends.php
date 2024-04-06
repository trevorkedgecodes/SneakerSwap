<?php

namespace php;

class Friends
{
    public static function getFriendsList(string $username, bool $print = true)
    {
        $db = new SQLConnection();
        $conn = $db->getConnection();
        $stmt = $conn->prepare("SELECT data FROM friends WHERE username = ?");
        if ($stmt === false) {
            self::createFriendsTable();
            echo(json_encode(["result" => "Table not found"]));
            return false;
        }
        $stmt->bind_param("s",$username);
        $stmt->execute();
        $stmt->store_result();
        $stmt->bind_result($result);
        $stmt->fetch();
        if($print) {
            echo(json_encode(["friends" => $result]));
        }
        return $result;
    }

    public static function addFriend(string $username, string $friend){
        $friendList = self::getFriendsList($username,false);
        if($friendList === false or $friendList === null) {
            self::createFriendsListForUser($username);
        }
        if($friendList === ""){
            $friendList = [];
        }else{
            $friendList = json_decode($friendList);
        }
        var_dump($friendList);
        $friendList[] = $friend;
        $db = new SQLConnection();
        $conn = $db->getConnection();
        $stmt = $conn->prepare("UPDATE friends SET data = ? WHERE username = ?");
        if($stmt === false){
            self::createFriendsTable();
            echo(json_encode(["result" => "Table not found"]));
            return null;
        }
        $friendList = json_encode($friendList);
        $stmt->bind_param("ss",$friendList,$username);
        $stmt->execute();
        $stmt->close();
        echo(json_encode(["result" => "Added friend to list"]));
    }

    public static function createFriendsListForUser(string $username)
    {
        $db = new SQLConnection();
        $conn = $db->getConnection();
        $stmt = $conn->prepare("INSERT INTO friends ( username, data) VALUES (?, ?)" );
        $data = json_encode([]);
        if($stmt === false){
            echo("why here?");
            return null;
        }
        $stmt->bind_param("ss",$username, $data);
        $stmt->execute();
        echo(json_encode(["result" => "Friends list not found so one was made for this user"]));

    }



    public static function createFriendsTable()
    {
        $db = new SQLConnection();
        $conn = $db->getConnection();
        $stmt = $conn->prepare(
            "CREATE TABLE friends (
    username TEXT NOT NULL,
    data TEXT NOT NULL
    )");
        $stmt->execute();
        $stmt->close();
    }
}