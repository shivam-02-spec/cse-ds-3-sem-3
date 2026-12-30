Write-Host "`nGET /data"
curl.exe -i http://localhost:3000/data

Write-Host "`nPOST /data"
curl.exe -i -X POST -H "Content-Type: text/plain" --data-raw "Created by POST" http://localhost:3000/data

Write-Host "`nPUT /data"
curl.exe -i -X PUT -H "Content-Type: text/plain" --data-raw "Updated by PUT" http://localhost:3000/data

Write-Host "`nDELETE /data"
curl.exe -i -X DELETE http://localhost:3000/data
