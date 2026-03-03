$shell = New-Object -ComObject WScript.Shell
$shortcut = $shell.CreateShortcut("C:\Users\Nahuel\Desktop\MatchPlay Hub.lnk")
$shortcut.TargetPath = "e:\Antigravity\motion-control\matchplay\Launch_MatchPlay.bat"
$shortcut.IconLocation = "e:\Antigravity\motion-control\matchplay\public\logo.ico"
$shortcut.WorkingDirectory = "e:\Antigravity\motion-control\matchplay"
$shortcut.Save()
Write-Output "Shortcut created successfully."
