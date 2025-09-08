ng build --configuration production

if ($args[0] -eq "--host"){
  firebase deploy --only hosting
}
elseif ($args[0] -eq "--database"){
  firebase deploy --only firestore
}
elseif ($args[0] -eq "--all"){
  ng build --configuration production
}
else {
  Write-Output "---Invalid Agument---";
  Write-Output "--test      |     Deploy to testing server"
  Write-Output "--prod      |     Deploy to production server"
  break
}

Write-Output "Done Webserver has been deployed to produsction server"
