import type { ExamSection } from '@/pages/past-n3/types'

/** JLPT N3, Aralık 2025 — 言語知識（文字・語彙）. */
export const MOJI: ExamSection[] = [
  {
    id: 'm1',
    part: '文字・語彙',
    title: '問題1 · 漢字読み',
    how: 'Altı çizili kanjinin okunuşunu seç. Tuzaklar hep aynı: uzun/kısa ses (しゅ ↔ しゅう), ゛ (かん ↔ がん), っ ve benzer okunuşlu başka bir kelime. Önce kelimeyi parçalarına ayır, her kanjinin bildiğin okunuşunu birleştir.',
    groups: [
      {
        items: [
          { no: 1, q: 'これは[西洋]の{建物|たてもの}の写真です。', opts: ['せよう', 'せいゆう', 'せいよう', 'せゆう'], a: 2, why: '西洋 せいよう = Batı (Avrupa-Amerika). 西 on-okunuşu せい (西部 せいぶ), 洋 よう (太平洋 たいへいよう). Karşıtı 東洋 とうよう = Doğu.', whyNot: ['せ kısa: 西 her zaman uzun せい okunur.', 'ゆう yanlış: 洋 よう okunur (洋服 ようふく).', '', 'Hem せ kısa hem ゆう yanlış; iki tuzak birden.'] },
          { no: 2, q: '今回はとても[苦しい]{試合|しあい}だった。', opts: ['おしい', 'くるしい', 'くやしい', 'きびしい'], a: 1, why: '苦しい くるしい = zorlu, sıkıntılı, nefes kesen. 苦 = acı (苦い にがい da aynı kanji). “Çok zorlu bir maçtı.”', whyNot: ['おしい 惜しい = “az kalsın, yazık” (kıl payı kaçırmak); kanji farklı.', '', 'くやしい 悔しい = hırslanmak, yenilgiye içerlemek; kanjisi 悔.', 'きびしい 厳しい = sert, katı (öğretmen, kural); kanjisi 厳.'] },
          { no: 3, q: 'この手紙は[他人]に見せないでください。', opts: ['たんじん', 'たじん', 'たんにん', 'たにん'], a: 3, why: '他人 たにん = yabancı, başkası. 他 た + 人 にん (人 bazı kelimelerde にん: 三人, 他人, 病人).', whyNot: ['たん diye bir 他 okunuşu yok, じん de burada uymaz.', '人 burada じん değil にん okunur (他人 kalıplaşmış).', '他 た okunur, たん değil (担任 たんにん = sınıf öğretmeni ile karıştırma).', ''] },
          { no: 4, q: '{昨日|きのう}は[腹痛]で学校を休みました。', opts: ['ふくつう', 'ふくつ', 'ずつう', 'ずつ'], a: 0, why: '腹痛 ふくつう = karın ağrısı. 腹 ふく (お腹 おなか), 痛 つう (頭痛 ずつう = baş ağrısı). Uzun つう.', whyNot: ['', 'つ kısa: 痛 her zaman つう (uzun).', 'ずつう 頭痛 = baş ağrısı; 頭 değil 腹 yazıyor.', 'ずつ hem 頭 okunuşu hem kısa ses; iki hata.'] },
          { no: 5, q: '{次|つぎ}の駅が[終点]です。', opts: ['しゅうでん', 'しゅうてん', 'じゅうてん', 'じゅうでん'], a: 1, why: '終点 しゅうてん = son durak. 終 しゅう (終電 しゅうでん son tren), 点 てん (濁音 yok).', whyNot: ['しゅうでん 終電 = son tren; 点 değil 電.', '', 'じゅう ゛ yanlış: 終 しゅう; じゅうてん 重点 = önemli nokta.', 'じゅうでん 充電 = şarj etmek; tamamen başka kelime.'] },
          { no: 6, q: '{森田|もりた}さんが[泣いて]いました。', opts: ['はたらいて', 'おどろいて', 'ないて', 'やいて'], a: 2, why: '泣く なく = ağlamak (氵 su/gözyaşı). “Morita ağlıyordu.” Hayvan sesi 鳴く da なく ama kanji farklı.', whyNot: ['はたらく 働く = çalışmak.', 'おどろく 驚く = şaşırmak.', '', 'やく 焼く = pişirmek, yakmak.'] },
          { no: 7, q: 'この{着物|きもの}の[帯]は{美|うつく}しいです。', opts: ['おび', 'えり', 'そで', 'いと'], a: 0, why: '帯 おび = kimono kuşağı. Kimononun belinde bağlanan geniş kumaş. 帯 on-okunuşu たい (時間帯 じかんたい = zaman dilimi).', whyNot: ['', 'えり 襟 = yaka.', 'そで 袖 = kol (giysinin kolu).', 'いと 糸 = iplik.'] },
          { no: 8, q: '{昨日|きのう}母から[郵便]が{届|とど}いた。', opts: ['ようべん', 'ようびん', 'ゆうべん', 'ゆうびん'], a: 3, why: '郵便 ゆうびん = posta. 郵 ゆう (郵便局 ゆうびんきょく), 便 burada びん (便 = taşıma: 航空便 こうくうびん).', whyNot: ['郵 ゆう okunur, よう değil; 便 de burada びん.', '郵 ゆう okunur, よう değil.', '便 べん okunuşu “kolaylık” anlamında (便利 べんり); posta anlamında びん.', ''] },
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
          { no: 9, q: 'この[あたり]はマンションが多い。', opts: ['通り', '辺り', '返り', '廻り'], a: 1, why: 'あたり = civar, etraf → 辺り (辺 = kenar, çevre; この辺 このへん “buralar”).', whyNot: ['通り とおり = cadde, yol; “buralar” değil.', '', '返り かえり diye okunur (geri dönüş); あたり değil.', '廻り (回り まわり) = çevresinde dönmek; あたり okunmaz.'] },
          { no: 10, q: '{次|つぎ}の[ず]を見てください。', opts: ['絵', '図', '表', '例'], a: 1, why: '図 ず = şekil, diyagram (地図 ちず harita). “Aşağıdaki şekle bakın.”', whyNot: ['絵 え = resim; okunuşu え.', '', '表 ひょう = tablo; okunuşu ひょう.', '例 れい = örnek; okunuşu れい.'] },
          { no: 11, q: '{貯金|ちょきん}が少し[へりました]。', opts: ['細りました', '低りました', '消りました', '減りました'], a: 3, why: '減る へる = azalmak (karşıtı 増える ふえる). “Birikimim biraz azaldı.”', whyNot: ['細る ほそる = incelmek; へる okunmaz.', '低 ひくい (alçak); 低る diye fiil yok.', '消 きえる/けす (sönmek/silmek); 消る yok.', ''] },
          { no: 12, q: '来年、ここに[ほどう]ができるそうだ。', opts: ['歩動', '走道', '歩道', '走動'], a: 2, why: '歩道 ほどう = kaldırım, yaya yolu: 歩 (yürümek, ほ) + 道 (yol, どう). 横断歩道 = yaya geçidi.', whyNot: ['歩動 diye kelime yok; 動 = hareket.', '走 そう (koşmak); 走道 Japonca kelime değil.', '', '走動 diye kelime yok.'] },
          { no: 13, q: 'パソコンのキーボードを[うつ]音が聞こえる。', opts: ['打つ', '押つ', '指つ', '折つ'], a: 0, why: '打つ うつ = vurmak, tuşlara basmak (klavyede yazmak). 扌 el radikali + 丁.', whyNot: ['', '押 おす = bastırmak; 押つ diye yazılış yok.', '指 さす/ゆび = işaret etmek, parmak; うつ değil.', '折 おる = katlamak, kırmak; うつ değil.'] },
          { no: 14, q: '{山田|やまだ}さんは、まじめな[せいかく]だ。', opts: ['姓格', '性各', '性格', '姓各'], a: 2, why: '性格 せいかく = karakter, mizaç: 性 (doğa, öz) + 格 (kalıp). (Not: cevap anahtarında 2 yazıyor ama 2 = 性各 yanlış bir yazılış; doğrusu 3 性格.)', whyNot: ['姓 せい = soyadı; 姓格 diye kelime yok.', '各 かく = her biri (各国); 格 ile karıştırma, 性各 yok.', '', 'İki kanji de yanlış: 姓 soyadı, 各 her biri.'] },
        ],
      },
    ],
  },
  {
    id: 'm3',
    part: '文字・語彙',
    title: '問題3 · 文脈規定',
    how: 'Boşluğa anlamca uyan kelimeyi seç. Önce cümlenin tamamını oku; boşluğun önü ve arkası (hangi partikel, hangi fiil) çoğu şıkkı eler. Kalıp öbekleri (手を振る, 舌でなめる) ezberlemek çok kazandırır.',
    groups: [
      {
        items: [
          { no: 15, q: '私の国と日本は（　）が12時間あるので、{昼|ひる}と{夜|よる}が{反対|はんたい}だ。', opts: ['{時代|じだい}', '{時期|じき}', '{時速|じそく}', '{時差|じさ}'], a: 3, why: '時差 じさ = saat farkı. 12 saat fark → gece-gündüz ters. 時差ぼけ = jet-lag.', whyNot: ['時代 = çağ, dönem (江戸時代); ülkeler arası fark değil.', '時期 = zaman, mevsim (bir şeyin yapıldığı dönem).', '時速 = saatteki hız (km/s).', ''] },
          { no: 16, q: '{自転車|じてんしゃ}が{壊|こわ}れてしまい、（　）ので歩いて家に帰りました。', opts: ['くわしい', 'だらしない', 'しかたない', 'うらやましい'], a: 2, why: 'しかたない = çaresiz, yapacak bir şey yok. Bisiklet bozuldu → çaresiz yürüdüm.', whyNot: ['くわしい 詳しい = ayrıntılı, iyi bilen.', 'だらしない = dağınık, pasaklı (kişi hakkında).', '', 'うらやましい = imrenilecek, kıskanılacak.'] },
          { no: 17, q: '{病気|びょうき}の人を{治|なお}したくて、高校生のときに医者になることを（　）した。', opts: ['{予想|よそう}', '{決心|けっしん}', '{証明|しょうめい}', '{仮定|かてい}'], a: 1, why: '〜ことを決心する = ~meye karar vermek (içten, kararlı). Hastaları iyileştirmek için doktor olmaya karar verdim.', whyNot: ['予想 = tahmin; kendi geleceğini tahmin etmek anlamsız.', '', '証明 = kanıtlama; “doktor olmayı kanıtladım” olmaz.', '仮定 = varsayım (もし〜としたら).'] },
          { no: 18, q: '{彼|かれ}は、いつも（　）を言って、みんなを{笑|わら}わせる{面白|おもしろ}い人だ。', opts: ['{感想|かんそう}', '{文句|もんく}', '{冗談|じょうだん}', '{自慢|じまん}'], a: 2, why: '冗談を言う = şaka yapmak. Herkesi güldürür → şaka.', whyNot: ['感想 = izlenim, görüş; güldürmez.', '文句を言う = şikâyet etmek; insanları güldürmez.', '', '自慢 = övünme; kibirli, komik değil.'] },
          { no: 19, q: 'ホテルに{到着|とうちゃく}したが、まだ{部屋|へや}に入れなかったので、{受付|うけつけ}に{荷物|にもつ}を（　）出かけた。', opts: ['{預|あず}けて', '{泊|と}めて', '{配|くば}って', '{与|あた}えて'], a: 0, why: '荷物を預ける = eşyayı emanet bırakmak. Oda hazır değil → resepsiyona bırakıp çıktım.', whyNot: ['', '泊める = birini evinde konaklatmak; eşya için kullanılmaz.', '配る = dağıtmak (broşür, kart).', '与える = vermek (ödül, etki); emanet anlamı yok.'] },
          { no: 20, q: '{空港|くうこう}に着いたとき、{飛行機|ひこうき}の{出発|しゅっぱつ}が{遅|おく}れるという（　）が聞こえた。', opts: ['ガイダンス', 'アナウンス', 'コマーシャル', 'スピーチ'], a: 1, why: 'アナウンス = anons (havalimanı, istasyon duyurusu). “Kalkışın gecikeceği anonsu duyuldu.”', whyNot: ['ガイダンス = oryantasyon/rehberlik toplantısı.', '', 'コマーシャル = reklam (TV).', 'スピーチ = konuşma (düğünde, törende).'] },
          { no: 21, q: '{休日|きゅうじつ}で{渋滞|じゅうたい}すると思いましたが、（　）道はすいていました。', opts: ['{突然|とつぜん}', '{当然|とうぜん}', '{年中|ねんじゅう}', '{案外|あんがい}'], a: 3, why: '案外 = beklenmedik şekilde, sanılanın aksine. Trafik bekliyordum ama yol boştu.', whyNot: ['突然 = aniden; beklenti-sonuç zıtlığı vermez.', '当然 = doğal olarak; beklentiyle zıt sonuçta kullanılmaz.', '年中 = yıl boyu, sürekli.', ''] },
          { no: 22, q: '{彼|かれ}は{若|わか}いとき{非常|ひじょう}に{苦労|くろう}したが、{一生懸命|いっしょうけんめい}（　）して、{立派|りっぱ}な{政治家|せいじか}になった。', opts: ['{努力|どりょく}', '{納得|なっとく}', '{期待|きたい}', '{注意|ちゅうい}'], a: 0, why: '一生懸命努力する = var gücüyle çabalamak. Çabalayıp iyi bir politikacı oldu.', whyNot: ['', '納得 = ikna olmak, kabullenmek.', '期待 = beklenti, ummak; başarıya götüren eylem değil.', '注意 = dikkat etmek, uyarmak.'] },
          { no: 23, q: '時間がなくて、朝も昼もご飯を食べられなかったので、おなかが（　）だ。', opts: ['ぺらぺら', 'からから', 'ぺこぺこ', 'どきどき'], a: 2, why: 'おなかがぺこぺこ = karnım zil çalıyor (çok aç).', whyNot: ['ぺらぺら = akıcı konuşmak (日本語がぺらぺら).', 'からから = kupkuru (のどがからから = boğazım kurudu).', '', 'どきどき = kalp çarpıntısı (heyecan).'] },
          { no: 24, q: '{林|はやし}さんが会社を{辞|や}めるというのは、林さんから{直接|ちょくせつ}聞いたので（　）{情報|じょうほう}です。', opts: ['{満足|まんぞく}な', '{正常|せいじょう}な', '{完全|かんぜん}な', '{確実|かくじつ}な'], a: 3, why: '確実な情報 = kesin (güvenilir) bilgi. Doğrudan kendisinden duydum → kesin.', whyNot: ['満足な = tatmin edici; bilginin doğruluğu değil.', '正常な = normal (makine, vücut çalışması).', '完全な = eksiksiz, tam; “doğru” vurgusu değil.', ''] },
          { no: 25, q: '電気の{工事|こうじ}の人が来て、部屋の{壁|かべ}にエアコンを（　）くれた。', opts: ['{取|と}り{付|つ}けて', '取り{上|あ}げて', '{受|う}け{入|い}れて', '{引|ひ}き{受|う}けて'], a: 0, why: '取り付ける = monte etmek, takmak (klima, raf).', whyNot: ['', '取り上げる = elinden almak / konu olarak ele almak.', '受け入れる = kabul etmek (fikir, göçmen).', '引き受ける = (iş, görev) üstlenmek.'] },
        ],
      },
    ],
  },
  {
    id: 'm4',
    part: '文字・語彙',
    title: '問題4 · 言い換え類義',
    how: 'Altı çizili kelimeye anlamca en yakın şıkkı seç. Kelimeyi bilmiyorsan, kanjilerinin anlamından tahmin et (避 kaçınmak + 難 felaket = tahliye). Şıkkı cümleye koyup aynı anlam kalıyor mu kontrol et.',
    groups: [
      {
        items: [
          { no: 26, q: '[{清潔|せいけつ}な]タオルで{拭|ふ}いてください。', opts: ['{柔|やわ}らかい', 'ぬれた', '{乾|かわ}いた', 'きれいな'], a: 3, why: '清潔な = temiz, hijyenik → きれいな. 清 (arı) + 潔 (temiz).', whyNot: ['柔らかい = yumuşak; temizlik değil doku.', 'ぬれた = ıslak.', '乾いた = kuru; kuru ama kirli olabilir.', ''] },
          { no: 27, q: '[さっき]ご飯を食べました。', opts: ['急いで', '少し{遅|おく}れて', '少し前に', 'ゆっくり'], a: 2, why: 'さっき = az önce → 少し前に.', whyNot: ['急いで = acele ederek; zaman değil tarz.', '少し遅れて = biraz geç kalarak.', '', 'ゆっくり = yavaşça, acele etmeden.'] },
          { no: 28, q: 'これは[キッチン]に{置|お}いてください。', opts: ['{居間|いま}', '{台所|だいどころ}', '{廊下|ろうか}', '{風呂|ふろ}'], a: 1, why: 'キッチン = mutfak → 台所.', whyNot: ['居間 = oturma odası.', '', '廊下 = koridor.', '風呂 = banyo (küvet).'] },
          { no: 29, q: '今、{野口|のぐち}さんが[{指導|しどう}して]います。', opts: ['{調|しら}べて', '答えて', '聞いて', '教えて'], a: 3, why: '指導する = yol göstermek, eğitmek → 教える.', whyNot: ['調べる = araştırmak.', '答える = cevaplamak.', '聞く = dinlemek/sormak; öğreten değil öğrenen taraf.', ''] },
          { no: 30, q: 'そろそろ[おしまいにしましょう]。', opts: ['休みましょう', '食事にしましょう', '終わりにしましょう', '{寝|ね}ましょう'], a: 2, why: 'おしまい = son, bitiş → 終わりにしましょう “bitirelim”.', whyNot: ['休む = mola vermek; iş sonra devam eder.', '食事にする = yemeğe geçmek.', '', '寝る = uyumak.'] },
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
          { no: 31, q: '[にぎる]', opts: ['{昨日|きのう}の{引|ひ}っ{越|こ}しで何度も重い{家具|かぐ}を[にぎった]ので体が{痛|いた}い。', 'お{祭|まつ}りで弟が{迷子|まいご}にならないように、弟の手をしっかりと[にぎった]。', '風で{帽子|ぼうし}が飛ばされたが、{石原|いしはら}さんが走って[にぎって]くれた。', '母親が、生まれたばかりの赤ちゃんを大事そうに[にぎって]いる。'], a: 1, why: 'にぎる 握る = avuçla sıkıca kavramak (el, sap, ip). 手をにぎる = elini tutmak.', whyNot: ['Ağır mobilya taşınır: 運ぶ / 持ち上げる.', '', 'Uçan şapkayı yakalamak: 拾う / つかまえる.', 'Bebeği kucaklamak: 抱く だく.'] },
          { no: 32, q: '[{修理|しゅうり}]', opts: ['今朝、{妻|つま}とけんかしたので、早く{仲|なか}を[修理]したい。', '{腕|うで}をけがしたとき、この{病院|びょういん}で[修理]してもらった。', '自転車が{壊|こわ}れたので、買ったお店で[修理]してもらった。', '私が{間違|まちが}えた漢字を、先生が赤いペンで[修理]してくれた。'], a: 2, why: '修理 = makine/eşya tamiri. Bozulan bisikleti tamir ettirmek.', whyNot: ['İlişkiyi düzeltmek: 仲直りする.', 'Yarayı tedavi: 治療 ちりょう / 手当て.', '', 'Hatayı düzeltmek: 直す / 訂正.'] },
          { no: 33, q: '[{目的|もくてき}]', opts: ['今日はたくさん{商品|しょうひん}が売れて、[目的]の10万円を{超|こ}えました。', 'お店を{予約|よやく}するとき、{窓側|まどがわ}の{席|せき}がいいと[目的]を{伝|つた}えた。', '来週から1か月海外に{出張|しゅっちょう}する[目的]なので、{準備|じゅんび}が{忙|いそが}しい。', 'この{研究|けんきゅう}の[目的]は、新しい{薬|くすり}の{効果|こうか}を{調|しら}べることです。'], a: 3, why: '目的 = amaç (bir şeyi neden yaptığın). 研究の目的 = araştırmanın amacı.', whyNot: ['Satış hedefi rakam: 目標 もくひょう.', 'İsteği iletmek: 希望 きぼう / 要望.', 'Plan/niyet: 予定 よてい.', ''] },
          { no: 34, q: '[{懐|なつ}かしい]', opts: ['子どものときの写真を見て、[懐かしい]気持ちになった。', 'ここは800年前に建てられた[懐かしい]寺なので、見学の人が多い。', '{結婚|けっこん}して30年たつので、妻とは[懐かしい]{関係|かんけい}だ。', '私と{田村|たむら}さんは、会ってすぐに[懐かしい]{友達|ともだち}になった。'], a: 0, why: '懐かしい = (geçmişi) özlemle hatırlatan, nostaljik. Çocukluk fotoğrafı → nostalji.', whyNot: ['', 'Sadece eski bir yapı: 古い / 歴史のある.', 'Uzun, köklü ilişki: 長い / 深い関係.', 'Hemen samimi olmak: 親しい したしい / 仲のいい.'] },
          { no: 35, q: '[{変化|へんか}]', opts: ['{友達|ともだち}の{都合|つごう}が悪くなって、食事の{約束|やくそく}が来週に[変化]してしまった。', '{引|ひ}っ{越|こ}して{住所|じゅうしょ}が[変化]したので、みんなに知らせた。', 'インターネットが{登場|とうじょう}して、{人々|ひとびと}の生活は大きく[変化]した。', '{会議|かいぎ}の{司会|しかい}は、{水野|みずの}さんから{高橋|たかはし}さんに[変化]するそうだ。'], a: 2, why: '変化 = (durum/biçim) kendiliğinden değişme, dönüşüm. Hayat büyük ölçüde değişti.', whyNot: ['Randevu tarihi: 変更 へんこう (ertelendi).', 'Adres değişikliği: 変わる / 変更.', '', 'Görevli kişi değişimi: 交代 こうたい.'] },
        ],
      },
    ],
  },
]
