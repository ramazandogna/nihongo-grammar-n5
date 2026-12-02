import type { ExamSection } from '@/pages/past-n3/types'

/** JLPT N3, Aralık 2022 — 言語知識（文字・語彙）. */
export const MOJI: ExamSection[] = [
  {
    id: 'm1',
    part: '文字・語彙',
    title: '問題1 · 漢字読み',
    how: 'Altı çizili kanjinin okunuşunu seç. Tuzaklar hep aynı: uzun/kısa ses (しゅ ↔ しゅう), ゛ (かん ↔ がん), っ ve benzer okunuşlu başka bir kelime. Önce kelimeyi parçalarına ayır, her kanjinin bildiğin okunuşunu birleştir.',
    groups: [
      {
        items: [
          { no: 1, q: 'この店では、いろいろな[容器]を売っています。', opts: ['ようぎ', 'ようき', 'どうぐ', 'どうく'], a: 1, why: '容器 ようき = kap, saklama kabı. 容 よう (内容 ないよう içerik) + 器 き (食器 しょっき, 楽器 がっき). Dükkânda satılan çeşitli kaplar.', whyNot: ['ようぎ = 容疑 (şüphe, zan); 器 burada き okunur, ゛ yok.', '', 'どうぐ = 道具 (alet); başka kanjiler, 容 どう okunmaz.', 'どうく diye bir kelime yok; uydurma tuzak.'] },
          { no: 2, q: '山本さんは何と何を[比べた]んですか。', opts: ['くらべた', 'ならべた', 'しらべた', 'えらべた'], a: 0, why: '比べる くらべる = karşılaştırmak. 何と何を比べた = neyi neyle karşılaştırdı. 比 kanjisi 比較 ひかく (karşılaştırma) kelimesinde de geçer.', whyNot: ['', 'ならべる = 並べる (sıraya dizmek); 並 kanjisi.', 'しらべる = 調べる (araştırmak); 調 kanjisi.', 'えらべた = 選べた (seçebildi, olabilirlik); 選 kanjisi, “何と何を” ile de uymaz.'] },
          { no: 3, q: '{書類|しょるい}が[複数]あるので、{間違|まちが}えないでください。', opts: ['ふくす', 'ふうすう', 'ふくすう', 'ふうす'], a: 2, why: '複数 ふくすう = birden fazla, çoğul. 複 ふく (複雑 ふくざつ) + 数 すう (人数 にんずう, 数学 すうがく). Belgeler birden fazla, karıştırmayın.', whyNot: ['ふくす = 服す (boyun eğmek); 数 すう uzun okunur, kısaltılmış tuzak.', 'ふうすう: 複 ふう diye uzatılmaz.', '', 'ふうす: iki hece de yanlış uzunlukta; böyle bir kelime yok.'] },
          { no: 4, q: '昨日病院で[血圧]を{計|はか}りました。', opts: ['けつあつ', 'けつやつ', 'ちあつ', 'ちやつ'], a: 0, why: '血圧 けつあつ = tansiyon. 血 tek başına ち (kan) ama birleşik kelimede けつ (血液 けつえき); 圧 あつ (気圧 きあつ). Hastanede tansiyon ölçtürmek.', whyNot: ['', 'けつやつ: 圧 やつ okunmaz.', 'ちあつ: 血 birleşik kelimede ち değil けつ okunur.', 'ちやつ: iki okunuş da yanlış.'] },
          { no: 5, q: 'ここから見る[夕日]はきれいだ。', opts: ['ゆび', 'ゆひ', 'ゆうび', 'ゆうひ'], a: 3, why: '夕日 ゆうひ = batan güneş. 夕 ゆう (夕方 ゆうがた, 夕飯 ゆうはん) + 日 ひ. Buradan görülen gün batımı güzel.', whyNot: ['ゆび = 指 (parmak); 夕 kısa okunmaz.', 'ゆひ: 夕 uzun ゆう okunur; kısaltılmış tuzak.', 'ゆうび = 優美 (zarif); 日 burada ゛ almaz.', ''] },
          { no: 6, q: 'そこに一人で行くのは[難しい]と思います。', opts: ['きびしい', 'めずらしい', 'さびしい', 'むずかしい'], a: 3, why: '難しい むずかしい = zor. 難 kanjisi 困難 こんなん (güçlük) kelimesinde de var. Oraya tek başına gitmek zor.', whyNot: ['きびしい = 厳しい (sert, katı); 厳 kanjisi.', 'めずらしい = 珍しい (nadir); 珍 kanjisi.', 'さびしい = 寂しい (yalnız, hüzünlü); 寂 kanjisi.', ''] },
          { no: 7, q: '{中村|なかむら}さんから{出張|しゅっちょう}の[件]でお電話がありました。', opts: ['けい', 'よう', 'けん', 'よん'], a: 2, why: '件 けん = mesele, konu. 〜の件で = ~ konusuyla ilgili (iş Japoncası). 事件 じけん, 用件 ようけん kelimelerinde de けん.', whyNot: ['けい = 係/系 vb.; 件 けい okunmaz.', 'よう = 用 (iş, mesele); anlam yakın ama kanji 用.', '', 'よん = 四 (dört); ilgisiz.'] },
          { no: 8, q: 'ここを[横断]するときは気をつけてください。', opts: ['おうざん', 'おうだん', 'きだん', 'きざん'], a: 1, why: '横断 おうだん = (yolun) karşıya geçmek. 横 おう (yatay) + 断 だん (切断 せつだん). 横断歩道 おうだんほどう = yaya geçidi.', whyNot: ['おうざん: 断 ざん okunmaz.', '', 'きだん: 横 き okunmaz (基壇 gibi başka kelime).', 'きざん: iki okunuş da yanlış.'] },
        ],
      },
    ],
  },
  {
    id: 'm2',
    part: '文字・語彙',
    title: '問題2 · 表記',
    how: 'Hiragana yazılan kelimenin doğru kanjisini seç. Şıklar aynı okunan ya da birbirine benzeyen kanjilerdir: anlamdan git. Kelimenin ne demek olduğunu bul, sonra o anlamı taşıyan kanjiyi seç.',
    groups: [
      {
        items: [
          { no: 9, q: '車から出て、外の{空気|くうき}を[すった]。', opts: ['吹った', '呼った', '吸った', '叫った'], a: 2, why: '吸う すう = (nefes) çekmek, içine çekmek. Dışarının havasını çektim. 吸 kanjisinde 口 ağız var; 呼吸 こきゅう = solunum.', whyNot: ['吹く ふく = üflemek/esmek; 吹った diye bir biçim yok.', '呼ぶ よぶ = çağırmak; すう okunmaz.', '', '叫ぶ さけぶ = bağırmak; すう okunmaz.'] },
          { no: 10, q: 'あしたのアルバイトは、いつもより時間が[みじかい]。', opts: ['早い', '長い', '短い', '遅い'], a: 2, why: '短い みじかい = kısa. Yarınki iş her zamankinden kısa sürecek.', whyNot: ['早い はやい = erken/hızlı.', '長い ながい = uzun; anlamın tersi.', '', '遅い おそい = geç/yavaş.'] },
          { no: 11, q: '今日は少し、[い]の{調子|ちょうし}がよくない。', opts: ['肩', '胃', '腰', '肌'], a: 1, why: '胃 い = mide. 胃の調子が悪い = midem pek iyi değil. Hepsi vücut kanjisi (⺼ 月 parçalı), okunuştan seç.', whyNot: ['肩 かた = omuz.', '', '腰 こし = bel.', '肌 はだ = cilt.'] },
          { no: 12, q: 'その話を聞いて、みんなが[えがお]になった。', opts: ['楽顔', '悲顔', '泣顔', '笑顔'], a: 3, why: '笑顔 えがお = gülen yüz, gülümseme. 笑 (gülmek) + 顔 (yüz). Özel okunuş: え+がお.', whyNot: ['楽顔 diye bir kelime yok.', '悲顔 diye bir kelime yok; 悲 = üzüntü.', '泣顔 = 泣き顔 なきがお (ağlayan yüz); えがお okunmaz.', ''] },
          { no: 13, q: '[こくばん]を見てください。', opts: ['黒板', '黒坂', '告板', '告坂'], a: 0, why: '黒板 こくばん = kara tahta. 黒 こく (siyah) + 板 ばん (tahta, levha).', whyNot: ['', '坂 さか = yokuş; 板 ile karıştırılan şekil tuzağı.', '告 こく = bildirmek; aynı okunuş ama “siyah” anlamı yok.', 'İki kanji de yanlış.'] },
          { no: 14, q: 'それは[いっぱんてき]なことだと思う。', opts: ['一段的', '一般的', '一役的', '一設的'], a: 1, why: '一般的 いっぱんてき = genel, yaygın. 一般 いっぱん = genel; 〜的 = -sel.', whyNot: ['一段 いちだん = bir basamak; ぱん okunmaz.', '', '一役 ひとやく = bir görev; anlamsız.', '設 せつ = kurmak; böyle kelime yok.'] },
        ],
      },
    ],
  },
  {
    id: 'm3',
    part: '文字・語彙',
    title: '問題3 · 文脈規定',
    how: 'Boşluğa anlamca uyan kelimeyi seç. Önce cümlenin tamamını oku; boşluğun önü ve arkası (hangi partikel, hangi fiil) çoğu şıkkı eler. Kalıp öbekleri (洗濯物を干す, 前の車を追い越す) ezberlemek çok kazandırır.',
    groups: [
      {
        items: [
          { no: 15, q: '田中さんは私のめいと{結婚|けっこん}したので、私たちは（　）になりました。', opts: ['{夫婦|ふうふ}', '{家内|かない}', '{親戚|しんせき}', '{兄弟|きょうだい}'], a: 2, why: '親戚 しんせき = akraba. Tanaka yeğenimle (めい) evlendi → biz akraba olduk.', whyNot: ['夫婦 = karı-koca; Tanaka yeğenle evlendi, benimle değil.', '家内 = (kendi) karım; kişiler arası ilişki değil.', '', '兄弟 = kardeşler; evlilikle kardeş olunmaz.'] },
          { no: 16, q: '昨日は駅で、学生時代の友達に（　）会って、びっくりした。', opts: ['ついでに', '{当然|とうぜん}', 'たまに', '{偶然|ぐうぜん}'], a: 3, why: '偶然 ぐうぜん = tesadüfen. Beklemediği bir karşılaşma → びっくりした (şaşırdım).', whyNot: ['ついでに = (başka işin) yanı sıra; tesadüf değil, bilinçli.', '当然 = doğal olarak; o zaman şaşırmazdı.', 'たまに = ara sıra; tek bir dünkü olayı anlatırken uymaz.', ''] },
          { no: 17, q: '{洗剤|せんざい}は{種類|しゅるい}が多いので、どれを買おうか（　）しまう。', opts: ['{迷|まよ}って', '{騒|さわ}いで', '{疑|うたが}って', '{飽|あ}きて'], a: 0, why: '迷う まよう = kararsız kalmak. Deterjan çeşidi çok → hangisini alsam diye kararsız kalıyorum. 〜か迷う kalıbı.', whyNot: ['', '騒ぐ = gürültü yapmak; seçim bağlamına uymaz.', '疑う = şüphelenmek; “hangisini alsam” ile kullanılmaz.', '飽きる = bıkmak; çeşit çokluğu karar vermeyi zorlaştırır, bıkkınlık değil.'] },
          { no: 18, q: '足に（　）合う靴がなかなか見つからない。', opts: ['はっきり', 'ぴったり', 'うっかり', 'がっかり'], a: 1, why: 'ぴったり合う = tam oturmak, cuk diye uymak. Ayağıma tam uyan ayakkabı bulamıyorum.', whyNot: ['はっきり = açıkça, net; ayakkabı uyumu için kullanılmaz.', '', 'うっかり = dalgınlıkla; hata için.', 'がっかり = hayal kırıklığı; duygu bildirir.'] },
          { no: 19, q: '天気がいいので、庭に{洗濯物|せんたくもの}を（　）。', opts: ['{混|ま}ぜた', '{揚|あ}げた', '{干|ほ}した', 'こぼした'], a: 2, why: '洗濯物を干す = çamaşır asmak (kurutmak). Hava güzel → bahçeye çamaşır astım.', whyNot: ['混ぜる = karıştırmak.', '揚げる = kızartmak (yağda).', '', 'こぼす = dökmek (sıvı); çamaşırla uymaz.'] },
          { no: 20, q: '今日の{晩|ばん}ご飯は、森さんが教えてくれた日本料理の（　）を見て作りました。', opts: ['メッセージ', 'レシピ', 'サイン', 'アナウンス'], a: 1, why: 'レシピ = yemek tarifi. Tarife bakarak yaptım.', whyNot: ['メッセージ = mesaj; yemek yapmaya kılavuz değil.', '', 'サイン = imza/işaret.', 'アナウンス = anons.'] },
          { no: 21, q: '映画の中に（　）する男性が、父にそっくりだった。', opts: ['{発生|はっせい}', '{支出|ししゅつ}', '{掲示|けいじ}', '{登場|とうじょう}'], a: 3, why: '登場 とうじょう = (sahnede, filmde) ortaya çıkmak, rol almak. Filmde çıkan adam babama çok benziyordu.', whyNot: ['発生 = (olay, sorun) meydana gelmek; insan için değil.', '支出 = harcama.', '掲示 = ilan asmak.', ''] },
          { no: 22, q: '{大勢|おおぜい}の前で歌うのは初めてだったので、（　）した。', opts: ['どきどき', 'だぶだぶ', 'ぐうぐう', 'ざあざあ'], a: 0, why: 'どきどきする = kalbi küt küt atmak, heyecanlanmak. İlk kez kalabalık önünde şarkı.', whyNot: ['', 'だぶだぶ = bol (kıyafet).', 'ぐうぐう = horlama / mide guruldaması.', 'ざあざあ = sağanak yağmur sesi.'] },
          { no: 23, q: 'ホテルで海側の部屋を（　）したが、空いていなかった。', opts: ['{納得|なっとく}', '{承知|しょうち}', '{希望|きぼう}', '{準備|じゅんび}'], a: 2, why: '希望 きぼう = istek, talep. Deniz tarafı oda istedim ama boş değildi.', whyNot: ['納得 = ikna olmak, kabul etmek; oda için değil.', '承知 = bilmek/kabul etmek (otel personelinin sözü).', '', '準備 = hazırlamak; müşteri odayı hazırlamaz.'] },
          { no: 24, q: '夜になると、{隣|となり}の家の犬が（　）ので、うるさくてなかなか眠れない。', opts: ['ほえる', 'ひびく', 'しゃべる', 'どなる'], a: 0, why: 'ほえる (吠える) = havlamak. Komşunun köpeği havlıyor → gürültü.', whyNot: ['', 'ひびく = yankılanmak; özne ses olur, köpek değil.', 'しゃべる = konuşmak/gevezelik; köpek konuşmaz.', 'どなる = (insan) bağırıp çağırmak.'] },
          { no: 25, q: 'この道は{狭|せま}いので、前の車を（　）のは{危険|きけん}ですよ。', opts: ['{飛|と}び{出|だ}す', '{追|お}い{越|こ}す', '{押|お}し{込|こ}む', '{取|と}り{替|か}える'], a: 1, why: '追い越す = sollamak, geçmek. Dar yolda önündeki arabayı sollamak tehlikeli.', whyNot: ['飛び出す = fırlamak; “前の車を” nesnesini almaz.', '', '押し込む = itip sokmak.', '取り替える = değiştirmek.'] },
        ],
      },
    ],
  },
  {
    id: 'm4',
    part: '文字・語彙',
    title: '問題4 · 言い換え類義',
    how: 'Altı çizili kelimeye anlamca en yakın şıkkı seç. Kelimeyi bilmiyorsan, kanjilerinin anlamından tahmin et (指定 = gösterip belirlemek). Şıkkı cümleye koyup aynı anlam kalıyor mu kontrol et.',
    groups: [
      {
        items: [
          { no: 26, q: 'もう少し時間を[あたえよう]と思う。', opts: ['あげよう', 'もらおう', '作ろう', '使おう'], a: 0, why: '与える あたえる = vermek. あげる = vermek (karşıya). Biraz daha zaman tanıyayım.', whyNot: ['', 'もらう = almak; yön ters.', '作る = yapmak; anlam farklı.', '使う = kullanmak.'] },
          { no: 27, q: 'ここは車が[ずいぶん]多いですね。', opts: ['{最|もっと}も', '{非常|ひじょう}に', 'まあまあ', 'やっぱり'], a: 1, why: 'ずいぶん = epey, çok. 非常に = son derece, çok.', whyNot: ['最も = en; karşılaştırma bildirir.', '', 'まあまあ = idare eder; az derece.', 'やっぱり = beklendiği gibi; derece değil.'] },
          { no: 28, q: '{荷物|にもつ}は、[{指定|してい}の]場所に置いてください。', opts: ['決められた', '空いている', '近くの', 'ほかの'], a: 0, why: '指定 してい = belirlenmiş, gösterilmiş. 指定の場所 = belirlenen yer = 決められた場所. 指定席 = numaralı koltuk.', whyNot: ['', '空いている = boş; belirlenmiş olması gerekmez.', '近くの = yakındaki.', 'ほかの = başka.'] },
          { no: 29, q: '山田さんの話を聞くまでは[{不安|ふあん}]だった。', opts: ['{賛成|さんせい}', '{大変|たいへん}', '{心配|しんぱい}', '{反対|はんたい}'], a: 2, why: '不安 = huzursuz, endişeli. 心配 = endişe.', whyNot: ['賛成 = katılmak, desteklemek.', '大変 = zor, berbat; duygu değil durum.', '', '反対 = karşı çıkmak.'] },
          { no: 30, q: '[スケジュール]は{川井|かわい}さんに聞いてください。', opts: ['{行|い}き{方|かた}', '{理由|りゆう}', 'やり方', '{予定|よてい}'], a: 3, why: 'スケジュール = program, takvim = 予定.', whyNot: ['行き方 = nasıl gidileceği.', '理由 = sebep.', 'やり方 = yapılış yöntemi.', ''] },
        ],
      },
    ],
  },
  {
    id: 'm5',
    part: '文字・語彙',
    title: '問題5 · 用法',
    how: 'Kelimenin doğru kullanıldığı cümleyi seç. Her şıkta kelimenin yerine bildiğin bir eş anlamlıyı koy: anlamlı olan tek cümle doğrudur. Diğer şıklar başka bir kelimenin işini yaptırıyor.',
    groups: [
      {
        items: [
          { no: 31, q: '{発展|はってん}', opts: ['毎朝ジョギングを続けたら、健康が[発展]するだろう', 'テレビで紹介されてから、この店は客の数が[発展]した', '林さんは中学校のとき、成績が急に[発展]したそうだ', 'この町は歴史的な建物が多く、観光地として[発展]してきた'], a: 3, why: '発展 = (şehir, ülke, sektör) gelişmek, büyümek. Kasaba turizm yeri olarak gelişti ✓.', whyNot: ['Sağlık için 発展 değil, よくなる / 健康になる.', 'Sayı için 増えた (arttı) kullanılır.', 'Notlar için 上がった / 伸びた kullanılır.', ''] },
          { no: 32, q: 'だく（{抱|だ}く）', opts: ['朝作ったお弁当を大きめのハンカチで[だいて]かばんに入れた', '生まれた子を初めて[だいた]とき、とても小さくて軽いと感じた', 'けがをしないように、包丁をしっかり[だいて]魚を切った', '引っ越しのとき運びやすいように、本や雑誌をひもで[だいた]'], a: 1, why: '抱く だく = kollarına almak, kucaklamak. Yeni doğan bebeği ilk kez kucağına aldığında ✓.', whyNot: ['Mendile sarmak = 包んで.', '', 'Bıçağı sıkı tutmak = 握って.', 'İple bağlamak = しばった / 結んだ.'] },
          { no: 33, q: '{原料|げんりょう}', opts: ['ここから見える景色を[原料]にして、抽象的な絵をかくつもりだ', '大学を卒業したら、留学の経験を[原料]にして仕事がしたい', 'このドラマは、海外の小説を[原料]にしたそうです', '牛乳を[原料]にして、チーズやバターが作られます'], a: 3, why: '原料 = hammadde. Süt peynir ve tereyağının hammaddesi ✓.', whyNot: ['Resmin esin kaynağı = 題材 / モデル.', 'Deneyimi kullanmak = 生かして.', 'Dizinin kaynağı roman = 原作.', ''] },
          { no: 34, q: '{異常|いじょう}', opts: ['今年の夏は[異常]な暑さで、エアコンがよく売れたそうだ', 'その色は見えにくいので、赤などの[異常]な色を使ってください', '妹の作文は上手に書けていたが、[異常]な漢字が一つあった', '姉の靴は、私とは[異常]なサイズなので、借りることができない'], a: 0, why: '異常 = anormal, olağan dışı. 異常な暑さ = olağan dışı sıcak ✓.', whyNot: ['', 'Göze çarpan renk = 目立つ色.', 'Yanlış kanji = 間違った漢字.', 'Farklı numara = 違うサイズ.'] },
          { no: 35, q: '{重|かさ}なる', opts: ['A銀行とB銀行が[重なって]、新しい銀行ができました', '私たちの研究会に、来月から新しい仲間が[重なります]', '子どもの運動会が大切な会議と[重なった]、見に行けない', '貯金がたくさん[重なったら]、車を買おうと思っている'], a: 2, why: '重なる = üst üste gelmek, (tarih) çakışmak. Spor günü önemli toplantıyla çakıştı ✓.', whyNot: ['Bankaların birleşmesi = 合併して.', 'Yeni arkadaşın katılması = 加わります.', '', 'Birikimin artması = たまったら.'] },
        ],
      },
    ],
  },
]
