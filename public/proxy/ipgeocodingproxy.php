<?php

header("Access-Control-Allow-Origin: *");

// !!! Update the path of env.json, do not store it in the same folder as this file !!!
$env = json_decode(file_get_contents("env.json"), true);
$api_key = $env["API_KEY_IP_GEOCODING"];

function client_ip() {
  $candidates = array();
  foreach (array("HTTP_CF_CONNECTING_IP", "HTTP_X_REAL_IP", "HTTP_X_FORWARDED_FOR", "REMOTE_ADDR") as $key) {
    if (!empty($_SERVER[$key])) {
      foreach (explode(",", $_SERVER[$key]) as $part) {
        $candidates[] = trim($part);
      }
    }
  }
  foreach ($candidates as $ip) {
    if (filter_var($ip, FILTER_VALIDATE_IP, FILTER_FLAG_NO_PRIV_RANGE | FILTER_FLAG_NO_RES_RANGE)) {
      return $ip;
    }
  }
  return null;
}

$geocoding_url = "https://api.ipgeolocation.io/v3/ipgeo?apiKey=" . urlencode($api_key);
$ip = client_ip();
if ($ip !== null) {
  $geocoding_url .= "&ip=" . urlencode($ip);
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
