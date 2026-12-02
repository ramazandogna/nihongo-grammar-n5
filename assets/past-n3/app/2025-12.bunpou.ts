import type { ExamSection } from '@/pages/past-n3/types'

/** JLPT N3, Aralık 2025 — 言語知識（文法）・読解. */
export const BUNPOU: ExamSection[] = [
  {
    id: 'b1',
    part: '文法',
    title: '問題1 · 文法形式の判断',
    how: 'Boşluğa uyan dilbilgisi kalıbını seç. Önce boşluğun önündeki kelimenin biçimine bak (isim mi, fiilin hangi hâli?), sonra cümlenin genel anlamına: sebep mi, zaman mı, karşıtlık mı? Kalıbı biliyorsan şıklara bakmadan önce kendin tahmin et.',
    groups: [
      {
        items: [
          { no: 1, q: '友人の{田中|たなか}さんは{京都|きょうと}が大好きで、今までに{何度|なんど}（　）行ったことがあるそうだ。', opts: ['も', 'は', 'など', 'ぐらい'], a: 0, why: 'Soru kelimesi + も (olumlu) = “defalarca, pek çok kez”: 何度も, 何回も, 何人も. Sayının çokluğunu vurgular.', whyNot: ['', '何度は diye bir kalıp yok; は konu yapar, “kaç kez” anlamı kalır.', 'など = “gibi şeyler” örnekleme; soru kelimesine bağlanmaz.', '何度ぐらい = “yaklaşık kaç kez?” — soru olur, “defalarca” anlamı çıkmaz.'] },
          { no: 2, q: 'A「ねえ、お昼ご飯、{一緒|いっしょ}に行かない？」B「うん、行こう。何食べる？」A「寒いから、{温|あたた}かいうどん（　）どう？」', opts: ['に', 'だけ', 'まで', 'なんか'], a: 3, why: '〜なんかどう？ = “mesela ~ nasıl?” Konuşma dilinde yumuşak öneri: など’nın günlük hâli.', whyNot: ['うどんにどう？ diye öneri kalıbı yok (うどんにする = udon seçmek olurdu).', 'だけ = sadece; “sadece udon nasıl” garip ve kısıtlayıcı.', 'まで = ~e kadar; anlamsız.', ''] },
          { no: 3, q: '私は{両親|りょうしん}の{誕生日|たんじょうび}にいつも手紙を書く。手紙（　）、{普段|ふだん}は{恥|は}ずかしくてなかなか言えない{感謝|かんしゃ}の気持ちを{伝|つた}えられるからだ。', opts: ['でなら', 'になら', 'でしか', 'にしか'], a: 0, why: '〜でなら = “~ ile olursa (ancak o yolla)”. で araç (mektupla) + なら koşul: mektupla olunca iletebiliyorum.', whyNot: ['', 'に yön/hedef; mektup araçtır, で gerekir.', 'でしか olumsuz ister (でしか伝えられない); burada 伝えられる olumlu.', 'Hem に yanlış partikel hem しか olumsuz ister.'] },
          { no: 4, q: 'いつもは雨でも{自転車|じてんしゃ}で大学に行くが、{今朝|けさ}は（　）雨が強かったので、バスで行った。', opts: ['ちっとも', 'あまりに', '{次第|しだい}に', '今にも'], a: 1, why: 'あまりに(も) 〜ので = “o kadar/aşırı ~ ki”. Yağmur çok aşırıydı → otobüs.', whyNot: ['ちっとも 〜ない = hiç ~ değil; olumsuz ister.', '', '次第に = giderek, yavaş yavaş (değişim); sebep vurgusu vermez.', '今にも = her an (降り出しそう); geçmiş “güçlüydü” ile uymaz.'] },
          { no: 5, q: '先週、{登山|とざん}をした。{暑|あつ}い日だったが、{登|のぼ}っていく（　）風が{冷|つめ}たくなり、とても気持ちがよかった。', opts: ['とすると', 'のと{比|くら}べると', 'にしたがって', 'のに{対|たい}して'], a: 2, why: 'V辞書形 + にしたがって = “~dıkça” (birlikte değişim). Tırmandıkça rüzgâr soğudu.', whyNot: ['とすると = “~ dersek / öyleyse” varsayım.', 'のと比べると = “~ ile kıyaslayınca”; neyle kıyas olduğu yok.', '', 'のに対して = “~e karşın, oysa” zıtlık.'] },
          { no: 6, q: '（{姉|あね}の{部屋|へや}で）{妹|いもうと}「お姉ちゃん、この{漫画|まんが}、もう読んだ？{借|か}りてもいい？」姉「あ、それ、まだ{途中|とちゅう}なんだ。（　）、{貸|か}してあげるね。」', opts: ['読んでいたら', '読み{続|つづ}けたら', '読んでおいたら', '読み終わったら'], a: 3, why: 'Daha yarısındayım → “okumayı bitirince veririm”: 読み終わったら. V-ます + 終わる = bitirmek.', whyNot: ['読んでいたら = okuyor olursam; bitiş anlamı yok.', '読み続けたら = okumaya devam edersem; ödünç verme zamanı belirsiz.', '読んでおいたら = önceden okursam (hazırlık); bağlama uymaz.', ''] },
          { no: 7, q: '来月、{留学生|りゅうがくせい}の{友達|ともだち}が日本での留学生活を終えて国に帰る。友達が国に（　）、いろいろなことを{一緒|いっしょ}にしたい。', opts: ['帰っていて', '帰ってしまえば', '帰っている{間|あいだ}', '帰ってしまう前に'], a: 3, why: '〜てしまう前に = (üzücü şey) olmadan önce. Arkadaşım dönüp gitmeden önce birlikte çok şey yapmak istiyorum.', whyNot: ['帰っていて = dönmüş durumda olup; sonra “birlikte yapmak” imkânsız.', '帰ってしまえば = dönerse (giderse) — gittikten sonra birlikte yapamazsın.', '帰っている間 = ülkesindeyken; o zaman yanında olmazsın.', ''] },
          { no: 8, q: 'この{寺|てら}は、{県内|けんない}で最も古い寺で、（　）今から1000年以上前だそうだ。', opts: ['{建|た}てられてからは', '建てられたのは', '建てさせるまでは', '建てさせたときは'], a: 1, why: '〜たのは X だ = “~ olan (zaman) X’tir” vurgulu yapı. 建てられたのは1000年以上前 = inşa edildiği zaman 1000 yıl önce.', whyNot: ['建てられてからは = inşa edildikten sonra (süre); “1000 yıl önce” ile çelişir.', '', '建てさせる = (birine) yaptırmak; “yaptırana kadar” anlamsız.', 'Ettirgen “yaptırdığında” — tapınak öznesiyle uyumsuz, edilgen gerekir.'] },
          { no: 9, q: '{兄|あに}「{駅前|えきまえ}にドーナツ屋ができたらしいね。知ってる？」弟「うん。人気がある（　）よ。{昨日|きのう}店の前を通ったけど、たくさん人が{並|なら}んでたよ。」', opts: ['ことだ', 'せいだ', 'みたいだ', 'つもりだ'], a: 2, why: '〜みたいだ = görünüşe göre ~ (gözleme dayalı tahmin). Uzun kuyruk gördüm → popüler gibi.', whyNot: ['ことだ = öğüt (“~ yapmalısın”); burada anlamsız.', 'せいだ = (olumsuz sonucun) sebebi ~dir.', '', 'つもりだ = niyet; dükkânın niyeti olmaz.'] },
          { no: 10, q: '（会社で）{森|もり}「すみません、{大下|おおした}さん。この近くで、いい{眼科|がんか}を知っていたら（　）。朝から目がかゆくて。」大下「え、{大丈夫|だいじょうぶ}ですか。駅前のABC眼科はよかったですよ。」', opts: ['教えたいんですが', '教えてもいいですか', '教えてもらうんですか', '教えてほしいんですが'], a: 3, why: '〜てほしいんですが = “~mesini rica ediyorum” kibar istek. Biliyorsanız söylemenizi istiyorum.', whyNot: ['教えたい = (ben) öğretmek istiyorum; bilgi isteyen Mori.', '教えてもいいですか = ben öğretebilir miyim? (izin); ters yön.', '教えてもらうんですか = siz mi öğretilecek? soru; rica değil.', ''] },
          { no: 11, q: '{林|はやし}さんは、{会議|かいぎ}で{資料|しりょう}のグラフについて質問されたときに、わからないと言っていたが、林さんが作ったグラフなのだから、（　）と思う。', opts: ['わからないに{違|ちが}いない', 'わからないはずがない', 'わからないかもしれない', 'わからなくてもしかたない'], a: 1, why: '〜はずがない = “~ olması imkânsız”. Kendi yaptığı grafik → anlamaması mümkün değil.', whyNot: ['に違いない = kesin anlamıyor — mantığın tersi.', '', 'かもしれない = belki anlamıyor; “kendisi yaptı” gerekçesiyle çelişir.', 'しかたない = anlamasa da normal; yine ters yön.'] },
          { no: 12, q: '父は、{出張|しゅっちょう}に行くと、母と私に{必|かなら}ずお{土産|みやげ}を（　）。', opts: ['買ってきてあげる', '買っていってあげる', '買ってきてくれる', '買っていってくれる'], a: 2, why: 'Babam bize (konuşmacıya) yapar → くれる; dönüşte getirir → 〜てくる. 買ってきてくれる.', whyNot: ['あげる = ben/biz başkasına yaparız; babadan bize gelen iyilikte くれる.', 'Hem あげる yön hatası hem 〜ていく (götürmek).', '', '〜ていく = götürür; hediye bize gelir, くる gerekir.'] },
          { no: 13, q: '{風邪|かぜ}をひいて、今日は{授業|じゅぎょう}を休んでしまったが、一日家で{寝|ね}ていたら、かなりよくなってきた。明日は授業に（　）。', opts: ['出られそうだ', '出られるそうだ', '出そうだ', '出るそうだ'], a: 0, why: 'Kendi durumumdan tahmin: 出られる (katılabilmek) + そうだ (görünüş, ます-kök) → 出られそうだ “katılabilecek gibiyim”.', whyNot: ['', '辞書形 + そうだ = duyduğuma göre (aktarma); kendi hâlini başkasından duymazsın.', '出そうだ = (bir şey) çıkacak gibi (涙が出そう); olabilirlik anlamı yok.', '出るそうだ = katılacakmış (duyum); kendinden bahsederken olmaz.'] },
        ],
      },
    ],
  },
  {
    id: 'b2',
    part: '文法',
    title: '問題2 · 文の組み立て（★）',
    how: 'Dört parçayı doğru sıraya diz ve ★ olan yere gelen parçayı seç. Strateji: önce birbirine kesin bağlanan ikiliyi bul (isim + partikel, ～ように + する), sonra boşluğun öncesi ve sonrasıyla uyanı yerleştir. Sırayı bulunca ★’ın kaçıncı boşluk olduğuna dikkat et.',
    groups: [
      {
        items: [
          { no: 14, q: '{昨日|きのう}、本屋で{小説|しょうせつ}2{冊|さつ} ＿＿ ＿＿ ★ ＿＿ 本を1冊買った。', opts: ['と', 'の', 'について', 'レポートの書き方'], a: 2, why: 'Sıra: 小説2冊[と][レポートの書き方][について][の]本 — “2 roman ve rapor yazımı hakkında bir kitap”. 〜についての + isim. ★ 3. boşluk = について.', whyNot: ['と 1. boşluk: 小説2冊と (ve).', 'の 4. boşluk: についての本 (isme bağlanır).', '', 'レポートの書き方 2. boşluk: について’nun konusu.'] },
          { no: 15, q: '（道で）A「あの{喫茶店|きっさてん}、＿＿ ＿＿ ★ ＿＿ があるよ。入ってみない？」B「いいね。」', opts: ['で', 'か何か', 'テレビ', '見たこと'], a: 0, why: 'Sıra: [テレビ][か何か][で][見たこと]がある — “televizyonda ya da bir yerde görmüştüm”. 〜か何か = ~ ya da onun gibi bir şey. ★ 3. boşluk = で.', whyNot: ['', 'か何か 2. boşluk: テレビか何か.', 'テレビ 1. boşluk.', '見たこと 4. boşluk: 見たことがある.'] },
          { no: 16, q: '半年前にギターを習い始めてから、毎日{練習|れんしゅう}している。{弾|ひ}けば ＿＿ ＿＿ ★ ＿＿ 自分でもわかり、とても楽しい。', opts: ['上手に', '弾くほど', 'なっていくのが', '弾けるように'], a: 3, why: 'Sıra: 弾けば[弾くほど][上手に][弾けるように][なっていくのが] — 〜ば〜ほど “~dıkça”; 上手に弾けるようになる “iyi çalabilir hâle gelmek”. ★ 3. = 弾けるように.', whyNot: ['上手に 2. boşluk: 弾けるように’yu niteler.', '弾くほど 1. boşluk: 弾けば弾くほど kalıbı.', 'なっていくのが 4. boşluk: 自分でもわかり’nın öznesi.', ''] },
          { no: 17, q: '今の会社に{就職|しゅうしょく}したときに、{北町|きたまち}で{一人暮|ひとりぐ}らしを始めた。会社から遠い ＿＿ ＿＿ ★ ＿＿ からだ。', opts: ['北町を{選|えら}んだ', 'のは', 'ずっと北町に住んでみたかった', 'のに'], a: 1, why: 'Sıra: 遠い[のに][北町を選んだ][のは][ずっと北町に住んでみたかった]からだ — “Uzak olmasına rağmen Kitamachi’yi seçmemin sebebi hep orada yaşamak istememdir”. 〜のは〜からだ. ★ 3. = のは.', whyNot: ['北町を選んだ 2. boşluk.', '', '住んでみたかった 4. boşluk: からだ’ya bağlanır.', 'のに 1. boşluk: 遠いのに (rağmen).'] },
          { no: 18, q: 'お{風呂|ふろ}は家の中でも特にかびが{生|は}えやすい場所だ。かびを{防|ふせ}ぐ ＿＿ ＿＿ ★ ＿＿ {重要|じゅうよう}らしい。', opts: ['ことが', '使った後', 'ぬれたままにしない', 'ためには'], a: 2, why: 'Sıra: 防ぐ[ためには][使った後][ぬれたままにしない][ことが]重要 — “Küfü önlemek için kullandıktan sonra ıslak bırakmamak önemli”. 〜たまま = ~ hâlinde bırakmak. ★ 3. = ぬれたままにしない.', whyNot: ['ことが 4. boşluk: 重要らしい’nın öznesi.', '使った後 2. boşluk.', '', 'ためには 1. boşluk: 防ぐためには (amaç).'] },
        ],
      },
    ],
  },
  {
    id: 'b3',
    part: '文法',
    title: '問題3 · 文章の文法',
    how: 'Bir metindeki boşlukları doldur. Cevap tek cümlede değil, metnin akışındadır: boşluktan önceki ve sonraki cümleyi oku. Bağlaçlarda (ただ, そのうえ, ところが) önceki cümle ile ilişkiye bak: ekleme mi, karşıtlık mı?',
    groups: [
      {
        title: 'コンビニ',
        passage: [
          { jp: '以下は、{留学生|りゅうがくせい}の作文である。（ウィルソン　リサ）', tr: 'Aşağıdaki, yabancı bir öğrencinin (Lisa Wilson) kompozisyonudur.' },
          { jp: '私は日本のコンビニが好きです。家の近くや大学の近くにいろいろなコンビニがあるのですが、24時間{営業|えいぎょう}なので、とても便利です。', tr: 'Japon marketlerini (konbini) seviyorum. Evimin ve üniversitenin yakınında çeşitli marketler var; 24 saat açık oldukları için çok kullanışlı.' },
          { jp: '日本に来たばかりのころ、コンビニに行くとき、コンビニの会社の{違|ちが}いはあまり気にしていませんでした。会社が違っても、売っている{商品|しょうひん}は同じだと [19]。売っている商品が会社によって少し違うことに気がついたのは、日本に来て1か月ぐらいたったころでした。', tr: 'Japonya’ya yeni geldiğimde marketin hangi şirkete ait olduğunu pek umursamıyordum. Çünkü şirket farklı olsa da satılan ürünlerin aynı olduğunu düşünüyordum. Ürünlerin şirkete göre biraz farklı olduğunu fark etmem, geldikten bir ay kadar sonraydı.' },
          { jp: '飲み物、食べ物、生活用品、{雑誌|ざっし}などが売られているのは同じです。[20]、それぞれの会社のコンビニに、ほかの会社のコンビニにはないデザートやパンや{弁当|べんとう}などがあるのです。会社ごとにおいしいデザートやパンや弁当を考えて、自分たちだけの新しい商品を作っているようです。', tr: 'İçecek, yiyecek, gündelik eşya, dergi satılması aynı. Ama her şirketin marketinde diğerlerinde olmayan tatlı, ekmek ve bento var. Her şirket lezzetli ürünler düşünüp kendine özel yeni ürünler yapıyor gibi.' },
          { jp: 'いつ行っても店には新しい商品がたくさん{並|なら}んでいます。見ているだけでも楽しいし、[21] 会社もいい商品を売ろうとがんばっているようで、{応援|おうえん}したくなります。', tr: 'Ne zaman gitsem rafta bir sürü yeni ürün var. Sadece bakmak bile eğlenceli; hangi şirket olursa olsun iyi ürün satmak için çabalıyor gibi, insan destek olmak istiyor.' },
          { jp: '私にとってコンビニは買い物をするだけの場所ではありません。食べてみたい商品や新商品がたくさん並んでいて、行くと楽しい気分になれる [22]。', tr: 'Benim için market sadece alışveriş yeri değil. Denemek istediğim ve yeni ürünler dizili; gidince keyiflendiğim bir yerdir.' },
        ],
        items: [
          { no: 19, q: '[19]', opts: ['思います', '思ってしまいます', '思っていたからです', '思ったことです'], a: 2, why: 'Önceki cümle “şirket farkını umursamıyordum”; bu cümle onun SEBEBİ ve geçmişte süren düşünce → 思っていたからです (çünkü öyle düşünüyordum).', whyNot: ['思います şimdiki zaman; yazar artık farkı biliyor, çelişir.', '思ってしまいます = (istemeden) düşünürüm; şimdiki ve sebep değil.', '', '思ったことです = düşündüğüm şeydir; sebep bağı kurmaz.'] },
          { no: 20, q: '[20]', opts: ['つまり', 'ところで', 'ちなみに', 'でも'], a: 3, why: '“Satılan türler aynı” → ama her şirketin kendine özel ürünü var: karşıtlık → でも.', whyNot: ['つまり = yani (özetleme); zıt bilgi geliyor.', 'ところで = bu arada (konu değiştirme).', 'ちなみに = ek bilgi olarak; ana karşıtlık için zayıf.', ''] },
          { no: 21, q: '[21]', opts: ['どの', 'その', 'この', 'あの'], a: 0, why: 'どの + 会社も = hangi şirket olursa olsun, her şirket. Soru kelimesi + も = hepsi.', whyNot: ['', 'その会社も = o şirket de; belirli bir şirket geçmiyor.', 'この会社 = bu şirket; yine tek bir şirket yok.', 'あの会社 = şuradaki şirket; bağlamda yok.'] },
          { no: 22, q: '[22]', opts: ['場所にしたのです', '場所なのです', '場所にするのでしょう', '場所なのでしょうか'], a: 1, why: 'Sonuç cümlesi, yazarın kendi görüşünü açıklar: 〜なのです = “(işte) ~ bir yerdir”.', whyNot: ['にした = (bir şeyi) ~ yaptım; marketi yazar yer hâline getirmedi.', '', 'にするのでしょう = yapacak mı?; özne ve anlam tutmaz.', 'なのでしょうか = soru/şüphe; yazar emin, kendi duygusunu anlatıyor.'] },
        ],
      },
    ],
  },
  {
    id: 'r4',
    part: '読解',
    title: '問題4 · 内容理解（短文）',
    how: 'Kısa metin (e-posta, not, makale) + tek soru. Önce SORUYU oku, metinde neyi arayacağını bil. Not/mesajda “お願いできますか / 〜てください” rica cümlesidir; makalede altı çizili ifadenin hemen öncesi ve sonrası cevaptır.',
    groups: [
      {
        title: '(1) 野菜の皮のスープ',
        passage: [
          { jp: '{先日|せんじつ}、友人の家に遊びに行ったとき、カレーライスとスープをごちそうになった。', tr: 'Geçenlerde bir arkadaşımın evine gittiğimde bana köri pilav ve çorba ikram edildi.' },
          { jp: 'とてもおいしかったと言うと、友人は「スープは、カレーに使った野菜の{皮|かわ}を{煮|に}て、だしを取って作ったんだ。{栄養|えいよう}もあるんだよ。」と教えてくれた。', tr: 'Çok lezzetliydi deyince arkadaşım “Çorbayı köride kullandığım sebzelerin kabuklarını kaynatıp et suyu (dashi) çıkararak yaptım. Besleyici de.” dedi.' },
          { jp: '30分ぐらい煮るだけで、たまねぎの{茶色|ちゃいろ}の{薄|うす}い皮やにんじんの皮から栄養があるだしが取れるそうだ。', tr: 'Sadece 30 dakika kadar kaynatınca soğanın kahverengi ince kabuğundan ve havuç kabuğundan besleyici bir dashi çıkıyormuş.' },
          { jp: '今まで私は、野菜の皮は何も考えないで{捨|す}てていたが、今度、私も[[やってみようと思った]]。', tr: 'Ben şimdiye kadar sebze kabuklarını düşünmeden atıyordum; ama bir dahakine ben de denemeye karar verdim.' },
        ],
        items: [
          { no: 23, q: 'やってみようと思ったとあるが、何をしようと思ったのか。', opts: ['だしを使わないで料理すること', '野菜の皮からだしを取ること', '30分ぐらい煮てから野菜の皮をむくこと', '皮をむいていない野菜でスープを作ること'], a: 1, why: 'やってみよう’nın gösterdiği iş hemen öncesinde: “kabukları atıyordum” → artık kabuklardan dashi çıkaracak. だしを取る = et/sebze suyu çıkarmak.', whyNot: ['Tam tersi: metin dashi YAPMAKTAN bahsediyor.', '', '30 dakika kaynatılan kabuklardır; sonra soymak diye bir şey yok.', 'Kabuklu sebzeyle çorba değil, ayrılmış kabuklardan suyu çıkarmak.'] },
        ],
      },
      {
        title: '(2) 春のピクニックのお知らせ',
        passage: [
          { jp: '（大学で）このお知らせが{掲示板|けいじばん}にはってある。', tr: '(Üniversitede) Bu duyuru ilan panosuna asılı.' },
          { jp: '{国際交流|こくさいこうりゅう}クラブ　春のピクニックのお知らせ', tr: 'Uluslararası Değişim Kulübü — Bahar pikniği duyurusu' },
          { jp: '国際交流クラブの{会員|かいいん}でない方も{参加|さんか}できます。留学生も日本人学生も、ぜひ参加してください。', tr: 'Kulüp üyesi olmayanlar da katılabilir. Yabancı ve Japon öğrenciler, mutlaka katılın.' },
          { jp: '【日時】4月20日（土）14時〜16時　【場所】{花森|はなもり}公園　北{広場|ひろば}', tr: '[Tarih] 20 Nisan (Cumartesi) 14:00–16:00 [Yer] Hanamori Parkı, kuzey meydanı' },
          { jp: '【参加費】300円（{当日|とうじつ}集めます。[[会員は無料です]]。）', tr: '[Katılım ücreti] 300 yen (o gün toplanır. Üyeler için ücretsiz.)' },
          { jp: '【その他】お{菓子|かし}は{準備|じゅんび}しますが、[[飲み物は{持参|じさん}してください]]。[[参加の{連絡|れんらく}は{不要|ふよう}]]ですが、質問がある方はメールをください。', tr: '[Diğer] Atıştırmalıkları biz hazırlıyoruz ama içeceğinizi getirin. Katılım için haber vermeye gerek yok; sorusu olan e-posta atsın.' },
          { jp: '[[{希望|きぼう}する方は、当日、{年会費|ねんかいひ}（2,000円）を払えば、会員になることができます。その場合、参加費は無料になります。]]', tr: 'İsteyenler o gün yıllık aidatı (2.000 yen) öderse üye olabilir. Bu durumda katılım ücreti alınmaz.' },
          { jp: '{東山|ひがしやま}大学　国際交流クラブ　{代表|だいひょう}：{丸川良子|まるかわりょうこ}', tr: 'Higashiyama Üniversitesi Uluslararası Değişim Kulübü — Başkan: Ryōko Marukawa' },
        ],
        items: [
          { no: 24, q: 'ピクニックに参加するときに会員になろうと思っている人は、どうしなければならないか。', opts: ['メールで参加の連絡をして、当日、年会費と飲み物を持っていく。', '当日、年会費とお菓子と飲み物を持っていく。', '当日、年会費と参加費と飲み物を持っていく。', '当日、年会費と飲み物を持っていく。'], a: 3, why: 'Üye olan → katılım ücreti yok, sadece aidat; içecek herkes getirir; haber vermek gereksiz → aidat + içecek.', whyNot: ['参加の連絡は不要: e-posta sadece sorusu olana.', 'お菓子は準備します: atıştırmalığı kulüp getiriyor.', 'Üye olunca 参加費は無料: 300 yen ödenmez.', ''] },
        ],
      },
      {
        title: '(3) 旅館からのメール',
        passage: [
          { jp: 'これは、ある{旅館|りょかん}からサンディさんに{届|とど}いたメールである。', tr: 'Bu, bir ryokandan (Japon han) Sandy’ye gelen e-postadır.' },
          { jp: 'サンディ・シン様　ご質問のメールをくださり、ありがとうございました。', tr: 'Sayın Sandy Singh, soru e-postanız için teşekkür ederiz.' },
          { jp: '3月25日の「{和室|わしつ}」のお{部屋|へや}が{空|あ}いているかというお{尋|たず}ねでしたが、[[「和室」は{全室|ぜんしつ}予約が入っております]]。大変申し訳ございません。', tr: '25 Mart için “washitsu” (Japon tarzı oda) boş mu diye sormuştunuz; washitsu odaların hepsi rezerve. Çok özür dileriz.' },
          { jp: 'ただ、[[ベッド付きの「{和洋室|わようしつ}」のお部屋でしたら、ご予約になれます]]。ホームページで、お部屋の写真などもごらんになれますので、[[ぜひご{検討|けんとう}ください]]。', tr: 'Ancak yataklı “wayōshitsu” (Japon-Batı karışık) oda olursa rezervasyon yapabilirsiniz. Web sitesinde odanın fotoğraflarını görebilirsiniz, lütfen değerlendirin.' },
          { jp: 'なお、{桜|さくら}の{時期|じき}は、毎年たくさんのお客様がいらっしゃいます。ご予約になる場合は、お早めにお願いいたします。', tr: 'Ayrıca kiraz çiçeği döneminde her yıl çok misafir gelir. Rezervasyon yapacaksanız erken yapmanızı rica ederiz.' },
          { jp: '＜和洋室のお部屋の情報＞広さ：20㎡＋6{畳|じょう}　{設備|せつび}：ベッド2台、{風呂|ふろ}、トイレ、{冷蔵庫|れいぞうこ}、テレビ　2名様、{夕朝食|ゆうちょうしょく}付き　料金合計42,000円（{税込|ぜいこ}み）', tr: '[Wayōshitsu bilgisi] 20 m² + 6 tatami; 2 yatak, banyo, tuvalet, buzdolabı, TV; 2 kişi, akşam+sabah yemeği dahil, toplam 42.000 yen (vergi dahil).' },
          { jp: '{中雲山|なかぐもやま}旅館　{森田|もりた}', tr: 'Nakagumoyama Ryokanı — Morita' },
        ],
        items: [
          { no: 25, q: '旅館の人が、このメールで{伝|つた}えたいことはどれか。', opts: ['3月25日の「和室」は空いているが、「和洋室」も検討してほしい。', '3月25日の「和室」は予約できないので、「和洋室」を検討してほしい。', '3月25日はどの部屋も予約できないので、別の日を検討してほしい。', '「和室」は人気があって予約が取りにくいので、早めに予約してほしい。'], a: 1, why: 'Ana mesaj: 和室 dolu (全室予約が入っております) → ただ 和洋室 olur → ぜひご検討ください. ただ sonrası asıl öneri.', whyNot: ['和室 boş DEĞİL; tamamen dolu.', '', 'Her oda dolu değil; 和洋室 müsait.', '“Erken rezervasyon” sadece なお ile eklenen yan not; ana mesaj değil.'] },
        ],
      },
      {
        title: '(4) 東京の地下鉄の工夫',
        passage: [
          { jp: '東京の{地下鉄|ちかてつ}は、できるだけ、駅を地下の{浅|あさ}いところに作り、駅と駅の間は{中心部分|ちゅうしんぶぶん}が深くなるように{掘|ほ}ってある。', tr: 'Tokyo metrosunda istasyonlar mümkün olduğunca yerin sığ yerine yapılır, iki istasyon arası ise orta kısmı derin olacak şekilde kazılmıştır.' },
          { jp: 'これは、少ないエネルギーで電車を走らせるための{工夫|くふう}だ。', tr: 'Bu, treni az enerjiyle çalıştırmak için bulunmuş bir çözümdür.' },
          { jp: 'こうしておくと、電車は駅を出てすぐに、{坂|さか}を{下|お}りていくことになるので、自然にスピードが出るし、次の駅に{近|ちか}づくと、坂を上がっていくことになるので、止まりやすくなる。', tr: 'Böylece tren istasyondan çıkınca hemen yokuş aşağı iner ve kendiliğinden hızlanır; sonraki istasyona yaklaşınca yokuş yukarı çıktığı için kolay durur.' },
          { jp: '東京では、毎日{数多|かずおお}くの電車が走るので、{減|へ}らせるエネルギーの量はかなり大きい。', tr: 'Tokyo’da her gün çok sayıda tren çalıştığı için tasarruf edilen enerji miktarı oldukça büyüktür.' },
        ],
        items: [
          { no: 26, q: 'この文章では、東京の地下鉄はどのような工夫をしていると言っているか。', opts: ['駅と駅の間に坂を作り、電車が使用するエネルギーが少なくなるようにしてある。', '少ないエネルギーで坂を走れる電車を使用するようにしている。', '坂を減らして、少ないエネルギーで電車のスピードが出せるようにしてある。', '走る電車の数をできるだけ少なくして、使用するエネルギーを減らしている。'], a: 0, why: 'İstasyonlar sığda, aralar derinde → aralarda yokuş oluşur: iniş hızlandırır, çıkış durdurur → enerji azalır.', whyNot: ['', 'Özel tren değil, tünelin şekli (yokuş) çözüm.', 'Yokuşu azaltmıyor, bilerek yokuş YAPIYOR.', 'Tren sayısı azalmıyor: 毎日数多くの電車が走る.'] },
        ],
      },
    ],
  },
  {
    id: 'r5',
    part: '読解',
    title: '問題5 · 内容理解（中文）',
    how: 'Orta uzunlukta metin, 3 soru. Sorular genelde paragraf sırasıyla gider: 1. soru 1–2. paragrafta, son soru metnin sonunda. Altı çizili ifade (このときの私, それ) için hemen önceki cümleyi oku — gösterme kelimeleri hep geriyi gösterir.',
    groups: [
      {
        title: '(1) スーパーでの時間',
        passage: [
          { jp: 'スーパーは、多くの人にとって、[[必要な物を買うだけの場所]]かもしれません。週に2、3回、{近所|きんじょ}のスーパーに{夫|おっと}と行く私も、今までは[[そう思っていました]]①。でも、最近少し考えが変わりました。', tr: 'Süpermarket çoğu insan için sadece gerekli şeyleri aldığı bir yer olabilir. Haftada 2-3 kez kocamla mahalle marketine giden ben de şimdiye kadar öyle düşünüyordum. Ama son zamanlarda fikrim biraz değişti.' },
          { jp: '去年、{一人暮|ひとりぐ}らしをしている{息子|むすこ}が、[[自分が使っているインターネットスーパーを{紹介|しょうかい}してくれました]]。インターネットで{注文|ちゅうもん}すると、当日か次の日までに{品物|しなもの}が{届|とど}きます。', tr: 'Geçen yıl yalnız yaşayan oğlum kullandığı internet marketini tanıttı. İnternetten sipariş verince ürünler aynı gün ya da ertesi güne kadar geliyor.' },
          { jp: '「簡単に注文できるし、出かけなくてもいいから、便利だよ。」と息子が言うので、使ってみました。{確|たし}かに簡単で便利でしたが、1か月ぐらいで[[やめてしまいました]]②。', tr: '“Kolay sipariş verilir, dışarı çıkmana gerek yok, kullanışlı.” deyince denedim. Gerçekten kolay ve kullanışlıydı ama bir ay kadar sonra bıraktım.' },
          { jp: 'それは、こんなことに気がついたからです。私は、[[夫と{一緒|いっしょ}にスーパーに行って、店に並んでいる野菜を手に取っておいしそうな物を選んだり、自分たちの目で見て{新鮮|しんせん}な魚を見つけたりするのが、楽しかったのです]]。それがわかってから、スーパーでの時間は、私の大切な時間だと思うようになりました。', tr: 'Çünkü şunu fark ettim: kocamla markete gidip raftaki sebzeleri elime alıp lezzetli görüneni seçmek, kendi gözümüzle bakıp taze balık bulmak hoşuma gidiyormuş. Bunu anlayınca marketteki zamanın benim için değerli bir zaman olduğunu düşünmeye başladım.' },
        ],
        items: [
          { no: 27, q: '①そう思っていましたとあるが、どう思っていたのか。', opts: ['スーパーは、必要な物を買うだけの場所だ。', '多くの人にとって必要な物を売っている場所が、スーパーだ。', '多くの人が買い物できるスーパーが、近所にもっと必要だ。', '近所のスーパーは、週に2、3回行く場所だ。'], a: 0, why: 'そう hemen önceki cümleyi gösterir: スーパーは必要な物を買うだけの場所. Önemli olan “だけ” (sadece): sonra fikri değişti, artık “sadece” değil.', whyNot: ['', '“Sadece” vurgusu kayboldu; değişen fikir tam da bu “sadece” idi.', 'Daha fazla market gerektiği hiç söylenmiyor.', 'Haftada 2-3 kez gitmesi bir bilgi, düşüncesi değil.'] },
          { no: 28, q: '②やめてしまいましたとあるが、何をやめたのか。', opts: ['夫と二人で近所のスーパーに行くこと', '息子にインターネットスーパーで買い物をしてもらうこと', 'インターネットスーパーの使い方を息子に教えてもらうこと', '息子が紹介してくれたインターネットスーパーを利用すること'], a: 3, why: 'Önce “使ってみました” (denedim), sonra 1 ay sonra bıraktım → oğlunun tanıttığı internet marketini kullanmayı.', whyNot: ['Tam tersi: kocasıyla markete gitmeye geri döndü, onu seviyor.', 'Alışverişi oğlu yapmıyordu; kendisi kullandı.', 'Bıraktığı şey kullanım; öğretilmek değil.', ''] },
          { no: 29, q: '「私」は今、どんなことを大切だと思っているか。', opts: ['夫と息子と一緒に、家族みんなで近所のスーパーで買い物をすること', '夫と{相談|そうだん}しながら、インターネットスーパーで買いたい物を選ぶこと', '近所のスーパーで、夫と一緒に{実物|じつぶつ}を見て、品物を選んだり{探|さが}したりすること', 'おいしそうな品物や新鮮な品物がたくさんあるスーパーを、夫と探すこと'], a: 2, why: 'Son paragraf: kocasıyla gidip sebzeyi eline alıp seçmek, taze balığı kendi gözleriyle bulmak → 実物を見て選んだり探したり.', whyNot: ['Oğlu yalnız yaşıyor, birlikte gitmiyorlar.', 'İnternet marketini bıraktı.', '', 'İyi bir market ARAMAK değil, marketin içinde ürün seçmek değerli.'] },
        ],
      },
      {
        title: '(2) 分散型ホテル',
        passage: [
          { jp: '{普通|ふつう}、「ホテル」と聞いたら、{泊|と}まる部屋や{受付|うけつけ}、食事会場などが一つの建物の中にあるものをイメージするだろう。実際、今まで日本では、そのようなホテルでないと{営業|えいぎょう}できなかった。', tr: 'Genelde “otel” deyince odaların, resepsiyonun, yemek salonunun tek bir binada olduğu yeri hayal ederiz. Gerçekten de şimdiye kadar Japonya’da ancak böyle oteller işletilebiliyordu.' },
          { jp: 'しかし、最近、{法律|ほうりつ}が変わり、[[{各|かく}部屋や受付などが{別々|べつべつ}の建物に{分散|ぶんさん}していても、一つのホテルとして営業できるようになった]]。このようなホテルは[[「分散型ホテル」]]と呼ばれている。', tr: 'Ancak son zamanlarda yasa değişti; odalar ve resepsiyon ayrı ayrı binalara dağılmış olsa da tek bir otel olarak işletilebiliyor. Bu tür otellere “dağınık tip otel” deniyor.' },
          { jp: '分散型ホテルは、{歴史|れきし}のある古い町に多い。そして、ホテルの部屋、受付、食事会場などに使われている建物の多くは、歴史的な{価値|かち}がある古い家を{直|なお}したものだ。', tr: 'Dağınık oteller tarihî eski kasabalarda çoktur. Oda, resepsiyon ve yemek salonu olarak kullanılan binaların çoğu tarihî değeri olan eski evlerin onarılmış hâlidir.' },
          { jp: 'それらは町のあちこちにあるので、ホテルに泊まる客は、人々が生活している町の中を、行ったり来たりすることになる。すると、町のあちこちの店を客が利用するようになるので、町の{経済|けいざい}に良い{影響|えいきょう}が出る。', tr: 'Bunlar kasabanın dört bir yanında olduğu için konuklar, insanların yaşadığı kasabanın içinde gidip gelir. Böylece kasabadaki dükkânları kullanırlar ve kasaba ekonomisine iyi etki olur.' },
          { jp: '客には{不便|ふべん}なようにも思えるが、[[町の{日常|にちじょう}を見たり、その町らしい店を見つけたりしたい客にとっては、これが価値になるのだ]]。', tr: 'Konuk için zahmetli görünebilir; ama kasabanın gündelik hayatını görmek, o kasabaya özgü dükkânlar bulmak isteyen konuk için bu bir değerdir.' },
          { jp: '（注）分散する：分かれる', tr: '(Not) 分散する: dağılmak, ayrılmak' },
        ],
        items: [
          { no: 30, q: 'この文章によると、最近、日本で営業できるようになったのは、どのようなホテルか。', opts: ['泊まる部屋と受付はあるが、食事会場がないホテル', '泊まる部屋だけがあって、受付や食事会場がないホテル', '泊まる部屋や受付、食事会場などが、同じ建物の中にあるホテル', '泊まる部屋や受付、食事会場などが、それぞれ違う建物にあるホテル'], a: 3, why: 'Yasa değişti: 別々の建物に分散していても営業できる → bölümler farklı binalarda.', whyNot: ['Yemek salonu yok değil; sadece başka binada.', 'Resepsiyon ve salon var, ayrı binalarda.', 'Bu, eskiden beri olan normal otel; “yeni” değil.', ''] },
          { no: 31, q: '分散型ホテルは、どのような客に合っているか。', opts: ['泊まる部屋、受付、食事会場などの間の{移動|いどう}を、なるべく少なくしたい客', '歴史のある町に{興味|きょうみ}があるが、泊まるのは最近建てられた建物がいいと思う客', '歴史のある町を歩き回ったり、ふだんの町のようすを見たりしたい客', 'ホテルに泊まっているほかの客たちとの{交流|こうりゅう}を大切にしたい客'], a: 2, why: 'Son cümle: 町の日常を見たり、その町らしい店を見つけたりしたい客 → kasabayı gezip gündelik hâlini görmek isteyen.', whyNot: ['Dağınık otelde yürüme ÇOK; az hareket isteyen için zahmetli (不便).', 'Binalar yeni değil, onarılmış tarihî evler.', '', 'Diğer konuklarla kaynaşmadan hiç söz edilmiyor.'] },
          { no: 32, q: 'この文章全体のテーマは何か。', opts: ['歴史のあるホテルとその価値', '新しいタイプのホテルとその良さ', '日本のホテルに泊まる客の行動の変化', '新しく建てられたホテルが町の経済に{与|あた}える影響'], a: 1, why: 'Metin baştan sona “分散型ホテル” adlı yeni otel tipini ve faydalarını (ekonomi, kasabayı yaşamak) anlatıyor.', whyNot: ['Otelin kendisi tarihî değil; tarihî evler kullanılıyor, konu yeni sistem.', '', 'Genel müşteri davranışı değişimi değil; tek bir otel türü.', 'Oteller yeni inşa edilmiyor; ekonomi de sadece bir fayda.'] },
        ],
      },
    ],
  },
  {
    id: 'r6',
    part: '読解',
    title: '問題6 · 内容理解（長文）',
    how: 'Uzun bir hikâye, 4 soru, numaralı altı çizili yerler. Her soru kendi numarasının etrafında cevaplanır. Zaman çizgisine dikkat: “şimdi” ve “20 yıl önce” karışıyor — kim, ne zaman, ne yaptı, kâğıda yaz.',
    groups: [
      {
        title: '絵本の読み聞かせ',
        passage: [
          { jp: '「来月の{絵本|えほん}の読み聞かせ活動、やってみない？」と{妻|つま}が言った。小学校1年生の{娘|むすめ}のクラスでは、毎月1回、{生徒|せいと}の親の一人が、自分で選んだ絵本を教室で子供たちに読んであげている。', tr: '“Gelecek ayki resimli kitap okuma etkinliğini sen yapsana?” dedi karım. İlkokul 1. sınıftaki kızımın sınıfında her ay bir veli, kendi seçtiği resimli kitabı sınıfta çocuklara okuyor.' },
          { jp: '子供を本に{慣|な}れさせるための活動なのだが、参加できる親が少なくて先生が困っているそうだ。', tr: 'Çocukları kitaba alıştırmak için bir etkinlik ama katılabilen veli az olduğu için öğretmen zor durumdaymış.' },
          { jp: '妻は、[[「あなたが行ったら、きっと{京子|きょうこ}は{喜|よろこ}ぶよ。」]]と言った。私は、[[娘が喜ぶならと思って]]、やってみることにした。', tr: 'Karım “Sen gidersen Kyōko kesin sevinir.” dedi. Kızım sevinecekse diye düşünüp yapmaya karar verdim.' },
          { jp: '絵本は、[[私が子供のころに好きだった本]]を選んだ。[[とても面白い本だったから、今の子供たちも{興味|きょうみ}を持ってくれると思ったのだ]]。前の晩、妻と娘の前で読む練習をしてみた。', tr: 'Kitap olarak çocukken sevdiğim bir kitabı seçtim. Çok eğlenceli bir kitaptı, bugünün çocukları da ilgi duyar diye düşündüm. Önceki akşam karımla kızımın önünde okuma provası yaptım.' },
          { jp: '読み始めると、娘が「パパ、違うよ。」と言った。[[学校の読み聞かせでは、絵が見えるように、本を子供たちに向けて読むそうだ]]。やってみたが、本の横から字を読まなければならないので、思ったより大変だった。[[娘の前で練習してよかったと思った]]①。', tr: 'Okumaya başlayınca kızım “Baba, öyle değil.” dedi. Okuldaki okumada resimler görünsün diye kitap çocuklara çevrilerek okunuyormuş. Denedim; yazıları kitabın yanından okumak gerektiği için düşündüğümden zordu. Kızımın önünde prova yaptığıma iyi ki dedim.' },
          { jp: '当日、教室の外で待っていると、娘が呼びに来た。子供たちは教室の前の方に集まって{座|すわ}っていて、その前に置かれた小さないすに、娘が私を{連|つ}れて行ってくれた。', tr: 'O gün sınıfın dışında beklerken kızım beni çağırmaya geldi. Çocuklar sınıfın önünde toplanıp oturmuştu; kızım beni önlerine konmuş küçük bir sandalyeye götürdü.' },
          { jp: '私は立って読んだほうが絵を見せやすいと思ったので、いすには座らなかった。練習のおかげで、絵本は問題なく読めた。それに、[[{予想|よそう}]]②が当たり、内容にも興味を持ってもらえたようだ。みんなが「面白かった。」などと言ってくれた。', tr: 'Ayakta okursam resimleri daha kolay gösteririm diye sandalyeye oturmadım. Prova sayesinde kitabı sorunsuz okudum. Üstelik tahminim tuttu, içeriğe de ilgi duydular galiba. Herkes “Eğlenceliydi.” gibi şeyler söyledi.' },
          { jp: 'うちで娘に{感想|かんそう}を聞いてみたが、自分が用意したいすに座らなかったのが{不満|ふまん}だったそうだ。でも、[[「次は座ってね。」とも言っていた。「次は」と言うのだから]]、[[娘はきっとうれしかったのだろう]]③と思う。', tr: 'Evde kızıma izlenimini sordum; hazırladığı sandalyeye oturmamam onu memnun etmemiş. Ama “Bir dahakine otur, olur mu?” da dedi. “Bir dahakine” dediğine göre kızım kesin sevinmiştir diye düşünüyorum.' },
        ],
        items: [
          { no: 33, q: '「私」は、なぜ絵本の読み聞かせ活動に参加することにしたのか。', opts: ['いい絵本が見つけられなくて困っている先生を助けたかったから', '絵本を読むことになって困っている妻を助けたかったから', '「私」が絵本を読んだら娘が喜ぶと、妻が言ったから', '子供たちに絵本の良さを伝えたかったから'], a: 2, why: 'Karısı “sen gidersen Kyōko sevinir” dedi → 娘が喜ぶならと思って karar verdi.', whyNot: ['Öğretmenin sorunu kitap değil, katılan veli azlığı; ve kararın sebebi bu değil.', 'Karısı okuma görevi almamış, zor durumda da değil.', '', 'Kitabın güzelliğini aktarmak sebep olarak geçmiyor.'] },
          { no: 34, q: '①娘の前で練習してよかったと思ったとあるが、なぜか。', opts: ['娘が絵本の内容に興味を持ってくれたから', '違う絵本のほうがいいと娘が言ってくれたから', '学校での読み聞かせのやり方を知ることができたから', '本の横からでも字がうまく読める方法を娘が教えてくれたから'], a: 2, why: 'Kızı “Baba, öyle değil” deyip okuldaki yöntemi (kitabı çocuklara çevirerek okuma) öğretti → doğru yöntemi öğrendi.', whyNot: ['Kızın içeriğe ilgisinden söz edilmiyor.', 'Kızı kitabı değiştir demedi; okuma biçimini düzeltti.', '', 'Yandan okuma yöntemi öğretmedi; sadece kitabı çevirmeyi söyledi, yandan okumak zordu.'] },
          { no: 35, q: '②予想とあるが、どのような予想か。', opts: ['先生が選んでくれた絵本なので、子供たちは興味を持つだろう。', '生徒の親たちが選んだ絵本なので、子供たちも好きになるだろう。', '今の子供たちに人気がある絵本なので、子供たちはとても喜ぶだろう。', '自分が昔読んでとても面白かった絵本なので、今の子供たちも興味を持つだろう。'], a: 3, why: '2. paragraf: çocukken sevdiği kitabı seçti, “çok eğlenceliydi, bugünün çocukları da ilgi duyar” diye düşündü — tahmin buydu.', whyNot: ['Kitabı öğretmen değil “ben” seçti.', 'Velilerin topluca seçtiği bir kitap değil; kendi seçimi.', 'Bugün popüler değil, babanın çocukluğundan kalma kitap.', ''] },
          { no: 36, q: '③娘はきっとうれしかったのだろうとあるが、「私」はなぜそう思ったのか。', opts: ['娘が「面白かった。」と言ってくれたから', '娘が、ほかの子供たちの感想をうれしそうに伝えてくれたから', '娘が、いすを用意して「私」を{歓迎|かんげい}していたとわかったから', '娘の言葉から、また読み聞かせに来てほしいという気持ちを感じたから'], a: 3, why: '“「次は」と言うのだから” → “bir dahakine” demesi, babasının yine gelmesini istediğini gösteriyor.', whyNot: ['“面白かった” diyenler sınıftaki çocuklar; kızının sözü değil.', 'Kızı başkalarının izlenimini aktarmadı.', 'Sandalye konusunda aslında memnuniyetsizdi (不満); gerekçe bu değil.', ''] },
        ],
      },
    ],
  },
  {
    id: 'r7',
    part: '読解',
    title: '問題7 · 情報検索',
    how: 'Bir ilan/broşür ve 2 soru. Metnin hepsini okuma! Soruda verilen koşulları (hangi kurs, öğleden sonra, kaç kişi, otelde kalıyor mu) yaz; ilanda sadece o koşulun satırını bul. ※ ile başlayan notlar (indirim, istisna) hep bir sorunun cevabıdır.',
    groups: [
      {
        title: '{鳥山|とりやま}図書館 · 図書館内の席の利用について',
        passage: [
          { jp: '鳥山図書館には4{種類|しゅるい}の席があります。目的に合わせてご利用ください。', tr: 'Toriyama Kütüphanesi’nde 4 tür oturma yeri var. Amacınıza göre kullanın.' },
          { jp: '[[{読書席|どくしょせき}A（30席）：図書館の{資料|しりょう}を読む席です。パソコンを使うことはできません。── {制限|せいげん}なし]]', tr: 'Okuma yeri A (30): kütüphane materyalini okumak için. Bilgisayar kullanılamaz. — Sınır yok.' },
          { jp: '[[読書席B（15席）：図書館の資料を読んだり、持ってきた資料を使って勉強したりする席です。自分のパソコンを持ってきて使うことができます。── 1日1回、1時間30分まで]]', tr: 'Okuma yeri B (15): kütüphane materyalini okumak ya da getirdiğin materyalle çalışmak için. Kendi bilgisayarını getirip kullanabilirsin. — Günde 1 kez, en çok 1,5 saat.' },
          { jp: '[[{学習席|がくしゅうせき}（15席）：学生や{生徒|せいと}の方が、図書館の資料を読んだり、持ってきた資料を使って勉強したりする席です。自分のパソコンを持ってきて使うことができます。── 1日1回、3時間まで]]', tr: 'Çalışma yeri (15): öğrenciler için okuma ve kendi materyaliyle çalışma. Kendi bilgisayarını kullanabilirsin. — Günde 1 kez, en çok 3 saat.' },
          { jp: 'インターネット席（5席）：インターネットが利用できるパソコンが置いてある席です。図書館のパソコンを使って、{情報|じょうほう}を集めたい方が利用できます。── 1日1回、1時間まで', tr: 'İnternet yeri (5): internete bağlı bilgisayar bulunan yer; kütüphanenin bilgisayarıyla bilgi toplamak isteyenler için. — Günde 1 kez, en çok 1 saat.' },
          { jp: '■ 席の利用可能時間（図書館の{開館|かいかん}・{閉館|へいかん}時間と同じ）[[{平日|へいじつ} 9:00〜20:00 ／ {土日祝日|どにちしゅくじつ} 9:00〜18:00]]', tr: '■ Kullanım saatleri (kütüphane açılış-kapanışıyla aynı): hafta içi 9:00–20:00 / cumartesi, pazar, tatil 9:00–18:00' },
          { jp: '※読書席A以外は、利用の回数と時間の制限があります。上の表をご{確認|かくにん}ください。', tr: '※ Okuma yeri A dışındakilerde kullanım sayısı ve süre sınırı var. Yukarıdaki tabloya bakın.' },
          { jp: '■ 席の利用方法 ・読書席Aは申し込み{不要|ふよう}です。空いている席をご利用ください。[[・読書席Bと学習席とインターネット席の利用には、申し込みが必要です。利用を{希望|きぼう}する方は、図書館の{貸|か}し出しカードを{受付|うけつけ}にお持ちください。]]', tr: '■ Kullanım: A için başvuru gerekmez, boş yere oturun. B, çalışma yeri ve internet yeri için başvuru gerekir; isteyenler ödünç kartını resepsiyona getirsin.' },
        ],
        items: [
          { no: 37, q: '会社員の{森山|もりやま}さんは、水曜日か土曜日の17時以降に、鳥山図書館にある資料を読みに行こうと思っている。同じ席を2時間利用したいが、何曜日に、どの席を利用すればいいか。', opts: ['水曜日に、読書席Aを利用する。', '水曜日に、読書席Aか読書席Bを利用する。', '土曜日に、読書席Aを利用する。', '土曜日に、読書席Aか読書席Bを利用する。'], a: 0, why: '17:00’den sonra 2 saat → cumartesi 18:00’de kapanır (1 saat kalır) → çarşamba (20:00’ye kadar). 2 saat: B en çok 1,5 saat; 学習席 öğrenciler için → sınırsız A.', whyNot: ['', 'B en çok 1 saat 30 dakika; 2 saate yetmez.', 'Cumartesi 18:00’de kapanıyor; 17’den sonra 2 saat olmaz.', 'Hem cumartesi saati yetmez hem B süresi yetmez.'] },
          { no: 38, q: '高校生のクレアさんは、鳥山図書館で、平日の15時ごろから1時間勉強をしたいと思っている。勉強には自分のパソコンを使いたい。クレアさんはどうすればいいか。', opts: ['貸し出しカードを持って受付に行き、読書席Bか学習席の申し込みをする。', '貸し出しカードを持って受付に行き、学習席かインターネット席の申し込みをする。', '読書席Bか学習席を利用する。申し込みは必要ない。', '学習席かインターネット席を利用する。申し込みは必要ない。'], a: 0, why: 'Kendi bilgisayarı → B ya da 学習席 (A’da bilgisayar yasak, internet yeri kütüphanenin bilgisayarı). İkisi de başvuru + ödünç kartı ister.', whyNot: ['', 'İnternet yeri kütüphanenin bilgisayarı içindir; kendi bilgisayarı için değil.', 'B ve 学習席 başvuru İSTER; sadece A istemez.', 'İnternet yeri yanlış tür, ayrıca başvuru gerekir.'] },
        ],
      },
    ],
  },
]
