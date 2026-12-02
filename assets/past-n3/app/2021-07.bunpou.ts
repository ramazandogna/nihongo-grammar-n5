import type { ExamSection } from '@/pages/past-n3/types'

/** JLPT N3, Temmuz 2021 — 言語知識（文法）・読解. */
export const BUNPOU: ExamSection[] = [
  {
    id: 'b1',
    part: '文法',
    title: '問題1 · 文法形式の判断',
    how: 'Boşluğun önündeki kelimenin biçimine ve cümlenin anlamına (sebep, karşıtlık, rica, tahmin) bak. Kalıbı biliyorsan şıklara bakmadan tahmin et.',
    groups: [
      {
        items: [
          { no: 1, q: '{両親|りょうしん}に買ってもらった{着物|きもの}（　）大学の{卒業式|そつぎょうしき}に{出席|しゅっせき}した。', opts: ['を', 'が', 'で', 'に'], a: 2, why: 'で burada “~ halinde/~ ile (durum)”: 着物で出席した = kimonoyla (kimono giyerek) katıldım. Eylemin hangi durumda yapıldığını gösterir (制服で, 一人で).', whyNot: ['を: 着物を出席した olmaz; 出席する nesne almaz (着物を着て olsaydı olurdu).', 'が: 着物が özne olur, “kimono katıldı” anlamsız.', '', 'に: 着物に出席 = kimonoya katılmak; に yer/hedef bildirir.'] },
          { no: 2, q: '本を読んでいたら（　）5時間も{経|た}ってしまった。', opts: ['そろそろ', 'だんだん', 'ようやく', 'いつのまにか'], a: 3, why: 'いつのまにか = farkına varmadan, ne ara. Kitap okurken farkında olmadan 5 saat geçmiş. てしまった ile şaşkınlık.', whyNot: ['そろそろ = birazdan, artık (yakında olacak şey); geçmiş olay değil.', 'だんだん = gitgide (yavaş değişim); 5 saatin “gitgide geçmesi” doğal değil, şaşkınlık vermez.', 'ようやく = nihayet (beklenen şey sonunda oldu); burada beklenti değil şaşkınlık var.', ''] },
          { no: 3, q: '私に（　）今一番大切なものは飼っている犬です。', opts: ['対して', '比べて', 'おいて', 'とって'], a: 3, why: '〜にとって = ~ için, ~ açısından (değerlendiren kişi). 私にとって一番大切なもの = benim için en önemli şey.', whyNot: ['〜に対して = ~ e karşı/~ e yönelik (tavır, hareketin hedefi); değer yargısı bildirmez.', '〜に比べて = ~ ile kıyasla; kıyaslanan ikinci şey yok.', '〜において = ~ de (yer, alan; resmi); kişi için kullanılmaz.', ''] },
          { no: 4, q: 'A「部長の田中とお会いになるのは今日が初めてですか。」B「はい。山下{課長|かちょう}（　）お目にかかったことがございませんので。」', opts: ['にだけ', 'にしか', 'でしか', 'でだけ'], a: 1, why: '〜にしか〜ない = sadece ~ (ile). お目にかかる (会う’nın alçakgönüllüsü) に ister: 課長に会う. Sonda olumsuz ございません var → しか. Sadece Yamashita müdürle görüştüm.', whyNot: ['にだけ: だけ olumlu cümle ister (課長にだけお目にかかった); burada olumsuz var.', '', 'でしか: 会う で değil に alır; でしか yer/araç sınırlar.', 'でだけ: hem で yanlış edat hem だけ olumsuzla uyumsuz.'] },
          { no: 5, q: 'この図書館は、入り口の近くに、返す本を入れるためのブックポストがあり、図書館が閉まっている（　）、本を返すことができます。', opts: ['ときでも', 'まで', '間だからが', 'ところなら'], a: 0, why: '〜ときでも = ~ olduğu zaman bile. Kütüphane kapalıyken bile kitap iade edilebilir (iade kutusu var).', whyNot: ['', 'まで = ~ e kadar; “kapalı olana kadar iade edebilirsin” iade kutusunun anlamıyla çelişir.', '間だからが dil bilgisi olarak bozuk; böyle kalıp yok.', 'ところなら = ~ yer ise/~ durumdaysa; zaman değil, burada anlamsız.'] },
          { no: 6, q: 'A「今夜は{晴|は}れているから星がよく見えるよ。」B「わあ、本当だ。（　）きれいなんだろう。」', opts: ['なんとか', 'なんか', 'なんて', 'なんでも'], a: 2, why: 'なんて〜んだろう = ne kadar da ~! (hayranlık ünlemi). なんてきれいなんだろう = ne kadar güzel! = なんと〜.', whyNot: ['なんとか = bir şekilde (zorla da olsa); ünlem kurmaz.', 'なんか = gibi bir şey / biraz; hayranlık ünlemi değil.', '', 'なんでも = her şey; ünlemle bağlanmaz.'] },
          { no: 7, q: '{展覧会|てんらんかい}に知り合いの絵が{飾|かざ}られるので、わたしも見に（　）と思う。', opts: ['行こうか', '行かないか', '行くのか', '行ったか'], a: 0, why: 'Vよう + か + と思う = ~ sem mi diye düşünüyorum (niyet, kararsız istek). 見に行こうかと思う = görmeye gitsem mi diyorum.', whyNot: ['', '行かないかと思う = gitmez mi diye düşünüyorum (başkası hakkında tahmin/davet); kendi niyetini anlatmaz.', '行くのかと思う = gidiyor mu acaba (soru/şaşkınlık); niyet değil.', '行ったかと思う = gitti mi diye düşünüyorum (geçmiş); gelecek planı değil.'] },
          { no: 8, q: '夏は食べ物が悪く（　）ので、注意してください。', opts: ['なりにくい', 'しやすい', 'しにくい', 'なりやすい'], a: 3, why: '悪くなる = bozulmak (kendiliğinden) + 〜やすい = kolayca ~ ır. 夏は食べ物が悪くなりやすい = yazın yiyecekler kolay bozulur; o yüzden dikkat.', whyNot: ['なりにくい = zor bozulur; “dikkat edin” uyarısıyla çelişir.', 'しやすい: 悪くする = (birisi) bozmak, etken; yiyecek kendiliğinden bozulur, なる gerekir.', 'しにくい: hem etken hem anlam ters.', ''] },
          { no: 9, q: '乗っていた電車が急に止まって、{隣|となり}に立っている人に新しい白い{靴|くつ}を（　）。', opts: ['踏んでしまった', '踏んでおいた', '踏まれてしまった', '踏ませておいた'], a: 2, why: 'Edilgen + てしまった: 〜に靴を踏まれてしまった = (yanımdaki kişi tarafından) ayakkabıma basıldı (zarar gördüm). 隣の人に = yapan kişi; edilgen gerektirir.', whyNot: ['踏んでしまった = (ben) bastım; ama 人に (yapan kişi işareti) ile etken uyuşmaz.', '踏んでおいた = önceden bastım (hazırlık); anlamsız.', '', '踏ませておいた = bastırdım (ettirgen); kasıtlı izin, anlamsız.'] },
          { no: 10, q: '明日からテニスの{国際|こくさい}大会が始まる。参加する8名は皆、過去に国際大会での{優勝|ゆうしょう}経験があり、今回の大会は誰が（　）。', opts: ['優勝しても不思議ではない', '優勝したらいい', '優勝するに違いない', '優勝するのではないだろうか'], a: 0, why: '誰が〜ても不思議ではない = kim ~ sa şaşırtıcı olmaz. Herkes daha önce şampiyon olmuş → kim kazansa şaşırtıcı değil.', whyNot: ['', '優勝したらいい = kazansa iyi olur (dilek); 誰が ile anlamsız.', '優勝するに違いない = kesin kazanır; “kim” belirsizken kesinlik bildirilemez.', '優勝するのではないだろうか = kazanır herhalde; belirli kişi gerekir, 誰が ile uymaz.'] },
          { no: 11, q: '（駅の{改札口|かいさつぐち}で）妻「あ、もう10時だよ。急がないと{新幹線|しんかんせん}が{出発|しゅっぱつ}（　）。」夫「本当だ。急ごう。」', opts: ['してる', 'しとく', 'しちゃう', 'しなきゃなる'], a: 2, why: 'しちゃう = してしまう’nın konuşma dili: istenmeyen sonuç. 急がないと出発しちゃう = acele etmezsek tren kalkıp gidecek.', whyNot: ['してる = している; “kalkmış durumda” — acele etmenin anlamı kalmaz.', 'しとく = しておく (önceden yapmak); trenin hazırlık yapması anlamsız.', '', 'しなきゃなる: bozuk biçim; doğrusu しなきゃならない (zorunluluk), anlam da uymaz.'] },
          { no: 12, q: '山田「あ、課長。昨日はどうもごちそうさまでした。おいしい食べ物をたくさん（　）。」課長「それはよかった。またうちで食事しよう。」', opts: ['いただいていました', 'いただきました', 'めしあがっていました', 'めしあがりました'], a: 1, why: 'Kendi yemesi için alçakgönüllü いただく; dün bitmiş tek olay → いただきました.', whyNot: ['いただいていました: süreklilik/geçmişte sürüyordu; tek bir akşam yemeği için doğal değil.', '', 'めしあがっていました: 召し上がる saygı dili; kendi eylemine kullanılmaz.', 'めしあがりました: yine saygı dili; kendisi için yanlış (課長 için olurdu).'] },
          { no: 13, q: '妻「明日食べに行くラーメン屋、11時半ごろから{込|こ}むらしいよ。」夫「じゃあ、11時過ぎに店に着けるように早めに家を（　）ね。」妻「うん、そうだね、早めに出よう。」', opts: ['出るつもりかもしれない', '出たほうがいいかもしれない', '出てはいけなそうだ', '出なくてもよさそうだ'], a: 1, why: '〜たほうがいいかもしれない = ~ sek iyi olabilir (yumuşak öneri). Kalabalıktan önce varmak için erken çıksak iyi olur; eş de “erken çıkalım” diyor.', whyNot: ['出るつもりかもしれない = çıkmaya niyetli olabilir; kendi niyetini tahmin etmek anlamsız.', '', '出てはいけなそうだ = çıkmamak gerekiyor gibi; plana ters.', '出なくてもよさそうだ = çıkmasak da olur gibi; erken çıkma kararıyla çelişir.'] },
        ],
      },
    ],
  },
  {
    id: 'b2',
    part: '文法',
    title: '問題2 · 文の組み立て（★）',
    how: 'Parçaları sıraya diz, ★’a gelen parçayı seç. Önce kesin bağlanan ikiliyi bul (〜でいいから, 何という + isim, 〜ているところだ).',
    groups: [
      {
        items: [
          { no: 14, q: '先生「みなさんは、一度 ＿＿ ★ ＿＿ ＿＿ と思う人はいますか。」', opts: ['会ってみたい', 'いい', 'で', 'から'], a: 1, why: 'Sıra: 一度[で][いい][から][会ってみたい]と思う人 — bir kez olsun görüşmek istediğiniz kişi. Kalıp: 〜でいいから = ~ olsa da yeter. ★ = いい.', whyNot: ['会ってみたい: dördüncü sırada, と思う’dan hemen önce.', '', 'で: ilk sırada; 一度で (bir kez ile).', 'から: üçüncü sırada; 〜でいいから kalıbını tamamlar.'] },
          { no: 15, q: 'A「パーティーの料理はどうでしたか。」B「おいしかったです。＿＿ ＿＿ ★ ＿＿ わかりませんが、お{刺身|さしみ}がおいしかったです。」', opts: ['という', '何', 'か', '魚'], a: 3, why: 'Sıra: [何][という][魚][か]わかりませんが — ne denen balık olduğunu bilmiyorum ama. 何という + isim = ne adlı ~. ★ = 魚.', whyNot: ['という: ikinci sırada; 何 ile isim arasında.', '何: ilk sırada; soru kelimesi.', 'か: dördüncü sırada; gömülü soruyu kapatır, わかりません’e bağlanır.', ''] },
          { no: 16, q: 'A「{京都|きょうと}旅行の写真を早く送って」B「送る ＿＿ ＿＿ ★ ＿＿ から、もう少し待って。」', opts: ['選んでいる', '写真を', '今', 'ところだ'], a: 0, why: 'Sıra: 送る[写真を][今][選んでいる][ところだ]から — göndereceğim fotoğrafları şu an seçiyorum. 〜ているところだ = tam ~ yapmaktayım. ★ = 選んでいる.', whyNot: ['', '写真を: ilk sırada; 送る写真 (göndereceğim fotoğraf) isim öbeği.', '今: ikinci sırada; fiilden önce zaman zarfı.', 'ところだ: dördüncü sırada; 〜ているところだ kalıbını kapatır.'] },
          { no: 17, q: '私は料理が ＿＿ ＿＿ ★ ＿＿ ほとんどない。', opts: ['苦手', '料理は', '作れる', 'レシピを見ずに'], a: 2, why: 'Sıra: 料理が[苦手][レシピを見ずに][作れる][料理は]ほとんどない — yemekte kötüyüm; tarife bakmadan yapabildiğim yemek neredeyse yok. ★ = 作れる.', whyNot: ['苦手: ilk sırada; 料理が苦手 (yemekte kötüyüm).', '料理は: dördüncü sırada; ほとんどない’nın öznesi.', '', 'レシピを見ずに: ikinci sırada; 〜ずに = ~ meden, 作れる’yı niteler.'] },
          { no: 18, q: 'この島は、空から ＿＿ ＿＿ ★ ＿＿「耳島」と呼ばれています。', opts: ['形', 'にみえることから', '人の耳のような', '見ると'], a: 0, why: 'Sıra: 空から[見ると][人の耳のような][形][にみえることから]「耳島」 — havadan bakınca insan kulağı biçiminde göründüğü için “Kulak Adası” deniyor. ★ = 形.', whyNot: ['', 'にみえることから: dördüncü sırada; 〜ことから = ~ den dolayı (isim verme sebebi).', '人の耳のような: ikinci sırada; 形’ı niteler.', '見ると: ilk sırada; 空から見ると.'] },
        ],
      },
    ],
  },
  {
    id: 'b3',
    part: '文法',
    title: '問題3 · 文章の文法',
    how: 'Metindeki boşluklar. Önceki ve sonraki cümleyle ilişkiye bak: karşıtlık (ただ), sebep (〜からです), gönderme (そういう).',
    groups: [
      {
        title: '日本の飲食店',
        passage: [
          { jp: '私は子供のときから旅行が大好きです。日本でもいろいろなところへ旅行に行きました。日本では、違う町に行っても、ファミレスや{定食屋|ていしょくや}、ファストフード店など、同じような{飲食店|いんしょくてん}が多いと感じます。日本各地にはおいしい食べ物がたくさんあるのだから、そこにしかない飲食店に行くほうがいいと思っていました。それで、旅行のときはずっと、その土地にしかない店で食事を [19]。', tr: 'Çocukluğumdan beri seyahati çok severim; Japonya’da da pek çok yere gittim. Japonya’da başka bir şehre gitsen de aile restoranı, set menü lokantası, fast food gibi birbirine benzeyen yerlerin çok olduğunu hissediyorum. Her bölgede lezzetli yemek bolken orada olmayan yere gitmek daha iyi diye düşünürdüm. Bu yüzden seyahatte hep sadece o yöreye özgü dükkânlarda [19].' },
          { jp: '旅行先で、行ったことがない店に行くのは楽しいです。[20]、旅行を続けていると、途中で疲れてきます。疲れているとき、{慣|な}れない店に行くのは少し大変です。そんなとき、家の近くにもあるファミレスや定食屋が旅行先にもあるのはいいことだと思うようになりました。メニューも注文方法も [21]。私は旅行中に疲れたとき、近所にもあるレストランに入るようになりました。', tr: 'Gezide hiç gitmediğin dükkâna gitmek zevkli. [20] seyahat sürdükçe yoruluyorsun. Yorgunken alışık olmadığın yere gitmek biraz zor. O zaman evimin yakınında da olan aile restoranlarının gezdiğim yerde de bulunmasının iyi bir şey olduğunu düşünmeye başladım. Çünkü menüyü de sipariş yöntemini de [21]. Seyahatte yorulunca mahallemde de olan restoranlara girer oldum.' },
          { jp: 'どこでもある同じような店に行くことは、旅行先だけでできる特別な経験ではありませんが、{安心感|あんしんかん}があります。[22] の、今まで知らなかったいいところを見つけることができました。', tr: 'Her yerde olan benzer dükkânlara gitmek sadece o gezide yaşanacak özel bir deneyim değil, ama insana güven veriyor. [22] bugüne kadar bilmediğim iyi yanını keşfedebildim.' },
        ],
        items: [
          { no: 19, q: '[19]', opts: ['するだろうと思いました', 'させるだろうと思いました', 'するようにしていました', 'させるようにしていました'], a: 2, why: '〜ようにしている = (bilinçli olarak) ~ meye özen göstermek, alışkanlık edinmek. Yazar kendi alışkanlığını anlatıyor: hep yöreye özgü yerlerde yemeye özen gösteriyordum.', whyNot: ['するだろうと思いました = yapacağını düşündüm (başkası hakkında tahmin); kendi alışkanlığı değil.', 'させるだろうと思いました = yaptıracağını düşündüm; ettirgen + tahmin, anlamsız.', '', 'させるようにしていました = başkasına yaptırmaya özen gösteriyordum; yemeği kendisi yiyor.'] },
          { no: 20, q: '[20]', opts: ['ただ', 'そのうえ', 'つまり', 'やはり'], a: 0, why: 'ただ = ancak, yalnız (önceki söze küçük bir kısıtlama/karşıtlık). Yeni yere gitmek zevkli; ancak yorulunca zor.', whyNot: ['', 'そのうえ = üstelik (ekleme); arkası olumsuz bir karşıtlık.', 'つまり = yani (açıklama); arkadaki cümle öncekini açıklamıyor.', 'やはり = yine de/beklendiği gibi; karşıtlık bağlacı değil.'] },
          { no: 21, q: '[21]', opts: ['わかってほしいのです', 'わかっているからです', 'わかりそうにありません', 'わからなければなりません'], a: 1, why: '〜からです = çünkü ~ (önceki cümlenin sebebi). Tanıdık restoranlar iyi, çünkü menüyü ve sipariş yolunu zaten biliyorum.', whyNot: ['わかってほしいのです = anlamanızı istiyorum; sebep bildirmez.', '', 'わかりそうにありません = anlayacak gibi değilim; tanıdık zincirde anlamsız.', 'わからなければなりません = bilmek zorundayım; sebep değil, zorunluluk.'] },
          { no: 22, q: '[22]', opts: ['店', 'この店', 'ある店', 'そういう店'], a: 3, why: 'そういう店 = öyle dükkânlar (az önce anlatılan “her yerde olan benzer” tür). Belirli tek bir dükkân değil, bir tür kastediliyor.', whyNot: ['店: tek başına hangi dükkân olduğu belirsiz kalır; önceki tanıma gönderme yok.', 'この店 = bu dükkân (tek, belirli); metin bir türden bahsediyor.', 'ある店 = bir dükkân (belirsiz tek); türe gönderme yapmaz.', ''] },
        ],
      },
    ],
  },
  {
    id: 'r4',
    part: '読解',
    title: '問題4 · 内容理解（短文）',
    how: 'Kısa metin, tek soru. Önce soruyu oku. Notlarda “〜ておいてね” görevi, ilanlarda koşullar, düşünce yazılarında altı çizili yerin hemen önü cevaptır.',
    groups: [
      {
        title: '(1) たかしへのメモ',
        passage: [
          { jp: 'たかしの家のテーブルの上に、このメモがある。', tr: 'Takashi’nin evindeki masanın üstünde bu not var.' },
          { jp: 'たかしへ　急な用事で、ちょっとおじいちゃんの所へ行かなければならなくなりました。7時までには帰れると思うけど、おなかがすいて待てなかったら、昨日のカレーの残りを{温|あたた}めて食べてください。', tr: 'Takashi’ye: Acil bir iş çıktı, dedemin yanına gitmem gerekti. Saat 7’ye kadar dönerim herhalde ama acıkır da bekleyemezsen dünkü köriden kalanı ısıtıp ye.' },
          { jp: '[[それから、洗濯物が干したままになっているから、取り込んでおいてね]]。時間があったら、たたんでおいてください。おいしいケーキでも買って帰るね。　母', tr: 'Bir de çamaşırlar asılı duruyor, içeri al lütfen. Vaktin olursa katla. Dönüşte güzel bir pasta falan alırım. — Annen' },
        ],
        items: [
          { no: 23, q: 'このメモを読んで、たかしさんがしなければならないことは何か。', opts: ['おじいちゃんの所へ行く', '昨日のカレーの残りを温めて食べる', '洗濯物を取り込む', 'ケーキを買って帰る'], a: 2, why: '取り込んでおいてね = içeri almış ol (net görev). Katlamak “vaktin olursa”, köri “acıkırsan” — koşullu; zorunlu olan tek şey çamaşırı içeri almak.', whyNot: ['Dedeye giden anne; Takashi değil.', 'Köri sadece “acıkıp bekleyemezsen” — koşullu, zorunlu değil.', '', 'Pastayı anne alıp gelecek.'] },
        ],
      },
      {
        title: '(2) 東京ホテルからのメール',
        passage: [
          { jp: 'あて先：syamada@232mail.com　件名：東京ホテル料金{割引|わりびき}のご案内　送信日時：2月1日 16:20　山田真二様', tr: 'Alıcı: syamada@… · Konu: Tokyo Otel fiyat indirimi duyurusu · Gönderim: 1 Şubat 16:20 · Sayın Yamada Shinji' },
          { jp: 'いつもご利用ありがとうございます。現在、東京ホテルでは、インターネット予約割引サービスを行っております。', tr: 'Bizi tercih ettiğiniz için teşekkürler. Şu anda Tokyo Otel’de internet rezervasyonu indirimi uyguluyoruz.' },
          { jp: '[[インターネットで予約され、2月28日までにお泊まりの方は、1泊の料金を10%割引し、ご朝食を無料にいたします]]。', tr: 'İnternetten rezervasyon yapıp 28 Şubat’a kadar konaklayanlara bir gecelik ücrette %10 indirim, kahvaltı da ücretsiz.' },
          { jp: 'この割引をご利用になれるお部屋は一日10室だけですので、お早めにご予約ください。なお、このサービスは、電話、ファックスでご予約の場合はご利用できません。ご予約を心よりお待ちしております。　東京ホテルお客様サービス係', tr: 'Bu indirimden günde sadece 10 oda yararlanabildiği için erken rezervasyon yapın. Bu hizmet telefon ve fakslı rezervasyonlarda geçerli değildir. Rezervasyonunuzu bekliyoruz. — Müşteri Hizmetleri' },
        ],
        items: [
          { no: 24, q: 'このメールから、東京ホテルのサービスについて、どんなことがわかるか。', opts: ['インターネットで予約すると、1泊料金と朝食が10%割引になる場合がある', 'インターネットで2月中に予約すると、朝食が10%割引になる場合がある', 'インターネットで予約し、2月中に泊まると、1泊料金が10%割引され、朝食が無料になる場合がある', 'インターネット、電話、ファックスのどれで予約しても、2月中は朝食だけ無料になる場合がある'], a: 2, why: 'Koşul: internetten rezervasyon + 28 Şubat’a (Şubat sonuna) kadar konaklama. Sonuç: ücrete %10 indirim + kahvaltı bedava. “場合がある” çünkü günde sadece 10 oda.', whyNot: ['Kahvaltı %10 indirimli değil, tamamen ücretsiz.', 'Koşul “Şubat’ta rezervasyon” değil “Şubat’ta konaklama”; kahvaltı da %10 değil bedava.', '', 'Telefon ve faksla rezervasyonda hizmet geçerli değil.'] },
        ],
      },
      {
        title: '(3) 駅前の信号',
        passage: [
          { jp: '駅前の{交差点|こうさてん}の{信号|しんごう}は赤になるのが早く、少し遅れると、途中から走って渡らなければならないことも多かった。しかし、一か月ぐらい前からは走らなくても時間内に渡れるようになった。', tr: 'İstasyon önündeki kavşağın ışığı çabuk kırmızıya dönerdi; biraz gecikince yolun ortasından koşarak geçmek zorunda kaldığım çok olurdu. Ama bir aydır koşmadan da süresinde geçebiliyorum.' },
          { jp: '[[それで、歩くのが速くなったと思って喜んでいたのだが]]、今朝の新聞を読んで本当の理由がわかった。あの{歩行者|ほこうしゃ}用信号は時間内に渡れない人が多かったので、警察が青の時間を少し長くしたのだそうだ。それを知って、ちょっと[がっかりしてしまった]。', tr: 'Ben de hızlı yürür oldum diye seviniyordum; ama bu sabah gazetede asıl sebebi öğrendim: o yaya ışığında süresinde geçemeyen çok olduğu için polis yeşil süresini biraz uzatmış. Bunu öğrenince biraz hayal kırıklığına uğradım.' },
        ],
        items: [
          { no: 25, q: 'がっかりしてしまったのはなぜか。', opts: ['自分では歩くのが速くなったと思っていたが、実はそうではなかったから', 'せっかく走って渡れるようになったのに、その必要がなくなったから', '自分は時間内に歩いて渡れるのに、歩行者用信号の青の時間が長くなったから', '警察が、歩行者用信号の青の時間を少ししか長くしてくれなかったから'], a: 0, why: 'Hızlandım diye seviniyordu; oysa sebep yeşil sürenin uzatılmasıymış → kendi hızlanması değil. Hayal kırıklığı buradan.', whyNot: ['', 'Koşarak geçebilmek bir başarı değildi; koşmamak onu sevindiriyordu.', 'Önceden süresinde geçemiyordu; ışık uzatıldığı için geçebiliyor. Uzatmaya kızmıyor.', 'Sürenin az uzatılmasından şikâyet etmiyor; kendi hızlanmadığına üzülüyor.'] },
        ],
      },
      {
        title: '(4) 朝の{歯磨|はみが}き',
        passage: [
          { jp: 'これは、ある雑誌の記事である。あるアンケートで、朝、歯を{磨|みが}く人3000人に、磨くのは「食前」「食後」「食前と食後」のどれかを聞いた。', tr: 'Bu bir dergi yazısıdır. Bir ankette sabah dişini fırçalayan 3000 kişiye “kahvaltıdan önce mi, sonra mı, önce ve sonra mı” diye soruldu.' },
          { jp: '[[性別でみると、男性も女性も「食後」に磨く人が最も多く（男性64%、女性72%）、次は、男性が「食前」で、女性が「食前と食後」だった]]。', tr: 'Cinsiyete göre: hem erkeklerde hem kadınlarda en çok “sonra” (erkek %64, kadın %72); ikinci sırada erkeklerde “önce”, kadınlarda “önce ve sonra”.' },
          { jp: '年齢でみても、各年齢で一番多いのはやはり「食後」だった。しかし、その割合は、年齢が高くなるにしたがって「食後」が減り、「食前」が増えていく。なるほど、うちでは私と両親は食後に、祖父は食前に磨いている。', tr: 'Yaşa göre de her yaşta en çok yine “sonra”. Ama yaş arttıkça “sonra” oranı azalıyor, “önce” artıyor. Gerçekten de bizde ben ve annemle babam sonra, dedem önce fırçalıyor.' },
        ],
        items: [
          { no: 26, q: '朝の歯磨きについて、この文章からわかることは何か。', opts: ['男性は「食前」に磨く人が「食後」に磨く人より多い', '女性は「食前と食後」に磨く人が「食前」に磨く人より多い', '性別に関係なく、「食前」に歯を磨いている人が60%以上いる', '年齢が高くなると、「食後」に磨く人より「食前」に磨く人が多くなる'], a: 1, why: 'Kadınlarda sıralama: 1. sonra, 2. önce ve sonra → “önce ve sonra” “önce”den fazla.', whyNot: ['Erkeklerde en çok “sonra” (%64); “önce” ikinci.', '', '%60 üstü olan “sonra” (食後); “önce” değil.', 'Yaşla “önce” artıyor ama her yaşta en çok yine “sonra”; geçmiyor.'] },
        ],
      },
    ],
  },
  {
    id: 'r5',
    part: '読解',
    title: '問題5 · 内容理解（中文）',
    how: 'Orta metin, 3 soru. Numaralı altı çizili ifadenin hemen öncesi/sonrası cevaptır; son soru (伝えたいこと) metnin son paragrafındadır.',
    groups: [
      {
        title: '(1) 町の花屋さん',
        passage: [
          { jp: '最近、近所の花屋が{閉店|へいてん}した。30年以上も「町の花屋さん」として愛されてきた店だ。この店がオープンしたのは、わたしがまだ小学校に入る前だった。わたしにとって、[①店の思い出はそのまま子供のころの思い出と{重|かさ}なる]。[[家族の誕生日や家にお客さんが来る時などには、母といっしょにこの店で花を買っていた]]。', tr: 'Geçenlerde mahalledeki çiçekçi kapandı. 30 yılı aşkın “mahallenin çiçekçisi” olarak sevilen bir dükkândı. Açıldığında ben daha ilkokula başlamamıştım. Benim için dükkânın anıları doğrudan çocukluk anılarımla örtüşür. Aile doğum günlerinde ya da eve misafir geleceği zaman annemle bu dükkândan çiçek alırdık.' },
          { jp: '小学校を卒業する時には、こんなことがあった。クラス全員でお金を出し合い、{担任|たんにん}の先生に{花束|はなたば}をおくることになった。「お礼の気持ちを表すために、見たこともないほど大きいのをおくろう」とわたしたちは話し合った。[[しかし、小学生のおこづかいの中から集まったお金は少しだけだった]]。それで、[②わたしたちはどきどきしながら]「大好きな先生にあげるから、できるだけ大きい花束を作ってください」とお願いした。おじさんはいやな顔もしないで、特別大きなバラの花束を作ってくれた。', tr: 'İlkokulu bitirirken şöyle bir şey oldu: bütün sınıf para toplayıp sınıf öğretmenimize çiçek buketi vermeye karar verdik. “Teşekkürümüzü göstermek için hiç görülmemiş büyüklükte bir tane verelim” diye konuştuk. Ama ilkokul harçlıklarından toplanan para çok azdı. Bu yüzden heyecanla (kalbimiz küt küt atarak) “Çok sevdiğimiz öğretmene vereceğiz, olabildiğince büyük bir buket yapın” diye rica ettik. Amca hiç surat asmadan özel olarak kocaman bir gül buketi yaptı.' },
          { jp: '[[30年以上もきれいな花束を作り続け、あたたかい思い出を作ってくれたおじさんに、「ありがとう、お疲れ様でした」と言いたい]]。', tr: '30 yılı aşkın güzel buketler yapmaya devam eden, bize sıcak anılar kazandıran amcaya “Teşekkürler, emeğinize sağlık” demek istiyorum.' },
        ],
        items: [
          { no: 27, q: '①店の思い出はそのまま子供のころの思い出と重なるとあるが、それはどんな思い出か。', opts: ['わたしが小学校に入学した時に、この花屋が閉店したこと', '小学校を卒業する時に、先生といっしょにこの花屋で花を買ったこと', '特別なことがある時には、よくこの店で花を買っていたこと', 'おじさんが大好きだったので、よくこの店で花を買っていたこと'], a: 2, why: 'Altı çizili cümlenin hemen arkası: doğum günü, misafir gibi özel günlerde annesiyle bu dükkândan çiçek alırdı → özel durumlarda sık sık çiçek almak.', whyNot: ['Dükkân yazar ilkokula başlamadan AÇILDI; geçenlerde kapandı.', 'Mezuniyette çiçeği öğretmenle değil, öğretmene vermek için sınıf arkadaşlarıyla aldı.', '', 'Çiçek alma sebebi amcayı sevmesi değil, aile içindeki özel günler.'] },
          { no: 28, q: '②わたしたちはどきどきしながらとあるが、どうしてどきどきしたのか。', opts: ['もうすぐ閉店する花屋のおじさんに、無理なお願いをするから', 'いやそうな顔をしているおじさんに、無理なお願いをするから', 'お店に花があまりないのに、おじさんに無理なお願いをするから', 'お金が少ししかないのに、おじさんに無理なお願いをするから'], a: 3, why: 'Hemen önce: toplanan para çok azdı → az parayla “olabildiğince büyük buket” istemek zor bir ricaydı, bu yüzden heyecanlı/gergin.', whyNot: ['Dükkân o zaman kapanmak üzere değildi; 30 yıl sonra kapandı.', 'Amca tam tersine “hiç surat asmadan” yaptı.', 'Dükkânda çiçek az olduğuna dair bilgi yok.', ''] },
          { no: 29, q: 'この文章を書いた人が一番伝えたいことは何か。', opts: ['小学校時代にとてもお世話になった先生へのお礼の気持ち', '良い思い出を作ってくれた花屋のおじさんへの感謝の気持ち', '大好きだった花屋さんが閉店するので、寂しいという気持ち', '近所の花屋さんが閉店したので、とても不便だという気持ち'], a: 1, why: 'Son paragraf: sıcak anılar yaratan amcaya “teşekkürler, emeğinize sağlık” demek istiyorum → çiçekçi amcaya şükran.', whyNot: ['Öğretmene teşekkür sadece bir anı; ana mesaj değil.', '', 'Kapanış yalnızlık hissiyle değil, teşekkürle anlatılıyor; ayrıca dükkân zaten kapandı.', 'Rahatsızlık/zorluk (不便) hiç söz konusu değil.'] },
        ],
      },
      {
        title: '(2) アイスクリームと氷',
        passage: [
          { jp: 'あなたはアイスクリームが好きですか。甘くて冷たいアイスクリームは暑い夏に食べると、体が{涼|すず}しくなるし、寒い冬に{暖|あたた}かい部屋で食べるのも、おいしいものです。', tr: 'Dondurmayı sever misiniz? Tatlı ve soğuk dondurmayı sıcak yazda yiyince serinlersiniz; soğuk kışta sıcak odada yemek de lezzetlidir.' },
          { jp: '今ではアイスクリームは一年中いつでも食べられますが、[①面白いのは]、[[夏と冬ではよく売れるアイスの種類が違うことです]]。夏にレモン味のシャーベットなどが、冬にはチョコレート味などの{濃|こ}い味のものがよく売れるそうです。', tr: 'Bugün dondurma yıl boyu yenebiliyor; ilginç olan, yazın ve kışın çok satan dondurma çeşidinin farklı olması. Yazın limonlu şerbet gibileri, kışın çikolata gibi yoğun tatlılar çok satıyormuş.' },
          { jp: 'アイスクリームは150年くらい前から食べられるようになったのですが、実は、日本で「氷」を楽しむ習慣は10世紀には始まっていたようです。', tr: 'Dondurma yaklaşık 150 yıl önce yenmeye başlandı; ama aslında Japonya’da “buz”dan keyif alma alışkanlığı 10. yüzyılda başlamış görünüyor.' },
          { jp: '[[そのころは、冬に作った氷を「{氷室|ひむろ}」と呼ばれる特別な部屋に運んで、とけないようにしておきました。夏になると、そこから大きな氷を取り出して町まで運びます。町までは遠く、運ぶ間に少しずつとけて小さくなりますから]]、[②氷はとても大事なものでした]。そのころは氷をけずって、さとう水をかけてたべていました。今とは違い、[③夏の氷は特別なごちそうだったのでしょう]。', tr: 'O zamanlar kışın yapılan buzu “himuro” denen özel bir odaya taşıyıp erimesin diye saklarlardı. Yaz gelince oradan büyük buzu çıkarıp şehre taşırlardı. Şehir uzaktı, taşırken buz yavaş yavaş eriyip küçülürdü; bu yüzden buz çok değerliydi. Buzu rendeleyip üstüne şekerli su döküp yerlerdi. Bugünün aksine yazın buz özel bir ikram olsa gerek.' },
        ],
        items: [
          { no: 30, q: '①面白いのはとあるが、筆者はどこにその原因があると考えているか。', opts: ['暑い夏に冷たいものを食べると、体が涼しく感じるから', '寒い冬に冷たいものを食べると、美味しく感じられるから', '季節に関係なく一年中アイスクリームが売られているから', 'よく売れるアイスクリームの種類は季節によって違うから'], a: 3, why: '〜のは〜ことです kalıbı: ilginç olan = mevsime göre çok satan dondurma çeşidinin değişmesi.', whyNot: ['Yazın serinletmesi genel bilgi; “ilginç” denen şey değil.', 'Kışın lezzetli olması da giriş cümlesi; ilginç bulunan şey değil.', 'Yıl boyu satılması “ama” öncesi bilgi; ilginç olan sonrası.', ''] },
          { no: 31, q: '②氷はとても大事なものでしたとあるが、それはどうしてか。', opts: ['冬に特別な部屋で作った氷だったし、とけないように運ぶのも大変だったから', '冬に作った氷は特別な味がしたし、時間がたつととけてなくなってしまうから', '夏に作った氷はとても珍しかったし、暑さですぐとけてしまうものだったから', '夏の氷はめずらしかったし、町まで運ぶ途中で溶けて小さくなってしまうから'], a: 0, why: 'Cevap anahtarına göre 1: buz kışın yapılıp özel odada (氷室) saklanıyordu ve uzak şehre erimeden taşımak zordu (yolda eriyip küçülüyordu) — hem saklaması hem taşıması zahmetli olduğu için değerliydi. (Not: metinde buz odada “yapılmıyor”, odada saklanıyor; anahtar yine de bu şıkkı veriyor.)', whyNot: ['', 'Buzun “özel bir tadı” olduğuna dair bilgi yok.', 'Buz yazın değil kışın yapılıyordu.', 'Yolda erime doğru; ama “yazın buz nadirdi” metinde gerekçe olarak söylenmiyor, saklama ve taşıma zahmeti asıl sebep (anahtar 1’i veriyor).'] },
          { no: 32, q: '③夏の氷は特別なごちそうだったのでしょうとあるが、ここで言いたいことはどのようなことか。', opts: ['氷は昔は冬の食べ物だったので、夏に食べることはとても珍しいことだった', 'まだアイスクリームを買うことは難しかったので、みんな氷でがまんしていた', '暑い夏に氷を食べて涼しさを感じることは、日常的にできることではなかった', '涼しくなるように氷を食べることは、その頃人々がよくやっていたことだった'], a: 2, why: 'ごちそう = özel ikram/ziyafet. 今とは違い = bugünün aksine: yazın buz yiyip serinlemek o zaman günlük bir şey değildi.', whyNot: ['Buzun “kış yiyeceği” olduğu söylenmiyor; buz kışın yapılıp yazın yeniyordu.', 'O zamanlar dondurma yoktu (150 yıl önce başladı); “idare etmek” söz konusu değil.', '', 'Sık yapılan bir şey değildi; “özel ikram” bunun tersini söylüyor.'] },
        ],
      },
    ],
  },
  {
    id: 'r6',
    part: '読解',
    title: '問題6 · 内容理解（長文）',
    how: 'Uzun metin, 4 soru, numaralı altı çizili yerler. Yazarın ilk izlenimi ile sonradan öğrendiği gerçek arasındaki fark genelde son sorunun cevabıdır.',
    groups: [
      {
        title: '洗濯洗剤「X」のCM',
        passage: [
          { jp: '10年近く間、[①印象的なテレビのコマーシャル(CM)]があった。ある{洗濯洗剤|せんたくせんざい}「X」のCMなのだが、洗ったシーツの{香|かお}りを女性が楽しんでいるだけなのだ。[[洗濯洗剤を使う目的は汚れを落とすことなのに、そのCMでは、香りのことばかり言っていて、汚れをよく落とすことはまったく言っていなかった]]。この洗濯洗剤を作っている会社は、どうしてこんな変なCMにしたのだろうかと思ったが、最近ある本を読んで、その理由が分かった。', tr: 'Yaklaşık 10 yıl boyunca akılda kalan bir TV reklamı vardı. “X” adlı bir çamaşır deterjanının reklamı; ama sadece bir kadın yıkanmış çarşafın kokusunun tadını çıkarıyor. Deterjanın amacı kiri çıkarmak olduğu halde reklam hep kokudan söz ediyor, kiri iyi çıkardığından hiç bahsetmiyordu. Şirket neden böyle tuhaf bir reklam yaptı diye düşünmüştüm; geçenlerde bir kitap okuyunca sebebini anladım.' },
          { jp: 'その本には、次のようなことが書かれていた。この会社には昔から汚れをよく落とす洗濯洗剤「A」という人気商品があったが、会社の売り上げをもっと伸ばすために、新しいタイプの洗濯洗剤を作ることにした。それが「X」だった。[[「X」は、「A」と値段はあまり変わらないが、汚れを落とすだけでなく、香りも楽しめるのが特長だった]]。', tr: 'Kitapta şunlar yazıyordu: Şirketin eskiden beri kiri iyi çıkaran “A” adlı popüler bir deterjanı vardı; satışları daha da artırmak için yeni tip bir deterjan yapmaya karar verdiler. O da “X”ti. “X”in fiyatı “A”dan pek farklı değildi; özelliği kiri çıkarmakla kalmayıp kokusunun da keyif vermesiydi.' },
          { jp: '[[ところが、最初「X」は期待していたようには売れなかった]]。初めのころに作ったCMでは、消費者に「X」の特長がうまく伝わらなかったのだ。そこで、この会社はそれまでのCMを大きく変えて、「この商品を使えば、いい香りが楽しめて、とてもいい気分で洗濯ができる」というメッセージを強く伝えることにした。そうして新しく作られたのが、[②私が見た]CMだったのだ。', tr: 'Ancak “X” başta beklendiği kadar satmadı. İlk reklamlarda “X”in özelliği tüketiciye iyi aktarılamamıştı. Bunun üzerine şirket reklamı büyük ölçüde değiştirip “Bu ürünü kullanırsanız güzel kokunun keyfini çıkarır, çamaşırı keyifle yıkarsınız” mesajını güçlü biçimde vermeye karar verdi. Böylece yeni yapılan reklam, benim gördüğüm reklamdı.' },
          { jp: '[[そのCMによって、「X」の特長が多くの消費者に伝わったようで、それ以降「X」もよく売れるようになったそうだ。私がちょっと変だと感じたあのCMは、実は十分に{宣伝|せんでん}効果があったのだ]]。', tr: 'O reklam sayesinde “X”in özelliği birçok tüketiciye ulaşmış; o günden sonra “X” de iyi satmaya başlamış. Benim biraz tuhaf bulduğum o reklamın aslında yeterince reklam etkisi varmış.' },
        ],
        items: [
          { no: 33, q: '①印象的なテレビのコマーシャル(C.M)とあるが、どのような点が印象的だったのか。', opts: ['洗濯洗剤のCMに女性が登場している点', '洗濯洗剤なのに、いい香りがついている点', '洗濯洗剤が汚れをよく落とすことを強く言っている点', '洗濯洗剤なのに、汚れを落とすことについてまったく言っていない点'], a: 3, why: 'Yazarı şaşırtan: deterjanın amacı kir çıkarmak olduğu halde reklamın bundan hiç bahsetmemesi (〜なのに〜まったく言っていなかった).', whyNot: ['Kadının reklamda olması tuhaf bulunan şey değil.', 'Kokunun olması değil, SADECE kokudan bahsedilmesi tuhaf.', 'Tam tersi: kiri çıkardığından hiç bahsetmiyordu.', ''] },
          { no: 34, q: '洗濯洗剤「X」を作った会社が伝えたかった、「X」の特長は何か。', opts: ['シーツを洗うための洗濯洗剤であること', '洗濯洗剤「A」より値段がとても安いこと', 'どんな洗濯洗剤よりも汚れをよく落とすこと', '香りを楽しめる洗濯洗剤であること'], a: 3, why: 'İkinci paragraf: “X”in özelliği kokusunun keyif vermesi (香りも楽しめるのが特長).', whyNot: ['Çarşaf sadece reklamdaki örnek; ürün çarşafa özel değil.', 'Fiyatı “A”dan pek farklı değil; çok ucuz değil.', 'Kir çıkarmak “A”nın da özelliği; “X”i ayıran şey koku.', ''] },
          { no: 35, q: '洗濯洗剤「X」はどのように売れたか', opts: ['初めはあまり売れなかったが、よく売れるようになった', '初めはよく売れたが、あまり売れなくなった', '初めからずっとよく売れていた', '初めからずっとあまり売れなかった'], a: 0, why: 'Başta beklenen kadar satmadı (ところが…売れなかった); yeni reklamdan sonra iyi satmaya başladı (よく売れるようになった).', whyNot: ['', 'Sıra ters: önce kötü, sonra iyi sattı.', 'Başta beklendiği kadar satmadı.', 'Yeni reklamdan sonra iyi sattı.'] },
          { no: 36, q: '②私が見たCMについて、「私」は今、どのようなことを考えているか。', opts: ['「私」には意味が分からなかったし、多くの消費者にも宣伝効果がなかったのだ', '「私」は変なCMだとおもっていたが、多くの消費者には宣伝効果があったのだ', '「私」は効果的なCMだと思っていたし、多くの消費者にも宣伝効果があったのだ', '「私」には印象的だったが、多くの消費者には宣伝効果がなかったのだ'], a: 1, why: 'Son cümle: “Benim biraz tuhaf bulduğum o reklamın aslında yeterince etkisi varmış.” → ben tuhaf buldum ama tüketicilerde etkiliydi.', whyNot: ['Reklam etkiliydi; “etkisi yoktu” yanlış.', '', 'Yazar başta reklamı etkili değil, tuhaf bulmuştu.', 'Etkisi vardı; “etkisi yoktu” yanlış.'] },
        ],
      },
    ],
  },
  {
    id: 'r7',
    part: '読解',
    title: '問題7 · 情報検索',
    how: 'İlanı baştan okuma: sorudaki koşulları (yaş, gün, saat, başvuru yolu) yaz ve sadece ilgili satırları bul. Parantez içindeki notlar (（③と⑥は20歳以上）) hep bir sorunun anahtarıdır.',
    groups: [
      {
        title: 'さくらまつりの{協力者|きょうりょくしゃ}{募集|ぼしゅう}',
        passage: [
          { jp: '春とともにやって来る「山中さくらまつり」。毎年たくさんの人が集まるこの「さくらまつり」に、協力者として参加してみませんか。日時：4月4日(土)午前10時〜午後8時／4月5日(日)午前10時〜午後7時', tr: 'Baharla gelen “Yamanaka Kiraz Festivali”. Her yıl çok kişinin toplandığı bu festivale gönüllü olarak katılmaz mısınız? Tarih: 4 Nisan (cmt) 10:00–20:00 / 5 Nisan (paz) 10:00–19:00' },
          { jp: '募集内容　係の名前と仕事内容：1. 案内係：会場の案内と各種プログラムに参加する人を集めます。2. 会場係：場内の整備・{見回|みまわ}りを行います。場所(会場)：山中公園', tr: 'Görevler: 1. Rehber: alanı tanıtır, programlara katılımcı toplar. 2. Alan görevlisi: alanı düzenler, devriye gezer. Yer: Yamanaka Parkı' },
          { jp: '時間：①4月4日(土)午前9時〜午後1時　②同 午後1時〜午後6時　③同 午後6時〜午後9時　④4月5日(日)午前9時〜午後1時　⑤同 午後1時〜午後6時　⑥同 午後6時〜午後8時', tr: 'Saatler: ① 4 Nisan cmt 9–13 ② cmt 13–18 ③ cmt 18–21 ④ 5 Nisan paz 9–13 ⑤ paz 13–18 ⑥ paz 18–20' },
          { jp: '[[応募資格：市内に住んでいる16歳以上で、2回以上参加が可能な方。（③と⑥は20歳以上の方だけです）]]　募集人数：①〜⑥につき 案内係 各10名・会場係 各10名', tr: 'Başvuru şartı: şehirde yaşayan, 16 yaş üstü, en az 2 vardiyaya katılabilecek kişiler. (③ ve ⑥ sadece 20 yaş üstü.) Kontenjan: ①–⑥ her biri için rehber 10, alan görevlisi 10 kişi.' },
          { jp: '[[応募しめ切り：3月27日(金)午後5時　ただし、先着順とし、募集人数になったらしめ切ります]]。', tr: 'Son başvuru: 27 Mart (cuma) 17:00. Ancak ilk gelen alınır; kontenjan dolunca kapanır.' },
          { jp: '[[申し込み方法：別紙の応募用紙に必要なことを記入して、ファックスまたは郵送してください。応募用紙は市役所ホームページにもございます]]。・ファックス：0038-26-1870（山中市役所市民課）・郵送：〒000-8787 山中市本町1-1-1 山中市役所市民課', tr: 'Başvuru: ekteki formu doldurup faksla ya da postayla gönderin. Form belediye sitesinde de var. Faks: … (Belediye Vatandaş Hizmetleri) · Posta: …' },
          { jp: '問い合わせ先：山中市役所市民課（広田）電話：0033-26-1877／Eメール：hirota@yamanaka-shi.jp', tr: 'Bilgi için: Belediye Vatandaş Hizmetleri (Hirota) Tel: … / E-posta: …' },
        ],
        items: [
          { no: 37, q: '太郎君は山中市に住む17歳の高校生で、さくらまつりの協力者になりたいと思っている。土曜日はいつも朝から夕方まで、クラブ活動がある。太郎君が応募できるのはどれか。', opts: ['①と②', '②と③', '④と⑤', '⑤と⑥'], a: 2, why: 'Cumartesi (①②③) kulüp var → sadece pazar ④⑤⑥. ⑥ 20 yaş üstüne özel, Tarō 17 → ④ ve ⑤. Ayrıca en az 2 vardiya şartı da karşılanıyor.', whyNot: ['① ve ② cumartesi; Tarō’nun kulübü var.', '② cumartesi, ③ hem cumartesi hem 20 yaş şartlı.', '', '⑥ sadece 20 yaş üstü; Tarō 17.'] },
          { no: 38, q: 'さくらまつりの協力者になるためには、どうすればよいか。', opts: ['3月27日までになるべく早く市役所に郵便かファックスで申し込む', '3月27日までの平日の午前9時から午後5時の間に電話で申し込む', 'できるだけ早く山中市役所の市民課広山さんにEメールで申し込む', '市役所ホームページの応募用紙を使ってインターネットで申し込む'], a: 0, why: 'Başvuru: form doldurup faks veya posta; son gün 27 Mart, ama ilk gelen alındığı için mümkün olduğunca erken.', whyNot: ['', 'Telefon sadece bilgi almak (問い合わせ) için; başvuru telefonla olmaz.', 'E-posta da bilgi almak için; ayrıca görevlinin adı Hirota.', 'Form siteden indirilebilir ama gönderim faks/posta ile; internet başvurusu yok.'] },
        ],
      },
    ],
  },
]
