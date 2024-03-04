<?php

/**Set the default header as json data*/
header("Content-type: application/json; charset=UTF-8");

/**check account login info*/
/**return true if the account exist and false if no account exists*/
function checkLogin($username, $password){
    //TODO hardcoded NAME and PASSWORD will need to be change. this is just for functionality testing
    if($username == "admin" and $password == "password"){
        return true;
    }
    $host = 'localhost'; // temporary host name
    $dbname = 'testdb'; // temporary db name
    $dbuser = '[INSERT USERNAME HERE]'; // fake user name
    $dbpass = '[INSERT PASSWORD HERE]'; // fake password


    return false;
}

function createAccount($username, $password, $age, $dob, $fullname) {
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
        $statement = $pdo->prepare("INSERT INTO users (username, password, age, dob, fullname) VALUES (?, ?, ?, ?, ?)");
        $statement->execute([$username, $hashedPassword, $age, $dob, $fullname]);

        return "New account created successfully";

    } catch (PDOException $e) {
        // Error raised for connection failure
        return "Connection failed: " . $e->getMessage();
    }
    return true;
}

function updateProfile($username, $password, $age, $dob, $fullname) {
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
            if (checkLogin($username, $password)) {

                // Prepared statement to updating the profile
                $statement = $pdo->prepare("UPDATE users SET age=$age, dob=$dob, fullname=$fullname WHERE username=$username");
                $statement->execute([$age, $dob, $fullname]);

                return "Account successfully updated";
            } else {
                return "Username and password combination is invalid";
            }
        } else {
            return "Username does not exist";
        }



    } catch (PDOException $e) {
        // Error raised for connection failure
        return "Connection failed: " . $e->getMessage();
    }
    return true;
}
/**API route data parsing*/
$dir = (explode("/",$_SERVER["REDIRECT_URL"]));//splits url directory by its "/"

// The way this works below is that with the .htaccess setting this as the main file for any url
// route, you are then able to use https://CodingCuppets/api/login as the call and the $dir above
// will contain an array of elements like ["","api","login"] after being split by the "/" char.

if(str_contains($_SERVER["REDIRECT_URL"],"api")) { /**  http://####/api *///any route with /api will go here
    if (str_contains($_SERVER["REDIRECT_URL"],"login")) {//any route with /api/login will go here
        $post = json_decode(file_get_contents('php://input'), flags: JSON_OBJECT_AS_ARRAY);
        if (isset($post['username']) and isset($post['password'])) {
            if (checkLogin($post['username'], $post['password'])) {
                echo(json_encode(["result" => "success","message" => "You are now logged in!"]));//temp return for correct login
            } else {
                echo(json_encode(["result" => "fail","message" => "Username or password incorrect!"]));//temp return for incorrect login
            }
        } else {
            //TODO add else case here for invalid data
            echo("Name or password incorrect");

        }
    } elseif ($dir[2] == "signup") {
        $post = json_decode(file_get_contents('php://input'), flags: JSON_OBJECT_AS_ARRAY);
        if (isset($post['username']) and isset($post['password'])) {
            if (createAccount($post['username'], $post['password'], $post['age'], $post['dob'], $post['fullname')) {
                echo(json_encode([$post['username'] => "Account created successfully"]));//temp return for correct signup
            } else {
                echo(json_encode([$post['username'] => "Failed to create account"]));//temp return for incorrect signup
            }
        } else {
            echo("Missing username or password");

        }
    } elseif ($dir[2] == "profile") {
        $post = json_decode(file_get_contents('php://input'), flags: JSON_OBJECT_AS_ARRAY);
        if (isset($post['username']) and isset($post['password'])) {
            if (isset($post['age']) and isset($post['dob']) and isset($post['fullname'])) {
                updateProfile($post['username'], $post['password'], $post['age'], $post['dob'], $post['fullname']);
            } else {
                echo("Missing age or Date of Birth or Full Name");
            }
        } else {
            echo("Missing username or password");
        }
    }
}


?>