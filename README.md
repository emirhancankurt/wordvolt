# Lilivolt

Raise Lili the baby axolotl while you learn English words. For Turkish students. Installs on phones, works offline, no account.

https://emirhancankurt.github.io/wordvolt/

Made by [Emirhan Cankurt](https://www.linkedin.com/in/emirhan-cankurt-73559a333)

## Güncelleme

`main` dalına gönderilen her değişiklik birkaç dakikada yayına çıkar. Kurulu uygulamalar internet varken açıldığında dosyaları karşılaştırır ve kendini yeniler. Sürüm numarası değiştirmek ya da yeniden kurmak gerekmez. Yeni bir dosya eklenirse `sw.js` içindeki `SHELL` listesine de yazılmalıdır.

## Dosyalar

- `words.js` kelimeler, `tr.js` örnek cümlelerin Türkçeleri. Satır sıraları aynı olmalıdır. `es.js` eş anlamlılar.
- `app.js` ekranlar ve tekrar sistemi. Arayüz İngilizcedir. `L("Türkçe","English")` içinde yalnızca ikinci metin görünür.
- `pet.js` Lili: çizimler, yaşlar ve sözler. Mama, su, seri ve yol `app.js` içindedir.
- `talk.js` hazır konuşmalar ve mikrofonla okuma kontrolü.
- `deneme/` eski deneme linkini asıl uygulamaya yönlendirir.
- `games.js` oyunlar, `kilavuz.js` kılavuz, `su.js` su sesleri, `web.js` çeviri, sözlük ve güncelleme.

## Gizlilik

Kelimeler, skorlar ve günlük yalnızca kullanıcının cihazında durur. Eklenen kelimeler ve çevrilecek günlük metni MyMemory'ye, kelimeler dictionaryapi.dev'e, kontrol edilen cümleler LanguageTool'a gönderilir.

Hatırlatma açılırsa bildirim adresi, saat dilimi, seçilen saat ve o gün görevin bitip bitmediği Supabase'de `lilivolt_subs` tablosunda durur, kapatınca silinir. `lilivolt-push` işlevi 15 dakikada bir çağrılır, saati gelenlere günde en çok bir bildirim gönderir. Metinler `sw.js` içindedir.

Kullanım sayısı için günde bir kez rastgele bir cihaz numarası, cihaz türü, markası, modeli ve yüklü olup olmadığı Supabase'e gönderilir. İsim yalnızca kullanıcı kendisi yazarsa gönderilir. Kelime ve günlük gönderilmez. Sayılar `istatistik.html` sayfasında, yalnızca özel linkle görünür.
