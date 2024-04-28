<?php
//use SQLConnection;
//use Collections;
//include "\SQLConnection.php";
//include "\Collections.php";

require_once(getcwd()."/php/Collections.php");
require_once(getcwd()."/php/SQLConnection.php");
require_once(getcwd()."/php/AddItem.php");
require_once(getcwd()."/php/GlobalCollection.php");
require_once(getcwd()."/php/Friends.php");
require_once(getcwd()."/php/Chat.php");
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
            if($_SERVER['REQUEST_METHOD'] == 'POST'){
                $username = $post["username"] ?? null;
                if($username === null){
                    echo(json_encode(["result"=>"no username sent with request"]));
                    break;
                }
                $db = \php\Collections::setCollectionByName($post["username"]??"NULL");
            }elseif ($_SERVER['REQUEST_METHOD'] === 'GET') {
                $get = $_GET;
                $username = $get["username"] ?? "none";
                \php\Collections::getCollectionByName($username);
            }
            break;
        case "searchCollection":
//            $post = json_decode(file_get_contents('php://input'),null,512,JSON_OBJECT_AS_ARRAY);
//            if($post["search"]??null !== null) {
            if($_SERVER['REQUEST_METHOD'] === "GET") {
                $search = $_GET["search"] ?? "";
                $friendsOnly = $_GET["friends"] ?? "false";
                $bookmarkedOnly = $_GET["bookmarked"] ?? "false";
                $friends = [];
                $username = $_GET["username"] ?? null;
                if($friendsOnly === "true"){
                    $friends = \php\Friends::getFriendsList($username,false);
                }

                \php\Collections::getAllCollectionsSearched($search,$username,$friends,$bookmarkedOnly);
            }
//            }else{
//                /**TODO change this to be getGlobalCollection() */
//                echo(json_encode(["result"=>"A search parameter must be entered"]));
//            }
            break;
        case "getGlobalCollection":
            \php\GlobalCollection::fetchAllItems();
            break;
        case "addCollection":
            // add a function that adds a collection to the database for a user
            break;
        case "upload_image":
            $post = json_decode(file_get_contents('php://input'), null, 512, JSON_OBJECT_AS_ARRAY);
            $img = $_FILES["image"];
            $uploadDirectory = "uploads/";
            if (!file_exists($uploadDirectory)) {
                mkdir($uploadDirectory, 0777, true);
            }
            $fileName = uniqid() . "_" . basename($img["name"]);
            $targetPath = $uploadDirectory . $fileName;

            // Save the uploaded image to disk
            if (move_uploaded_file($img["tmp_name"], $targetPath)) {
                header("Content-Type: image/png");
                $data = readfile($targetPath);
                echo $data;
            } else {
                echo json_encode(["result" => "fail", "message" => "Error uploading image."]);
            }
            break;
        case "get_image":
            $imageName = isset($_GET['name']) ? $_GET['name'] : '';

            if (!empty($imageName)) {
                $uploadDirectory = "uploads/";
                $imagePath = $uploadDirectory . $imageName;
                if (file_exists($imagePath)) {
                    $imageType = mime_content_type($imagePath);
                    header("Content-Type: $imageType");
                    readfile($imagePath);
                } else {
                    echo "Image not found.";
                }
            } else {
                echo json_encode(["result" => "fail", "message" => "Image name parameter is missing."]);
            }
            break;
        case "addItem":
            if($_SERVER['REQUEST_METHOD'] === 'POST') {
                $data = json_decode(file_get_contents('php://input'), true); // Assuming JSON payload
                \php\AddItem::handlePostRequest($data);
            } else {
                echo json_encode(["result" => "fail", "message" => "Invalid request method"]);
            }
            break;
        case "globalCollection":
            if ($_SERVER['REQUEST_METHOD'] === 'GET') {
                \php\GlobalCollection::fetchAllItems();
            } else {
                echo json_encode(["result" => "fail", "message" => "Invalid request method"]);
            }
            break;
        case "getFriends":
            if($_SERVER['REQUEST_METHOD'] === "POST"){
                $post = json_decode(file_get_contents('php://input'),null,512,JSON_OBJECT_AS_ARRAY);
                \php\Friends::getFriendsList($post["username"]);
            }else{
                echo json_encode(["result" => "fail", "message" => "Invalid request method"]);
            }
            break;
        case "addFriend":
            if($_SERVER['REQUEST_METHOD'] === "POST"){
                $post = json_decode(file_get_contents('php://input'),null,512,JSON_OBJECT_AS_ARRAY);
                \php\Friends::addFriend($post["username"],$post["friend"]);
            }else{
                echo json_encode(["result" => "fail", "message" => "Invalid request method"]);
            }
            break;
        case "getChat":
            if($_SERVER['REQUEST_METHOD'] === "POST"){
                $post = json_decode(file_get_contents('php://input'),null,512,JSON_OBJECT_AS_ARRAY);
                $fromUser = $post["fromUser"] ?? "";
                $toUser = $post["toUser"] ?? "";
                \php\Chat::getChat($post["fromUser"],$post["toUser"]);
            }else{
                echo json_encode(["result" => "failed to get chat"]);
            }
            break;
        case "addChat":
            if($_SERVER['REQUEST_METHOD'] === "POST"){
                $post = json_decode(file_get_contents('php://input'),null,512,JSON_OBJECT_AS_ARRAY);
                $fromUser = $post["fromUser"] ?? "";
                $toUser = $post["toUser"] ?? "";
                $message = $post["message"] ?? "";
                \php\Chat::addChat($fromUser,$toUser,$message);
            }else{
                echo json_encode(["result" => "failed to add chat"]);
            }
            break;
        case "getPriorChatPartners":
            if ($_SERVER['REQUEST_METHOD'] === "POST") {
                $post = json_decode(file_get_contents('php://input'), true);
                $username = $post["username"] ?? "";
                if (!empty($username)) {
                    \php\Chat::priorChatPartners($username);
                } else {
                    echo json_encode(["result" => "fail", "message" => "Username is required"]);
                }
            } else {
                echo json_encode(["result" => "fail", "message" => "Invalid request method"]);
            }
            break;
        case "addAsBookmarked":
            if($_SERVER['REQUEST_METHOD'] === "POST"){
                $post = json_decode(file_get_contents('php://input'),null,512,JSON_OBJECT_AS_ARRAY);
                $username = $post["username"] ?? null;
                $collectionName = $post["collectionName"] ?? null;
                $collectionOwner = $post["collectionOwner"] ?? null;
                if($username and $collectionName and $collectionOwner) {
                    $data = json_encode(["collectionName"=>$collectionName,"collectionOwner"=>$collectionOwner]);
                    \php\Collections::addBookmarked($username,$data);
                }else{
                    echo(json_encode(["result"=>"invalid inputs"]));
                }
            }
            break;
        case "addToCart":
            if($_SERVER['REQUEST_METHOD'] === "POST") {
                $post = json_decode(file_get_contents('php://input'), null, 512, JSON_OBJECT_AS_ARRAY);
                $username = $post["username"] ?? null;
                $id = $post["id"] ?? null;
                if($username and $id) {
                    \php\Collections::addToCart($username, $id);
                }else{
                    echo(json_encode(["result"=>"invalid inputs"]));
                }
            }
            break;
        case "removeFromCart":
            if($_SERVER['REQUEST_METHOD'] === "POST"){
                $post = json_decode(file_get_contents('php://input'),null,512,JSON_OBJECT_AS_ARRAY);
                $username = $post["username"] ?? null;
                $id = $post["id"] ?? null;
                if($username and $id) {
                    \php\Collections::removeFromCart($username, $id);
                }else{
                    echo(json_encode(["result"=>"invalid inputs"]));
                }
            }
            break;
        case "getCart":
            if($_SERVER['REQUEST_METHOD'] === "POST") {
                $post = json_decode(file_get_contents('php://input'), null, 512, JSON_OBJECT_AS_ARRAY);
                $username = $post["username"] ?? null;
                if($username) {
                    \php\Collections::getCart($username);
                }else{
                    echo(json_encode(["result"=>"invalid inputs"]));
                }
            }
            break;
        case "checkout":
            if($_SERVER['REQUEST_METHOD'] === "POST") {
                $post = json_decode(file_get_contents('php://input'), null, 512, JSON_OBJECT_AS_ARRAY);
                $username = $post["username"] ?? null;
                if($username) {
                    \php\Collections::checkout($username);
                }else{
                    echo(json_encode(["result"=>"invalid inputs"]));
                }
            }
            break;
        default:
            var_dump($dir);
            print("Not a valid API path!");
    }
}else{
    var_dump($dir);
    print("Not a valid API path!");
}
?>
