<?php


/**Set the default header as json data*/
header("Content-type: application/json; charset=UTF-8");

/**check account login info*/
/**return true if the account exist and false if no account exists*/
function checkLogin($data){
    if (isset($data['name']) and isset($data['password'])) {
        if (login($data['name'], $data['password'])) {
            echo(json_encode(["result" => "success","message" => "You are now logged in!"]));//temp return for correct login
        } else {
            echo(json_encode(["result" => "fail","message" => "Username or password incorrect!"]));//temp return for incorrect login
        }
    } else {
        //TODO add else case here for invalid data
        echo("Name or password incorrect");

    }
}


function login($username, $userpassword)
{
    // Database connection settings
    $db = getDBLoginInfo();
    $host = $db["host"];
    $database = $db["dbname"];
    $user = $db["username"];
    $password = $db["password"];
    if($password == ''){
        $password = null;
    }

    // Establish connection to the database
    $conn = new mysqli($host, $user, $password, $database);
    if ($conn->connect_error) {
        die("Connection failed: " . $conn->connect_error);
    }

    // Prepare SQL statement to check if the username exists
    $stmt = $conn->prepare("SELECT password FROM users WHERE username = ?");
    $stmt->bind_param("s", $username);
    $stmt->execute();
    $stmt->store_result();

    if ($stmt->num_rows > 0) {
        // Username exists, fetch the password hash
        $stmt->bind_result($storedPassword);
        $stmt->fetch();
        if($storedPassword == $userpassword){
            $stmt->close();
            $conn->close();
            return true;
        }
    }
    $stmt->close();
    $conn->close();
    return false;
}


function createAccount($username, $password) {
    $host = 'localhost'; // temporary host name
    $dbname = 'testdb'; // temporary db name
    $dbuser = '[INSERT USERNAME HERE]'; // fake user name
    $dbpass = '[INSERT PASSWORD HERE]'; // fake password

    $dsn = "mysql:host=$host;dbname=$dbname;";
    $options = [
        PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION, // added for error handling
        PDO::ATTR_EMULATE_PREPARES   => false, // protection against SQL injection
    ];

    try {
        $pdo = new PDO($dsn, $dbuser, $dbpass, $options);

        // Checking if the username already exists
        $statement = $pdo->prepare("SELECT * FROM users WHERE username = ?");
        $statement->execute([$username]);
        if ($statement->rowCount() > 0) {
            // Username already exists
            return "Username already exists";
        }

        // Username does not exist, proceeding with account creation
        // Hashing the password for security
        $hashedPassword = password_hash($password, PASSWORD_DEFAULT);

        // Prepared statement to insert the new account
        $statement = $pdo->prepare("INSERT INTO users (username, password) VALUES (?, ?)");
        $statement->execute([$username, $hashedPassword]);

        return "New account created successfully";

    } catch (PDOException $e) {
        // Error raised for connection failure
        return "Connection failed: " . $e->getMessage();
    }
    return true;
}

function getDBLoginInfo(){
    if(file_exists("login.json")){
        return json_decode(file_get_contents("login.json"),flags: JSON_OBJECT_AS_ARRAY);
    }else{

        file_put_contents("login.json",json_encode([
            "host"=>"localhost",
            "dbname"=>"accounts",
            "username"=>"root",
            "password"=>""
        ]));
        return getDBLoginInfo();
    }
}


/**API route data parsing*/
$dir = str_replace(str_replace("\\","/",__DIR__),"",$_SERVER["REDIRECT_URL"]);
$rootFile = (array_reverse(explode("\\",__DIR__))[0]);
$dir = str_replace($rootFile."/","",$_SERVER["REDIRECT_URL"]);
$dir = explode("/",$dir);

// The way this works below is that with the .htaccess setting this as the main file for any url
// route, you are then able to use https://CodingCuppets/api/login as the call and the $dir above
// will contain an array of elements like ["","api","login"] after being split by the "/" char.
if($dir[1]=="api") { /**  http://####/api *///any route with /api will go here
    switch ($dir[2]){
        case "login":
            $post = json_decode(file_get_contents('php://input'), flags: JSON_OBJECT_AS_ARRAY);
            checkLogin($post); // moved code for this into its own function to prevent clutter in important areas
            break;
        case "updateAccount":
            break;
        case "signup":
            $post = json_decode(file_get_contents('php://input'), flags: JSON_OBJECT_AS_ARRAY);
            if (isset($post['name']) and isset($post['password'])) {
                if (createAccount($post['name'], $post['password'])) {
                    echo(json_encode([$post['name'] => "Account created successfully"]));//temp return for correct signup
                } else {
                    echo(json_encode([$post['name'] => "Failed to create account"]));//temp return for incorrect signup
                }
            } else {
                echo("Missing username or password");

            }
            break;
    }
}
?>