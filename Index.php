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
    return false;
}

/**API route data parsing*/
$dir = (explode("/",$_SERVER["REDIRECT_URL"]));//splits url directory by its "/"

// The way this works below is that with the .htaccess setting this as the main file for any url
// route, you are then able to use https://CodingCuppets/api/login as the call and the $dir above
// will contain an array of elements like ["","api","login"] after being split by the "/" char.


if($dir[1]=="api") { /**  http://####/api *///any route with /api will go here
    if ($dir[2] == "login") {//any route with /api/login will go here
        $post = json_decode(file_get_contents('php://input'), flags: JSON_OBJECT_AS_ARRAY);
        if (isset($post['name']) and isset($post['password'])) {
            if (checkLogin($post['name'], $post['password'])) {
                echo(json_encode([$post['name'] => "success"]));//temp return for correct login
            } else {
                echo(json_encode([$post['name'] => "fail"]));//temp return for incorrect login
            }
        } else {
            //TODO add else case here for invalid data
            echo("Name or password incorrect");

        }
    }
}


?>