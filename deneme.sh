#!/bin/bash
# Deneme sürümünü verilen klasöre kurar. Kayıtları ayrıdır (kdt_), kullanım sayacına yazmaz.
# İlk açılışta aynı tarayıcıdaki asıl Wordvolt kayıtlarını kopyalar, onları değiştirmez.
set -e
cd "$(dirname "$0")"; o="$1"; mkdir -p "$o"
cp *.js *.css index.html manifest.json icon-*.png ekran-*.png og.png "$o/"; cd "$o"
sed -i -E "s/\bkd_/kdt_/g; s/'kd-/'kdt-/g; s/\"kd-/\"kdt-/g" *.js index.html
sed -i 's/location.hostname!="emirhancankurt.github.io"/true/' web.js
sed -i 's#github.io/wordvolt/"#github.io/wordvolt/deneme/"#' app.js index.html
sed -i 's/"name": "Wordvolt"/"name": "Wordvolt Deneme"/; s/"short_name": "Wordvolt"/"short_name": "Lili Deneme"/' manifest.json
sed -i 's#<title>Wordvolt#<title>Wordvolt Deneme#; s#<script src="words.js">#<script>try{if(!localStorage.kdt_data\&\&localStorage.kd_data){localStorage.kdt_data=localStorage.kd_data;if(localStorage.kd_set)localStorage.kdt_set=localStorage.kd_set}}catch{}</script>&#' index.html
