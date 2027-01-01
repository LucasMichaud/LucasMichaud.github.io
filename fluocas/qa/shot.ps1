param($route="/",$width=1250,$height=850,$name="home",$extra="--disable-background-networking")
$dir=(Get-Location).Path+"\qa\tmp"
New-Item -ItemType Directory -Force $dir|Out-Null
Start-Process -FilePath 'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe' -WindowStyle Hidden -ArgumentList @('--headless','--no-first-run','--disable-background-networking','--enable-unsafe-swiftshader','--use-angle=swiftshader',"--user-data-dir=$dir\edge","--screenshot=$dir\$name.png","--window-size=$width,$height",'--virtual-time-budget=3000',$extra,"file:///$( (Get-Location).Path )\Fluocas.html#$route") -RedirectStandardError "$dir\edge.log" -Wait
Get-Content "$dir\edge.log" -Tail 1


