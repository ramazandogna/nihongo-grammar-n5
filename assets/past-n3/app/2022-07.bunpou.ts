import type { ExamSection } from '@/pages/past-n3/types'

/** JLPT N3, Temmuz 2022 — 言語知識（文法）・読解. */
export const BUNPOU: ExamSection[] = [
  {
    id: 'b1',
    part: '文法',
    title: '問題1 · 文法形式の判断',
    how: 'Boşluğun önündeki kelimenin biçimine ve cümlenin anlamına (sebep, karşıtlık, rica, tahmin) bak. Kalıbı biliyorsan şıklara bakmadan tahmin et.',
    groups: [
      {
        items: [
          { no: 1, q: '友達がおいしいカレー屋があると言って連れていってくれた。友達と同じものを{頼|たの}んだが、私（　）{辛|から}すぎた。', opts: ['で', 'へ', 'には', 'より'], a: 2, why: 'Kişi + には = “o kişi için/ona göre”. Arkadaşımla aynısını söyledim ama BANA fazla acıydı: 私には辛すぎた.', whyNot: ['で = yer/araç; “bana göre” anlamı vermez.', 'へ = yön (-e doğru); kişi değerlendirmesi için kullanılmaz.', '', 'より = -den daha; “benden acı” anlamsız.'] },
          { no: 2, q: 'A「（　）{絵本|えほん}、知ってる？」B「うん、知ってるよ。子供のとき、大好きだった。」', opts: ['「大きな家」と', '「大きな家」って', '「大きな家」でも', '「大きな家」なんか'], a: 1, why: '〜って + isim = “~ adlı/denen” (という’nun konuşma dili). 「大きな家」って絵本 = “Büyük Ev” adlı resimli kitap.', whyNot: ['と = ve/ile; “Büyük Ev ve resimli kitap” olur, adlandırma değil.', '', 'でも = bile/mesela; “Büyük Ev bile kitap” anlamsız.', 'なんか = gibi (küçümseyerek örnek); adını tanıtmak için değil.'] },
          { no: 3, q: '昨日見た映画は、面白いと聞いていたのに（　）面白くなかった。', opts: ['やっと', 'すっかり', 'せっかく', 'ちっとも'], a: 3, why: 'ちっとも + olumsuz = hiç ~ değil. Eğlenceli denmişti ama hiç eğlenceli değildi.', whyNot: ['やっと = nihayet; olumsuzla kullanılmaz, anlam uymaz.', 'すっかり = tamamen (bir durum değişimi); 面白くなかった ile uymaz.', 'せっかく = zahmet edip/fırsat varken; zarf olarak olumsuz sıfatı nitelemez.', ''] },
          { no: 4, q: '近所のパン屋は、パンの種類が多い。一年中売っているパン（　）季節ごとに{発売|はつばい}されるパンもある。', opts: ['のほかに', 'のことで', 'に比べて', 'について'], a: 0, why: '〜のほかに = ~nın dışında/yanında. Yıl boyu satılan ekmeklerin yanında mevsimlik ekmekler de var. も ile ekleme yapıldığı belli.', whyNot: ['', 'のことで = ~ konusunda (sorun/ilgi); ekleme anlamı yok.', 'に比べて = ~e kıyasla; ardından karşılaştırma (daha çok/az) gelmeli.', 'について = ~ hakkında; “hakkında ekmek de var” anlamsız.'] },
          { no: 5, q: '夫は、プロのサッカー{選手|せんしゅ}として活動する（　）{大学院|だいがくいん}でスポーツ科学を学んでいる。', opts: ['点で', '一方で', 'としたら', 'のだから'], a: 1, why: '〜一方で = bir yandan ~ (öbür yandan). Kocam bir yandan profesyonel futbolcu, öbür yandan yüksek lisansta spor bilimi okuyor.', whyNot: ['点で = ~ bakımından; iki faaliyeti yan yana koymaz.', '', 'としたら = ~ olduğunu varsayarsak; gerçek durum anlatılıyor.', 'のだから = madem ~; sebep-sonuç yok.'] },
          { no: 6, q: 'もうすぐ夏だ。（　）エアコンが問題なく動くかどうか、{確認|かくにん}しておこうと思う。', opts: ['暑くなるまで', '暑くなる前に', '暑くするまで', '暑くする前に'], a: 1, why: '〜前に = ~den önce. Hava ısınmadan önce kliması kontrol edeyim. Hava kendiliğinden ısınır → なる (değişim), する değil.', whyNot: ['まで = ~e kadar (süre boyunca); bir kerelik kontrol için 前に gerekir.', '', '暑くする = (birisi) ısıtmak; hava kendiliğinden ısınır. Üstelik まで uymaz.', '暑くする = (kasıtlı) ısıtmak; hava için なる kullanılır.'] },
          { no: 7, q: '新しいパソコンを買って1か月（　）使っていないのに、{壊|こわ}れてしまった。', opts: ['ごろしか', 'ごろだけ', 'ぐらいしか', 'ぐらいだけ'], a: 2, why: 'Süre + ぐらい (yaklaşık), olumsuzla しか = “sadece”. 1 ay kadar ancak kullandım ama bozuldu: 1か月ぐらいしか使っていない.', whyNot: ['ごろ zaman NOKTASI içindir (3時ごろ); süre için ぐらい.', 'ごろ yanlış; だけ da olumsuz fiille “sadece” vermez.', '', 'だけ olumlu fiille kullanılır (1か月だけ使った); 使っていない ile しか gerekir.'] },
          { no: 8, q: '（{薬局|やっきょく}で）店員「この薬を1日3回、食事の後に飲んでください。飲むと{眠|ねむ}く（　）、飲んだ後、車の運転などはしないでください。」', opts: ['なればいいので', 'なったばかりなので', 'なることがあるので', 'なってはいけないので'], a: 2, why: '〜ことがある = bazen ~ olur. İlaç bazen uyku yapabildiği için araba kullanmayın → 眠くなることがあるので.', whyNot: ['なればいいので = uykun gelse iyi olur diye; anlamsız.', 'なったばかり = yeni uykum geldi; henüz içilmedi bile.', '', 'なってはいけない = uykun gelmemeli; uyku kişinin elinde değil, uyarının sebebi olmaz.'] },
          { no: 9, q: '（インタビューで）選手「{優勝|ゆうしょう}できたのは皆さんの{応援|おうえん}の（　）。ありがとうございました。」', opts: ['はずです', 'ようです', 'ことです', 'おかげです'], a: 3, why: '〜のおかげです = ~ sayesindedir (olumlu sonuç + minnet). Şampiyon olabildiysek sizin desteğiniz sayesinde.', whyNot: ['はずです = olması gerekir (beklenti); teşekkür bağlamına uymaz.', 'ようです = gibi görünüyor; kendi başarısını tahmin etmez.', 'ことです = ~ şeydir; anlam vermez.', ''] },
          { no: 10, q: '（電話で）田中「はい、{営業課|えいぎょうか}の田中です。」{石山|いしやま}「{会計課|かいけいか}の石山ですが、今ちょっとよろしいですか。」田中「すみません。これから会議なんです。」石山「わかりました。では、またあとで（　）。」', opts: ['かけ直します', 'かけ出します', 'かけています', 'かけておきます'], a: 0, why: 'Vます + 直す = yeniden yapmak. 電話をかけ直す = tekrar aramak. “Peki, sonra tekrar ararım.”', whyNot: ['', 'かけ出す = koşmaya başlamak (駆け出す); telefonla ilgisi yok.', 'かけています = şu an arıyorum; zaten konuşuyor, “sonra” ile çelişir.', 'かけておきます = önceden arayıp hazırlayayım; anlam uymaz.'] },
          { no: 11, q: '（{玄関|げんかん}で）妻「あれ、出かけるの？散歩？」夫「うん」妻「じゃあ、帰りにスーパーで卵を（　）？」夫「わかった。」', opts: ['買っていってもらわない', '買っていってくれない', '買ってきてもらわない', '買ってきてくれない'], a: 3, why: 'Dönüşte alıp EVE getirmesi isteniyor → 〜てくる; rica = 〜てくれない？ → 買ってきてくれない？ = alıp gelir misin?', whyNot: ['〜ていく = alıp (bir yere) götürmek; yumurta eve gelmeli. もらわない ile de rica olmaz.', '〜ていく yön yanlış: eve getirmek için てくる.', 'もらわない？ = (ben) almayayım mı? — doğrudan rica kalıbı değil, garip.', ''] },
          { no: 12, q: '{村山|むらやま}「中野さん、3月で会社を{辞|や}めるって本当ですか。」中野「はい、私、4月から（　）。」', opts: ['留学することにしたんです', '留学することにしそうです', '留学したことがあるんです', '留学したことがありそうです'], a: 0, why: '〜ことにした = (kendi) karar verdim. 〜んです açıklama. “Evet, nisandan itibaren yurt dışında okumaya karar verdim.”', whyNot: ['', 'ことにしそう = karar verecek gibi; kendi kararını tahminle söylemez.', 'したことがある = deneyimim var; gelecek (4月から) ile çelişir.', 'ありそう = varmış gibi; hem zaman hem kişi uymaz.'] },
          { no: 13, q: '（銀行のホームページで）キャッシュカードの{暗証番号|あんしょうばんごう}は決して{他人|たにん}に（　）。', opts: ['知ってはいけません', '知らせにくいです', '知られないようにしてください', '知らないほうがいいでしょう'], a: 2, why: '他人に + edilgen: başkaları tarafından bilinmesin. 〜ないようにしてください = ~mamaya dikkat edin. Şifreyi kesinlikle başkasına bildirmeyin.', whyNot: ['知ってはいけません = (sen) bilmemelisin; 他人に ile bağlanmaz, kişi kendi şifresini bilir.', '知らせにくい = bildirmesi zor; 決して (kesinlikle) ile uyarı olmaz.', '', '知らないほうがいい = bilmesen iyi olur; anlamsız.'] },
        ],
      },
    ],
  },
  {
    id: 'b2',
    part: '文法',
    title: '問題2 · 文の組み立て（★）',
    how: 'Parçaları sıraya diz, ★’a gelen parçayı seç. Önce kesin bağlanan ikiliyi bul (〜ほど〜はいない, 〜を中心に, 〜たらどう).',
    groups: [
      {
        items: [
          { no: 14, q: '私は、{森|もり}先生の授業を受けてから数学が好きになった。＿＿ ★ ＿＿ ＿＿ いないと思う。', opts: ['先生は', '先生ほど', 'あの', 'わかりやすく教えてくれる'], a: 1, why: 'Sıra: [あの][先生ほど][わかりやすく教えてくれる][先生は]いない — o hoca kadar anlaşılır öğreten hoca yok. 〜ほど〜はいない = en üst derece. ★ = 先生ほど.', whyNot: ['先生は: son sırada, いない’dan hemen önce (〜は いない).', '', 'あの: ilk sırada; 先生ほど’yu niteler.', 'わかりやすく教えてくれる: üçüncü sırada, 先生は’yi niteler.'] },
          { no: 15, q: '「今日は、コーラを使った{鶏肉|とりにく}の{煮物|にもの}を紹介します。鶏肉は ＿＿ ＿＿ ★ ＿＿ 知っていますか。」', opts: ['{煮|に}ることで', '{柔|やわ}らかく', 'コーラで', 'なるのを'], a: 1, why: 'Sıra: [コーラで][煮ることで][柔らかく][なるのを]知っていますか — kolayla haşlayınca yumuşadığını biliyor musunuz? い-sıfat 〜く + なる. ★ = 柔らかく.', whyNot: ['煮ることで: ikinci sırada; コーラで’dan sonra (kolayla haşlayarak).', '', 'コーラで: ilk sırada; 煮る’nın aracı.', 'なるのを: son sırada, 知っていますか’ın nesnesi.'] },
          { no: 16, q: '{山下|やました}「今度、{北森町|きたもりちょう}に行くんだけど、北森町のレストランでどこかいいところ、知ってる？」{南|みなみ}「私はあまり知らないんだけど、田中さん ＿＿ ＿＿ ★ ＿＿ どう？」', opts: ['が', '聞いてみたら', 'から', '北森町に住んでいる'], a: 2, why: 'Sıra: 田中さん[が][北森町に住んでいる][から][聞いてみたら]どう？ — Tanaka Kitamori’de oturduğu için ona sorsana? 〜たらどう = öneri, en sonda. ★ = から.', whyNot: ['が: ilk sırada, 田中さん’ın özne eki.', '聞いてみたら: son sırada, どう ile birleşir (〜たらどう).', '', '北森町に住んでいる: ikinci sırada; から’nın sebebi.'] },
          { no: 17, q: '林「タンさん、夏休みに国へ帰りますか。」タン「いいえ、今年は帰りません。日本で ＿＿ ＿＿ ★ ＿＿ なので楽しみです。」', opts: ['今年が', '{過|す}ごすのは', '初めて', '夏休みを'], a: 0, why: 'Sıra: 日本で[夏休みを][過ごすのは][今年が][初めて]なので — yaz tatilini Japonya’da geçirmek bu yıl ilk defa. ★ = 今年が.', whyNot: ['', '過ごすのは: ikinci sırada; 夏休みを過ごす + のは (konu).', '初めて: son sırada, なので ile birleşir (初めてなので).', '夏休みを: ilk sırada; 過ごす’nın nesnesi.'] },
          { no: 18, q: 'さくら大学の周りには、レストランや{喫茶店|きっさてん}などの ＿＿ ＿＿ ★ ＿＿ ある。', opts: ['中心に', '{飲食店|いんしょくてん}を', 'いろいろな店が', '本屋や{美容院|びよういん}など'], a: 3, why: 'Sıra: 〜などの[飲食店を][中心に][本屋や美容院など][いろいろな店が]ある — yeme-içme yerleri başta olmak üzere kitapçı, kuaför gibi çeşitli dükkânlar var. 〜を中心に = ~ ağırlıklı. ★ = 本屋や美容院など.', whyNot: ['中心に: ikinci sırada (飲食店を中心に).', '飲食店を: ilk sırada; 〜などの’nun nitelediği isim.', 'いろいろな店が: son sırada, ある’nın öznesi.', ''] },
        ],
      },
    ],
  },
  {
    id: 'b3',
    part: '文法',
    title: '問題3 · 文章の文法',
    how: 'Metindeki boşluklar. Önceki ve sonraki cümleyle ilişkiye bak: zaman (先月 → geçmiş), karşıtlık (でも), gönderme (そこ = önce geçen yer), niyet (つもり).',
    groups: [
      {
        title: '工場見学（コルホネン　アーロン）',
        passage: [
          { jp: '日本に来る前に、日本には無料で工場見学ができるところがあると聞いて、面白そうだと思いました。日本に行ったら絶対に行こうと思っていたのですが、先月ついに行くことができました。', tr: 'Japonya’ya gelmeden önce Japonya’da ücretsiz fabrika gezisi yapılabilen yerler olduğunu duydum, ilginç geldi. Gidince mutlaka gideyim diye düşünüyordum; geçen ay nihayet gidebildim.' },
          { jp: '[19] のはアイスクリームの会社の工場です。工場では、{機械|きかい}を使って、{材料|ざいりょう}を{混|ま}ぜたり{型|かた}に入れたり{凍|こお}らせたりしていました。工場の人の説明は{丁寧|ていねい}で、機械や{商品|しょうひん}の説明が書かれた{資料|しりょう}もくれたので、よくわかりました。できたばかりのアイスも食べさせてくれました。工場見学は本当に楽しかったです。[20]、どうして無料で見学をさせてくれるのかわかりませんでした。', tr: 'Gezdiğim yer bir dondurma şirketinin fabrikasıydı. Fabrikada makinelerle malzemeleri karıştırıyor, kalıba koyuyor, donduruyorlardı. Çalışanların anlatımı özenliydi; makine ve ürünlerin açıklandığı belgeler de verdiler, iyi anladım. Yeni yapılmış dondurmadan da yedirdiler. Gezi gerçekten keyifliydi. Ama neden ücretsiz gezdirdiklerini anlamadım.' },
          { jp: '調べてみたら、工場見学は、会社側にもいいことがあるとわかりました。ある新聞の{調査|ちょうさ}によると、工場見学をした人の大部分が、[21] で作られている商品を好きになり、会社に対するイメージもよくなったそうです。実際に、私も工場見学をした会社の{印象|いんしょう}が前よりよくなりました。', tr: 'Araştırınca fabrika gezisinin şirkete de faydası olduğunu öğrendim. Bir gazete anketine göre gezenlerin çoğu orada yapılan ürünleri sevmiş, şirket hakkındaki izlenimleri de iyileşmiş. Gerçekten benim de gezdiğim şirket hakkındaki izlenimim öncekinden iyi oldu.' },
          { jp: '日本には、他にも同じような工場見学ができるところがたくさんあるそうです。今、次に見学に行く工場を探しています。日本にいる間にいろいろな工場に見学に [22]。', tr: 'Japonya’da benzer gezi yapılabilen başka pek çok yer varmış. Şimdi bir sonraki gideceğim fabrikayı arıyorum. Japonya’dayken çeşitli fabrikaları gezmeye gitmeyi düşünüyorum.' },
        ],
        items: [
          { no: 19, q: '[19]', opts: ['見学する', '見学した', '見学している', '見学してある'], a: 1, why: 'Gezi geçen ay yapıldı (先月ついに行くことができました) → geçmiş zaman: 見学したのは = gezdiğim yer.', whyNot: ['見学する = gezeceğim (gelecek/genel); olay geçmişte.', '', '見学している = geziyorum (şu an); gezi bitti.', '〜てある geçişli fiilin bıraktığı durumdur (書いてある); 見学してある doğal değil.'] },
          { no: 20, q: '[20]', opts: ['でも', 'また', 'すると', 'たとえば'], a: 0, why: 'Önce: gezi çok keyifliydi (olumlu). Sonra: ama neden ücretsiz olduğunu anlamadım → karşıtlık = でも.', whyNot: ['', 'また = ayrıca; ekleme, karşıtlık değil.', 'すると = bunun üzerine; ardışık sonuç yok.', 'たとえば = örneğin; arkasından örnek gelmiyor.'] },
          { no: 21, q: '[21]', opts: ['これ', 'それ', 'ここ', 'そこ'], a: 3, why: 'Daha önce geçen yeri (gezilen fabrika) gösteren yer zamiri: そこで作られている商品 = orada üretilen ürünler. で yer bildirdiği için “yer” sözcüğü gerekir.', whyNot: ['これ = bu (şey); で ile yer olmaz, metinde yakın bir nesne de yok.', 'それ = o (şey); yer değil, şey gösterir.', 'ここ = burası; yazar şu an fabrikada değil, metinde önce geçen yer için そ-serisi kullanılır.', ''] },
          { no: 22, q: '[22]', opts: ['行ってみてほしいです', '行ってみたがっています', '行ってみるつもりです', '行ってみるといいです'], a: 2, why: 'Yazar kendi planını anlatıyor (şimdi sıradaki fabrikayı arıyorum) → niyet: 行ってみるつもりです.', whyNot: ['〜てほしい = başkasının yapmasını istemek; kendisi gidecek.', '〜たがる = üçüncü kişinin isteği; kendinden söz ederken kullanılmaz.', '', '〜といい = (başkasına) ~ yapsan iyi olur, tavsiye; kendi planı değil.'] },
        ],
      },
    ],
  },
  {
    id: 'r4',
    part: '読解',
    title: '問題4 · 内容理解（短文）',
    how: 'Kısa metin, tek soru. Önce soruyu oku. E-posta ve notlarda “〜てください / お〜ください” cümleleri istenen şeydir; düşünce yazılarında son cümle cevaptır.',
    groups: [
      {
        title: '(1) 目標を紙に書く',
        passage: [
          { jp: '日本語学校の新学期が始まったとき、クラス全員がそれぞれ、学期の{目標|もくひょう}を紙に書いて教室にはっておくことになった。私は漢字を500字覚えることにしたが、やってみると大変だった。', tr: 'Dil okulunda yeni dönem başlarken sınıftaki herkes dönem hedefini kâğıda yazıp sınıfa asacaktı. Ben 500 kanji ezberlemeye karar verdim ama denediğimde zordu.' },
          { jp: 'でも、[[教室に入ると、自分で書いた目標が目に入るし、クラスのみんなも知っているから、簡単にはやめられない]]。そのおかげで、学期末には目標の500字を覚えることができた。', tr: 'Ama sınıfa girince kendi yazdığım hedef gözüme çarpıyor, sınıftaki herkes de biliyor; kolayca bırakamıyorum. Bu sayede dönem sonunda 500 kanjiyi ezberleyebildim.' },
          { jp: '目標を心の中で決めるだけではなく、紙に書いて教室にはったのがよかったのだ。', tr: 'Hedefi sadece içimden belirlemek değil, kâğıda yazıp sınıfa asmak iyi olmuştu.' },
        ],
        items: [
          { no: 23, q: '「私」はどうして目標の500字を覚えることができたと考えているか。', opts: ['「私」にとって簡単な目標だったから', 'クラス全員で話し合って、同じ目標に決めたから', '簡単にあきらめないようにしようと、心の中で決めていたから', '決めた目標が、自分にもほかの人にも見えるようにしてあったから'], a: 3, why: 'そのおかげで’dan önceki cümle: hedef gözüne çarpıyor, herkes de biliyor → bırakamıyor. Yani hedef hem kendine hem başkalarına görünür halde asılıydı → 4.', whyNot: ['Metin: “denediğimde zordu” (大変だった); kolay değildi.', 'Herkes kendi hedefini ayrı ayrı yazdı (それぞれ); ortak hedef yok.', 'Metin tersini söylüyor: sadece içinden karar vermek değil, kâğıda yazmak işe yaradı.', ''] },
        ],
      },
      {
        title: '(2) 旅行会社からのメール',
        passage: [
          { jp: 'これはある旅行会社が客の{水川|みずかわ}さんに書いたメールである。', tr: 'Bu, bir seyahat şirketinin müşterisi Mizukawa’ya yazdığı e-postadır.' },
          { jp: '水川真理様　「京都の旅2{泊|はく}3日」へのお申し込み、ありがとうございました。[[下のご予約内容を確認していただき、ご出発日の1週間前までに旅行代金をお{振|ふ}り{込|こ}みください。]]', tr: 'Sayın Mari Mizukawa, “Kyoto gezisi 2 gece 3 gün” başvurunuz için teşekkürler. Aşağıdaki rezervasyon bilgilerini kontrol edip seyahat ücretini kalkıştan 1 hafta öncesine kadar havale ediniz.' },
          { jp: 'なお、ご出発日の20日前以降のお取り消しには、キャンセル料が発生します（20日前〜8日前まで20%、7日前〜前日まで30%、当日100%）。ご質問などございましたら、ご連絡ください。', tr: 'Ayrıca kalkıştan 20 gün öncesinden sonraki iptallerde iptal ücreti doğar (20–8 gün önce %20, 7 gün önce–önceki gün %30, aynı gün %100). Sorunuz olursa bize ulaşın.' },
          { jp: '＜ご予約内容＞ツアー名：京都の旅2泊3日　出発日：2月13日　代金合計86000円（{税込|ぜいこみ}）　振り込み先：あおば銀行西島支店　普通　1234567　石野旅行　／　石野旅行　予約課　{岩坂|いわさか}　電話：051-960-7451　FAX：051-960-7452', tr: '<Rezervasyon> Tur: Kyoto 2 gece 3 gün · Kalkış: 13 Şubat · Toplam 86.000 yen (vergi dahil) · Hesap: Aoba Bankası Nishijima şubesi, 1234567, Ishino Seyahat / Rezervasyon bölümü Iwasaka, tel/faks.' },
        ],
        items: [
          { no: 24, q: '旅行会社がこのメールで最も言いたい事は何か。', opts: ['旅行の予約内容を確認したら、連絡してください', '旅行代金を出発日の1週間前までに振り込んでください', '旅行のキャンセル料を1週間以内に支払ってください', '旅行について何かわからないことがあれば質問をしてください'], a: 1, why: 'Ana istek ilk paragrafta: bilgileri kontrol edip ücreti kalkıştan 1 hafta önceye kadar havale edin → 2. なお ile başlayan kısım ek bilgidir.', whyNot: ['Kontrol ettikten sonra “haber verin” denmiyor; kontrol edip ödeme yapın deniyor.', '', 'İptal ücreti sadece iptal edilirse doğar; ödenmesi istenmiyor.', 'Soru sorma metinde var ama son nezaket cümlesi; asıl istek ödeme.'] },
        ],
      },
      {
        title: '(3) 郵便局の意外なサービス',
        passage: [
          { jp: '郵便局と聞くと、まず思いつくのは手紙や荷物の{配達|はいたつ}だろう。だが、こんな{意外|いがい}なサービスがあることを知っているだろうか。', tr: 'Postane deyince önce mektup ve paket dağıtımı akla gelir. Ama böyle beklenmedik bir hizmet olduğunu biliyor musunuz?' },
          { jp: '[[一人暮らしをしているお年寄りとその家族の安心のため、郵便局員がお年寄りの家を{訪問|ほうもん}する。そして、そのときのお年寄りの様子をEメールで家族に教えてくれるのだ。]]', tr: 'Yalnız yaşayan yaşlılar ve aileleri içi rahat olsun diye postane çalışanı yaşlının evini ziyaret ediyor; o anki durumunu e-postayla aileye bildiriyor.' },
          { jp: '親になかなか会いに行けない人には、うれしいサービスだ。', tr: 'Anne-babasını görmeye kolay gidemeyenler için sevindirici bir hizmet.' },
        ],
        items: [
          { no: 25, q: '意外なサービスとあるが一人暮らしのお年寄りとその家族に対するどのようなサービスか。', opts: ['家族の指定した時間に、お年寄りに荷物を配達する', 'お年寄りを訪問し、その様子を家族にEメールで連絡する', '家族からのEメールを郵便局員が受け取り、印刷してお年寄りに渡す', 'ふだんなかなか会えない家族のところに、お年寄りを連れて行く'], a: 1, why: 'Metin: görevli yaşlının evini ziyaret eder, durumunu aileye e-postayla bildirir → 2.', whyNot: ['Paket dağıtımı “ilk akla gelen” sıradan hizmet; beklenmedik olan bu değil.', '', 'E-posta aileye gönderiliyor; aileden gelen e-postayı yazdırma yok.', 'Yaşlıyı bir yere götürme yok; görevli yaşlıya gidiyor.'] },
        ],
      },
      {
        title: '(4) ナムさんへのメモ',
        passage: [
          { jp: 'ナムさん　来週の「会議の文法研究会」ですが、申し込みが予想より増えています。参加者は60名ぐらいになりそうですから、[[資料をあと20部お願いします]]。', tr: 'Nam, gelecek haftaki “Toplantı dilbilgisi çalışma grubu”na başvurular beklenenden fazla. Katılımcı 60 civarı olacak gibi; belgeleri 20 kopya daha hazırlar mısın?' },
          { jp: 'それから、今日、大学の事務所で、教室の予約を304から201に変えてもらいました。研究会の会員にメールでお知らせしておきますが、[[当日も304のドアに、教室が変わったことを知らせる紙をはったほうがいいと思うので、作っておいてください]]。', tr: 'Ayrıca bugün üniversite ofisinde sınıf rezervasyonunu 304’ten 201’e değiştirttim. Üyelere e-postayla ben bildireceğim; ama o gün de 304’ün kapısına sınıfın değiştiğini bildiren bir kâğıt asmak iyi olur, hazırlar mısın?' },
        ],
        items: [
          { no: 26, q: 'ナムさんがこのメモで頼まれていることは何か。', opts: ['資料を60部準備することと、教室が変わったことを全員にメールで知らせること', '準備する資料を20部増やすことと、304のドアにはる紙を作っておくこと', '教室の予約を304から201に変えることと、304のドアに紙をはること', '教室が変わったことを全員にメールで知らせることと、304のドアにはる紙を作っておくこと'], a: 1, why: 'İki istek: “belgeleri 20 kopya daha” + “304 kapısına asılacak kâğıdı hazırla” → 2.', whyNot: ['60 kişi katılımcı sayısı; istenen 20 kopya ek. E-postayı da notu yazan gönderecek.', '', 'Rezervasyon zaten değiştirildi (変えてもらいました).', 'E-postayı notu yazan kişi gönderecek (お知らせしておきます), Nam değil.'] },
        ],
      },
    ],
  },
  {
    id: 'r5',
    part: '読解',
    title: '問題5 · 内容理解（中文）',
    how: 'Orta metin, 3 soru. Numaralı altı çizili ifadenin hemen öncesi/sonrası cevaptır; son soru (yazarın görüşü) metnin son paragrafındadır.',
    groups: [
      {
        title: '(1) 初めての{水筒|すいとう}',
        passage: [
          { jp: '今年の夏、初めて水筒を買った。今まで、飲み物はペットボトルを買っていたが、一ヶ月に五千円もかかっていたのだ。', tr: 'Bu yaz ilk kez matara (termos) aldım. Şimdiye kadar içecekleri pet şişe olarak alıyordum ama ayda 5000 yen tutuyordu.' },
          { jp: '[[買ったのは、コップが付いていない、直接口をつけて飲む水筒で、飲み物の温度が長時間変わらない物だ]]。コップが付いている水筒もあったが、毎回コップに入れるのはめんどくさいと思ったので、①この水筒にした。', tr: 'Aldığım, bardağı olmayan, doğrudan ağızdan içilen ve içeceğin sıcaklığını uzun süre koruyan bir termos. Bardaklısı da vardı ama her seferinde bardağa dökmek zahmetli geldi; ① bu termosu seçtim.' },
          { jp: '夏は一日中冷たいものが飲めたので良かったのだが、冬になって熱い飲み物を入れたら、②困ったことが起きた。[[熱すぎて、直接は飲めなかったのだ]]。', tr: 'Yazın bütün gün soğuk içecek içebildiğim için iyiydi; ama kışın sıcak içecek koyunca ② bir sorun çıktı: çok sıcak olduğundan doğrudan içemedim.' },
          { jp: '最初は1本あれば十分だと思っていたが、[[結局、コップ付きの水筒も買った]]。コップがあれば冷ますことができる。どちらの水筒もそれほど高くはなかったが、③最初に考えていたよりはお金がかかってしまった。', tr: 'Başta bir tane yeter sanıyordum ama sonunda bardaklı bir termos da aldım. Bardak olunca soğutabiliyorum. İkisi de pek pahalı değildi ama ③ başta düşündüğümden fazla para harcadım.' },
          { jp: 'でも、季節によって違う水筒を使うのも楽しいし、ペットボトルも買わなくなったのでこれでよかったと思っている。', tr: 'Ama mevsime göre farklı termos kullanmak da keyifli; pet şişe de almaz oldum, iyi ki böyle olmuş diyorum.' },
        ],
        items: [
          { no: 27, q: '①この水筒とあるが、どのような水筒か。', opts: ['飲み物温度が変わりにくい、直接口をつけて飲む水筒', '飲み物の温度が変わりにくい、コップが付いている水筒', '熱い飲み物を冷ましやすい、直接口をつけて飲む水筒', '熱い飲み物を冷ましやすい、コップがついている水筒'], a: 0, why: 'Önceki cümle: bardaksız, ağızdan içilen, sıcaklığı uzun süre değişmeyen termos → 1.', whyNot: ['', 'Bardaklıyı “zahmetli” bulup almadı (ilk seferde).', 'Bu termos sıcağı soğutmaya uygun değil; tam tersine sıcaklığı koruyor, o yüzden içemedi.', 'Soğutmak için bardaklıyı SONRA, kışın aldı; ① ilk termos.'] },
          { no: 28, q: '②困ったことあるが、どのようなことか。', opts: ['熱い飲み物を外で飲む機会が少なくなったこと', '熱い飲み物を入れたら、水筒が壊れてしまったこと', '熱い飲み物が水筒から直接飲めなかったこと', '熱い飲み物がすぐに冷めてしまったこと'], a: 2, why: 'Hemen sonraki cümle: 熱すぎて、直接は飲めなかった → 3.', whyNot: ['Dışarıda içme fırsatının azalmasından söz yok.', 'Termos bozulmadı.', '', 'Tam tersi: sıcaklık korunuyor, soğumuyor.'] },
          { no: 29, q: '③最初に考えていたよりはお金がかかってしまったとあるが、それはなぜか。', opts: ['ペットボトルを買うことが増えたから', 'とても高い水筒を買うことになったから', '水筒とは別にコップも買うことになったから', '水筒を2本も買うことになったから'], a: 3, why: 'Bir tane yeter sanıyordu ama bardaklı ikinci termosu da aldı → iki termos = beklenenden fazla masraf → 4.', whyNot: ['Pet şişe almayı bıraktı (買わなくなった).', 'İkisi de “o kadar pahalı değildi”.', 'Ayrı bardak almadı; bardağı OLAN bir termos aldı.', ''] },
        ],
      },
      {
        title: '(2) 町のカラス',
        passage: [
          { jp: '日本では、町の中でカラスをよく見ます。カラスという鳥は{平気|へいき}で人間に向かって飛んできたり、食べ物を取ったりするので、嫌がる人もいます。', tr: 'Japonya’da şehirde kargaları sık görürsünüz. Karga, hiç çekinmeden insanlara doğru uçup yiyecek kaptığı için ondan hoşlanmayanlar da var.' },
          { jp: '[[私の町では、毎日夕方になると、たくさんのカラスが、公園の木で寝るために集まってきます。声がうるさいし、数が非常に多いので怖さを感じることもあります。]]それで町の人たちはとても困っています。①この問題の{解決|かいけつ}方法はあるのでしょうか。', tr: 'Benim kasabamda her akşamüstü çok sayıda karga parktaki ağaçlarda uyumak için toplanıyor. Sesleri gürültülü, sayıları çok fazla; insan korkuyor bile. Bu yüzden kasaba halkı çok sıkıntıda. ① Bu sorunun bir çözümü var mı acaba?' },
          { jp: 'ある町では、{専門家|せんもんか}の協力で一つの②{実験|じっけん}に成功しました。[[安全な状態にいるときと危険を感じたときのカラスの{鳴|な}き方の違いを利用して、「いてほしくない場所」から「集まっても問題のない場所」にカラスを移動させることができた]]そうです。', tr: 'Bir kasabada uzmanların yardımıyla bir ② deney başarılı olmuş. Kargaların güvende ve tehlike hissettiklerindeki ötüş farkını kullanarak onları “istenmeyen yerden” “toplansalar da sorun olmayan yere” taşıyabilmişler.' },
          { jp: 'しかし、私の町には大きな森など、カラスが「集まっても問題のない場所」はありません。ですから、同じ方法は使えそうにありません。[[私の町に合った解決方法が見つかればいいと思います]]。', tr: 'Ama benim kasabamda büyük bir orman gibi kargaların “toplansalar da sorun olmayan yeri” yok. Bu yüzden aynı yöntem kullanılamayacak gibi. Kasabama uygun bir çözüm bulunsa iyi olur diye düşünüyorum.' },
        ],
        items: [
          { no: 30, q: '①この問題とあるが、何か。', opts: ['日本にカラスが多すぎること', '日本にカラスを嫌がる人が多いこと', 'カラスが人に向かって飛んできたり、食物を取ったりして、危険で困ること', '「私」の町の公園に、カラスが夕方たくさん集まってきて、うるさくて怖いこと'], a: 3, why: 'この = hemen önceki cümleler: yazarın kasabasındaki parka akşamları çok karga toplanıyor, gürültülü ve korkutucu → 4.', whyNot: ['Genel olarak Japonya’daki karga sayısı değil, yazarın kasabasındaki durum.', 'Kargayı sevmeyenler genel bilgi; “bu sorun” değil.', 'Bu, kargaların genel davranışı (ilk paragraf); yazarın kasabasındaki sorun gürültü ve kalabalık.', ''] },
          { no: 31, q: 'どのような②実験か。', opts: ['カラスを「集まっても問題のない場所」でよく眠らせて、静かにさせる実験', 'カラスが「いてほしくない場所」にいても、鳴き声は周りに聞こえないようにする実験', 'カラスの苦手な食べ物を利用して、「いてほしくない場所」に来ないようにする実験', 'カラスの鳴き方の違いを利用して、「集まっても問題のない場所」に行かせる実験'], a: 3, why: 'Metin: ötüş farkını kullanıp kargaları “toplansalar da sorun olmayan yere” taşımışlar → 4.', whyNot: ['Uyutup sessizleştirme yok; amaç yer değiştirmek.', 'Sesi duyulmaz yapmak yok; ses farkı kullanılıyor.', 'Yiyecekle ilgili bir yöntem anlatılmıyor.', ''] },
          { no: 32, q: '「私」の町のカラスの問題について、「私」はどう考えているか。', opts: ['「私」の町で成功した方法を、これからも続けていきたい', '「私」の町でも、別の町で成功した方法を使って解決してほしい', '別の町で成功した方法とは違う、「私」の町に合った新しい方法が必要だ', '別の町で成功した方法は「私」の町では使えないから、解決はあきらめよう'], a: 2, why: 'Son paragraf: aynı yöntem kullanılamaz; kasabama uygun bir çözüm bulunsa iyi olur → 3.', whyNot: ['Yazarın kasabasında başarılı bir yöntem yok; başarı başka kasabada.', 'Aynı yöntem “kullanılamayacak gibi” diyor.', '', 'Vazgeçmiyor; uygun bir yöntem bulunmasını umuyor.'] },
        ],
      },
    ],
  },
  {
    id: 'r6',
    part: '読解',
    title: '問題6 · 内容理解（長文）',
    how: 'Uzun metin, 4 soru, numaralı altı çizili yerler. Altı çizili yerin sebebi genelde hemen öncesinde; “しかし” sonrası yazarın gerçek düşüncesi; son soru son paragrafta.',
    groups: [
      {
        title: '両親へのプレゼント',
        passage: [
          { jp: '私は両親の{結婚記念日|けっこんきねんび}に毎年違うプレゼントを送っていて、{実家|じっか}の両親も楽しみにしてくれている。ただ、もう20年以上続けているので、だんだんアイディアがなくなってきた。[[今年は、前にあげたことがあるものでもしかたないと]]、①あきらめ始めていた。', tr: 'Annemle babamın evlilik yıldönümünde her yıl farklı bir hediye gönderiyorum; onlar da dört gözle bekliyor. Ama 20 yılı aştığı için fikirlerim giderek tükendi. Bu yıl daha önce verdiğim bir şey olsa da olur deyip ① vazgeçmeye başlamıştım.' },
          { jp: 'そんなとき、友達から旅行のお{土産|みやげ}に小さい箱に入ったおしゃれなろうそくをもらった。その夜、さっそく火をつけてみた。{不規則|ふきそく}にやさしく火がゆれて、それを見ていると気持ちが落ちついた。', tr: 'O sırada bir arkadaşım seyahat hediyesi olarak küçük bir kutuda şık bir mum verdi. O gece hemen yaktım. Alev düzensiz ve yumuşak titriyordu; ona bakınca içim rahatladı.' },
          { jp: '箱には、ろうそくの{効果|こうか}についての②説明の紙も入っていた。ろうそくの火、嫌なにおいを消す効果があることは知っていたが、[[料理をおいしく見せる効果があることは初めて知った]]。それを読んで私は、「両親へのプレゼントにいいかもしれない」と思いついた。ろうそくはあげたことがないし、これを使えば、結婚記念日の夜のごちそうがもっとおいしく感じるだろう。', tr: 'Kutuda mumun etkilerini anlatan ② bir açıklama kâğıdı da vardı. Mum alevinin kötü kokuları giderdiğini biliyordum ama yemekleri lezzetli gösterdiğini ilk kez öğrendim. Bunu okuyunca “annemle babama iyi bir hediye olabilir” diye aklıma geldi. Hiç mum vermemiştim; bununla yıldönümü akşamı yemeği daha lezzetli gelir.' },
          { jp: 'しかし、しばらく火を見つめていると、ちょっと心配になってきた。[[食事のあとで消し忘れることもあるかもしれない。それに、両親の家では猫を飼っているので、何が起こるかわからない]]。', tr: 'Ama bir süre aleve bakınca biraz endişelendim. Yemekten sonra söndürmeyi unutabilirler. Üstelik evlerinde kedi var; ne olacağı belli olmaz.' },
          { jp: '③ろうそくはやっぱりやめたほうがいいと思ったが、あきらめられずに一緒に入っていたカタログを見ていた。すると、実物の火そっくりにゆれて、同じような効果もある「電気のろうそく」があるのを見つけた。これなら、安全に使えそうだ。', tr: '③ Mumdan yine de vazgeçmek iyi olur diye düşündüm ama vazgeçemeyip kutudaki kataloğa bakıyordum. Gerçek alev gibi titreyen, benzer etkisi de olan “elektrikli mum” olduğunu gördüm. Bu güvenle kullanılabilir gibi.' },
          { jp: '[[結婚記念日まではまだ2週間ある。このタイプには、ほかにも種類があるようなので、もう少し調べてみようと思う。]]', tr: 'Yıldönümüne daha 2 hafta var. Bu türün başka çeşitleri de var gibi; biraz daha araştırmayı düşünüyorum.' },
        ],
        items: [
          { no: 33, q: '①「あきらめ始めていた」とあるが、何をあきらめ始めていたのか。', opts: ['両親に今までと違うプレゼントを送ること', '両親にいつもと同じプレゼントを送ること', '両親に結婚記念日までにプレゼントを送ること', '両親に欲しいものを決めてもらうこと'], a: 0, why: 'Her yıl FARKLI hediye veriyordu; fikir tükenince “daha önce verdiğim olsa da olur” → farklı hediye verme fikrinden vazgeçiyordu → 1.', whyNot: ['', 'Aynı hediyeyi vermek vazgeçtiği şey değil, kabullenmeye başladığı şey.', 'Hediye göndermekten vazgeçmiyor; sadece “farklı olması”ndan.', 'Ailesine seçtirmekten söz edilmiyor.'] },
          { no: 34, q: '「私」が②説明の紙を読んで知ったことは、どんなことか。', opts: ['ろうそくの火が、不規則なゆれ方をすること', 'ろうそくの火が、人の気持ちを落ち着かせること', 'ろうそくの火が、嫌なにおいを消すこと', 'ろうそくの火が、料理をおいしく見せること'], a: 3, why: '“初めて知った” = yemekleri lezzetli göstermesi → 4. Koku giderme zaten biliniyordu.', whyNot: ['Düzensiz titremeyi kendisi yakınca gördü; kâğıttan öğrenmedi.', 'Rahatlamayı kendisi hissetti; kâğıtta öğrendiği yeni bilgi değil.', 'Koku gidermeyi “zaten biliyordu” (知っていたが).', ''] },
          { no: 35, q: '③ろうそくはやっぱりやめたほうがいいと思ったとあるが、なぜか。', opts: ['前に両親にろうそくをあげたことを思い出したから', '結婚記念日にろうそくあげるのは変だと思ったから', 'ろうそくの火は危険かもしれないと心配になったから', 'ろうそくより新しいペットをあげた方が喜ばれると思ったから'], a: 2, why: 'Hemen önceki paragraf: söndürmeyi unutabilirler, evde kedi var → yangın tehlikesi endişesi → 3.', whyNot: ['Tam tersi: “hiç mum vermemiştim” diyor.', 'Yıldönümüne mumu uygun buluyor (yemek daha lezzetli gelir).', '', 'Kedi tehlike sebebi olarak geçiyor; yeni evcil hayvan hediyesi yok.'] },
          { no: 36, q: '両親へのプレゼントについて、「私」は今、どのように考えているか。', opts: ['友達にもらったろうそくがよかったから、同じろうそくが売られているか調べよう', '安全に使える「電気ろうそく」を見つけたから、さっそく両親に送ろう', '「電気ろうそく」にしようと思うが、もう少し調べてからどれにするか決めよう', '「電気ろうそく」をあげるのはやめて、ろうそくについてもう一度調べてみよう'], a: 2, why: 'Son paragraf: elektrikli mum güvenli; başka çeşitleri de var, biraz daha araştıracağım → elektrikli mumda karar, model henüz seçilmedi → 3.', whyNot: ['Gerçek mumdan tehlike yüzünden vazgeçti.', 'Hemen göndermiyor; daha 2 hafta var, araştıracak.', '', 'Elektrikli mumdan vazgeçmiyor; onun çeşitlerini araştıracak.'] },
        ],
      },
    ],
  },
  {
    id: 'r7',
    part: '読解',
    title: '問題7 · 情報検索',
    how: 'İlanı baştan okuma: sorudaki koşulları (grup/bireysel, ayda kaç ders, öğrenci, hafta içi saat) yaz ve sadece ilgili satırları bul. ※ notları hep bir sorunun anahtarıdır.',
    groups: [
      {
        title: '中村ギター教室 · 生徒募集',
        passage: [
          { jp: '★初めての方にもわかりやすく教えます。★教室に通うかどうか決める前に、「特別割引レッスン」（1000円）を1回90分受けることができます。', tr: '★ Yeni başlayanlara da anlaşılır öğretiyoruz. ★ Kursa devam edip etmemeye karar vermeden önce 90 dakikalık bir “özel indirimli ders” (1000 yen) alabilirsiniz.' },
          { jp: '「{講師|こうし}」中村カズオ（西日本音楽大学卒業）「時間」1回90分（毎日10時〜21時の間）※日時は、講師と予約を相談して決めます。', tr: 'Eğitmen: Kazuo Nakamura (Nishinihon Müzik Üniversitesi mezunu). Süre: ders başı 90 dk (her gün 10–21 arası). ※ Gün/saat eğitmenle görüşülerek belirlenir.' },
          { jp: '「レッスンのタイプ」個人レッスンと、2〜3名で申し込めるグループレッスンがあります。', tr: 'Ders türü: bireysel ders ve 2–3 kişiyle başvurulabilen grup dersi.' },
          { jp: '[[「1ヵ月の料金」（グループレッスンは1名分の料金）　月2回：個人7,000円／グループ6,000円　月3回：個人10,000円／グループ8,000円]]　月4回：個人13,000円／グループ10,000円', tr: 'Aylık ücret (grupta kişi başı): ayda 2 ders bireysel 7000 / grup 6000; ayda 3 ders bireysel 10.000 / grup 8000; ayda 4 ders bireysel 13.000 / grup 10.000 yen.' },
          { jp: '[[学生割引　学生の方は、上の表の料金から毎月1000円割引します。]]　平日昼間割引　平日昼間（月〜金の17時までに終了）にレッスンを受ける方は、上の表の料金から毎月2000円割引します。[[※二つの割引を同時に使うことはできません。]]※毎月の料金は、前の月の最終日までにお支払いください。', tr: 'Öğrenci indirimi: öğrencilere tablodaki ücretten her ay 1000 yen indirim. Hafta içi gündüz indirimi: hafta içi (Pzt–Cum, 17:00’ye kadar biten) derslere her ay 2000 yen indirim. ※ İki indirim birlikte kullanılamaz. ※ Aylık ücret bir önceki ayın son gününe kadar ödenir.' },
          { jp: '「特別割引レッスン」・メールに、お名前、連絡先、レッスンのタイプ、希望日時を書いてお申し込みください。・グループレッスンを希望する方は、代表の方がお申し込みください。[[・料金（一人1000円）は、当日お支払いください。]]・[[自分のギターでレッスンを受けたい方は持ってきてください。持ってこられない方には、無料で教室のギターをお貸しします。]]', tr: '“Özel indirimli ders”: e-postayla ad, iletişim, ders türü ve istenen gün/saati yazarak başvurun. Grup için temsilci başvursun. Ücret (kişi başı 1000 yen) ders günü ödenir. Kendi gitarıyla çalmak isteyen getirsin; getiremeyene kursun gitarı ücretsiz verilir.' },
          { jp: '中村ギター教室　〒120-5599　春中市高木町6-2-3（春中駅から徒歩1分）', tr: 'Nakamura Gitar Kursu, Harunaka şehri (Harunaka istasyonuna 1 dk yürüme).' },
        ],
        items: [
          { no: 37, q: 'トムさんは、同じ大学に通う友達と一緒に月に3回グループレッスンを受けたいと考えている。2人の予定が合うのは、平日の18時以降である。トムさんと友達がこの教室に通う場合、トムさんは毎月いくら支払わなければならないか。', opts: ['8000円から1000円引いたものを支払う', '8000円から2000円引いたものを支払う', '10000円から1000円引いたものを支払う', '10000円から2000円引いたものを支払う'], a: 0, why: 'Grup, ayda 3 ders = kişi başı 8000. Öğrenci → 1000 indirim. 18:00 sonrası olduğundan gündüz indirimi (17:00’ye kadar) yok → 8000 − 1000 → 1.', whyNot: ['', '2000 indirim hafta içi 17:00’ye kadar biten dersler için; onlarınki 18:00 sonrası.', '10.000 bireysel ücret (ayda 3); onlar grup.', 'Hem ücret (bireysel) hem indirim (gündüz) yanlış.'] },
          { no: 38, q: '特別割引レッスンを申し込んだ人が、当日必ず持っていかなければならないものは何か。', opts: ['特別割引レッスンの料金と、自分のギター', '特別割引レッスンの料金', '自分のギター', '特にない'], a: 1, why: 'Ücret (1000 yen) ders günü ödenir → mutlaka gerekli. Gitar getirmek isteğe bağlı; olmayana ücretsiz verilir → 2.', whyNot: ['Gitar zorunlu değil; kurs ücretsiz ödünç veriyor.', '', 'Gitar zorunlu değil; ücret ise zorunlu.', 'Ücret ders günü ödendiği için bir şey getirmek gerekiyor.'] },
        ],
      },
    ],
  },
]
