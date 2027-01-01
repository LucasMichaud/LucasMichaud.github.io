$dir=(Get-Location).Path+"\qa\tmp"
New-Item -ItemType Directory -Force $dir|Out-Null
node qa/check.mjs
foreach($name in 'primality','custom','portfolio','cubic-root'){
Start-Process -FilePath 'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe' -WindowStyle Hidden -ArgumentList @('--headless','--no-first-run','--disable-background-networking','--enable-unsafe-swiftshader','--use-angle=swiftshader',"--user-data-dir=$dir\edge",'--dump-dom','--virtual-time-budget=180000',"file:///$dir\$name.html") -RedirectStandardOutput "$dir\report.txt" -RedirectStandardError "$dir\edge.log" -Wait
if(!(Select-String -Quiet -SimpleMatch '<title>TEST_OK</title>' -Path "$dir\report.txt")){throw $name}
Write-Output "$name OK"
}
