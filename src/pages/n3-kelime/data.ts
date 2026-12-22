/**
 * N3 kelime grupları: vücut, duygular, sık sıfatlar.
 * Örnek cümleler `{漢字|かな}` notasyonuyla; kelimenin kendisi örnekte
 * aynen `{w|r}` olarak geçiyorsa bağlam (文脈規定) sorusu üretilir.
 */
export interface Word {
  w: string
  r: string
  tr: string
  icon: string
  ex: string
  exTr: string
  /** Radikal / sınav ipucu. */
  tip?: string
  /** Alt grup (duygular: olumlu/olumsuz/kaygı; vücut: uzuv/ifade). */
  sub?: string
  /** Zıt anlamlısı (sıfat çiftleri). */
  pair?: string
  /** Karıştırılan görünüşü benzer yazımlar (表記 tuzakları). */
  look?: string[]
}

export interface Group {
  id: 'body' | 'feel' | 'adj'
  title: string
  jp: string
  icon: string
  lead: string
  subs: { id: string; label: string }[]
  exam: { title: string; steps: string[] }[]
  words: Word[]
}

const body: Word[] = [
  { sub: 'part', w: '頭', r: 'あたま', tr: 'baş, kafa', icon: 'puzzle', ex: '{朝|あさ}から{頭|あたま}が{痛|いた}い。', exTr: 'Sabahtan beri başım ağrıyor.', tip: '頁 (おおがい) = baş/yüz: 頭・顔・額 hepsinde var.' },
  { sub: 'part', w: '顔', r: 'かお', tr: 'yüz', icon: 'smile', ex: '{顔|かお}を{洗|あら}ってから{出|で}かけた。', exTr: 'Yüzümü yıkayıp çıktım.', tip: 'Sağda 頁 = baş/yüz radikali.' },
  { sub: 'part', w: '目', r: 'め', tr: 'göz', icon: 'eye', ex: '{目|め}が{赤|あか}いですね。{眠|ねむ}いですか。', exTr: 'Gözlerin kırmızı. Uykun mu var?', tip: '目 radikali: 見・眠・眼 → görme.' },
  { sub: 'part', w: '耳', r: 'みみ', tr: 'kulak', icon: 'ear', ex: '{祖父|そふ}は{耳|みみ}が{遠|とお}い。', exTr: 'Dedem ağır işitiyor.', tip: '耳が遠い = iyi duymamak (deyim).' },
  { sub: 'part', w: '鼻', r: 'はな', tr: 'burun', icon: 'search', ex: '{風邪|かぜ}で{鼻|はな}が{詰|つ}まっている。', exTr: 'Soğuk algınlığından burnum tıkalı.', tip: 'はな: 花 (çiçek) ile aynı okunuş — yazımda dikkat!', look: ['花'] },
  { sub: 'part', w: '口', r: 'くち', tr: 'ağız', icon: 'speak', ex: '{口|くち}を{大|おお}きく{開|あ}けてください。', exTr: 'Ağzınızı büyükçe açın.' },
  { sub: 'part', w: '歯', r: 'は', tr: 'diş', icon: 'sparkle', ex: '{寝|ね}る{前|まえ}に{歯|は}を{磨|みが}く。', exTr: 'Yatmadan önce dişlerimi fırçalarım.', tip: '歯医者 = はいしゃ (diş hekimi).' },
  { sub: 'part', w: '舌', r: 'した', tr: 'dil (organ)', icon: 'talk', ex: '{熱|あつ}いスープで{舌|した}をやけどした。', exTr: 'Sıcak çorbayla dilimi yaktım.', tip: 'した = 下 (alt) ile aynı okunuş.', look: ['下'] },
  { sub: 'part', w: '首', r: 'くび', tr: 'boyun', icon: 'mountain', ex: '{首|くび}が{長|なが}い{動物|どうぶつ}はキリンだ。', exTr: 'Boynu uzun hayvan zürafadır.', tip: '首になる = işten kovulmak.' },
  { sub: 'part', w: '肩', r: 'かた', tr: 'omuz', icon: 'question', ex: '{仕事|しごと}のしすぎで{肩|かた}がこる。', exTr: 'Fazla çalışmaktan omuzlarım tutuluyor.', tip: '月 (にくづき) = et/vücut: 肩・胸・腕・腰・背・脳.' },
  { sub: 'part', w: '胸', r: 'むね', tr: 'göğüs', icon: 'wind', ex: '{試験|しけん}の{前|まえ}は{胸|むね}がどきどきする。', exTr: 'Sınavdan önce kalbim (göğsüm) küt küt atar.', tip: '月 = vücut.' },
  { sub: 'part', w: '背中', r: 'せなか', tr: 'sırt', icon: 'bag', ex: '{背中|せなか}がかゆい。', exTr: 'Sırtım kaşınıyor.', tip: '背 = せ (boy da demek: 背が高い).' },
  { sub: 'part', w: '腕', r: 'うで', tr: 'kol; beceri', icon: 'sport', ex: '{彼|かれ}は{料理|りょうり}の{腕|うで}がいい。', exTr: 'Onun yemek becerisi iyi.', tip: '月 + 宛. 腕がいい = becerikli.' },
  { sub: 'part', w: '手', r: 'て', tr: 'el', icon: 'hand', ex: 'ご{飯|はん}の{前|まえ}に{手|て}を{洗|あら}おう。', exTr: 'Yemekten önce ellerimizi yıkayalım.', tip: '扌 (てへん) = el: 持・打・押・投.' },
  { sub: 'part', w: '指', r: 'ゆび', tr: 'parmak', icon: 'pin', ex: '{指|ゆび}で{地図|ちず}を{指|さ}した。', exTr: 'Haritayı parmağımla gösterdim.', tip: '扌 = el. 指す (さす) = işaret etmek.' },
  { sub: 'part', w: '爪', r: 'つめ', tr: 'tırnak', icon: 'art', ex: '{爪|つめ}が{伸|の}びたから{切|き}る。', exTr: 'Tırnaklarım uzadı, keseceğim.' },
  { sub: 'part', w: '腰', r: 'こし', tr: 'bel', icon: 'person', ex: '{重|おも}い{荷物|にもつ}で{腰|こし}を{痛|いた}めた。', exTr: 'Ağır yük yüzünden belimi incittim.', tip: '月 + 要 (önemli): vücudun “önemli” yeri.' },
  { sub: 'part', w: 'お腹', r: 'おなか', tr: 'karın', icon: 'food', ex: 'お{腹|なか}が{空|す}いた。', exTr: 'Karnım acıktı.', tip: '腹 tek başına はら: 腹が立つ = sinirlenmek!' },
  { sub: 'part', w: '足', r: 'あし', tr: 'ayak, bacak', icon: 'train', ex: '{足|あし}が{疲|つか}れた。', exTr: 'Ayaklarım yoruldu.', tip: '足りる (たりる) = yetmek — aynı kanji!' },
  { sub: 'part', w: '膝', r: 'ひざ', tr: 'diz', icon: 'train', ex: '{転|ころ}んで{膝|ひざ}をけがした。', exTr: 'Düşüp dizimi yaraladım.', tip: '月 = vücut.' },
  { sub: 'part', w: '心臓', r: 'しんぞう', tr: 'kalp (organ)', icon: 'health', ex: '{驚|おどろ}いて{心臓|しんぞう}が{止|と}まりそうだった。', exTr: 'Şaşkınlıktan kalbim duracak gibiydi.', tip: 'しんぞう: uzun ünlü (ぞう) tuzağı → しんぞ ✗.' },
  { sub: 'part', w: '骨', r: 'ほね', tr: 'kemik', icon: 'layers', ex: 'スキーで{足|あし}の{骨|ほね}を{折|お}った。', exTr: 'Kayakta bacak kemiğimi kırdım.', tip: '骨を折る = kemik kırmak / zahmete girmek.' },
  { sub: 'part', w: '皮膚', r: 'ひふ', tr: 'cilt, deri', icon: 'health', ex: '{夏|なつ}は{皮膚|ひふ}が{弱|よわ}くなる。', exTr: 'Yazın cildim hassaslaşıyor.' },
  { sub: 'part', w: '喉', r: 'のど', tr: 'boğaz', icon: 'speak', ex: '{喉|のど}が{渇|かわ}いた。', exTr: 'Susadım (boğazım kurudu).', tip: '口 radikali = ağız. 喉が渇く = susamak.' },
  { sub: 'part', w: '血', r: 'ち', tr: 'kan', icon: 'health', ex: '{指|ゆび}から{血|ち}が{出|で}た。', exTr: 'Parmağımdan kan çıktı.' },
  { sub: 'part', w: '体', r: 'からだ', tr: 'vücut, beden', icon: 'night', ex: '{体|からだ}に{気|き}をつけてね。', exTr: 'Kendine (sağlığına) dikkat et.' },
  // İfadeler / fiiller
  { sub: 'expr', w: '頭が痛い', r: 'あたまがいたい', tr: 'başı ağrımak; kafa yormak', icon: 'hospital', ex: 'この{問題|もんだい}は{本当|ほんとう}に{頭が痛い|あたまがいたい}。', exTr: 'Bu sorun gerçekten baş ağrıtıcı.', tip: '痛 = 疒 (やまいだれ) hastalık radikali: 病・痛・疲.' },
  { sub: 'expr', w: '肩がこる', r: 'かたがこる', tr: 'omuzları tutulmak', icon: 'warning', ex: 'パソコンを{使|つか}うと{肩がこる|かたがこる}。', exTr: 'Bilgisayar kullanınca omuzlarım tutuluyor.' },
  { sub: 'expr', w: '目が覚める', r: 'めがさめる', tr: 'uyanmak', icon: 'alarm', ex: '{毎朝|まいあさ}六{時|じ}に{目が覚める|めがさめる}。', exTr: 'Her sabah altıda uyanırım.', tip: '覚める (さめる) ≠ 覚える (おぼえる): aynı kanji, farklı okunuş!' },
  { sub: 'expr', w: '耳にする', r: 'みみにする', tr: 'kulağına çalınmak, duymak', icon: 'announce', ex: 'その{話|はなし}は{前|まえ}にも{耳にする|みみにする}ことがあった。', exTr: 'O hikâyeyi daha önce de duymuştum.' },
  { sub: 'expr', w: '手が空く', r: 'てがあく', tr: 'eli boş olmak, müsait olmak', icon: 'party', ex: '{手が空く|てがあく}とき、{手伝|てつだ}ってください。', exTr: 'Müsait olduğunda yardım et lütfen.', tip: '空く: あく (boş) / すく (açlık: お腹が空く).' },
  { sub: 'expr', w: '足りる', r: 'たりる', tr: 'yetmek', icon: 'compare', ex: '{千円|せんえん}で{足りる|たりる}と{思|おも}う。', exTr: 'Bin yen yeter diye düşünüyorum.', tip: '足 → たりる/たす. 足りない = yetmiyor.' },
  { sub: 'expr', w: '腰を痛める', r: 'こしをいためる', tr: 'belini incitmek', icon: 'sport', ex: '{無理|むり}をすると{腰を痛める|こしをいためる}よ。', exTr: 'Zorlarsan belini incitirsin.' },
  { sub: 'expr', w: '顔色', r: 'かおいろ', tr: 'beniz, yüz rengi', icon: 'question', ex: '{顔色|かおいろ}が{悪|わる}いね。', exTr: 'Benzin solgun.' },
  { sub: 'expr', w: '口に合う', r: 'くちにあう', tr: 'damak tadına uymak', icon: 'restaurant', ex: '{日本|にほん}の{料理|りょうり}は{口に合う|くちにあう}かな。', exTr: 'Japon yemekleri damak tadına uyar mı acaba?' },
  { sub: 'expr', w: '気分が悪い', r: 'きぶんがわるい', tr: 'kendini kötü hissetmek', icon: 'health', ex: 'バスで{気分が悪い|きぶんがわるい}。', exTr: 'Otobüste midem bulanıyor.' },
]

const feel: Word[] = [
  // Olumlu
  { sub: 'pos', w: '嬉しい', r: 'うれしい', tr: 'sevinçli, mutlu', icon: 'smile', ex: '{合格|ごうかく}して{本当|ほんとう}に{嬉|うれ}しい。', exTr: 'Geçtiğim için gerçekten mutluyum.', tip: '女 radikali; kendi duygun için kullanılır (彼は嬉しがる).' },
  { sub: 'pos', w: '楽しい', r: 'たのしい', tr: 'eğlenceli', icon: 'party', ex: '{旅行|りょこう}はとても{楽|たの}しかった。', exTr: 'Gezi çok eğlenceliydi.', tip: '楽 = たのしい / らく (rahat): 楽な仕事.' },
  { sub: 'pos', w: '喜ぶ', r: 'よろこぶ', tr: 'sevinmek', icon: 'party', ex: '{母|はは}はプレゼントを{見|み}て{喜ぶ|よろこぶ}だろう。', exTr: 'Annem hediyeyi görünce sevinecektir.', tip: '喜ぶ = başkasının sevinmesi için de fiil.' },
  { sub: 'pos', w: '安心する', r: 'あんしんする', tr: 'içi rahatlamak, güvende hissetmek', icon: 'smile', ex: '{無事|ぶじ}だと{聞|き}いて{安心する|あんしんする}。', exTr: 'Sağ salim olduğunu duyunca içim rahatlıyor.', tip: '心 = duygu. ≠ 安全 (güvenli, nesne için).' },
  { sub: 'pos', w: 'ほっとする', r: 'ほっとする', tr: 'oh demek, rahatlamak', icon: 'wind', ex: '{試験|しけん}が{終|お}わってほっとする。', exTr: 'Sınav bitince rahatlıyorum.' },
  { sub: 'pos', w: '感動する', r: 'かんどうする', tr: 'duygulanmak, etkilenmek', icon: 'heart', ex: 'その{映画|えいが}に{感動する|かんどうする}{人|ひと}が{多|おお}い。', exTr: 'O filmden etkilenen çok kişi var.', tip: '感 = 心 içerir. かんどう: uzun ünlü (どう).' },
  { sub: 'pos', w: '懐かしい', r: 'なつかしい', tr: 'özlem dolu, nostaljik', icon: 'film', ex: 'この{歌|うた}は{懐|なつ}かしい。', exTr: 'Bu şarkı eski günleri hatırlatıyor.', tip: '忄 (りっしんべん) = kalp/duygu.' },
  { sub: 'pos', w: '羨ましい', r: 'うらやましい', tr: 'kıskanılacak, imrenilen', icon: 'star', ex: '{毎日|まいにち}{休|やす}みなんて{羨|うらや}ましい。', exTr: 'Her gün tatil mi? İmrendim.' },
  // Olumsuz
  { sub: 'neg', w: '悲しい', r: 'かなしい', tr: 'üzgün', icon: 'rain', ex: '{友達|ともだち}が{引|ひ}っ{越|こ}して{悲|かな}しい。', exTr: 'Arkadaşım taşındı, üzgünüm.', tip: '悲 = 非 + 心. 表記 tuzağı: 非しい ✗ — duygu ise mutlaka 心 vardır!', look: ['非しい', '哀しい'] },
  { sub: 'neg', w: '寂しい', r: 'さびしい', tr: 'yalnız, hüzünlü', icon: 'flower', ex: '{一人|ひとり}で{寂|さび}しい。', exTr: 'Tek başıma yalnız hissediyorum.', tip: 'さびしい (さみしい da olur). 宀 çatı altında yalnızlık.' },
  { sub: 'neg', w: '怒る', r: 'おこる', tr: 'kızmak, sinirlenmek', icon: 'fire', ex: '{遅刻|ちこく}して{先生|せんせい}が{怒る|おこる}。', exTr: 'Geç kalınca öğretmen kızar.', tip: '怒 = 奴 + 心. N3’te okunuş おこる! いかる eski/yazı dili. Ses: ど (怒鳴る どなる).', look: ['努る', '恕る'] },
  { sub: 'neg', w: '腹が立つ', r: 'はらがたつ', tr: 'sinirlenmek (karnı kalkmak)', icon: 'energy', ex: '{彼|かれ}の{態度|たいど}に{腹が立つ|はらがたつ}。', exTr: 'Onun tavrına sinir oluyorum.', tip: '腹 = はら (おなか değil!). 腹が立つ ≈ 怒る, ama iç sinir.' },
  { sub: 'neg', w: 'イライラする', r: 'いらいらする', tr: 'gerilmek, sinirli olmak', icon: 'energy', ex: '{電車|でんしゃ}が{来|こ}なくて{イライラする|いらいらする}。', exTr: 'Tren gelmeyince sinirleniyorum.' },
  { sub: 'neg', w: '悔しい', r: 'くやしい', tr: 'hırslı üzüntü, içerlemek', icon: 'warning', ex: '{一点|いってん}{差|さ}で{負|ま}けて{悔|くや}しい。', exTr: 'Bir puan farkla kaybettim, çok içerledim.', tip: '忄 = duygu. ≠ 悲しい: 悔しい = kaybetme/hırs.' },
  { sub: 'neg', w: 'がっかりする', r: 'がっかりする', tr: 'hayal kırıklığına uğramak', icon: 'rain', ex: '{雨|あめ}で{試合|しあい}が{中止|ちゅうし}になり、がっかりする。', exTr: 'Yağmurdan maç iptal oldu, hayal kırıklığı.' },
  { sub: 'neg', w: '落ち込む', r: 'おちこむ', tr: 'moral bozulmak, çökmek', icon: 'rain', ex: '{失敗|しっぱい}しても{落ち込む|おちこむ}な。', exTr: 'Başarısız olsan da moralini bozma.' },
  { sub: 'neg', w: '恥ずかしい', r: 'はずかしい', tr: 'utanç verici, utanmak', icon: 'eye', ex: 'みんなの{前|まえ}で{転|ころ}んで{恥|は}ずかしい。', exTr: 'Herkesin önünde düştüm, utandım.', tip: '恥 = 耳 + 心: utanınca kulak kızarır!' },
  { sub: 'neg', w: '疲れる', r: 'つかれる', tr: 'yorulmak', icon: 'night', ex: '{一日中|いちにちじゅう}{歩|ある}くと{疲れる|つかれる}。', exTr: 'Bütün gün yürüyünce yoruluyorsun.', tip: '疒 = hastalık/rahatsızlık: 疲・痛・病.' },
  { sub: 'neg', w: '退屈', r: 'たいくつ', tr: 'sıkıcı, can sıkıntısı', icon: 'night', ex: '{授業|じゅぎょう}が{退屈|たいくつ}だ。', exTr: 'Ders sıkıcı.', tip: 'な-sıfat: 退屈な授業.' },
  { sub: 'neg', w: '困る', r: 'こまる', tr: 'zor durumda kalmak', icon: 'rain', ex: '{財布|さいふ}をなくして{困る|こまる}。', exTr: 'Cüzdanımı kaybettim, başım dertte.', tip: '口 içinde 木: kutuya sıkışan ağaç.' },
  // Kaygı / şaşkınlık
  { sub: 'anx', w: '怖い', r: 'こわい', tr: 'korkunç, korkmak', icon: 'warning', ex: '{夜|よる}の{道|みち}は{怖|こわ}い。', exTr: 'Geceleyin yol korkutucu.', tip: '忄 = duygu.' },
  { sub: 'anx', w: '驚く', r: 'おどろく', tr: 'şaşırmak', icon: 'sparkle', ex: '{値段|ねだん}を{見|み}て{驚く|おどろく}。', exTr: 'Fiyatı görünce şaşırıyorum.', tip: '馬 (at) radikali: ürken at. おどろく ≠ おとろく.' },
  { sub: 'anx', w: '心配する', r: 'しんぱいする', tr: 'endişelenmek', icon: 'question', ex: '{親|おや}はいつも{子供|こども}を{心配する|しんぱいする}。', exTr: 'Ebeveynler hep çocukları için endişelenir.', tip: 'しんぱい: ぱ (半濁音) tuzağı → しんばい ✗.' },
  { sub: 'anx', w: '緊張する', r: 'きんちょうする', tr: 'gerilmek, heyecanlanmak', icon: 'warning', ex: '{面接|めんせつ}で{緊張する|きんちょうする}。', exTr: 'Mülakatta geriliyorum.', tip: 'きんちょう: ちょう uzun ve küçük ょ — きんちょ ✗.' },
  { sub: 'anx', w: '不安', r: 'ふあん', tr: 'kaygı, huzursuzluk', icon: 'timer', ex: '{将来|しょうらい}が{不安|ふあん}だ。', exTr: 'Gelecekten kaygılıyım.', tip: 'な-sıfat / isim. 不 = olumsuz önek.' },
  { sub: 'anx', w: 'びっくりする', r: 'びっくりする', tr: 'irkilmek, şaşırmak', icon: 'warning', ex: '{大|おお}きな{音|おと}にびっくりする。', exTr: 'Büyük sese irkiliyorum.' },
  { sub: 'anx', w: '慌てる', r: 'あわてる', tr: 'telaşlanmak', icon: 'energy', ex: '{慌てる|あわてる}と{失敗|しっぱい}する。', exTr: 'Telaşlanınca hata yaparsın.', tip: '忄 = duygu.' },
]

const adj: Word[] = [
  { w: '大切', r: 'たいせつ', tr: 'kıymetli, önemli', icon: 'crown', pair: '重要', ex: '{家族|かぞく}は{一番|いちばん}{大切|たいせつ}だ。', exTr: 'Aile en kıymetli şeydir.', tip: 'な-sıfat. 大切 = duygusal değer; 重要 = resmî önem.' },
  { w: '重要', r: 'じゅうよう', tr: 'önemli (resmî)', icon: 'pin', pair: '大切', ex: 'これは{重要|じゅうよう}な{会議|かいぎ}です。', exTr: 'Bu önemli bir toplantı.', tip: 'じゅうよう: iki uzun ünlü! じゅよう ✗ (需要 = talep).' },
  { w: '難しい', r: 'むずかしい', tr: 'zor', icon: 'mountain', pair: '易しい', ex: 'この{問題|もんだい}は{難|むずか}しい。', exTr: 'Bu soru zor.', tip: 'い-sıfat. ず (す değil): むすかしい ✗.' },
  { w: '易しい', r: 'やさしい', tr: 'kolay', icon: 'sweets', pair: '難しい', ex: '{易|やさ}しい{日本語|にほんご}で{話|はな}す。', exTr: 'Kolay Japoncayla konuşmak.', tip: '易しい (kolay) ≠ 優しい (nazik): aynı okunuş!', look: ['優しい'] },
  { w: '簡単', r: 'かんたん', tr: 'basit, kolay', icon: 'check', pair: '複雑', ex: '{作|つく}り{方|かた}は{簡単|かんたん}だ。', exTr: 'Yapılışı basit.', tip: 'な-sıfat: 簡単な ✓ / 簡単い ✗.' },
  { w: '複雑', r: 'ふくざつ', tr: 'karmaşık', icon: 'link', pair: '単純', ex: '{説明|せつめい}が{複雑|ふくざつ}だ。', exTr: 'Açıklama karmaşık.', tip: 'ふくざつ: ざ (濁音).' },
  { w: '単純', r: 'たんじゅん', tr: 'basit, sade', icon: 'no', pair: '複雑', ex: '{彼|かれ}の{考|かんが}えは{単純|たんじゅん}だ。', exTr: 'Onun düşüncesi basit.' },
  { w: '新しい', r: 'あたらしい', tr: 'yeni', icon: 'sparkle', pair: '古い', ex: '{新|あたら}しい{靴|くつ}を{買|か}った。', exTr: 'Yeni ayakkabı aldım.' },
  { w: '古い', r: 'ふるい', tr: 'eski', icon: 'home', pair: '新しい', ex: '{古|ふる}い{家|いえ}に{住|す}んでいる。', exTr: 'Eski bir evde yaşıyorum.', tip: 'İnsan için 古い değil 年上/年寄り.' },
  { w: '便利', r: 'べんり', tr: 'kullanışlı', icon: 'phone', pair: '不便', ex: 'コンビニは{便利|べんり}だ。', exTr: 'Market çok kullanışlı.', tip: 'な-sıfat. 便 = びん de okunur (郵便 ゆうびん).' },
  { w: '不便', r: 'ふべん', tr: 'kullanışsız', icon: 'no', pair: '便利', ex: '{駅|えき}から{遠|とお}くて{不便|ふべん}だ。', exTr: 'İstasyondan uzak, kullanışsız.' },
  { w: '安全', r: 'あんぜん', tr: 'güvenli', icon: 'shield', pair: '危険', ex: 'この{町|まち}は{安全|あんぜん}だ。', exTr: 'Bu kasaba güvenli.', tip: 'あんぜん: ぜ (濁音).' },
  { w: '危険', r: 'きけん', tr: 'tehlikeli', icon: 'warning', pair: '安全', ex: 'ここで{泳|およ}ぐのは{危険|きけん}だ。', exTr: 'Burada yüzmek tehlikeli.', tip: '危ない (あぶない) ile aynı kanji. 険 ≠ 検・験.', look: ['危検', '危験'] },
  { w: '深い', r: 'ふかい', tr: 'derin', icon: 'sea', pair: '浅い', ex: 'この{川|かわ}は{深|ふか}い。', exTr: 'Bu nehir derin.', tip: '氵 = su: derinlik suyla ilgili.' },
  { w: '浅い', r: 'あさい', tr: 'sığ', icon: 'sea', pair: '深い', ex: '{子供|こども}は{浅|あさ}いところで{遊|あそ}ぶ。', exTr: 'Çocuklar sığ yerde oynar.', tip: '氵 = su.' },
  { w: '自由', r: 'じゆう', tr: 'özgür, serbest', icon: 'nature', pair: '必要', ex: '{週末|しゅうまつ}は{自由|じゆう}な{時間|じかん}が{多|おお}い。', exTr: 'Hafta sonu serbest zaman çok.', tip: 'じゆう ≠ じゅう (十/重): ゆ büyük!' },
  { w: '必要', r: 'ひつよう', tr: 'gerekli', icon: 'key', pair: '自由', ex: 'ビザが{必要|ひつよう}です。', exTr: 'Vize gerekli.', tip: 'ひつよう: っ değil つ, よう uzun.' },
  { w: '有名', r: 'ゆうめい', tr: 'ünlü', icon: 'star', pair: '特別', ex: 'ここは{有名|ゆうめい}な{店|みせ}だ。', exTr: 'Burası ünlü bir dükkân.', tip: 'ゆうめい: ゆう uzun. な-sıfat.' },
  { w: '特別', r: 'とくべつ', tr: 'özel', icon: 'gift', pair: '有名', ex: '{今日|きょう}は{特別|とくべつ}な{日|ひ}だ。', exTr: 'Bugün özel bir gün.' },
  { w: '丁寧', r: 'ていねい', tr: 'kibar, özenli', icon: 'deal', pair: '適当', ex: '{丁寧|ていねい}に{書|か}いてください。', exTr: 'Özenle yazın lütfen.', tip: 'ていねい: て“い” uzun e. てねい ✗.' },
  { w: '適当', r: 'てきとう', tr: 'uygun; gelişigüzel', icon: 'puzzle', pair: '丁寧', ex: '{適当|てきとう}な{言葉|ことば}を{選|えら}んでください。', exTr: 'Uygun kelimeyi seçin.', tip: 'İki anlam! Sınav yönergesi: 適当なものを選ぶ = uygun olanı seç.' },
  { w: '正確', r: 'せいかく', tr: 'doğru, kesin', icon: 'target', pair: '詳しい', ex: '{時間|じかん}を{正確|せいかく}に{教|おし}えて。', exTr: 'Saati kesin olarak söyle.', tip: 'せいかく = 性格 (karakter) ile aynı okunuş!', look: ['性格'] },
  { w: '詳しい', r: 'くわしい', tr: 'ayrıntılı; iyi bilen', icon: 'search', pair: '正確', ex: '{彼|かれ}は{歴史|れきし}に{詳|くわ}しい。', exTr: 'O tarihi iyi bilir.', tip: '言 = söz: ayrıntılı anlatmak. 〜に詳しい.' },
  { w: '熱心', r: 'ねっしん', tr: 'hevesli, gayretli', icon: 'fire', pair: '真面目', ex: '{彼女|かのじょ}は{熱心|ねっしん}に{勉強|べんきょう}する。', exTr: 'O gayretle çalışır.', tip: 'ねっしん: küçük っ! ねしん ✗.' },
  { w: '真面目', r: 'まじめ', tr: 'ciddi, çalışkan', icon: 'book', pair: '熱心', ex: '{彼|かれ}は{真面目|まじめ}な{学生|がくせい}だ。', exTr: 'O ciddi/çalışkan bir öğrenci.', tip: 'Özel okunuş (熟字訓): まじめ.' },
  { w: '厳しい', r: 'きびしい', tr: 'sıkı, sert', icon: 'shield', pair: '珍しい', ex: 'うちの{父|ちち}は{厳|きび}しい。', exTr: 'Babam serttir.', tip: 'きびしい: び (濁音) → きひしい ✗.' },
  { w: '珍しい', r: 'めずらしい', tr: 'nadir, ender', icon: 'sparkle', pair: '厳しい', ex: '{雪|ゆき}が{降|ふ}るのは{珍|めずら}しい。', exTr: 'Kar yağması nadirdir.', tip: 'めずらしい: ず → めすらしい ✗.' },
]

export const GROUPS: Group[] = [
  {
    id: 'body',
    title: 'Vücut',
    jp: '体',
    icon: 'health',
    lead: 'Vücut uzuvları ve onlarla kurulan sık deyimler. 月 (にくづき) gördüğün kanji çoğunlukla vücuttur.',
    subs: [
      { id: 'part', label: 'Uzuvlar' },
      { id: 'expr', label: 'Deyim ve fiiller' },
    ],
    exam: [
      {
        title: '漢字読み (okunuş)',
        steps: [
          'Önce radikale bak: 月 = vücut, 疒 = hastalık, 扌 = el. Anlam alanı şıkları yarıya indirir.',
          'Tek kanjili uzuvlar kun-yomi okunur: 頭 あたま, 腰 こし (とう/よう değil).',
          'Uzun ünlü ve ゛ tuzağı: しんぞう / しんそう / しんぞ — doğru olanı yüksek sesle say.',
        ],
      },
      {
        title: '文脈 / 用法 (bağlam)',
        steps: [
          'Sabit eşleşmeleri ezberle: 肩が“こる”, 頭が“痛い”, 喉が“渇く”, 目が“覚める”, 腰を“痛める”.',
          'Deyimi sözlük anlamıyla çevirme: 耳が遠い = ağır işitmek, 手が空く = müsait olmak.',
          '足 iki iş görür: あし (ayak) ve 足りる (yetmek) — cümlede “yeterli” anlamı varsa 足りる.',
        ],
      },
    ],
    words: body,
  },
  {
    id: 'feel',
    title: 'Duygular',
    jp: '気持ち',
    icon: 'heart',
    lead: 'Duygu kanjilerinin çoğunda 心 ya da 忄 (りっしんべん) vardır. Olumlu, olumsuz ve kaygı/şaşkınlık olarak gruplu.',
    subs: [
      { id: 'pos', label: 'Olumlu' },
      { id: 'neg', label: 'Olumsuz' },
      { id: 'anx', label: 'Kaygı / şaşkınlık' },
    ],
    exam: [
      {
        title: '怒る sorusu nasıl çözülür',
        steps: [
          '怒る = おこる. Şıklarda いかる da çıkabilir: N3 günlük dilde her zaman おこる seç.',
          'Ses ipucu: 怒 on-yomi ど (怒鳴る どなる) — ぬ/の ile başlayan şıkları ele.',
          '腹が立つ (はらがたつ) aynı anlam: 腹 burada おなか değil はら.',
        ],
      },
      {
        title: '表記 (yazım): 悲 vs 非',
        steps: [
          'Duygu sözcüğünde 心/忄 olmalı: 悲しい ✓, 非しい ✗ (非 = “değil”, 非常).',
          '恥ずかしい = 耳 + 心; 悔しい・懐かしい・怖い = 忄.',
          'Benzer şıklarda önce radikalsiz olanı ele, sonra okunuşu kontrol et.',
        ],
      },
      {
        title: '文脈 (bağlam): hangi duygu?',
        steps: [
          'Sebebe bak: kaybetmek → 悔しい, ayrılık → 寂しい/悲しい, bitti/kurtuldu → ほっとする/安心する.',
          'Beklenti boşa çıktı → がっかりする; beklenmedik şey → 驚く/びっくりする.',
          '嬉しい kendi duygun; başkası için 喜ぶ / 嬉しそう.',
        ],
      },
    ],
    words: feel,
  },
  {
    id: 'adj',
    title: 'Sık sıfatlar',
    jp: '様子',
    icon: 'compare',
    lead: 'Zıt anlamlı çiftlerle sık N3 sıfatları. Her kartta い mi な mı olduğuna dikkat et.',
    subs: [],
    exam: [
      {
        title: 'い-sıfat mı な-sıfat mı?',
        steps: [
          'Kanji + hiragana い ile bitiyorsa genelde い-sıfat (難しい). İki kanjiyse genelde な-sıfat (簡単・便利・必要).',
          'Tuzak: 有名い ✗, 簡単い ✗; 嫌い・綺麗 ise な-sıfattır!',
          'Olumsuz: 難しくない / 簡単じゃない — çekim şıktan türü ele verir.',
        ],
      },
      {
        title: '表記 & 読み',
        steps: [
          'Aynı okunuşlu çiftler: やさしい 易しい (kolay) / 優しい (nazik); せいかく 正確 / 性格.',
          'Uzun ünlü say: じゅうよう (2 uzun), ゆうめい, ていねい; じゆう’da ゆ büyük.',
          '濁音 tuzağı: きびしい, むずかしい, めずらしい, あんぜん.',
        ],
      },
      {
        title: '用法 (kullanım)',
        steps: [
          '〜に詳しい = bir konuyu iyi bilmek; 〜が必要だ = gerekmek.',
          '適当 iki anlamlı: “uygun” (sınav yönergesi) ve “gelişigüzel”.',
          '大切 = duygusal kıymet (大切な人); 重要 = resmî/iş önemi (重要な書類).',
        ],
      },
    ],
    words: adj,
  },
]

/** Okunuş tuzakları: ゛/゜, uzun ünlü ve küçük っ/ょ oynanmış biçimler. */
const DAKU: Record<string, string> = {
  か: 'が', き: 'ぎ', く: 'ぐ', け: 'げ', こ: 'ご', さ: 'ざ', し: 'じ', す: 'ず', せ: 'ぜ', そ: 'ぞ',
  た: 'だ', ち: 'ぢ', つ: 'づ', て: 'で', と: 'ど', は: 'ば', ひ: 'び', ふ: 'ぶ', へ: 'べ', ほ: 'ぼ',
}
const UNDAKU: Record<string, string> = Object.fromEntries(Object.entries(DAKU).map(([a, b]) => [b, a]))
Object.assign(UNDAKU, { ぱ: 'ば', ぴ: 'び', ぷ: 'ぶ', ぺ: 'べ', ぽ: 'ぼ' })

export function readingTraps(r: string): string[] {
  const out = new Set<string>()
  const chars = [...r]
  chars.forEach((c, i) => {
    const swap = DAKU[c] ?? UNDAKU[c]
    if (swap) out.add(chars.slice(0, i).join('') + swap + chars.slice(i + 1).join(''))
  })
  // uzun ünlü sil / ekle
  for (const v of ['う', 'い']) {
    const i = r.indexOf(v, 1)
    if (i > 0) out.add(r.slice(0, i) + r.slice(i + 1))
  }
  const ou = r.search(/[こそとのほもよろごぞどぼ]/)
  if (ou >= 0 && r[ou + 1] !== 'う') out.add(r.slice(0, ou + 1) + 'う' + r.slice(ou + 1))
  if (r.includes('っ')) out.add(r.replace('っ', ''))
  if (r.includes('ょ')) out.add(r.replace('ょ', 'よ'))
  out.delete(r)
  return [...out]
}
