<?php
namespace php;


class Collections
{
    public static function getCollectionByName(string $username){
        if($username == "none"){
            return json_encode(["result"=>"fail"]);
        }
        $db = new SQLConnection();
        $conn = $db->getConnection();
        $stmt = $conn->prepare("SELECT data FROM collection WHERE username = ?");
        var_dump($stmt);
        if($stmt === false){
            self::createCollectionTable();
            return json_encode(["result"=>"Table not found"]);
        }
        $stmt->execute();
        $stmt->bind_result($data);
        echo("yuh");
        return $data;
    }

    public static function createCollectionTable(){
        $db = new SQLConnection();
        $conn = $db->getConnection();
        $stmt = $conn->prepare(
            "CREATE TABLE collection (
    username TEXT NOT NULL,
    data BLOB NOT NULL
    )");
        $stmt->execute();
        $stmt->close();
    }
}