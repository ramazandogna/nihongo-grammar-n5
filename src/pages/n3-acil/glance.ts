export interface GlanceItem { g: string; meaning: string; use: string; ex: string; tr: string }
export interface GlanceGroup { title: string; items: GlanceItem[] }

/** One entry per distinct N3 grammar structure from ExamCram.vue, in block order. */
export const GLANCE: GlanceGroup[] = [
  {
    title: '★ Senin zayıfların 1 · のは / ように / ような',
    items: [
      { g: '～のは', meaning: 'Cümleyi isim yapar: “…dığı kişi/yer/şey/neden”.', use: 'Fiil/sıfat düz hâli + のは; kişi, yer, zaman, neden vurgulanıyorsa こと değil の kullanılır.', ex: '{昨日|きのう}{駅|えき}で{会|あ}った[[のは]]{田中|たなか}さんです。', tr: 'Dün istasyonda karşılaştığım kişi Tanaka’dır.' },
      { g: '～ように', meaning: '“…sın / …ebilsin diye” amaç; 言う/頼む ile “…mesini (söyledi)”.', use: 'Fiilin sözlük/ない hâli + ように; arkasından fiil gelir, iradesiz fiillerle ために yerine kullanılır.', ex: '{聞|き}こえる[[ように]]{大|おお}きな{声|こえ}で{話|はな}す。', tr: 'Duyulsun diye yüksek sesle konuşuyorum.' },
      { g: '～ような + 名詞', meaning: '“…gibi olan (isim)”, benzetme.', use: 'İsim/fiil + ような; arkasından isim gelir (fiil→ように, isim→ような).', ex: '{夢|ゆめ}の[[ような]]{話|はなし}を{聞|き}いた。', tr: 'Rüya gibi bir hikâye dinledim.' },
    ],
  },
  {
    title: '★ Senin zayıfların 2 · な-sıfat: な / で / なのに',
    items: [
      { g: 'なA + な (名詞・ので・のに・はず)', meaning: 'な-sıfat bir şeye bağlanırken な alır.', use: 'な-sıfat + な + isim/ので/のに/はず/ようだ; だ + ので olmaz.', ex: '{静|しず}か[[なので]]、{勉強|べんきょう}しやすい。', tr: 'Sessiz olduğu için ders çalışması kolay.' },
      { g: 'なA + で', meaning: '“… ve …” sıralama veya “…olduğu için”.', use: 'な-sıfatın な’sız kökü + で ile iki cümle bağlanır.', ex: 'この{町|まち}は{静|しず}か[[で]]、{便利|べんり}です。', tr: 'Bu kasaba sakin ve rahat.' },
      { g: 'N / なA + なのに', meaning: '“…olduğu halde”, beklenenin tersi.', use: 'İsim/な-sıfat + なのに; sonuç beklentiye ters olur.', ex: '{有名|ゆうめい}[[なのに]]、{空|す}いている。', tr: 'Ünlü olduğu halde boş.' },
    ],
  },
  {
    title: '★ Senin zayıfların 3 · だが / が / によって',
    items: [
      { g: 'N / なA + だが', meaning: 'Yazı dilinde “ama, fakat”.', use: 'İsim/な-sıfat + だが; arada な konmaz (なが ✗).', ex: 'この{町|まち}は{静|しず}か[[だが]]、{少|すこ}し{不便|ふべん}だ。', tr: 'Bu kasaba sakin ama biraz elverişsiz.' },
      { g: '～が (zıtlık)', meaning: '“…, ama …”; iki tarafı karşılaştırır.', use: 'Düz/nazik hâl + が; iki cümle birbirine zıt olmalı.', ex: '{兄|あに}は{背|せ}が{高|たか}い[[が]]、{弟|おとうと}は{低|ひく}い。', tr: 'Ağabeyim uzun ama kardeşim kısa.' },
      { g: '～によって', meaning: '“…e göre değişir”; araç, neden; edilgende yapan kişi.', use: 'İsim + によって; arkada 違う/変わる/異なる gelir, edilgende yapanı gösterir.', ex: '{国|くに}[[によって]]{習慣|しゅうかん}が{違|ちが}う。', tr: 'Âdetler ülkeye göre değişir.' },
    ],
  },
  {
    title: '★ Kesin çıkar · てしまう / ておく / ないで・なくて',
    items: [
      { g: 'V-て しまう (ちゃう)', meaning: '“Tamamen …dı” ya da “istemeden …dı, eyvah”.', use: 'Fiil て-hâli + しまう; konuşmada ちゃう/じゃう olur.', ex: '{財布|さいふ}を{忘|わす}れて[[しまった]]。', tr: 'Cüzdanımı unutmuşum, eyvah.' },
      { g: 'V-て おく (とく)', meaning: '“Önceden yapıp hazır et / öyle bırak”.', use: 'Fiil て-hâli + おく; 前に/〜まで gibi hazırlık sinyalleriyle gelir.', ex: '{旅行|りょこう}の{前|まえ}にホテルを{予約|よやく}して[[おく]]。', tr: 'Seyahatten önce oteli önceden ayırtırım.' },
      { g: 'V-ないで', meaning: '“…madan (yapmak)”, eylem biçimi.', use: 'Fiil ない hâli + で; arkasından başka bir eylem gelir.', ex: '{朝|あさ}ご{飯|はん}を{食|た}べ[[ないで]]{来|き}た。', tr: 'Kahvaltı yapmadan geldim.' },
      { g: 'V-なくて', meaning: '“…madığı için”, sebep veya duygu.', use: 'Fiil ない hâli (なくて) + duygu/durum ifadesi (残念, 困る, 心配).', ex: '{会|あ}え[[なくて]]{残念|ざんねん}だ。', tr: 'Görüşemediğim için üzgünüm.' },
    ],
  },
  {
    title: '★ Kesin çıkar · そうだ / ば〜ほど / ことにする',
    items: [
      { g: 'V-ます kökü + そうだ (görünüş)', meaning: '“…acak gibi (görüyorum)”, gözleme dayalı tahmin.', use: 'Fiil ます kökü / sıfat kökü + そうだ; いい→よさそう, ない→なさそう.', ex: '{雨|あめ}が{降|ふ}り[[そうだ]]。', tr: 'Yağmur yağacak gibi.' },
      { g: '普通形 + そうだ (duyum)', meaning: '“…mış (duydum)”, aktarılan haber.', use: 'Cümlenin düz hâli + そうだ; haber kaynağı dışarıdadır.', ex: '{明日|あした}は{雨|あめ}が{降|ふ}る[[そうだ]]。', tr: 'Yarın yağmur yağacakmış.' },
      { g: '〜ば 〜ほど', meaning: '“Ne kadar …se o kadar …”.', use: 'Aynı fiil/sıfat ば-hâli + sözlük hâli + ほど.', ex: '{練習|れんしゅう}[[すればするほど]]{上手|じょうず}になる。', tr: 'Ne kadar çalışırsan o kadar ustalaşırsın.' },
      { g: 'V-る ことにする / ことにしている', meaning: 'Kendi kararım / kendime kural edindim.', use: 'Fiil sözlük/ない hâli + ことにする; sürekli kural için ことにしている.', ex: '{毎朝|まいあさ}{走|はし}る[[ことにしている]]。', tr: 'Her sabah koşmayı kural edindim.' },
    ],
  },
  {
    title: '1 · Zaman ve an',
    items: [
      { g: 'V-た + ところ', meaning: '“Az önce …dı”, eylem yeni bitti.', use: 'Fiil た-hâli + ところだ; る ところ = üzere, ている ところ = tam yaparken.', ex: '{今|いま}、{帰|かえ}った[[ところ]]です。', tr: 'Şimdi eve geldim.' },
      { g: 'V-た + とたん(に)', meaning: '“…r …maz”, beklenmedik bir şey oldu.', use: 'Fiil た-hâli + とたん; sonuç irade dışıdır, emir/istek gelmez.', ex: '{立|た}った[[とたん]]、{倒|たお}れた。', tr: 'Kalkar kalkmaz yığıldı.' },
      { g: 'V-ている / V-る + うちに', meaning: '“…iken (fırsat kaçmadan)”, “…derken farkına varmadan”.', use: 'Fiil sözlük/ている/ない hâli + うちに; durum bitmeden yapılır.', ex: '{若|わか}い[[うちに]]{留学|りゅうがく}したい。', tr: 'Gençken yurtdışında okumak istiyorum.' },
    ],
  },
  {
    title: '2 · ばかり ailesi',
    items: [
      { g: 'V-た + ばかり', meaning: '“Daha yeni …dı”, konuşanın hissine göre çok yakın.', use: 'Fiil た-hâli + ばかりだ; gün/ay da olabilir, öznel.', ex: '{日本|にほん}に{来|き}た[[ばかり]]です。', tr: 'Japonya’ya daha yeni geldim.' },
      { g: 'V-て + ばかりいる', meaning: '“Hep / sürekli …yor”, eleştiri tonu.', use: 'Fiil て-hâli + ばかりいる.', ex: '{弟|おとうと}は{寝|ね}て[[ばかりいる]]。', tr: 'Kardeşim sürekli uyuyor.' },
      { g: 'N / V + ばかりでなく', meaning: '“Sadece … değil, … da”.', use: 'İsim/düz fiil + ばかりでなく; arkadan genelde も gelir.', ex: '{英語|えいご}[[ばかりでなく]]、{中国語|ちゅうごくご}も{話|はな}せる。', tr: 'Sadece İngilizce değil Çince de konuşabiliyor.' },
    ],
  },
  {
    title: '3 · Olasılık ve kesinlik',
    items: [
      { g: '〜はずだ', meaning: '“…olması gerekir”, mantıklı çıkarım.', use: 'Düz hâl (な-sıfat/isim + の/な) + はずだ; gerekçeye dayanır.', ex: '{鍵|かぎ}はかばんにある[[はずだ]]。', tr: 'Anahtar çantada olmalı.' },
      { g: '〜はずがない', meaning: '“…olamaz”, imkânsız.', use: 'Düz hâl + はずがない.', ex: '{彼|かれ}が{来|く}る[[はずがない]]。', tr: 'Onun gelmesi imkânsız.' },
      { g: '〜わけだ', meaning: '“Yani … demek ki / o yüzden”.', use: 'Düz hâl + わけだ; bilgiden sonuç/açıklama çıkarırken.', ex: '{道理|どうり}で{上手|じょうず}な[[わけだ]]。', tr: 'Ha, o yüzden bu kadar iyi.' },
      { g: '〜わけではない', meaning: '“… demek değil”, kısmi ret.', use: 'Düz hâl + わけではない; tam ret değil, yumuşak.', ex: '{嫌|きら}いな[[わけではない]]。', tr: 'Sevmiyorum değil aslında.' },
      { g: '〜わけにはいかない', meaning: '“(Koşullar gereği) yapamam”.', use: 'Fiil sözlük hâli + わけにはいかない.', ex: '{明日|あした}は{休|やす}む[[わけにはいかない]]。', tr: 'Yarın izin yapamam.' },
    ],
  },
  {
    title: '4 · Görünüş: よう / らしい / っぽい',
    items: [
      { g: '〜ようだ / みたいだ', meaning: '“…gibi görünüyor”, kendi gözlemin veya benzetme.', use: 'Düz hâl (な-sıfat+な, isim+の) + ようだ; konuşmada みたいだ.', ex: '{誰|だれ}もいない[[ようだ]]。', tr: 'Kimse yok gibi.' },
      { g: '〜らしい', meaning: '“Duyduğuma göre …”, dışarıdan gelen bilgi.', use: 'Düz hâl + らしい.', ex: '{明日|あした}は{雪|ゆき}[[らしい]]。', tr: 'Yarın kar yağacakmış.' },
      { g: 'N + らしい', meaning: '“Tam bir N’e yakışır”, tipik özellik.', use: 'İsim + らしい; arkasından isim gelebilir.', ex: '{男|おとこ}[[らしい]]{人|ひと}だ。', tr: 'Erkekçe (tam erkek gibi) biri.' },
      { g: '〜っぽい', meaning: '“…ımsı, …a benzer, …e yatkın”.', use: 'Fiil ます kökü / isim + っぽい.', ex: '{彼|かれ}は{忘|わす}れ[[っぽい]]。', tr: 'O unutkan biri.' },
      { g: '〜がち', meaning: '“…maya meyilli”, olumsuz eğilim.', use: 'Fiil ます kökü / isim + がち; hep olumsuz anlamda.', ex: '{冬|ふゆ}は{風邪|かぜ}を{引|ひ}き[[がち]]だ。', tr: 'Kışın sık sık üşütürüm.' },
    ],
  },
  {
    title: '5 · Amaç ve değişim',
    items: [
      { g: 'V-る / V-ない + ように (amaç)', meaning: '“…sın / …mesin diye”, iradesiz fiille amaç.', use: 'Fiilin sözlük/ない hâli + ように; iradeli fiilde ために kullanılır.', ex: '{忘|わす}れない[[ように]]メモする。', tr: 'Unutmayayım diye not alıyorum.' },
      { g: 'V-る ようになる', meaning: '“…r hale geldi”, yetenek/alışkanlık değişimi.', use: 'Fiil sözlük/potansiyel hâli + ようになる.', ex: '{泳|およ}げる[[ようになった]]。', tr: 'Yüzebilir hale geldim.' },
      { g: 'V-る ようにする', meaning: '“…meye çaba göster”, bilinçli gayret.', use: 'Fiil sözlük/ない hâli + ようにする / ようにしている.', ex: '{毎日|まいにち}{歩|ある}く[[ようにしている]]。', tr: 'Her gün yürümeye çalışıyorum.' },
      { g: 'V-る ことになる', meaning: 'Başkası/koşullar karar verdi (…mış olduk).', use: 'Fiil sözlük/ない hâli + ことになる; iş/okul kararlarında sık.', ex: '{来月|らいげつ}{転勤|てんきん}する[[ことになった]]。', tr: 'Önümüzdeki ay tayinim çıktı.' },
    ],
  },
  {
    title: '6 · Koşul ve zıtlık',
    items: [
      { g: '〜ても', meaning: '“…sa bile”.', use: 'Fiil て-hâli + も; たとえ ile güçlenir.', ex: '{雨|あめ}が{降|ふ}っ[[ても]]{行|い}く。', tr: 'Yağmur yağsa da giderim.' },
      { g: '〜たとしても', meaning: '“Diyelim ki …sa bile”, varsayım.', use: 'Düz fiil た-hâli + としても.', ex: '{失敗|しっぱい}した[[としても]]、{後悔|こうかい}しない。', tr: 'Başarısız olsam bile pişman olmam.' },
      { g: '〜のに', meaning: '“…dığı halde”, hayal kırıklığı/şaşkınlık.', use: 'Düz hâl (な-sıfat/isim + なのに) + のに; sonuç emir/istek olamaz.', ex: '{約束|やくそく}した[[のに]]{来|こ}なかった。', tr: 'Söz verdiği halde gelmedi.' },
      { g: '〜さえ〜ば', meaning: '“Sadece … olsa yeter”.', use: 'İsim + さえ + ば-hâli; fiilde ます kökü + さえ + すれば.', ex: '{時間|じかん}[[さえあれば]]、できる。', tr: 'Sadece zaman olsa yapabilirim.' },
    ],
  },
  {
    title: '7 · Edilgen / ettirgen / keigo',
    items: [
      { g: 'Edilgen 〜られる (迷惑の受身)', meaning: '“Başıma … geldi”, zarar görme.', use: 'Fiil edilgen hâli (られる); zarar gören özne は, yapan に ile.', ex: '{雨|あめ}に{降|ふ}[[られた]]。', tr: 'Yağmura yakalandım.' },
      { g: 'Ettirgen 〜させてください', meaning: '“İzin verin de yapayım”.', use: 'Fiil ettirgen て-hâli + ください.', ex: '{私|わたし}に{説明|せつめい}[[させてください]]。', tr: 'Bırakın ben açıklayayım.' },
      { g: '〜させられる', meaning: '“Zorla yaptırıldım”.', use: 'Fiil ettirgen-edilgen hâli (される/わされる).', ex: '{無理|むり}に{歌|うた}[[わされた]]。', tr: 'Zorla şarkı söyletildim.' },
      { g: 'お〜になる', meaning: 'Karşıdakinin eylemini yüceltir.', use: 'お + fiil ます kökü + になる; üstün kişi özne olur.', ex: '{先生|せんせい}が[[お{帰|かえ}りになる]]。', tr: 'Öğretmen eve dönüyor (saygılı).' },
      { g: 'お〜する', meaning: 'Kendi eylemini alçakgönüllü söyler.', use: 'お + fiil ます kökü + する/します; özne konuşanın kendisidir.', ex: '{私|わたし}が{荷物|にもつ}を[[お{持|も}ちします]]。', tr: 'Eşyanızı ben taşıyayım.' },
      { g: 'いらっしゃる', meaning: 'いる/行く/来る fiillerinin yüceltme hâli.', use: 'Üstün kişinin eylemi için kullanılır.', ex: '{先生|せんせい}は{部屋|へや}に[[いらっしゃる]]。', tr: 'Öğretmen odada.' },
      { g: '参る', meaning: '行く/来る fiillerinin alçakgönüllü hâli.', use: 'Kendi eylemin için kullanılır.', ex: '{明日|あした}、{私|わたし}が[[{参|まい}ります]]。', tr: 'Yarın ben gelirim.' },
      { g: '召し上がる', meaning: '食べる/飲む fiillerinin yüceltme hâli.', use: 'Üstün kişinin yeme/içmesi için kullanılır.', ex: 'どうぞ[[{召|め}し{上|あ}がって]]ください。', tr: 'Buyurun, yiyin.' },
      { g: 'いただく', meaning: 'もらう/食べる fiillerinin alçakgönüllü hâli.', use: 'Kendi alma/yemen için kullanılır.', ex: 'ありがたく[[いただきます]]。', tr: 'Minnetle yiyeceğim.' },
      { g: 'ご覧になる', meaning: '見る fiilinin yüceltme hâli.', use: 'Üstün kişinin bakması için kullanılır.', ex: '{先生|せんせい}は{新聞|しんぶん}を[[ご{覧|らん}になる]]。', tr: 'Öğretmen gazeteye bakıyor.' },
      { g: '拝見する', meaning: '見る fiilinin alçakgönüllü hâli.', use: 'Kendi bakmanı söylerken kullanılır.', ex: '{資料|しりょう}を[[{拝見|はいけん}します]]。', tr: 'Belgeye bakıyorum.' },
      { g: 'おっしゃる', meaning: '言う fiilinin yüceltme hâli.', use: 'Üstün kişinin sözü için kullanılır.', ex: '{先生|せんせい}が[[おっしゃる]]とおりです。', tr: 'Öğretmenin dediği gibi.' },
      { g: '申す', meaning: '言う fiilinin alçakgönüllü hâli.', use: 'Kendi sözün/adın için kullanılır.', ex: '{私|わたし}は{田中|たなか}と[[{申|もう}します]]。', tr: 'Adım Tanaka.' },
    ],
  },
  {
    title: '8 · Sık çıkan ifadeler',
    items: [
      { g: '〜ことはない', meaning: '“…mana gerek yok”.', use: 'Fiil sözlük hâli + ことはない.', ex: '{心配|しんぱい}する[[ことはない]]。', tr: 'Endişelenmene gerek yok.' },
      { g: '〜ないことはない', meaning: '“…mıyor değil”, aslında yapabilirim.', use: 'Fiil ない hâli + ことはない.', ex: '{行|い}け[[ないことはない]]。', tr: 'Gidemez değilim.' },
      { g: '〜ものだ', meaning: 'Genel doğru; た ものだ = “eskiden çok …rdık”.', use: 'Fiil düz hâl + ものだ; nostalji için た-hâli + ものだ.', ex: '{子供|こども}の{頃|ころ}よく{遊|あそ}んだ[[ものだ]]。', tr: 'Çocukken çok oynardık.' },
      { g: '〜に対して', meaning: '“…a karşı / …a yönelik”.', use: 'İsim + に対して; karşıt veya yönelen kişi/şey.', ex: '{客|きゃく}[[に{対|たい}して]]{丁寧|ていねい}に{話|はな}す。', tr: 'Müşteriye karşı nazik konuşuyorum.' },
      { g: '〜について', meaning: '“…hakkında”.', use: 'İsim + について; konuyu belirtir.', ex: '{日本|にほん}[[について]]{調|しら}べる。', tr: 'Japonya hakkında araştırıyorum.' },
    ],
  },
]
