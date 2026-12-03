<?php
require_once __DIR__ . '/env.php';
session_start();
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST');
header("Access-Control-Allow-Headers: *");
header('Content-Type: application/json; charset=utf-8');
$data = json_decode(file_get_contents('php://input'), true);
chdir('..');
$writeable = false;
if ((isset($_SESSION["auth"]) &&  $_SESSION["auth"] == md5(AUTH_PASSWORD)) || (isset($data["token"]) && $data["token"] == APP_TOKEN)) {
   $writeable = true;
}

if (isset($data["path"])) {
    $path = $data["path"];
    $realPath = ".." . $path;

    $filesList = scandir($realPath);
    $fileInfoList = array();
    foreach ($filesList as $file) {
        if ($file[0] == '.') continue;
        $fileRealPath = $realPath . '/' . $file;
        $fileViewPath =  $path. '/' . $file;
        $stat = stat($fileRealPath);
        $info = array();
        $info["path"] = $fileViewPath;
        $mode = $stat["mode"];
        $info["isDirectory"] = (($mode >> 12) & 0b111) == 4;
        $info["mtime"] = $stat["mtime"];
        $info["size"] = $stat["size"];
        $info["readable"] = is_readable($fileRealPath);
        $info["writable"] = $writeable &&  is_writable($fileRealPath);

        array_push($fileInfoList, $info);
    }
    echo json_encode($fileInfoList);
}
