<?php
require_once(getcwd()."/SQLConnection.php");
class Collections
{
    public static function getCollectionByName(string $username){
        if($username == "none"){
            echo(json_encode(["result"=>"fail"]));
        }
        $db = new SQLConnection();
        $conn = $db->getConnection();
        $stmt = $conn->prepare("SELECT * FROM collection WHERE username = ?");
        if($stmt === false){
            self::createCollectionTable();
            echo(json_encode(["result"=>"Table not found"]));
        }
        $stmt->bind_param("s",$username);
        $stmt->execute();
        $stmt->store_result();
        $stmt->bind_result($name,$data);
        $stmt->fetch();
//        echo("yuh");
//        return $data;
        echo($data);
        return null;
    }

    public static function setCollectionByName(string $username){
        if($username == "none"){
            echo(json_encode(["result"=>"fail"]));
            return null;
        }
        $db = new SQLConnection();
        $conn = $db->getConnection();
        $stmt = $conn->prepare("INSERT INTO collection (username, data ) VALUES (?, ?)");
        if($stmt === false){
            self::createCollectionTable();
            echo(json_encode(["result"=>"Table not found"]));
            return null;
        }
        $blob = json_encode(["test"=>"TESTING DATA"]);
        $stmt->bind_param("ss",$username,$blob);
        $stmt->execute();
//        $stmt->bind_result($name,$data);
//        echo("yuh");
//        return $data;
        echo(json_encode(["result"=>"set collection for {$username}"]));
        return null;
    }

    public static function getAllCollectionsSearched(String $searchData){
        $searchData = strtolower($searchData);
        $db = new SQLConnection();
        $conn = $db->getConnection();
        $stmt = $conn->prepare("SELECT * FROM collection");
        $stmt->execute();
        $result = $stmt->get_result();
        $collections = array();

        // Fetch each row from the result set
        while ($row = $result->fetch_assoc()) {
            // Append the row to the collections array
            $data = json_decode(strtolower($row["data"]),null,512,JSON_OBJECT_AS_ARRAY);
            if(!$data){
                break;
            }
            $data = array_values($data);
            $search = $row["username"]??"";
            if($searchData !== "") {
                if (strpos(($search), $searchData) !== false or in_array($searchData, $data)) {
                    $collections[] = $row;
                }
            }elseif ($searchData === ""){
                $collections[] = $row;
            }
        }
        if($collections !== []) {
            echo(json_encode($collections));
        }else{
            echo(json_encode(["result"=>"No result found!"]));
        }
        return null;
    }

    public static function createCollectionTable(){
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
}