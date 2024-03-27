<?php
include "php\SQLConnection.php";
include "php\Collections.php";

abstract class Index{
}

function login($username, $password)
{
    $db = new \php\SQLConnection();
    $conn = $db->getConnection();
    if ($conn->connect_error) {
        die("Connection failed: " . $conn->connect_error);
    }
    $stmt = $conn->prepare("SELECT password FROM users WHERE username = ?");
    if($stmt == false){
        echo("Table 'users' was not found in database. Creating one now...");
        $db->createUsersTable();
        return false;
    }
    $stmt->bind_param("s", $username);
    $stmt->execute();
    $stmt->store_result();

    if ($stmt->num_rows > 0) {
        // Username exists, fetch the password hash
        $stmt->bind_result($storedPassword);
        $stmt->fetch();
        if(password_verify($password, $storedPassword)){
            $stmt->close();
            $conn->close();
            return true;
        }
    }
    $stmt->close();
    $conn->close();
    return false;
}

function checkAccountName($username){
    $db = new \php\SQLConnection();
    $conn = $db->getConnection();
    $stmt = $conn->prepare("SELECT username FROM users WHERE username = ?");
    if($stmt==false){
        echo(json_encode(["result" => "fail","message" => "Error with database"]));
        $db->createUsersTable();
        return true; // lets just put this as true if the database breaks
    }
    $stmt->bind_param("s",$username);
    $stmt->execute();
    $stmt->store_result();
    if($stmt->num_rows > 0){
        return true;
    }
    return false;
}


/**API route data parsing*/
$dir = $_SERVER["REDIRECT_URL"];
$rootFile = (array_reverse(explode("\\",__FILE__))[0]);
$dir = str_replace($rootFile."/","",$_SERVER["REDIRECT_URL"]);
$dir = explode("/",$dir);
$dir = array_reverse($dir);
// The way this works below is that with the .htaccess setting this as the main file for any url
// route, you are then able to use https://CodingCuppets/api/login as the call and the $dir above
// will contain an array of elements like ["","api","login"] after being split by the "/" char.
if($dir[1]=="api") { /**  http://####/api *///any route with /api will go here
    switch ($dir[0]){
        case "login":
            $post = json_decode(file_get_contents('php://input'),null,512,JSON_OBJECT_AS_ARRAY);
            // moved code for this into its own function to prevent clutter in important areas
            $db = new \php\SQLConnection();
            $db->checkLogin($post);
            break;
        case "getAccountInfo":
            $post = json_decode(file_get_contents('php://input'),null,512,JSON_OBJECT_AS_ARRAY);
            $db = new \php\SQLConnection();
            $db->getAccountInfo($post);
            break;
        case "setAccountInfo":
            $post = json_decode(file_get_contents('php://input'),null,512,JSON_OBJECT_AS_ARRAY);
            $db = new \php\SQLConnection();
            $db->setAccountInfo($post);
            break;
        case "signup":
            $post = json_decode(file_get_contents('php://input'),null,512,JSON_OBJECT_AS_ARRAY);
            $db = new \php\SQLConnection();
            $db->createAccount($post);
            break;
        case "getCollection":
            $post = json_decode(file_get_contents('php://input'),null,512,JSON_OBJECT_AS_ARRAY);
            if($post != null){
                $db = \php\Collections::setCollectionByName($post["username"]);
            }else {
                $get = $_GET;
                $username = $get["username"] ?? "none";
                \php\Collections::getCollectionByName($username);
            }
            break;
        case "searchCollection":
            $post = json_decode(file_get_contents('php://input'),null,512,JSON_OBJECT_AS_ARRAY);
            if($post["search"]??""!=="") {
                \php\Collections::getAllCollectionsSearched($post["search"]);
            }else{
                /**TODO change this to be getGlobalCollection() */
                echo(json_encode(["result"=>"A search parameter must be entered"]));
            }
            break;
        case "getGlobalCollection":
            break;
        case "addCollection":
            break;
        case "upload_image": /**Basic Image Uploading (just sends the image back as a response)*/
            $post = json_decode(file_get_contents('php://input'),null,512,JSON_OBJECT_AS_ARRAY);
            $img = $_FILES["image"];
            header("Content-Type: image/png");
            $data = readfile($img["tmp_name"]);
            header("Location: display_image.php?image=" . urlencode($data));
            exit();
        default:
            var_dump("{$dir} is not a valid api path!");
    }
}else{
    var_dump("{$dir} is not a valid api path!");
}
?>
