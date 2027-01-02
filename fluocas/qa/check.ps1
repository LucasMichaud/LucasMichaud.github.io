$dir=(Get-Location).Path+"\qa\tmp"
New-Item -ItemType Directory -Force $dir|Out-Null
Add-Type -AssemblyName System.Drawing
node qa/check.mjs
foreach($name in 'primality','custom','portfolio','cubic-root'){
 $shot="$dir\$name-$PID.png"
 Start-Process -FilePath 'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe' -WindowStyle Hidden -ArgumentList @('--headless','--no-first-run','--disable-background-networking','--enable-unsafe-swiftshader','--use-angle=swiftshader',"--user-data-dir=$dir\edge","--screenshot=$shot",'--window-size=950,900','--virtual-time-budget=900000',"file:///$dir\$name.html") -RedirectStandardError "$dir\edge.log" -Wait
 if(!(Test-Path -LiteralPath $shot)){throw "Capture absente pour $name"}
 # Le scénario affiche le fond vert uniquement après la dernière assertion.
 $bitmap=[System.Drawing.Bitmap]::new($shot)
 try{if($bitmap.GetPixel(300,300).Name -ne 'ff34f5a5'){throw "Échec de $name ($shot)"}}finally{$bitmap.Dispose()}
 Write-Output "$name OK"
}
