<?php

header("Access-Control-Allow-Origin: *");

// !!! Update the path of env.json, do not store it in the same folder as this file !!!
$env = json_decode(file_get_contents("env.json"), true);
$api_key = $env["API_KEY_OW"];

$latitude  = filter_input(INPUT_GET, "lat", FILTER_VALIDATE_FLOAT);
$longitude = filter_input(INPUT_GET, "lon", FILTER_VALIDATE_FLOAT);

if ($latitude === false || $latitude === null || $longitude === false || $longitude === null) {
  http_response_code(400);
  header('Content-type: application/json');
  die(json_encode(array('error' => 'lat and lon must be numbers')));
}

$weather_url = "https://api.openweathermap.org/data/3.0/onecall?exclude=minutely&appid="
              . urlencode($api_key) . "&lat=" . $latitude . "&lon=" . $longitude;

$curl = curl_init();
curl_setopt_array($curl, array(
    CURLOPT_URL            => $weather_url,
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_FAILONERROR    => true
));

$result = curl_exec($curl);
if(!$result) {
  header('Content-type: application/json');
  die(json_encode(array('error' => curl_error($curl))));
}

curl_close($curl);

header('Content-type: application/json');
echo $result;
