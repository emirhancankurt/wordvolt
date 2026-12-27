# Wordvolt

B1-B2 İngilizce için kelime kartları, testler ve aralıklı tekrar. Telefona uygulama olarak kurulur, internetsiz de açılır.

- Kelimeler `words.js`, örnek cümlelerin Türkçeleri `tr.js` içindedir. Satır sıraları aynı olmalıdır.
- İlerleme yalnızca kullananın cihazında (localStorage) durur, bu depoya gönderilmez.
- Bankada olmayan kelimeler MyMemory ve dictionaryapi.dev'e, kontrol edilen cümleler LanguageTool'a gönderilir.
- Günlük yazıları da cihazda durur. Taslak çıkarılırken metin MyMemory'ye, kontrol edilen cümleler LanguageTool'a gönderilir. Claude ile yazdırmada kullanıcı komutu kendisi kopyalar.
- Su sesleri `su.js` içinde cihazda üretilir, kayıt dosyası yoktur. Kılavuz metinleri `kilavuz.js` içindedir.
