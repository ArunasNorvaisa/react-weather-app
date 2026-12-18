<?php

header("Access-Control-Allow-Origin: *");

// !!! Update the path of env.json, do not store it in the same folder as this file !!!
$env = json_decode(file_get_contents("env.json"), true);
$api_key = $env["API_KEY_GOOGLE_GEOCODING"];

$lat = filter_input(INPUT_GET, "lat", FILTER_VALIDATE_FLOAT);
$lng = filter_input(INPUT_GET, "lng", FILTER_VALIDATE_FLOAT);
$address = $_GET["address"] ?? "";

if (($lat === null || $lat === false) && $address === "") {
  http_response_code(400);
  header('Content-type: application/json');
  die(json_encode(array('error' => 'Provide lat and lng, or address')));
}

$geocoding_url = "https://maps.googleapis.com/maps/api/geocode/json?key=" . urlencode($api_key);

if ($lat === null || $lat === false) {
  $geocoding_url .= "&address=" . urlencode($address);
} else {
  $geocoding_url .= "&latlng=" . $lat . "," . (float) $lng;
}

$curl = curl_init();
curl_setopt_array($curl, array(
    CURLOPT_URL            => $geocoding_url,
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
