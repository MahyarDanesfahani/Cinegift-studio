$ids=@{love=51644;birthday=5109;missing=18308;hope=25375;thanks=18309;calm=18312;courage=47948}
foreach($k in $ids.Keys){$i=$ids[$k];$u="https://assets.mixkit.co/videos/$i/$i";$o="$PSScriptRoot\videos\$k.mp4"
 try{iwr "$u-720.mp4" -OutFile $o}catch{iwr "$u-360.mp4" -OutFile $o};"OK $k"}
$n=@{friendship=5891;oldtimes=33969;freedom=36992;support=15822;gathering=42716;home=12134;sorry=12132;journey=32616}; foreach($k in $n.Keys){$i=$n[$k];$u="https://assets.mixkit.co/videos/$i/$i";$o="$PSScriptRoot\videos\$k.mp4"; try{iwr "$u-720.mp4" -OutFile $o}catch{iwr "$u-360.mp4" -OutFile $o};"OK $k"}
