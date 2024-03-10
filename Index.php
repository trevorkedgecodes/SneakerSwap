<?php
//
///**Set the default header as json data*/
//header("Content-type: application/json; charset=UTF-8");
//
///**check account login info*/
///**return true if the account exist and false if no account exists*/
function checkLogin($data){
    if (isset($data['username']) and isset($data['password'])) {
        if (login($data['username'], $data['password'])) {
            $token = bin2hex(random_bytes(32)); //Save this token for later use
            echo(json_encode(["result" => "success","message" => "You are now logged in!","token"=>$token]));//temp return for correct login
        } else {
            echo(json_encode(["result" => "fail","message" => "Username or password incorrect!","token"=>null]));//temp return for incorrect login
        }
    } else {
        //TODO add else case here for invalid data
        echo(json_encode(["result" => "fail","message" => "Data sent was incorrect."]));

    }
}

function getAccountInfo($data){
    if(!isset($data["username"])){
        echo(json_encode(["result" => "fail","message" => "Data sent was incorrect."]));
        return;
    }
    $username = $data["username"];
    // Database connection settings
    $db = getDBLoginInfo();
    // Establish connection to the database
    $conn = new mysqli($db["host"], $db["username"], $db["password"], $db["dbname"]);
    if ($conn->connect_error) {
        die("Connection failed: " . $conn->connect_error);
    }

    // Prepare SQL statement to check if the username exists
    $stmt = $conn->prepare("SELECT * FROM info WHERE username = ?");
    $stmt->bind_param("s", $username);
    $stmt->execute();
    $stmt->store_result();

    if ($stmt->num_rows > 0) {
        // Username exists, fetch the password hash
        $stmt->bind_result($v1,$v2, $v3, $v4, $v5);
        $stmt->fetch();
        echo(json_encode(["id"=>$v1, "username"=>$v2, "email"=>$v3, "age"=>$v4, "name"=>$v5]));
    }
    $stmt->close();
    $conn->close();
    return false;
}

function setAccountInfo($data){
    // Database connection settings
    $db = getDBLoginInfo();
    // Establish connection to the database
    str_replace($data["email"],"<","&#60;");
    str_replace($data["age"],"<","&#60;");
    str_replace($data["name"],"<","&#60;");

    $conn = new mysqli($db["host"], $db["username"], $db["password"], $db["dbname"]);

    // Check if the user already exists
    $stmt = $conn->prepare("SELECT COUNT(*) FROM info WHERE username = ?");
    $stmt->bind_param("s", $data["username"]);
    $stmt->execute();
    $stmt->bind_result($count);
    $stmt->fetch();
    $stmt->close();

    if($count > 0) {
        // User exists, prepare an UPDATE statement
        $stmt = $conn->prepare("UPDATE info SET email = ?, age = ?, name = ? WHERE username = ?");
        if($stmt === false){
            echo(json_encode(["result" => "DB connection error"]));
            return;
        }
        $stmt->bind_param("siss", $data["email"], $data["age"], $data["name"], $data["username"]);
    } else {
        // User does not exist, prepare an INSERT statement
        $stmt = $conn->prepare("INSERT INTO info (username, email, age, name) VALUES (?, ?, ?, ?)");
        if($stmt === false){
            echo(json_encode(["result" => "DB connection error"]));
            createAccountInfoTable();
            return;
        }
        $stmt->bind_param("ssis", $data["username"], $data["email"], $data["age"], $data["name"]);
    }
    
    try {
        $stmt->execute();
        $stmt->close();
        echo(json_encode(["result" => "success"]));
    }catch (mysqli_sql_exception $ex){
        echo(json_encode(["result" => "fail"]));
    }
}

function createAccountInfoTable(){
    // Database connection settings
    $db = getDBLoginInfo();
    // Establish connection to the database
    $conn = new mysqli($db["host"], $db["username"], $db["password"], $db["dbname"]);
    if ($conn->connect_error) {
        die("Connection failed: " . $conn->connect_error);
    }
    $stmt = $conn->prepare(
    "CREATE TABLE info (
    id INT(6) UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    username TEXT NOT NULL,
    email TEXT NOT NULL,
    age INT NOT NULL,
    name TEXT NOT NULL
    )");
    $stmt->execute();
    $stmt->close();
}

function createUsersTable(){
    // Database connection settings
    $db = getDBLoginInfo();
    // Establish connection to the database
    $conn = new mysqli($db["host"], $db["username"], $db["password"], $db["dbname"]);
    if ($conn->connect_error) {
        die("Connection failed: " . $conn->connect_error);
    }
    $stmt = $conn->prepare(
        "CREATE TABLE users (
    id INT(6) UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    username TEXT NOT NULL,
    password TEXT NOT NULL
    )");
    $stmt->execute();
    $stmt->close();
}


function login($username, $userpassword)
{
    // Database connection settings
    $db = getDBLoginInfo();
    // Establish connection to the database
    $conn = new mysqli($db["host"], $db["username"], $db["password"], $db["dbname"]);
    if ($conn->connect_error) {
        die("Connection failed: " . $conn->connect_error);
    }

    // Prepare SQL statement to check if the username exists

    $stmt = $conn->prepare("SELECT password FROM users WHERE username = ?");
    if($stmt == false){
        echo("Table 'users' was not found in database. Creating one now...");
        createUsersTable();
        return false;
    }
    $stmt->bind_param("s", $username);
    $stmt->execute();
    $stmt->store_result();

    if ($stmt->num_rows > 0) {
        // Username exists, fetch the password hash
        $stmt->bind_result($storedPassword);
        $stmt->fetch();
        if(password_verify($userpassword, $storedPassword)){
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
    // Database connection settings
    $db = getDBLoginInfo();
    // Establish connection to the database
    $conn = new mysqli($db["host"], $db["username"], $db["password"], $db["dbname"]);
    $stmt = $conn->prepare("SELECT username FROM users WHERE username = ?");
    if($stmt==false){
        echo(json_encode(["result" => "fail","message" => "Error with database"]));
        createUsersTable();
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


function createAccount($data) {
    if(checkAccountName($data["username"])){
        echo(json_encode(["result" => "fail","message" => "Account with that name already exists."]));
        return false;
    }
    // Database connection settings
    $db = getDBLoginInfo();
    // Establish connection to the database
    $conn = new mysqli($db["host"], $db["username"], $db["password"], $db["dbname"]);
    if ($conn->connect_error) {
        die("Connection failed: " . $conn->connect_error);
    }

//    $dsn = "mysql:host=$host;dbname=$dbname;";
//    $options = [
//        PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION, // added for error handling
//        PDO::ATTR_EMULATE_PREPARES   => false, // protection against SQL injection
//    ];

    $hashedPassword = password_hash($data["password"], PASSWORD_DEFAULT);
    // Prepared statement to insert the new account
    $stmt = $conn->prepare("INSERT INTO users (username, password) VALUES (?, ?)");
    if($stmt == false) {
        echo(json_encode(["result" => "fail","message" => "Missing username or password."]));
        return;
    }
    $stmt->bind_param("ss",  $data["username"], $hashedPassword);
    $stmt->execute();
    $stmt->close();
    if(!isset($data["email"])){
        $data["eamil"] = "";
    }
    if(!isset($data["age"])){
        $data["age"] = "";
    }
    if(!isset($data["name"])){
        $data["name"] = "";
    }
    setAccountInfo($data);
    return true;
}

function getDBLoginInfo(){
    if(file_exists("login.json")){
        return json_decode(file_get_contents("login.json"),null,512,JSON_OBJECT_AS_ARRAY);
    }else{
        file_put_contents("login.json",json_encode([
            "host"=>"localhost",
            "dbname"=>"cse442_2024_spring_team_o_db",
            "username"=>"root",
            "password"=>""
        ]));
        return getDBLoginInfo();
    }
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
            checkLogin($post); // moved code for this into its own function to prevent clutter in important areas
            break;
        case "getAccountInfo":
            $post = json_decode(file_get_contents('php://input'),null,512,JSON_OBJECT_AS_ARRAY);
            getAccountInfo($post);
            break;
        case "setAccountInfo":
            $post = json_decode(file_get_contents('php://input'),null,512,JSON_OBJECT_AS_ARRAY);
            setAccountInfo($post);
            break;
        case "signup":
            $post = json_decode(file_get_contents('php://input'),null,512,JSON_OBJECT_AS_ARRAY);
            createAccount($post);
            break;
    }
}else{
    var_dump("{$dir} is not a valid path ");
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
            checkLogin($post); // moved code for this into its own function to prevent clutter in important areas
            break;
        case "getAccountInfo":
            $post = json_decode(file_get_contents('php://input'),null,512,JSON_OBJECT_AS_ARRAY);
            getAccountInfo($post);
            break;
        case "setAccountInfo":
            $post = json_decode(file_get_contents('php://input'),null,512,JSON_OBJECT_AS_ARRAY);
            setAccountInfo($post);
            break;
        case "signup":
            $post = json_decode(file_get_contents('php://input'),null,512,JSON_OBJECT_AS_ARRAY);
            createAccount($post);
            break;
    }
}else{
    var_dump("{$dir} is not a valid path ");
}
?>
