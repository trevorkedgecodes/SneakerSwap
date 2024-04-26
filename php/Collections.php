<?php

namespace php;

//require_once(getcwd() . "/php/SQLConnection.php");

class Collections
{
    public static function getCollectionByName(string $username)
    {
        if ($username == "none") {
            echo(json_encode(["result" => "fail"]));
        }
        $db = new SQLConnection();
        $conn = $db->getConnection();
        $stmt = $conn->prepare("SELECT * FROM collection WHERE username = ?");

        if ($stmt === false) {
            self::createCollectionTable();
            echo(json_encode(["result" => "Table not found"]));
        }
        $stmt->bind_param("s", $username);
        $stmt->execute();
        $stmt->store_result();
        $stmt->bind_result($name, $data);

        $stmt->fetch();
//        echo("yuh");
//        return $data;
        echo($data);
        return null;
    }


    public static function setCollectionByName(string $username)
    {
        if ($username == "none") {
            echo(json_encode(["result" => "fail"]));
            return null;
        }
        $db = new SQLConnection();
        $conn = $db->getConnection();
        $stmt = $conn->prepare("INSERT INTO collection (username, data ) VALUES (?, ?)");

        if ($stmt === false) {
            self::createCollectionTable();
            echo(json_encode(["result" => "Table not found"]));
            return null;
        }
        $blob = json_encode(["test" => "TESTING DATA"]);
        $stmt->bind_param("ss", $username, $blob);
        $stmt->execute();
//        $stmt->bind_result($name,$data);
//        echo("yuh");
//        return $data;
        echo(json_encode(["result" => "set collection for {$username}"]));
        return null;
    }

    public static function getAllCollectionsSearched(string $searchData,string $username = null, array $friends = [], string $bookmarked = "false")
    {
        $searchData = strtolower($searchData);
//        if($friendsOnly){
//            $friends = Friends::getFriendsList($username, false);
//            if($friends and $friends !== []) {
//                echo("found friend array");
//                $searchData = array_merge($searchData, $friends);
//            }
//        }
        $db = new SQLConnection();
        $conn = $db->getConnection();
        $stmt = $conn->prepare("SELECT * FROM collection");
        $stmt->execute();
        $result = $stmt->get_result();
        $collections = array();

        // Fetch each row from the result set
        while ($row = $result->fetch_assoc()) {
            // Append the row to the collections array
            $data = json_decode(strtolower($row["data"]), null, 512, JSON_OBJECT_AS_ARRAY);
            if ($data) {
                $data = array_values($data);
                $search = $row["username"] ?? "";
                if ($searchData !== "") {
                    if (strpos(($search), $searchData) !== false or in_array($searchData, $data)) {
                        $collections[] = $row;
                    }
                } elseif ($searchData === "") {
                    $collections[] = $row;
                }
            }
        }
        $newData = array();
        if($friends != [] and ($friends !== false)){
            foreach($collections as $item){
                if(in_array($item["username"], $friends)){
                    $newData[] = $item;
                }
            }
            $collections = $newData;
        }
        $newData = array();
        $bookmarks = self::getBookmarks($username);
        if($bookmarked == "true"){
            foreach ($collections as $item){
                $data = json_decode($item["data"],null,512,JSON_OBJECT_AS_ARRAY);
                if(in_array($item["username"],$bookmarks[1]) and in_array($data["shoe-name"] ?? "",$bookmarks[0])){
                    $newData[] = $item;
                }
            }
            $collections = $newData;
        }
        if ($collections !== []) {
            echo(json_encode($collections));
        } else {
            echo(json_encode(["result" => "No result found!"]));
        }
        return null;
    }

    public static function getBookmarks($username){
        $db = new SQLConnection();
        $conn = $db->getConnection();
        $stmt = $conn->prepare("SELECT * FROM bookmarked WHERE username = ?");
        if ($stmt === false) {
            self::createBookmarkedTable();
            echo(json_encode(["result" => "Table not found"]));
            return null;
        }
        $stmt->bind_param("s",$username);
        $stmt->execute();
        $result = $stmt->get_result()->fetch_all(MYSQLI_ASSOC);
        $dataOne = array();
        $dataTwo = array();
        foreach ($result as $row){
            $row = json_decode($row["data"],null,512,JSON_OBJECT_AS_ARRAY);
//            var_dump($row);
            if($row["collectionName"]){
                $dataOne[] = $row["collectionName"];
            }
            if($row["collectionOwner"]){
                $dataTwo[] = $row["collectionOwner"];
            }
        }
        return [$dataOne,$dataTwo];
    }


    public static function addBookmarked($username,$data){
        $db = new SQLConnection();
        $conn = $db->getConnection();
        $stmt = $conn->prepare("INSERT INTO bookmarked (username, data) VALUES (?,?)");
        if ($stmt === false) {
            self::createBookmarkedTable();
            echo(json_encode(["result" => "Table not found"]));
            return null;
        }
        $stmt->bind_param("ss",$username,$data);
        $stmt->execute();
        echo(json_encode(["result" => "{$username} added an item to collection"]));
        return null;
    }

    public static function createBookmarkedTable(){
        $db = new SQLConnection();
        $conn = $db->getConnection();
        $stmt = $conn->prepare("CREATE TABLE bookmarked (username TEXT NOT NULL, data TEXT NOT NULL )");
        $stmt->execute();
        $stmt->close();
    }

    public static function createCartTable(){
        $db = new SQLConnection();
        $conn = $db->getConnection();
        $stmt = $conn->prepare("CREATE TABLE cart (username TEXT NOT NULL, INT TEXT NOT NULL )");
        $stmt->execute();
        $stmt->close();
    }

    public static function createCollectionTable()
    {
        $db = new SQLConnection();
        $conn = $db->getConnection();
        $stmt = $conn->prepare(
            "CREATE TABLE collection (
    username TEXT NOT NULL,
    data TEXT NOT NULL
    )");
        $stmt->execute();
        $stmt->close();
    }






    public static function addToCart($username,$id){
        $db = new SQLConnection();
        $conn = $db->getConnection();
        $stmt = $conn->prepare("INSERT INTO cart (username, id) VALUES (?,?)");
        if ($stmt === false) {
            self::createCartTable();
            echo(json_encode(["result" => "Table not found"]));
            return null;
        }
        $stmt->bind_param("ss",$username,$data);
        $stmt->execute();
        echo(json_encode(["result" => "{$username} added an item to collection"]));
        return null;
    }

    public static function removeFromCart($username,$id){
        $db = new SQLConnection();
        $conn = $db->getConnection();
        $stmt = $conn->prepare("DELETE FROM cart
WHERE username = ? AND id = ?");
        if ($stmt === false) {
            self::createCartTable();
            echo(json_encode(["result" => "Table not found"]));
            return null;
        }
        $stmt->bind_param("ss",$username,$data);
        $stmt->execute();
        echo(json_encode(["result" => "{$username} removed an item to collection"]));
        return null;
    }


    public static function getCart($username){
        $db = new SQLConnection();
        $conn = $db->getConnection();
        $stmt = $conn->prepare("SELECT * FROM cart WHERE username = ?");
        if ($stmt === false) {
            self::createBookmarkedTable();
            echo(json_encode(["result" => "Table not found"]));
            return null;
        }
        $stmt->bind_param("s",$username);
        $stmt->execute();
        $result = $stmt->get_result()->fetch_all(MYSQLI_ASSOC);
        $dataOne = array();
        $dataTwo = array();
        foreach ($result as $row){
            $row = json_decode($row["data"],null,512,JSON_OBJECT_AS_ARRAY);
//            var_dump($row);
            if($row["collectionName"]){
                $dataOne[] = $row["collectionName"];
            }
            if($row["collectionOwner"]){
                $dataTwo[] = $row["collectionOwner"];
            }
        }
        return [$dataOne,$dataTwo];
    }


}