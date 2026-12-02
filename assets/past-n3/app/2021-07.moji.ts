import type { ExamSection } from '@/pages/past-n3/types'

/** JLPT N3, Temmuz 2021 — 言語知識（文字・語彙）. */
export const MOJI: ExamSection[] = [
  {
    id: 'm1',
    part: '文字・語彙',
    title: '問題1 · 漢字読み',
    how: 'Altı çizili kanjinin okunuşunu seç. Uzun/kısa ses (ちゅう ↔ ちゅ), ゛ ve benzer kelimelere dikkat. Kelimeyi parçalarına ayır: 駐 = ちゅう, 車 = しゃ → ちゅうしゃ.',
    groups: [
      {
        items: [
          { no: 1, q: 'このビルの[裏]に小さなレストランがあります。', opts: ['そば', 'よこ', 'かげ', 'うら'], a: 3, why: '裏 うら = arka, arka taraf. ビルの裏 = binanın arkası. Karşıtı 表 おもて (ön yüz). 裏口 うらぐち = arka kapı.', whyNot: ['そば = 側/傍 (yanı, yakını); kanjisi farklı.', 'よこ = 横 (yan); kanjisi 横.', 'かげ = 陰/影 (gölge); kanjisi 陰.', ''] },
          { no: 2, q: 'それではゆっくり[呼吸]をしてください。', opts: ['こぎゅう', 'こきゅう', 'よぎゅう', 'よきゅう'], a: 1, why: '呼吸 こきゅう = nefes alıp verme. 呼 Çince okunuşta こ (呼ぶ よぶ Japonca), 吸 = きゅう (吸う すう). ゛ yok.', whyNot: ['こぎゅう: 吸 ゛ almaz, きゅう okunur.', '', 'よぎゅう: よ 呼ぶ’nun Japonca okunuşu; bileşik kelimede こ olur, ayrıca ゛ yanlış.', 'よきゅう: 呼 bileşikte よ değil こ okunur (要求 ようきゅう ile karıştırma).'] },
          { no: 3, q: 'あの少年の[悲しそう]な顔が忘れられない。', opts: ['やさしそう', 'かなしそう', 'きびしそう', 'さびしそう'], a: 1, why: '悲しい かなしい = üzgün. 悲しそうな顔 = üzgün görünen yüz. 〜そう = ~ gibi görünen.', whyNot: ['やさしそう = 優しそう/易しそう (nazik/kolay görünen); kanjisi 優・易.', '', 'きびしそう = 厳しそう (sert görünen); kanjisi 厳.', 'さびしそう = 寂しそう (yalnız görünen); anlamca yakın ama kanjisi 寂.'] },
          { no: 4, q: 'このあたりに[駐車]しましょう。', opts: ['しゅしゃ', 'しゅうしゃ', 'ちゅしゃ', 'ちゅうしゃ'], a: 3, why: '駐車 ちゅうしゃ = park etmek. 駐 = ちゅう (uzun), 車 = しゃ. 駐車場 ちゅうしゃじょう = otopark. 注射 ちゅうしゃ (iğne) ile aynı okunur.', whyNot: ['しゅしゃ: 駐 ち-sesiyle başlar ve uzundur.', 'しゅうしゃ: しゅう değil ちゅう.', 'ちゅしゃ: 駐 uzun okunur, ちゅう.', ''] },
          { no: 5, q: 'もう[逃げて]しまったようだ。', opts: ['にげて', 'なげて', 'こげて', 'あげて'], a: 0, why: '逃げる にげる = kaçmak. もう逃げてしまった = çoktan kaçmış. 逃がす にがす = kaçırmak (salıvermek).', whyNot: ['', 'なげて = 投げて (atmak, fırlatmak); kanjisi 投.', 'こげて = 焦げて (yanmak, kararmak); kanjisi 焦.', 'あげて = 上げて/挙げて (kaldırmak); kanjisi 上.'] },
          { no: 6, q: '[努力]することは大切だと思います。', opts: ['どうりょく', 'とうりょく', 'どりょく', 'とりょく'], a: 2, why: '努力 どりょく = çaba. 努 = ど (kısa, ゛ var), 力 = りょく. 努める つとめる = çabalamak.', whyNot: ['どうりょく = 動力 (itici güç, motor gücü); 努 uzatılmaz.', 'とうりょく: hem ゛ eksik hem uzun; yanlış.', '', 'とりょく: ゛ eksik; 努 ど okunur.'] },
          { no: 7, q: 'それは[過去]のことです。', opts: ['かこ', 'かこう', 'かきょ', 'かきょう'], a: 0, why: '過去 かこ = geçmiş. 過 = か (過ぎる すぎる), 去 = こ (去年 きょねん’de きょ ama burada こ). Kısa okunur.', whyNot: ['', 'かこう: 去 uzamaz; かこう = 下降/火口 gibi başka kelimeler.', 'かきょ: 去 bu kelimede きょ değil こ.', 'かきょう: hem きょ hem uzunluk yanlış.'] },
          { no: 8, q: '彼は話し方も[動作]もゆっくりしている。', opts: ['とうさ', 'とうさく', 'どうさ', 'どうさく'], a: 2, why: '動作 どうさ = hareket, davranış. 動 = どう, 作 burada さ (作業 さぎょう gibi). 作品 さくひん’deki さく değil.', whyNot: ['とうさ: 動 ゛ alır, どう.', 'とうさく: ゛ eksik ve 作 さく değil.', '', 'どうさく: 作 bu kelimede さく değil さ.'] },
        ],
      },
    ],
  },
  {
    id: 'm2',
    part: '文字・語彙',
    title: '問題2 · 表記',
    how: 'Hiragana kelimenin doğru kanjisi. Anlamı bul, o anlamı taşıyan kanjiyi seç; aynı okunan kanjiler (泊まる／止まる, 薬局／楽局) tuzaktır.',
    groups: [
      {
        items: [
          { no: 9, q: '昨日、友達が家に[とまり]にきた。', opts: ['停まり', '留まり', '泊まり', '止まり'], a: 2, why: '泊まる とまる = (gece) kalmak, konaklamak. 家に泊まりに来た = evimde kalmaya geldi. 宿泊 しゅくはく ile aynı kanji.', whyNot: ['停まる = (araç) durmak; 停車 ile ilgili, gece kalma değil.', '留まる = とどまる/とまる (yerinde kalmak, takılmak: 目に留まる); konaklama değil.', '', '止まる = durmak (hareket kesilmesi); konaklama değil.'] },
          { no: 10, q: '書類にはこの学校も[きそく]が書かれていた。', opts: ['現販', '規則', '規販', '現則'], a: 1, why: '規則 きそく = kural, yönetmelik. 規 = き (規定), 則 = そく (原則 げんそく). Okulun kuralları yazılıydı.', whyNot: ['現販 diye kelime yok; 現 げん, 販 はん okunur.', '', '規販 diye kelime yok; 販 (satış) そく okunmaz.', '現則 diye kelime yok; 現 き okunmaz.'] },
          { no: 11, q: 'ここは[あたたかい]ですね。', opts: ['明かい', '暑かい', '暖かい', '熱かい'], a: 2, why: '暖かい あたたかい = ılık, sıcak (hava/oda). 温かい da あたたかい ama nesne/yemek için. 暖房 だんぼう = ısıtıcı.', whyNot: ['明かい diye yazım yok; 明るい あかるい (aydınlık).', '暑かい yazımı yok; 暑い あつい (hava sıcak).', '', '熱かい yazımı yok; 熱い あつい (dokununca sıcak).'] },
          { no: 12, q: '[やっきょく]がなかなか見つかりません。', opts: ['薬局', '薬曲', '楽局', '楽曲'], a: 0, why: '薬局 やっきょく = eczane. 薬 = やく (くすり), 局 = きょく (郵便局). やく + きょく → やっきょく (küçük っ).', whyNot: ['', '薬曲 diye kelime yok; 曲 (şarkı) eczane anlamı vermez.', '楽局 yok; 楽 らく/がく okunur, eczane değil.', '楽曲 がっきょく = müzik eseri; eczane değil.'] },
          { no: 13, q: 'お皿は[かさねて]その棚にしまってください。', opts: ['整れて', '列れて', '階ねて', '重ねて'], a: 3, why: '重ねる かさねる = üst üste koymak. お皿を重ねる = tabakları üst üste dizmek. 重 = おも(い)/かさ(ねる)/じゅう.', whyNot: ['整れて yazımı yok; 整える ととのえる (düzenlemek).', '列れて yazımı yok; 列 れつ (sıra).', '階ねて yazımı yok; 階 かい (kat).', ''] },
          { no: 14, q: '机の上に[でんごん]のメモがあった。', opts: ['伝記', '伝言', '転記', '転勤'], a: 1, why: '伝言 でんごん = mesaj, not (birine iletilen söz). 伝える (iletmek) + 言 (söz). 伝言のメモ = mesaj notu.', whyNot: ['伝記 でんき = biyografi; 言 değil 記.', '', '転記 てんき = başka yere kopyalamak; okunuşu da farklı.', '転勤 てんきん = tayin (iş yeri değişimi).'] },
        ],
      },
    ],
  },
  {
    id: 'm3',
    part: '文字・語彙',
    title: '問題3 · 文脈規定',
    how: 'Boşluğa anlamca uyan kelime. Cümlenin önünü ve arkasını oku; kalıp öbekler (花が枯れる, 薬の効果が出る, 道路が渋滞する) çok çıkar.',
    groups: [
      {
        items: [
          { no: 15, q: 'マラソン大会は{台風|たいふう}で（　）されることになりました。', opts: ['遅刻', '連休', '延期', '早退'], a: 2, why: '延期 えんき = erteleme. 延期される = ertelenmek. Tayfun yüzünden maraton ertelendi. Etkinlikler için 中止 (iptal) ve 延期 (erteleme) tipik.', whyNot: ['遅刻 ちこく = (kişinin) geç kalması; etkinlik geç kalmaz.', '連休 れんきゅう = art arda tatil günleri; 〜される olmaz.', '', '早退 そうたい = (okul/işten) erken çıkmak; kişiye ait.'] },
          { no: 16, q: '毎日水をやらないと花が（　）しまう。', opts: ['とけて', 'きめて', 'やせて', 'かれて'], a: 3, why: '枯れる かれる = (bitki) kurumak, solmak. Su vermezsen çiçek kurur: 花が枯れてしまう.', whyNot: ['とけて = 溶けて (erimek); buz/kar için.', 'きめて = 決めて (karar vermek); çiçek karar vermez.', 'やせて = 痩せて (zayıflamak); insan/hayvan için, çiçek için değil.', ''] },
          { no: 17, q: 'この犬は、子犬のころから（　）されているので、人が大勢いてもおとなしい。', opts: ['工夫', '用意', '訓練', '計画'], a: 2, why: '訓練 くんれん = eğitim, talim. 訓練されている = eğitilmiş. Yavruyken eğitildiği için kalabalıkta da uslu.', whyNot: ['工夫 くふう = bir yol bulmak, akıl yürütmek; köpek “工夫される” olmaz.', '用意 ようい = hazırlık; köpek hazırlanmaz.', '', '計画 けいかく = plan; köpek planlanmaz.'] },
          { no: 18, q: '明日は7時に出かけるので、目覚まし時計を6時に（　）した。', opts: ['スタート', 'セット', 'ストップ', 'マーク'], a: 1, why: 'セットする = (saati, alarmı) kurmak. 目覚まし時計を6時にセットする = çalar saati 6’ya kurmak.', whyNot: ['スタート = başlatmak; alarm “6’ya başlatılmaz”.', '', 'ストップ = durdurmak; erken kalkmak için alarmı kurmak gerekir.', 'マーク = işaretlemek; saatle kullanılmaz.'] },
          { no: 19, q: '忙しいのに、こんなに待たされて時間が（　）。', opts: ['だらしない', 'しょうがない', 'なさけない', 'もったいない'], a: 3, why: 'もったいない = israf, yazık (değerli bir şeyin boşa gitmesi). 時間がもったいない = zaman boşa gidiyor, yazık.', whyNot: ['だらしない = dağınık, özensiz (insan/kıyafet); zaman için değil.', 'しょうがない = çaresi yok; 時間がしょうがない kalıbı yok.', 'なさけない = utanç verici, acınası; kişinin kendi durumu için.', ''] },
          { no: 20, q: '友人の家で食べたケーキが美味しかったので（　）と作り方を教えてもらった。', opts: ['資源', '材料', '部品', '原因'], a: 1, why: '材料 ざいりょう = malzeme (yemek). 材料と作り方 = malzemeler ve tarif.', whyNot: ['資源 しげん = doğal kaynak (petrol vb.); yemek değil.', '', '部品 ぶひん = makine parçası; pasta için değil.', '原因 げんいん = sebep; tarif ile ilgisiz.'] },
          { no: 21, q: 'このソファーの{愛用|あいよう}（　）にアンケートをした。', opts: ['生', '人', '者', '員'], a: 2, why: '〜者 しゃ = ~ yapan kişi: 愛用者 = (bir ürünü) sevip kullanan kişi, 利用者, 参加者. Kalıp kelime: 愛用者.', whyNot: ['〜生 せい = öğrenci (留学生); ürün kullanıcısı değil.', '〜人 にん/じん = kişi (日本人, 三人); 愛用人 diye kelime yok.', '', '〜員 いん = bir kurumun üyesi (会社員, 店員); kullanıcı değil.'] },
          { no: 22, q: '工事のせいで道路が（　）していて、車がなかなか前に進まない。', opts: ['渋滞', '故障', '増加', '集合'], a: 0, why: '渋滞 じゅうたい = trafik sıkışıklığı. 道路が渋滞している = yol tıkalı; araçlar ilerlemiyor.', whyNot: ['', '故障 こしょう = arıza; yol arızalanmaz, araç arızalanır.', '増加 ぞうか = artış; “yol artıyor” anlamsız.', '集合 しゅうごう = toplanma (insanlar); yol toplanmaz.'] },
          { no: 23, q: '薬の（　）が出て、少し具合はよくなりました。', opts: ['成績', '効果', '応援', '価値'], a: 1, why: '効果 こうか = etki. 薬の効果が出る = ilaç etkisini göstermek. Sonuç: biraz iyileştim.', whyNot: ['成績 せいせき = (okul) not, başarı; ilaç için değil.', '', '応援 おうえん = destek, tezahürat; ilaçla ilgisiz.', '価値 かち = değer; “değer çıktı” anlamsız.'] },
          { no: 24, q: '彼は日本にまだ一年しか住んでいないのに、日本語が（　）だ。', opts: ['さらさら', 'ばらばら', 'ふらふら', 'ペラペラ'], a: 3, why: 'ペラペラ = (dili) akıcı konuşmak. 日本語がペラペラだ = Japoncası akıcı. のに: sadece bir yıl olmasına rağmen.', whyNot: ['さらさら = kaygan/akıcı (saç, kum, su); dil için değil.', 'ばらばら = dağınık, parça parça; dil için değil.', 'ふらふら = sendeleyen, başı dönen; dil için değil.', ''] },
          { no: 25, q: 'この学校で一生懸命に勉強して、知識や技術を（　）と思っている。', opts: ['身につけたい', '気に入りたい', '押し込みたい', '取り上げたい'], a: 0, why: '身につける = (bilgi, beceri) edinmek, kazanmak. 知識や技術を身につけたい = bilgi ve teknik edinmek istiyorum.', whyNot: ['', '気に入る = beğenmek; “bilgiyi beğenmek istiyorum” anlamsız.', '押し込む = zorla tıkıştırmak; bilgi için doğal değil.', '取り上げる = ele almak/elinden almak; edinme anlamı yok.'] },
        ],
      },
    ],
  },
  {
    id: 'm4',
    part: '文字・語彙',
    title: '問題4 · 言い換え類義',
    how: 'Altı çizili kelimeye en yakın anlamı seç. Şıkkı cümleye koy: anlam değişmiyorsa doğrudur.',
    groups: [
      {
        items: [
          { no: 26, q: '今日の会議では[さまざま]な意見が出た。', opts: ['とくべつな', 'すばらしい', 'いろいろな', 'あたらしい'], a: 2, why: 'さまざま(様々) = çeşit çeşit = いろいろ. Toplantıda çeşitli görüşler çıktı.', whyNot: ['とくべつな = özel; çeşitlilik değil.', 'すばらしい = harika; nitelik övgüsü, çeşitlilik değil.', '', 'あたらしい = yeni; çeşitlilik değil.'] },
          { no: 27, q: 'できるだけ早めに[報告して]ください。', opts: ['頼んで', '知らせて', '尋ねて', '探して'], a: 1, why: '報告する ほうこく = rapor etmek, bildirmek ≈ 知らせる (haber vermek).', whyNot: ['頼む = rica etmek; bilgi vermek değil.', '', '尋ねる たずねる = sormak; bildirmenin tersi.', '探す = aramak; bildirmek değil.'] },
          { no: 28, q: '山田さんは[絶対に]来ると思います。', opts: ['あとで', 'すぐに', 'たぶん', 'かならず'], a: 3, why: '絶対に ぜったいに = kesinlikle = かならず (mutlaka).', whyNot: ['あとで = sonra; zaman, kesinlik değil.', 'すぐに = hemen; zaman bildirir.', 'たぶん = muhtemelen; kesinlik derecesi düşük, 絶対に’nın tersi.', ''] },
          { no: 29, q: 'この話は[おしまい]です。', opts: ['おわり', 'すごい', 'はじめて', 'おもしろい'], a: 0, why: 'おしまい = son, bitti = おわり. この話はおしまい = bu konu kapandı.', whyNot: ['', 'すごい = müthiş; değerlendirme.', 'はじめて = ilk kez; tersine başlangıç.', 'おもしろい = ilginç; değerlendirme.'] },
          { no: 30, q: '先週、[学校をサボってしまった]。', opts: ['病気になって学校を辞めてしまった', '病気になって学校を休んでしまった', '遊びたくて学校を辞めてしまった', '遊びたくて、学校を休んでしまった'], a: 3, why: 'サボる = (okulu/işi) tembellikten asmak, kaytarmak. Sebep keyfî (遊びたくて), sonuç bir gün gitmemek (休む), okulu bırakmak değil.', whyNot: ['Hastalık geçerli sebep; サボる değil. Ayrıca 辞める = tamamen bırakmak.', 'Hastalıkla gitmemek サボる değil, haklı devamsızlık.', 'サボる okulu bırakmak (辞める) değil, bir süre asmak.', ''] },
        ],
      },
    ],
  },
  {
    id: 'm5',
    part: '文字・語彙',
    title: '問題5 · 用法',
    how: 'Kelimenin doğru kullanıldığı cümleyi seç. Her cümlede kelimenin yerine bildiğin eş anlamlıyı koy; anlamlı kalan tek cümle cevap.',
    groups: [
      {
        items: [
          { no: 31, q: 'オーバー', opts: ['飛行機の出発時間がオーバーになった', '安いのがなくて、1万円もオーバーしてしまった', '考えすぎて、頭がオーバーになった', '料理がオーバーして、もう食べられない'], a: 1, why: 'オーバーする = (sınır, bütçe) aşmak. 予算を1万円もオーバーした = bütçeyi 10.000 yen aştım. Ucuzu olmadığı için.', whyNot: ['Kalkış saati için 遅れる (gecikmek) kullanılır; “オーバーになる” olmaz.', '', 'Kafa için いっぱいになる/パンクする denir; オーバー olmaz.', 'Yemek çok olunca 多すぎる; 料理がオーバーする denmez.'] },
          { no: 32, q: '欠点', opts: ['ここは景色のいい場面だが、駅から遠いという欠点がある', '栄養に欠点が出ないように、食事のメニューを考えている', 'カードレールにぶつけて、車に欠点が付いてしまった', 'メールを送る前に、メールアドレスに欠点がないか確認した'], a: 0, why: '欠点 けってん = kusur, zayıf yön (kişi/şey/yerin dezavantajı). İstasyondan uzak olma kusuru var.', whyNot: ['', 'Beslenmede eksiklik = 栄養が偏る/不足; 欠点 değil.', 'Araba üstünde iz = 傷 きず; 欠点 değil.', 'Adresteki hata = 間違い/ミス; 欠点 değil.'] },
          { no: 33, q: '親しい', opts: ['私は学生のころ、数学より理科の方が親しかった', '彼女はとても親しい道を教えてくれた', '久しぶりに友達と会って、親しかった', '引っ越してきたばかりで、近くにまだ親しい人はいない'], a: 3, why: '親しい したしい = yakın (samimi ilişki, insanlar arası). 親しい人 = yakın arkadaş/tanıdık. Yeni taşındığı için henüz yakın kimse yok.', whyNot: ['Ders için 得意/好き denir; 親しい insanlar arası.', 'Yol için わかりやすい/近い; 親しい道 olmaz.', 'Görüşünce duygusu 懐かしい/楽しかった; 親しかった olmaz.', ''] },
          { no: 34, q: '詰める', opts: ['明日帰国するので、かばんに洋服やお土産を詰めた', 'テーブルに食器を2枚詰めて、朝食の準備をした', '忘れないように、大切なことをノートに詰めた', 'ジャケットのポケットに手を詰めて、切符を出した'], a: 0, why: '詰める つめる = (bir kaba) sıkıca doldurmak. かばんに服を詰める = çantaya kıyafet doldurmak.', whyNot: ['', 'Masaya tabak koymak = 並べる; 詰める değil.', 'Deftere yazmak = 書く/メモする.', 'Cebe el sokmak = 入れる; 詰める değil.'] },
          { no: 35, q: '支給', opts: ['母の誕生日に、何かプレゼントを支給しようと思う', 'これから先生にレポートを支給しに行くつもりだ', 'この会社は、家から会社までの交通費を支給してくれる', '会議が始まる前に、この資料を支給してください'], a: 2, why: '支給 しきゅう = (kurumun) para/eşya ödemesi. 交通費を支給する = ulaşım masrafını karşılamak. Şirket → çalışan.', whyNot: ['Hediye vermek = あげる/贈る; 支給 resmî ödeme.', 'Rapor teslim = 提出 ていしゅつ.', '', 'Belge dağıtmak = 配る くばる.'] },
        ],
      },
    ],
  },
]
