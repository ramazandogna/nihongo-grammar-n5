import type { ExamSection } from '@/pages/past-n3/types'

/** JLPT N3, Aralık 2022 — 言語知識（文法）・読解. */
export const BUNPOU: ExamSection[] = [
  {
    id: 'b1',
    part: '文法',
    title: '問題1 · 文法形式の判断',
    how: 'Boşluğa uyan dilbilgisi kalıbını seç. Önce boşluğun önündeki kelimenin biçimine bak (isim mi, fiilin hangi hâli?), sonra cümlenin genel anlamına: sebep mi, zaman mı, karşıtlık mı? Kalıbı biliyorsan şıklara bakmadan önce kendin tahmin et.',
    groups: [
      {
        items: [
          { no: 1, q: '（{教室|きょうしつ}で）アン「先生、スピーチ{大会|たいかい}の{申込書|もうしこみしょ}を書いてきました。書き方がよくわからないところなんですが、ここの書き方はこれ（　）大丈夫でしょうか。」', opts: ['に', 'で', 'と', 'が'], a: 1, why: 'これで大丈夫 / これでいい = bununla (böyle) olur mu? で burada “bu hâliyle, bu şekilde” durumunu bildirir. Yazdığını gösterip onay isteme kalıbı.', whyNot: ['に yön/zaman/hedef bildirir; “これに大丈夫” Japonca değil.', '', 'と “ile/ve” bağlacı; “bununla birlikte” anlamı çıkar, onay kalıbı değil.', 'が özne yapar: “bu mu sorunsuz?” olur; ama soru yazılış biçiminin yeterli olup olmadığı.'] },
          { no: 2, q: '（{北山市|きたやまし}のホームページで）7月25日と26日の2日間、北山公園（　）夏祭りが行われました。', opts: ['において', 'にとって', 'に{対|たい}して', 'について'], a: 0, why: '〜において = ~de/da (resmî “で”). Etkinliğin yapıldığı yer: 北山公園において夏祭りが行われた. Resmî duyuru dilinde yer/zaman bildirir.', whyNot: ['', '〜にとって = ~ için/açısından (私にとって大切); yer bildirmez.', '〜に対して = ~e karşı/yönelik (tutum); yer değil.', '〜について = ~ hakkında (konu); festival parkta “hakkında” yapılmaz.'] },
          { no: 3, q: '私は、誰（　）{親切|しんせつ}で{優|やさ}しい兄をとても{尊敬|そんけい}している。', opts: ['にだけ', 'からだけ', 'にでも', 'からでも'], a: 2, why: '誰にでも親切 = herkese karşı nazik. 疑問詞 + でも = hepsi, ayırt etmeden (誰でも, 何でも); 親切 hedefi に ile alır → 誰にでも.', whyNot: ['誰にだけ = “sadece kime”; soru kelimesiyle だけ anlamsız ve “herkese” anlamı yok.', 'から kaynak bildirir; nezaket に ile yöneltilir.', '', 'からでも = kimden olsa bile; 親切 の hedefi に ile olmalı.'] },
          { no: 4, q: '（教室で）先生「来週の{授業|じゅぎょう}でこのプリントを使いますから、（　）持ってきてください。」', opts: ['{全|まった}く', '{非常|ひじょう}に', '{決|けっ}して', '{必|かなら}ず'], a: 3, why: '必ず = mutlaka, kesinlikle (olumlu ricayla). 必ず持ってきてください = mutlaka getirin.', whyNot: ['全く çoğunlukla olumsuzla gelir (全くわからない); ricayla kullanılmaz.', '非常に = son derece; sıfat/derece niteler, “getirin” fiilini değil.', '決して olumsuzla kullanılır (決して〜ないでください); burada olumlu rica var.', ''] },
          { no: 5, q: '友達の{結婚式|けっこんしき}に{招待|しょうたい}されたが、{出張|しゅっちょう}があって（　）行けない。', opts: ['どうしても', 'それほど', 'せっかく', 'つい'], a: 0, why: 'どうしても〜ない = ne yapsam da ~ olmuyor, hiçbir şekilde. İş seyahati var → ne yapsam gidemiyorum.', whyNot: ['', 'それほど〜ない = o kadar değil (derece); “o kadar gidemiyorum” anlamsız.', 'せっかく = (fırsat) boşa gitmesin diye / zahmet edip; “せっかく招待されたのに” olurdu, 行けない’yı nitelemez.', 'つい = elinde olmadan (yapmamalıyken yaptım); olumsuzla uymaz.'] },
          { no: 6, q: '私の{応援|おうえん}している野球{選手|せんしゅ}が、{肩|かた}のけがの（　）、しばらく{試合|しあい}に出られなくなった。とても心配だ。', opts: ['{途中|とちゅう}で', '{一方|いっぽう}で', 'ように', 'ために'], a: 3, why: '名詞 + の + ために = ~ yüzünden (sebep). Omuz sakatlığı yüzünden maçlara çıkamıyor. ために hem amaç hem sebep bildirir; burada sonuç olumsuz → sebep.', whyNot: ['途中で = ~nin ortasında (yolda, işin ortasında); sakatlığın “ortası” olmaz.', '一方で = öte yandan (karşıtlık); sebep bildirmez.', 'ように = ~ gibi / ~ olsun diye; sebep değil.', ''] },
          { no: 7, q: '{歯医者|はいしゃ}「歯を（　）{寝|ね}てしまうと、{虫歯|むしば}になりやすくなります。寝る前にきちんと{磨|みが}くようにしてください。」', opts: ['磨いて', '磨かずに', '磨くたび', '磨かなくて'], a: 1, why: '〜ずに = 〜ないで (yapmadan). Dişini fırçalamadan uyursan çürük olur. Sonraki cümle “uyumadan önce fırçala” diyor.', whyNot: ['磨いて寝る = fırçalayıp uyumak; bu çürük yapmaz, anlam ters.', '', '磨くたび = her fırçaladığında; anlamsız (fırçalamak çürük yapmaz).', '磨かなくて sebep/sıralama için kullanılmaz; “yapmadan” için 〜ないで/〜ずに gerekir.'] },
          { no: 8, q: '（電話で）{中川|なかがわ}「もしもし。{林|はやし}さん、今ちょっといい？」林「あ、ごめん。これから（　）、あとでこっちから電話するね。」', opts: ['出かけるところなのに', '出かけているところなのに', '出かけるところだから', '出かけているところだから'], a: 2, why: '辞書形 + ところ = tam ~ yapmak üzereyken. これから (şimdi) çıkmak üzereyim, bu yüzden (だから) sonra ararım.', whyNot: ['なのに = -diği hâlde (karşıtlık); sebep-sonuç bağı gerekir.', '〜ているところ = şu an yapmakta; これから ile çelişir, ve なのに yanlış bağ.', '', '出かけているところ = şu an dışarı çıkmakta (yolda); これから “şimdiden sonra” ile uymaz.'] },
          { no: 9, q: 'A「すみません。{東図書館|ひがしとしょかん}を{探|さが}しているんですが……」B「ああ、東図書館ですね。この{坂|さか}を（　）{郵便局|ゆうびんきょく}がありますから、その{角|かど}を右に曲がってください。」', opts: ['のぼっていくと', 'のぼっていきながら', 'のぼってくるには', 'のぼってくるとき'], a: 0, why: '〜と = ~ince (yol tarifi kalıbı: まっすぐ行くと〜があります). 〜ていく = konuşandan uzaklaşarak. Yokuşu çıkınca postane var.', whyNot: ['', '〜ながら = ~rken (aynı anda iki iş); “çıkarken postane var” yol tarifinde kullanılmaz.', '〜てくる = konuşana doğru; dinleyen uzaklaşacak. には = için (amaç), anlamsız.', '〜てくるとき yön ters (buraya gelirken).'] },
          { no: 10, q: 'A「さくら駅の近くに新しくできたラーメン{屋|や}、（　）？」B「ううん、知らない。」', opts: ['{知|し}っとく', '知っちゃう', '知ってく', '知ってる'], a: 3, why: '知ってる？ = 知っている？ (biliyor musun?). Bilgi sahibi olma durumu için hep 知っている kullanılır.', whyNot: ['知っとく = 知っておく (önceden bilip hazırlanmak); soru için değil.', '知っちゃう = 知ってしまう (istemeden öğrenmek).', '知ってく = 知っていく (öğrenerek gitmek); anlamsız.', ''] },
          { no: 11, q: '（電話で）{山下|やました}「はい、X{建設|けんせつ}{営業課|えいぎょうか}、山下です。」{石田|いしだ}「ABC銀行の石田と申しますが、中川さんか林さんはいらっしゃいますか。」山下「はい、中川が（　）ので、今、{代|か}わります。」', opts: ['いたします', 'おります', 'いただきます', 'ございます'], a: 1, why: 'おります = いる’nın alçakgönüllü (謙譲) hâli. Dışarıdan gelen kişiye kendi şirketinden birini anlatırken 謙譲語 kullanılır: 中川がおります.', whyNot: ['いたします = する’nın alçakgönüllü hâli; “var/burada” anlamı yok.', '', 'いただきます = もらう/食べる’nın alçakgönüllü hâli.', 'ございます = ある’nın kibar hâli (nesneler için); insan için おります.'] },
          { no: 12, q: '私は{美術館|びじゅつかん}が好きで、今までいろいろな美術館に行った。{国内|こくない}の美術館が多いが、{海外|かいがい}の美術館に（　）。', opts: ['行ったこともある', '行ったことはない', '行くこともできる', '行くこともできない'], a: 0, why: '〜が多いが、〜も = çoğu ~ ama ~ de var. Çoğunlukla yurt içi müzeler ama yurt dışına da gittim: 行ったこともある. ', whyNot: ['', '行ったことはない = hiç gitmedim; “çoğu yurt içi” demek yurt dışına da gittiğini ima eder, が ile zıt bir ek yapılmaz.', '行くこともできる = gidebilirim de; deneyim değil olasılık, “今まで行った” bağlamına uymaz.', '行くこともできない = gidemem de; deneyim anlatımına uymaz.'] },
          { no: 13, q: '（{靴屋|くつや}で）客「すみません。この靴、（　）。」{店員|てんいん}「どうぞ。サイズはこちらでよろしいですか。」客「はい。」', opts: ['{履|は}いてもらえませんか', '履かないんですか', '履いてみてもいいですか', '履くことになりますか'], a: 2, why: '〜てみてもいいですか = deneyebilir miyim? (izin). Müşteri ayakkabıyı denemek istiyor; satıcı どうぞ diyor.', whyNot: ['〜てもらえませんか = (siz) giyer misiniz; satıcıya giydirmek anlamsız.', '履かないんですか = giymiyor musunuz; satıcıya soru gibi.', '', '履くことになりますか = giymem gerekecek mi (karar); どうぞ cevabına uymaz.'] },
        ],
      },
    ],
  },
  {
    id: 'b2',
    part: '文法',
    title: '問題2 · 文の組み立て（★）',
    how: 'Dört parçayı doğru sıraya diz ve ★ olan yere gelen parçayı seç. Strateji: önce birbirine kesin bağlanan ikiliyi bul (isim + partikel, ～ば～ほど), sonra boşluğun öncesi ve sonrasıyla uyanı yerleştir. Sırayı bulunca ★’ın kaçıncı boşluk olduğuna dikkat et.',
    groups: [
      {
        items: [
          { no: 14, q: '{留学|りゅうがく}している{息子|むすこ} ＿＿ ＿＿ ★ ＿＿ 毎日楽しく{過|す}ごしていると書かれていて安心した。', opts: ['メール', 'から', 'に', 'の'], a: 0, why: 'Sıra: 息子[から][の][メール][に]毎日楽しく過ごしていると書かれていて — oğlumdan gelen e-postada “her gün keyifli geçiriyorum” yazıyordu. 〜からの + isim = ~den gelen. ★ 3. boşluk = メール.', whyNot: ['', 'から 1. boşlukta (息子から); ★ değil.', 'に 4. boşlukta (メールに書かれて); ★ değil.', 'の 2. boşlukta (からの); ★ değil.'] },
          { no: 15, q: '来週から1か月間、出張で東京に行く。東京には ＿＿ ＿＿ ★ ＿＿ 一緒に食事でもしたいと思う。', opts: ['いるので', 'いる{間|あいだ}に', '友達が', '東京に'], a: 3, why: 'Sıra: 東京には[友達が][いるので][東京に][いる間に]一緒に食事でも — Tokyo’da arkadaşım var, Tokyo’dayken birlikte yemek yemek istiyorum. 〜に〜がいる (var olma), 〜にいる間に (~deyken). ★ 3. boşluk = 東京に.', whyNot: ['いるので 2. boşlukta (友達がいるので); ★ değil.', 'いる間に 4. boşlukta, 一緒に食事’a bağlanır; ★ değil.', '友達が 1. boşlukta (東京には友達が); ★ değil.', ''] },
          { no: 16, q: 'Aバイオリンが ＿＿ ＿＿ ★ ＿＿ こんなに{面白|おもしろ}い{楽器|がっき}はないと感じる。', opts: ['1年前に習い始めたのだが', '{弾|ひ}くほど', '弾けば', '弾けるようになりたくて'], a: 2, why: 'Sıra: バイオリンが[弾けるようになりたくて][1年前に習い始めたのだが][弾けば][弾くほど]こんなに面白い楽器はない — keman çalabilmek için bir yıl önce başladım; çaldıkça daha ilginç. 〜ば〜ほど = ~dıkça daha. ★ 3. boşluk = 弾けば.', whyNot: ['1年前に習い始めたのだが 2. boşlukta; ★ değil.', '弾くほど 4. boşlukta, 弾けば’dan sonra gelir; ★ değil.', '', '弾けるようになりたくて 1. boşlukta, バイオリンが ile birleşir; ★ değil.'] },
          { no: 17, q: 'A「お{誕生日|たんじょうび}おめでとう。これ、プレゼントだよ。」B「わあ、かばんだ。ちょうど ＿＿ ＿＿ ★ ＿＿ んだ。ありがとう。」', opts: ['こういう色の', '{欲|ほ}しい', 'と思っていた', 'かばんが'], a: 1, why: 'Sıra: ちょうど[こういう色の][かばんが][欲しい][と思っていた]んだ — tam da böyle renkte bir çanta istiyordum. 〜が欲しい = ~ istemek. ★ 3. boşluk = 欲しい.', whyNot: ['こういう色の 1. boşlukta, かばん’ı niteler; ★ değil.', '', 'と思っていた 4. boşlukta, んだ’dan önce; ★ değil.', 'かばんが 2. boşlukta; ★ değil.'] },
          { no: 18, q: '{都会|とかい}と{田舎|いなか}には{違|ちが}うところも多いが、どちらも、人が{働|はたら}き、 ＿＿ ＿＿ ★ ＿＿。', opts: ['という点で', '違いは', '生活している', 'ない'], a: 1, why: 'Sıra: 人が働き、[生活している][という点で][違いは][ない] — insanların çalışıp yaşadığı açısından fark yoktur. 働き (連用形) ardından bir fiil ister → 生活している. 〜という点で = ~ bakımından. ★ 3. boşluk = 違いは.', whyNot: ['という点で 2. boşlukta; ★ değil.', '', '生活している 1. boşlukta (働き、生活している); ★ değil.', 'ない 4. boşlukta, cümle sonu; ★ değil.'] },
        ],
      },
    ],
  },
  {
    id: 'b3',
    part: '文法',
    title: '問題3 · 文章の文法',
    how: 'Bir metindeki boşlukları doldur. Cevap tek cümlede değil, metnin akışındadır: boşluktan önceki ve sonraki cümleyi oku. Gösterme kelimelerinde (この/その/あの) ve cümle sonu ifadelerinde (〜そうです, 〜のではないでしょうか) metnin akışına bak.',
    groups: [
      {
        title: '{京都|きょうと}{旅行|りょこう}',
        passage: [
          { jp: 'グエン　テイ　ラン', tr: 'Nguyen Thi Lan (yazar)' },
          { jp: '私は夏休みに京都を旅行しました。日本で旅行するとき、{普段|ふだん}はホテルに{泊|と}まりますが、京都では{温泉|おんせん}のある{旅館|りょかん}に泊まりました。{畳|たたみ}の部屋に入るのは初めてでした。[19] にも初めて入りました。{夕食|ゆうしょく}もおいしかったです。', tr: 'Yaz tatilinde Kyoto’ya gittim. Japonya’da gezerken genelde otelde kalırım ama Kyoto’da kaplıcası olan bir ryokanda kaldım. Tatami odaya ilk kez giriyordum. Kaplıcaya da ilk kez girdim. Akşam yemeği de lezzetliydi.' },
          { jp: '次の日、部屋で{出発|しゅっぱつ}の準備をしていたら、{腕時計|うでどけい} [20] ないことに気がつきました。かばんの中を探しても見つからなくて、腕時計が落ちていなかったかフロントで聞きましたが、ありませんでした。母にもらった大切な時計だったので、私はもう一度、部屋に{戻|もど}って探すことにしました。フロントの人も旅館の中を探してみると言ってくれました。', tr: 'Ertesi gün odada yola çıkmaya hazırlanırken kol saatimin olmadığını fark ettim. Çantamda aradım bulamadım; resepsiyona düşmüş bir saat var mı diye sordum, yoktu. Annemden aldığım değerli bir saatti, odaya dönüp bir daha aramaya karar verdim. Resepsiyondaki kişi de ryokanın içinde arayacağını söyledi.' },
          { jp: 'やはり部屋にはなく、{泣|な}きそうになっていたとき、フロントの人が私の時計を見つけて、部屋に持ってきてくれました。温泉の入り口のところに [21]。朝、温泉に入ったときに、落としてしまったようです。時計が見つかって、旅館の人たちもとても喜んでくれました。', tr: 'Odada yine yoktu; ağlamak üzereyken resepsiyondaki kişi saatimi bulup odama getirdi. Kaplıcanın girişinde düşmüş duruyormuş. Sabah kaplıcaya girerken düşürmüşüm galiba. Saat bulununca ryokan çalışanları da çok sevindi.' },
          { jp: '京都旅行の一番の思い出は、時計が見つかったことを一緒に喜んでくれた旅館の人たちの{笑顔|えがお}です。旅行では{観光地|かんこうち}や食べ物だけではなく、人の優しさもいい思い出に [22]。', tr: 'Kyoto gezisinin en güzel anısı, saatin bulunmasına benimle birlikte sevinen ryokan çalışanlarının gülen yüzleri. Bence seyahatte sadece turistik yerler ve yemekler değil, insanların iyiliği de güzel bir anı oluyormuş, bunu hissettim.' },
        ],
        items: [
          { no: 19, q: '[19]', opts: ['温泉', 'あの温泉', 'そんな温泉', 'これらの温泉'], a: 0, why: 'Genel olarak “kaplıcaya da ilk kez girdim”: 温泉にも初めて入りました. Kaplıca daha önce sadece “kaplıcalı ryokan” olarak geçti; burada kavramın kendisi (kaplıca deneyimi) ilk kez yaşanıyor, gösterme kelimesi gerekmez.', whyNot: ['', 'あの = hem yazanın hem okurun bildiği uzak bir şey; okur o kaplıcayı bilmiyor.', 'そんな = öyle bir (küçümseyici/genelleyici); “öyle bir kaplıcaya ilk kez girdim” akışa uymaz.', 'これらの = bunlar (çoğul); tek bir kaplıcadan söz ediliyor.'] },
          { no: 20, q: '[20]', opts: ['まで', 'しか', 'は', 'が'], a: 3, why: 'Yan cümlede (〜ことに気がつく) özne が ile işaretlenir: 腕時計がないこと = saatin olmadığı.', whyNot: ['まで = ~e kadar/hatta; “saat bile yok” anlamı akışa uymaz.', 'しか〜ない = sadece; “sadece saat yok” anlamsız.', 'は konu/karşıtlık bildirir; ~こと yan cümlesinin içinde özne normalde が olur.', ''] },
          { no: 21, q: '[21]', opts: ['落ちたままです', '落ちたばかりです', '落ちていたそうです', '落ちていたことです'], a: 2, why: 'Yazar saati kendisi bulmadı; resepsiyondaki kişiden duydu → 〜そうです (duyduğuma göre). 落ちていた = düşmüş hâlde duruyordu (geçmiş durum).', whyNot: ['落ちたままです = hâlâ düşmüş duruyor (şimdi); saat zaten odaya getirildi.', '落ちたばかりです = yeni düştü; sabahtan beri orada, ayrıca duyum bildirmiyor.', '', '落ちていたことです = “düşmüş olmasıdır”; cümle bir açıklamanın cevabı gibi kalır, anlamsız.'] },
          { no: 22, q: '[22]', opts: ['なっただろうと思います', 'なるのだと感じました', 'なったのではないでしょうか', 'なるでしょうか'], a: 1, why: 'Kendi deneyiminden çıkardığı sonucu söylüyor: “seyahatte insanların iyiliğinin de güzel anı olduğunu hissettim” = なるのだと感じました. 〜のだ = kendi fark ettiği gerçeği vurgular.', whyNot: ['なっただろう = olmuştur herhalde (tahmin); kendi yaşadığı anı için tahmin yapılmaz.', '', 'なったのではないでしょうか = olmuş değil midir? Yumuşak kanaat bildirir ama geçmiş zaman (なった) “seyahatte iyilik de anı olur” genel yargısına uymaz.', 'なるでしょうか = olur mu acaba? Şüphe sorusu; yazar tersine emin.'] },
        ],
      },
    ],
  },
  {
    id: 'r4',
    part: '読解',
    title: '問題4 · 内容理解（短文）',
    how: 'Kısa metin (e-posta, not, makale) + tek soru. Önce SORUYU oku, metinde neyi arayacağını bil. Not/mesajda “〜てください / ご希望をお聞かせください” rica cümlesidir; makalede altı çizili ifadenin hemen öncesi ve sonrası cevaptır.',
    groups: [
      {
        title: '(1) コピー{機|き}の{貼|は}り{紙|がみ}',
        passage: [
          { jp: '（会社で）コピー機の上に、この紙が置いてある。', tr: '(Şirkette) Fotokopi makinesinin üstünde bu kâğıt duruyor.' },
          { jp: '営業課の皆さんへ', tr: 'Satış bölümündeki herkese' },
          { jp: '営業課のコピー機は今、{故障|こしょう}していて使えません。{修理|しゅうり}を{頼|たの}んでいますが、明日の午後まで来られないそうです。急ぎでないコピーは、明日まで待ってください。', tr: 'Satış bölümünün fotokopi makinesi şu an arızalı, kullanılamıyor. Tamir istendi ama yarın öğleden sonraya kadar gelemiyorlarmış. Acil olmayan kopyalar için yarına kadar bekleyin.' },
          { jp: '[[今日中にコピーしなければならない{書類|しょるい}がある場合は、{会計課|かいけいか}のコピー機を{使用|しよう}してください。]][[50{枚|まい}以上コピーをする場合は]]、先に会計課に{連絡|れんらく}をしておく必要がありますので、コピーをする前に{中島|なかじま}に知らせてください。', tr: 'Bugün kopyalanması gereken belge varsa muhasebe bölümünün makinesini kullanın. 50 sayfa ve üzeri kopya için önceden muhasebeye haber vermek gerektiğinden, kopyalamadan önce Nakajima’ya bildirin.' },
        ],
        items: [
          { no: 23, q: '営業課のホンさんは、明日の朝の会議で使う資料を今日中に5枚コピーしたいと考えている。どうしなければならないか。', opts: ['営業課でコピーをする。中島さんに言う必要はない', '会計課でコピーをする。中島さんに言う必要はない', '中島さんに言ってから、営業課でコピーをする', '中島さんに言ってから、会計課でコピーをする'], a: 1, why: 'Bugün kopyalaması gerek → muhasebe (会計課) makinesi. Sadece 5 sayfa; Nakajima’ya haber verme şartı 50 sayfa ve üstü için → 2.', whyNot: ['Satış bölümünün makinesi arızalı, kullanılamaz.', '', 'Hem makine arızalı hem 5 sayfa için haber gerekmez.', 'Yer doğru ama Nakajima’ya haber yalnız 50+ sayfa için.'] },
        ],
      },
      {
        title: '(2) ボール{投|な}げ',
        passage: [
          { jp: '6{歳|さい}の娘がボールを上手に投げられるようになりたいと言う。私は娘の投げ方の悪い点をいろいろと説明して、何回もボールを投げさせているが、娘はなかなかうまくならない。', tr: '6 yaşındaki kızım topu iyi atabilmek istiyor. Ona atışının kötü yanlarını anlatıp defalarca attırıyorum ama bir türlü gelişmiyor.' },
          { jp: '昨日、あるテレビ{番組|ばんぐみ}でボール投げについて取り上げていた。番組では、子供に大きさや重さの違うさまざまなボールを投げさせたり、{紙飛行機|かみひこうき}を飛ばさせたりして、[[ちょうどいい力の入れ方を体で覚えさせていた]]。[[娘に必要なのは、これかもしれない]]。次は、このやり方を娘にやらせてみようと思う。', tr: 'Dün bir TV programı top atmayı ele aldı. Programda çocuklara farklı büyüklük ve ağırlıkta toplar attırıp kâğıt uçak uçurtarak doğru güç verme şeklini bedenleriyle öğretiyorlardı. Kızımın ihtiyacı belki de bu. Bir dahakine bu yöntemi kızıma deneteceğim.' },
        ],
        items: [
          { no: 24, q: 'テレビ番組を見て、「私」は娘のボール投げがうまくならないのは、なぜだと思ったか。', opts: ['上手な投げ方についての「私」の説明が下手だったから', '繰り返し同じ投げ方で投げる練習をさせていなかったから', '実際に「私」が上手に投げているところを見せていなかったから', 'ちょうどいい力の入れ方を体で覚える練習をさせていなかったから'], a: 3, why: '“娘に必要なのは、これかもしれない” — これ = doğru güç vermeyi bedenle öğrenmek. Yani eksik olan bu alıştırmaydı → 4.', whyNot: ['Açıklamanın kötü olduğundan söz edilmiyor; sorun açıklama yolunun kendisi.', 'Aynı atışı tekrar ettirmişti (何回も投げさせている); program ise farklı toplar öneriyor.', 'Kendi atışını göstermekten hiç bahsedilmiyor.', ''] },
        ],
      },
      {
        title: '(3) {財布|さいふ}{専門店|せんもんてん}からのメール',
        passage: [
          { jp: 'これは、ある店が客の{寺坂|てらさか}さんに書いたメールである。', tr: 'Bu, bir dükkânın müşterisi Terasaka’ya yazdığı e-postadır.' },
          { jp: '寺坂ゆき様　いつもご{利用|りよう}いただき、ありがとうございます。', tr: 'Sayın Yuki Terasaka, bizi tercih ettiğiniz için teşekkür ederiz.' },
          { jp: '2月4日にいただいたご{注文|ちゅうもん}についてのご連絡です。寺坂様がホームページからご注文になった{革製|かわせい}財布（{茶色|ちゃいろ}）ですが、{直前|ちょくぜん}の電話注文で[[{品切|しなぎ}れ]]になっておりました。大変申し訳ございません。[[お{届|とど}けできるのは3月{上旬|じょうじゅん}になってしまいますが、いかがいたしましょうか。]]キャンセルもお受けいたしますので、[[ご{希望|きぼう}をお聞かせください。]]', tr: '4 Şubat’taki siparişiniz hakkında yazıyoruz. Web sitesinden sipariş ettiğiniz deri cüzdan (kahverengi), hemen öncesindeki telefon siparişi yüzünden tükenmiş. Çok özür dileriz. Teslimat ancak mart başında olabilir, nasıl yapalım? İptal de kabul ediyoruz, isteğinizi bize bildirin.' },
          { jp: 'なお、同じ商品の違う色でしたら、すぐにお送りできます。あわせてご{検討|けんとう}ください。　財布専門店タキグチ　{広田|ひろた}', tr: 'Ayrıca aynı ürünün başka bir rengi hemen gönderilebilir. Bunu da değerlendirin. — Cüzdan dükkânı Takiguchi, Hirota' },
        ],
        items: [
          { no: 25, q: 'このメールで言いたいこととして、合っているのはどれか。', opts: ['商品が品切れになったから、3月上旬に送る', '商品が品切れになったから、3月上旬にもう一度注文してほしい', '商品が品切れで、届けるまでに時間がかかるから、どうしたいか知らせてほしい', '注文と違う色の商品を送ってしまったから、正しい色のものをすぐに送る'], a: 2, why: 'Ürün tükendi, mart başına kadar gelemez; “いかがいたしましょうか / ご希望をお聞かせください” = ne istediğinizi bildirin → 3.', whyNot: ['Göndermeye karar vermemiş; müşteriye soruyor (いかがいたしましょうか).', 'Yeniden sipariş istenmiyor; bekleme, iptal ya da başka renk seçenekleri sunuluyor.', '', 'Yanlış renk gönderilmedi; başka renk sadece bir öneri.'] },
        ],
      },
      {
        title: '(4) 古い靴',
        passage: [
          { jp: '私の家には、{履|は}かなくなった古い靴がたくさんある。{捨|す}てようかと思っていたとき、ある靴屋のちらしを見た。[[いらない靴を店に持っていけば、その店で使える{割引券|わりびきけん}と{交換|こうかん}してくれるそうだ]]。', tr: 'Evimde artık giymediğim bir sürü eski ayakkabı var. Atmayı düşünürken bir ayakkabıcının broşürünü gördüm. İstemediğin ayakkabıyı dükkâna götürürsen o dükkânda geçerli bir indirim kuponuyla değiştiriyorlarmış.' },
          { jp: '{回収|かいしゅう}した靴を{燃|も}やすときに出る{熱|ねつ}が、電気を作るためのエネルギーに利用できて、{環境|かんきょう}にいいとも書かれていた。', tr: 'Toplanan ayakkabılar yakılırken çıkan ısının elektrik üretiminde kullanılabildiği, çevreye de iyi geldiği yazıyordu.' },
          { jp: '私一人が持っていっても、環境にそんなに大きい{影響|えいきょう}はないと思うが、[[新しい靴が安く買えるなら]]、古い靴は捨てないで店に持っていこうと思った。', tr: 'Tek başıma götürsem çevreye pek büyük etkisi olmaz diye düşünüyorum ama yeni ayakkabıyı ucuza alabileceksem eski ayakkabıları atmayıp dükkâna götüreyim dedim.' },
        ],
        items: [
          { no: 26, q: '「私」が古い靴を店に持っていこうと思った理由の中で、最も大きいものはどれか。', opts: ['古い靴を割引券と交換して、新しい靴を買うときに使いたいと思ったから', '古い靴を売ってお金をもらい、そのお金で新しい靴を買いたいと思ったから', '古い靴をきれいに直してもらって、もう一度履きたいと思ったから', '古い靴を利用してもらって、環境をよくしたいと思ったから'], a: 0, why: 'Son cümle: çevreye etkisi büyük değil “ama yeni ayakkabıyı ucuza alabileceksem” → asıl sebep indirim kuponu → 1.', whyNot: ['', 'Ayakkabılar satılmıyor, para verilmiyor; kuponla değiştiriliyor.', 'Tamir edip yeniden giymekten söz yok; ayakkabılar yakılıp enerji oluyor.', 'Çevre etkisinin “pek büyük olmadığını” kendisi söylüyor; asıl sebep değil.'] },
        ],
      },
    ],
  },
  {
    id: 'r5',
    part: '読解',
    title: '問題5 · 内容理解（中文）',
    how: 'Orta uzunlukta metin, 3 soru. Sorular genelde paragraf sırasıyla gider: 1. soru 1–2. paragrafta, son soru metnin sonunda. Altı çizili ifade için hemen önceki ve sonraki cümleyi oku — gösterme kelimeleri hep geriyi gösterir.',
    groups: [
      {
        title: '(1) 父の古いラジオ',
        passage: [
          { jp: '先日、{押|お}し{入|い}れから父の古いラジオが出てきた。スイッチを入れてみたら、[[①{懐|なつ}かしい声]]が流れてきた。[[高校生のころ、大好きだったラジオの音楽番組のアナウンサーだった]]。私はつい番組を聞き続けてしまった。', tr: 'Geçenlerde dolaptan babamın eski radyosu çıktı. Açınca tanıdık, özlediğim bir ses geldi. Liseliyken çok sevdiğim radyo müzik programının sunucusuydu. Kendimi tutamayıp programı dinlemeye devam ettim.' },
          { jp: 'あのころ私はよくラジオを聞いていた。ラジオのおかげで、勉強をしながらでも、ニュースや{最新|さいしん}の音楽などさまざまな{情報|じょうほう}を知ることができた。今考えると、私にとってラジオはテレビよりも{身近|みぢか}で便利なものだった。', tr: 'O zamanlar sık radyo dinlerdim. Radyo sayesinde ders çalışırken bile haber, en yeni müzikler gibi pek çok bilgiyi öğrenebiliyordum. Şimdi düşününce benim için radyo televizyondan daha yakın ve kullanışlıydı.' },
          { jp: '今はラジオを聞く人が{減|へ}っているそうだ。インターネットなどで、好きなときに知りたいニュースが見られるし、聞きたい音楽も聞けるようになったのだから、当然だ。', tr: 'Şimdi radyo dinleyenler azalıyormuş. İnternette istediğin zaman haberi görebiliyor, istediğin müziği dinleyebiliyorsun; doğal.' },
          { jp: 'しかし、考えてみれば、車を運転する人や{畑|はたけ}で仕事をする人などは、今でもよくラジオを聞いている。[[ほかのことをしながらでも、さまざまな情報が手に入るというラジオにしかない良さ、便利さがあるのだ]]。私も{掃除|そうじ}や料理をするようなときには、[[②また、ラジオを聞こうと思った]]。', tr: 'Ama düşününce araba kullananlar, tarlada çalışanlar hâlâ sık radyo dinliyor. Başka bir iş yaparken bile çeşitli bilgiler edinebilmek — sadece radyoya özgü bir iyilik ve kolaylık var. Ben de temizlik ya da yemek yaparken yine radyo dinleyeyim dedim.' },
        ],
        items: [
          { no: 27, q: '①懐かしい声とあるが、何か。', opts: ['「私」が高校生のころの父の声', '「私」高校生のころの自分の声', '「私」が高校生のころ大好きだった歌手の声', '「私」が高校生のころ聞いていたアナウンサーの声'], a: 3, why: 'Hemen sonraki cümle: 高校生のころ、大好きだったラジオの音楽番組のアナウンサーだった → 4.', whyNot: ['Radyo babanın ama ses babanın değil.', 'Kendi sesi radyodan gelmez.', 'Sevdiği şey müzik programıydı; ses şarkıcının değil sunucunun.', ''] },
          { no: 28, q: '②また、ラジオを聞こうと思ったのはどうしてか。', opts: ['ラジオは、テレビより小さくて身近に置くことができるから', 'ラジオは、インターネットより多くのことを教えてくれるから', 'ラジオは、新しいことだけでなく古いことも伝えてくれるから', 'ラジオは、何かをしながらでも、いろいろなことを知ることができるから'], a: 3, why: 'Hemen önceki cümle: ほかのことをしながらでも、さまざまな情報が手に入る = başka iş yaparken bile bilgi edinmek → 4.', whyNot: ['身近 geçiyor ama boyutun küçüklüğünden söz edilmiyor.', 'İnternetle bilgi miktarı karşılaştırılmıyor.', 'Eski şeyleri aktarmaktan söz yok; eski olan sadece radyo cihazı.', ''] },
          { no: 29, q: 'この文章のテーマは何か。', opts: ['ラジオ番組の楽しさ', 'ラジオの良さ', 'ラジオの歴史の長さ', 'ラジオの使い方の工夫'], a: 1, why: 'Metin baştan sona radyonun yararlarını anlatıyor: lisede kullanışlıydı, bugün de iş yaparken bilgi veriyor (ラジオにしかない良さ) → 2.', whyNot: ['Program keyfi sadece girişte bir anı.', '', 'Radyonun tarihinden söz edilmiyor.', 'Kullanım yöntemleri anlatılmıyor.'] },
        ],
      },
      {
        title: '(2) 田舎で{農業|のうぎょう}',
        passage: [
          { jp: '私たち{夫婦|ふうふ}の夢は、田舎に{引|ひ}っ{越|こ}して農業を始めることです。', tr: 'Biz karı-kocanın hayali, kırsala taşınıp tarıma başlamak.' },
          { jp: 'そこで先日、ある町が東京で開いた[[①説明会]]に{参加|さんか}してみました。[[その町では{人口|じんこう}が減ったので、{町民|ちょうみん}を{募集|ぼしゅう}するために説明会を開いています]]。もう100人以上が{移|うつ}り{住|す}んでいて、多くの人は楽しく生活しています。しかし、うまくいかなかった例もあるそうです。', tr: 'Bu yüzden geçenlerde bir kasabanın Tokyo’da düzenlediği tanıtım toplantısına katıldık. O kasabanın nüfusu azaldığı için yeni sakin bulmak amacıyla toplantılar yapıyorlar. Şimdiden 100’den fazla kişi taşınmış, çoğu keyifle yaşıyor. Ama işlerin yolunda gitmediği örnekler de varmış.' },
          { jp: 'そのような例には[[②{共通点|きょうつうてん}]]があると思いました。ある人は、田舎の生活にあこがれて引っ越して来ましたが、すぐに{退屈|たいくつ}な毎日が{嫌|いや}になったそうです。農業がしたくて来たのにあまりにも大変で、都会に戻ってしまった例もありました。毎月の町内の掃除など、都会では経験したことがなかったことが{意外|いがい}にめんどうくさいと感じる人もいるそうです。説明会では、このような例も知ってから{検討|けんとう}してほしいと言っていました。', tr: 'Bu örneklerin ortak bir noktası var diye düşündüm. Biri kırsal hayata özenip taşınmış ama sıkıcı günlerden çabucak bıkmış. Tarım yapmak için gelip fazla zor bulunca şehre dönen de olmuş. Her ay mahalle temizliği gibi şehirde yaşamadıkları şeyleri beklenmedik derecede zahmetli bulanlar da varmış. Toplantıda bu örnekleri de bilip öyle düşünmemizi istediler.' },
          { jp: '[[成功例ばかり見ていた私たちは、考えが{甘|あま}かったようです。でも、夢はあきらめたくないので、よく調べて、計画を立てて、{実行|じっこう}できるように{頑張|がんば}りたいと思います。]]', tr: 'Hep başarı örneklerine bakan bizim düşüncemiz safmış galiba. Ama hayalimizden vazgeçmek istemiyoruz; iyice araştırıp plan yapıp gerçekleştirebilmek için çabalayacağız.' },
        ],
        items: [
          { no: 30, q: '町が①説明会を開いた目的は何か。', opts: ['町に引っ越して来てくれる人を募集すること', '町に引っ越して来る人を助けてくれる町民を募集すること', '町の農業について、アドバイスをしてくれる専門家を募集すること', '町の人口を増やすにはどうしたらいいか、考えてくれる人を募集すること'], a: 0, why: '人口が減ったので、町民を募集するため = nüfus azaldığı için yeni sakin (taşınacak kişi) aramak → 1.', whyNot: ['', 'Yardımcı sakin aranmıyor; aranan, taşınacak yeni sakinler.', 'Uzman aranmıyor.', 'Fikir verecek kişi değil, doğrudan taşınacak kişi aranıyor.'] },
          { no: 31, q: '②共通点とあるが、それはどのような点だと考えられるか。', opts: ['期待していた生活ができていないが、我慢して生活している点', '期待していた生活ができるようになり、楽しく生活ができている点', '期待していた生活と実際の生活が同じではなかったが、満足している点', '期待していた生活と実際の生活が違い、不満を感じた点'], a: 3, why: 'Örnekler: sıkıcı buldu, çok zor buldu, mahalle işleri zahmetli geldi → hepsi beklenti ile gerçek farklı ve memnuniyetsizlik → 4.', whyNot: ['Katlanmıyorlar; bazıları şehre döndü.', 'Bu başarılı örnekleri anlatır; 共通点 başarısız örneklerin ortak noktası.', 'Memnun değiller.', ''] },
          { no: 32, q: '説明会に行ってから、自分の夢について、「私」はどう思うようになったか。', opts: ['失敗例が多すぎるから、実行するのはあきらめたほうがよさそうだ', '失敗例を知ったので、実行するかしないかを検討したい', '失敗例のことも考えて、しっかり計画を立てて実行したい', '失敗例より成功例がたくさんあるから、失敗例は気にせずにすぐに実行したい'], a: 2, why: 'Son paragraf: 夢はあきらめたくない、よく調べて計画を立てて実行できるように頑張りたい → 3.', whyNot: ['Vazgeçmek istemiyor (あきらめたくない).', 'Yapıp yapmamayı tartışmıyor; yapmaya kararlı.', '', 'Başarısız örnekleri önemsiyor (考えが甘かった); “aldırmadan hemen” değil.'] },
        ],
      },
    ],
  },
  {
    id: 'r6',
    part: '読解',
    title: '問題6 · 内容理解（長文）',
    how: 'Uzun bir metin, 4 soru, numaralı altı çizili yerler. Her soru kendi numarasının etrafında cevaplanır. Son soru boşluk doldurma: metnin vardığı sonucu (〜と知ってうれしくなった) bul ve ona uyan şıkkı seç.',
    groups: [
      {
        title: '{眠|ねむ}れない夜',
        passage: [
          { jp: '最近、私は{布団|ふとん}に入ってもしばらく眠れなくて、{悩|なや}んでいる。朝は決まった時間に起きなければならないので、眠る時間が短くなって、{昼間|ひるま}に眠くなってしまう。', tr: 'Son zamanlarda yatağa girsem de bir süre uyuyamıyorum, dertliyim. Sabah belli saatte kalkmak zorunda olduğum için uyku süresi kısalıyor, gündüz uykum geliyor.' },
          { jp: 'それで、体が{疲|つか}れるまで運動をすれば、布団に入ってすぐに眠くなるだろうと考えて、[[寝る1時間前に走ることにした]]。だが、2週間続けてみても、[[①全然変わらない]]。', tr: 'Bu yüzden vücudum yorulana kadar spor yaparsam yatınca hemen uyurum diye düşünüp yatmadan bir saat önce koşmaya başladım. Ama iki hafta devam etsem de hiç değişmedi.' },
          { jp: 'そこで、どうやったら眠れるようになるか調べてみた。すると、[[②体の{中心|ちゅうしん}の{温度|おんど}の{変化|へんか}が重要だ]]ということがわかった。', tr: 'Sonra nasıl uyuyabileceğimi araştırdım. Vücudun merkez sıcaklığındaki değişimin önemli olduğunu öğrendim.' },
          { jp: '例えば、寝る2、3時間前に{軽|かる}く走ったり、ぬるめの{風呂|ふろ}にゆっくり入ったりするといいそうだ。[[こうすることで、体が中心まで{温|あたた}まる。すると、体は{表面|ひょうめん}から熱を出そうとする。表面から熱が出ていくと、中心の温度が下がっていく。このようにして、中心の温度が下がる状態を作ると、人は眠りやすくなるのだそうだ]]。', tr: 'Örneğin yatmadan 2-3 saat önce hafifçe koşmak ya da ılık banyoda yavaşça yatmak iyiymiş. Böylece vücut merkezine kadar ısınır. Sonra vücut yüzeyden ısı atmaya çalışır. Yüzeyden ısı çıktıkça merkez sıcaklığı düşer. Böyle merkez sıcaklığının düştüğü bir durum yaratınca insan daha kolay uyurmuş.' },
          { jp: '注意したほうがいいこととして、こんなことも書いてあった。[[寝る{直前|ちょくぜん}に運動しすぎたり、熱い風呂に入ったりするのは、体は温まるが、頭がはっきりして眠くなくなってしまうので、{逆効果|ぎゃくこうか}らしい]]。つまり、私のやっていたことは[[③{間違|まちが}い]]だったのだ。', tr: 'Dikkat edilecek şey olarak şu da yazıyordu: yatmadan hemen önce aşırı spor yapmak ya da sıcak banyoya girmek vücudu ısıtsa da zihni açıp uykuyu kaçırdığı için ters etki yaparmış. Yani benim yaptığım yanlışmış.' },
          { jp: '眠るために頑張っていたが、夜に一人で走るのは少し{怖|こわ}いと思っていたし、実は運動も好きではない。[[運動以外にいい方法があると知ってうれしくなった]]。これからは、（　）と思う。', tr: 'Uyumak için çabalıyordum ama gece tek başına koşmak biraz korkutucuydu, aslında spordan da hoşlanmıyorum. Spor dışında iyi bir yol olduğunu öğrenince sevindim. Bundan sonra (ılık banyoda yavaşça durup öyle yatayım) diye düşünüyorum.' },
        ],
        items: [
          { no: 33, q: '①全然変わらないとあるが、何が変わらないのか。', opts: ['布団に入ってもしばらく眠れないこと', '運動しないと眠れないこと', '朝、決まった時間に起きられないこと', '1時間も走り続けられないこと'], a: 0, why: 'Koşmanın amacı “yatınca hemen uyumak”tı; değişmeyen sorun ilk cümledeki 布団に入ってもしばらく眠れない → 1.', whyNot: ['', 'Spor yapmadan uyuyamadığından söz yok; spor bile işe yaramadı.', 'Sabah kalkamamak sorun değil; kalkmak ZORUNDA olduğu için uykusu kısalıyor.', 'Bir saat koşmaktan değil, yatmadan bir saat önce koşmaktan bahsediliyor.'] },
          { no: 34, q: '②体の中心の温度の変化が重要だとあるが、この変化を起こすためには、どうすればいいか。', opts: ['体の中心の温度をまず下げることで、中心の温度が上がる状態を作る', '体の中心の温度をまず上げることで、中心の温度が下がる状態を作る', '体の中心の温度を上げて、中心の温度が決まった温度から下がらない状態を作る', '体の中心の温度を上げたり下げたりして、中心の温度が変化し続ける状態を作る'], a: 1, why: 'Önce merkeze kadar ısın (中心まで温まる) → yüzeyden ısı çıkar → merkez sıcaklığı düşer → uyku. Yani önce yükselt, sonra düşmesini sağla → 2.', whyNot: ['Sıra ters: önce ısıtılır, sonra düşer.', '', 'Amaç sıcaklığın düşmesi; “düşmeyen durum” tersi.', 'Sürekli değişim değil, bir kez yükselip düşmesi isteniyor.'] },
          { no: 35, q: '③間違いとあるが、「私」が間違えて、していたことは何か。', opts: ['寝る1時間前に体が疲れるまで運動をすること', '寝る1時間前に軽い運動をすること', '寝る2、3時間前に体が疲れるまで運動をすること', '寝る2、3時間前に軽い運動をすること'], a: 0, why: 'Yazar “vücut yorulana kadar” ve “yatmadan 1 saat önce” koşuyordu; bu, yatmadan hemen önce aşırı spor = ters etki → 1.', whyNot: ['', 'Yazar hafif değil, yorulana kadar koşuyordu.', '2-3 saat önce değil, 1 saat önce koşuyordu.', 'Bu doğru yöntem (önerilen), yazarın hatası değil.'] },
          { no: 36, q: '（　）に入れるのに最もよいものはどれか。', opts: ['起きる時間を遅くしよう', '布団に入って自然に眠くなるのを待とう', 'ぬるめの風呂にゆっくり入ってから寝よう', '軽く走ってから寝よう'], a: 2, why: 'Gece koşmak korkutucu ve spordan hoşlanmıyor; “spor dışında iyi yol” = ılık banyo → 3.', whyNot: ['Kalkma saati sabit (決まった時間); değiştiremez.', 'Beklemek zaten yaptığı ve işe yaramayan şey.', '', 'Koşmak hâlâ spor; “spor dışı bir yol bulduğuma sevindim” ile çelişir.'] },
        ],
      },
    ],
  },
  {
    id: 'r7',
    part: '読解',
    title: '問題7 · 情報検索',
    how: 'Bir ilan/broşür ve 2 soru. Metnin hepsini okuma! Soruda verilen koşulları (hangi gün, öğle yemeği, kaplıca, ne zaman iptal) yaz; ilanda sadece o koşulun satırını bul. ※ ile başlayan notlar ve tablolardaki tarih/gün bilgileri hep bir sorunun cevabıdır.',
    groups: [
      {
        title: '秋の{日帰|ひがえ}りバス旅行のご案内',
        passage: [
          { jp: '①{川中|かわなか}市内{観光|かんこう}と川中東温泉　料金：平日7500円／土・日8500円　食事：ついていません　出発日：[[10月6日（土）]]、11月12日（月）', tr: '① Kawanaka şehir turu ve Kawanaka Higashi kaplıcası — Ücret: hafta içi 7.500 / ct-pz 8.500 yen. Yemek: yok. Kalkış: 6 Ekim (Cmt), 12 Kasım (Pzt).' },
          { jp: '②{大岩|おおいわ}チーズ{場|じょう}見学と川中美術館　料金：平日8500円／土・日9500円　食事：昼食　出発日：10月30日（火）、11月10日（土）', tr: '② Ooiwa peynir çiftliği ziyareti ve Kawanaka sanat müzesi — Hafta içi 8.500 / ct-pz 9.500 yen. Yemek: öğle. Kalkış: 30 Ekim (Salı), 10 Kasım (Cmt).' },
          { jp: '③{北森|きたもり}市立博物館と{花丸|はなまる}温泉　料金：平日11000円／土・日12000円　食事：昼食　出発日：10月29日（月）、11月11日（日）', tr: '③ Kitamori şehir müzesi ve Hanamaru kaplıcası — Hafta içi 11.000 / ct-pz 12.000 yen. Yemek: öğle. Kalkış: 29 Ekim (Pzt), 11 Kasım (Pz).' },
          { jp: '[[④{空石山|そらいしやま}ハイキングと空石温泉　料金：平日10000円／土・日11000円　食事：昼食　出発日：10月25日（木）、11月3日（土）]]', tr: '④ Soraishi dağı yürüyüşü ve Soraishi kaplıcası — Hafta içi 10.000 / ct-pz 11.000 yen. Yemek: öğle. Kalkış: 25 Ekim (Per), 3 Kasım (Cmt).' },
          { jp: '※料金は大人一人分です。小学生は、大人の半分の料金になります（5歳以下は無料）。※料金には{入館料|にゅうかんりょう}などが含まれています。', tr: '※ Ücretler yetişkin başınadır. İlkokul öğrencisi yarı ücret (5 yaş ve altı ücretsiz). ※ Giriş ücretleri dahildir.' },
          { jp: '【当日の{集合|しゅうごう}時間と集合場所】①〜④すべて、午前8時に{西山|にしやま}駅北口にお集まりください。', tr: '[Toplanma] ①–④ hepsi sabah 8’de Nishiyama İstasyonu kuzey çıkışında.' },
          { jp: '【お申し込み・お{支払|しはら}い】お申し込みは、ご出発日の3か月前から10日前まで、インターネット、お電話、{窓口|まどぐち}で受け付けます。料金は、お申し込み後7日以内に、お支払いください。現金のほかに、クレジットカード、銀行{振|ふ}り{込|こ}みもご利用になれます。', tr: '[Başvuru ve ödeme] Başvurular kalkıştan 3 ay öncesinden 10 gün öncesine kadar internet, telefon ya da gişeden alınır. Ücret başvurudan sonra 7 gün içinde ödenir. Nakit, kredi kartı ve banka havalesi geçerlidir.' },
          { jp: '【キャンセル】お申し込み後のキャンセル料は、出発日の10日前〜8日前までは料金の20%、出発日の7日前〜2日前までは30%、[[出発日の{前日|ぜんじつ}は40%]]、当日の出発前までは50%、出発後は100%になります。キャンセルのご連絡は、受付時間内にお願いいたします。　ゆうやけ観光　受付時間7:30〜18:00', tr: '[İptal] Başvuru sonrası iptal ücreti: kalkıştan 10–8 gün önce %20, 7–2 gün önce %30, bir gün önce %40, aynı gün kalkıştan önce %50, kalkıştan sonra %100. İptal bildirimi çalışma saatleri içinde. — Yuuyake Turizm, 7:30–18:00.' },
        ],
        items: [
          { no: 37, q: '田中さんは、出発日が土曜日のバス旅行に申し込みたいと思っている。昼食がついていて、温泉に行けるものがいい。田中さんの希望に合うのはどれか。', opts: ['①', '②', '③', '④'], a: 3, why: 'Üç koşul: Cumartesi + öğle yemeği + kaplıca. ④: 11 Kasım değil 3 Kasım (Cmt), öğle var, Soraishi kaplıcası var → 4.', whyNot: ['① Cumartesi var, kaplıca var ama yemek yok.', '② Cumartesi ve öğle var ama kaplıca yok (müze).', '③ Öğle ve kaplıca var ama günler Pazartesi ve Pazar.', ''] },
          { no: 38, q: 'ロバートさんは、出発日が明日10月6日（土）の「①川中市内観光と川中東温泉」に申し込んでいたが、行けなくなった。今日の受付時間のうちにキャンセルする場合、キャンセル料はどうなるか。', opts: ['7500円の40%を払う', '8500円の40%を払う', '7500円の50%を払う', '8500円の50%を払う'], a: 1, why: '6 Ekim Cumartesi → ücret 8.500 yen (ct-pz). Bugün iptal = kalkışın bir gün öncesi (前日) → %40 → 2.', whyNot: ['7.500 hafta içi ücreti; 6 Ekim Cumartesi.', '', 'Hem ücret hem oran yanlış; %50 kalkış günü için.', 'Ücret doğru ama %50 kalkış günü (当日) içindir; iptal bir gün önce.'] },
        ],
      },
    ],
  },
]
