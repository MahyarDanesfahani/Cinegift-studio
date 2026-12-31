$ids=@{love=51644;birthday=5109;missing=18308;hope=25375;thanks=18309;calm=18312;courage=47948}
foreach($k in $ids.Keys){$i=$ids[$k];$u="https://assets.mixkit.co/videos/$i/$i";$o="$PSScriptRoot\videos\$k.mp4"
 try{iwr "$u-720.mp4" -OutFile $o}catch{iwr "$u-360.mp4" -OutFile $o};"OK $k"}
