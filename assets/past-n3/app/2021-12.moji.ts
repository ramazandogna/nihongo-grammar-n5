import type { ExamSection } from '@/pages/past-n3/types'

/** JLPT N3, Aralık 2021 — 言語知識（文字・語彙）. */
export const MOJI: ExamSection[] = [
  {
    id: 'm1',
    part: '文字・語彙',
    title: '問題1 · 漢字読み',
    how: 'Altı çizili kanjinin okunuşunu seç. Tuzaklar hep aynı: uzun/kısa ses (しゅ ↔ しゅう), ゛ (かん ↔ がん), っ ve benzer okunuşlu başka bir kelime. Önce kelimeyi parçalarına ayır, her kanjinin bildiğin okunuşunu birleştir.',
    groups: [
      {
        items: [
          { no: 1, q: 'この国の人は[{自然|しぜん}]を大切にしている。', opts: ['しぜん', 'じぜん', 'しせん', 'じせん'], a: 0, why: '自然 しぜん = doğa. 自 burada し okunur (自然 özel okunuş; 自分 じぶん’da じ). 然 ぜん (全然 ぜんぜん gibi). “Bu ülkenin insanları doğaya önem veriyor.”', whyNot: ['', 'じぜん = 事前 (önceden); 自 ve 然 bu okunuşu vermez, ゛ tuzağı.', 'しせん = 視線 (bakış) ya da 支線 (yan hat); 然 ぜん okunur, せん değil.', 'じせん = 自選 (kendini seçme); hem じ hem せん yanlış.'] },
          { no: 2, q: 'あと30[{秒|びょう}]で{完成|かんせい}します。', opts: ['じょう', 'しょう', 'びょう', 'ひょう'], a: 2, why: '秒 びょう = saniye. 30秒 さんじゅうびょう: sayıdan sonra hep びょう (1秒 いちびょう, 何秒 なんびょう). “30 saniye sonra tamamlanacak.”', whyNot: ['じょう = 上/場/畳 okunuşu; 秒 ile ilgisi yok.', 'しょう = 小/少 okunuşu; 秒 değil.', '', 'ひょう = 表/票 (tablo, oy); ゛ eksik — 秒 her zaman びょう.'] },
          { no: 3, q: '{夏休|なつやす}みも[{残|のこ}り]三日になってしまった。', opts: ['もどり', 'おわり', 'のこり', 'あまり'], a: 2, why: '残り のこり = kalan (残る のこる kalmak). “Yaz tatilinin de kalanı üç güne indi.” 〜になってしまった hayıflanma.', whyNot: ['もどり = 戻り (dönüş); 残 kanjisinin okunuşu değil.', 'おわり = 終わり (son); anlam yakın ama kanji 終.', '', 'あまり = 余り (artan, fazlalık); anlam benzer ama kanji 余.'] },
          { no: 4, q: 'このグラフは、{人口|じんこう}の[{増減|ぞうげん}]を{表|あらわ}している。', opts: ['ぞうけん', 'ぞうげん', 'じょうけん', 'じょうげん'], a: 1, why: '増減 ぞうげん = artış ve azalış. 増 ぞう (増える ふえる), 減 げん (減る へる, 減少 げんしょう). Grafik nüfusun artıp azalmasını gösteriyor.', whyNot: ['ぞうけん: 減 her zaman げん (゛ var); けん yok.', '', 'じょうけん = 条件 (şart); 増 じょう okunmaz.', 'じょうげん = 上限 (üst sınır); 増 değil 上.'] },
          { no: 5, q: '{面接|めんせつ}の{結果|けっか}は、1週間{以内|いない}に[{通知|つうち}]します。', opts: ['つうち', 'とおち', 'つうし', 'とおし'], a: 0, why: '通知 つうち = bildirim, haber verme. 通 つう (交通 こうつう), 知 ち (知識 ちしき). “Mülakat sonucu bir hafta içinde bildirilecek.”', whyNot: ['', 'とおち: 通 とお okunuşu sadece 通る/通り kelimelerinde; birleşik kelimede つう.', 'つうし: 知 し okunmaz (ち); つうし yok.', 'とおし = 通し (baştan sona); 通知 değil.'] },
          { no: 6, q: '{庭|にわ}に[{生|は}えた]草にきれいな花が{咲|さ}いていた。', opts: ['はえた', 'せいえた', 'しょうえた', 'うえた'], a: 0, why: '生える はえる = (bitki, saç, diş) çıkmak/bitmek. Bahçede kendiliğinden biten ot → 生えた草. 生 kanjisinin okunuşları çok: いきる, うまれる, はえる, なま.', whyNot: ['', 'せいえた: 生 せい okunuşu sadece birleşik kelimede (学生); fiil değil.', 'しょうえた: しょう da on okunuş (一生); fiil olmaz.', 'うえた = 植えた (dikti); anlam yakın ama kanji 植, 生 değil.'] },
          { no: 7, q: '外国で一人{暮|ぐ}らしをしているので、国の料理が[{恋|こい}しく]なる。', opts: ['なつかしく', 'うれしく', 'ほしく', 'こいしく'], a: 3, why: '恋しい こいしい = özlemek (uzaktaki bir şeyi/kişiyi). 恋 こい = aşk. “Yurt dışında tek başıma yaşadığım için memleket yemeklerini özlüyorum.”', whyNot: ['なつかしく = 懐かしい (nostaljik); anlam yakın ama kanji 懐.', 'うれしく = 嬉しい (sevinçli); kanji farklı, anlam uymaz.', 'ほしく = 欲しい (istemek); kanji 欲.', ''] },
          { no: 8, q: 'これを[{郵送|ゆうそう}]してください。', opts: ['ほそう', 'ほうそう', 'ゆそう', 'ゆうそう'], a: 3, why: '郵送 ゆうそう = postayla göndermek. 郵 ゆう (郵便 ゆうびん) uzun okunur, 送 そう (送る おくる).', whyNot: ['ほそう = 舗装 (asfaltlama); farklı kanji.', 'ほうそう = 包装 (paketleme) ya da 放送 (yayın); 郵 değil.', 'ゆそう = 輸送 (taşımacılık); kısa ゆ tuzağı — 郵 ゆう uzundur.', ''] },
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
          { no: 9, q: 'あそこにいるのが私の[むすめ]です。', opts: ['妹', '嫁', '婦', '娘'], a: 3, why: 'むすめ = 娘 (kız evlat). 女 + 良: “iyi kız”. “Şuradaki benim kızım.”', whyNot: ['妹 いもうと = kız kardeş; むすめ okunmaz.', '嫁 よめ = gelin; むすめ değil.', '婦 ふ = kadın/eş (主婦 しゅふ); tek başına むすめ değil.', ''] },
          { no: 10, q: '{彼女|かのじょ}は頭もいいし、[せいかく]もいい。', opts: ['性格', '正格', '性確', '正確'], a: 0, why: 'せいかく = 性格 (karakter, kişilik). 性 = doğa/huy, 格 = derece. “Hem zeki hem de karakteri iyi.” Aynı sesli 正確 (doğru, kesin) ile karıştırma.', whyNot: ['', '正格 = kurala uygun (dil bilgisi terimi); kişilik değil.', '性確 diye bir kelime yok.', '正確 せいかく = doğru/kesin; “karakteri iyi” anlamına gelmez.'] },
          { no: 11, q: 'それは{誰|だれ}かの[めいれい]ですか。', opts: ['命例', '命令', '企例', '企令'], a: 1, why: 'めいれい = 命令 (emir). 命 めい (命じる emretmek), 令 れい (emir). “Bu birinin emri mi?”', whyNot: ['命例: 例 れい = örnek; böyle bir kelime yok.', '', '企例: 企 き (plan) めい okunmaz; kelime yok.', '企令: 企 めい okunmaz; kelime yok.'] },
          { no: 12, q: '{銀行|ぎんこう}へお金を[あずけ]に行ってきます。', opts: ['預け', '借け', '替け', '貯け'], a: 0, why: 'あずける = 預ける (emanet etmek, bankaya yatırmak). 預金 よきん = mevduat. 〜に行く = … yapmaya gitmek.', whyNot: ['', '借 = 借りる かりる (ödünç almak); 借け diye fiil yok.', '替 = 替える かえる (değiştirmek); 替け yok.', '貯 = 貯める ためる (biriktirmek); anlam yakın ama あずけ okunmaz.'] },
          { no: 13, q: 'テストの{点数|てんすう}が[よそう]{以上|いじょう}によかった。', opts: ['予習', '予測', '予想', '予定'], a: 2, why: 'よそう = 予想 (tahmin, beklenti). 予想以上 = beklenenden fazla. “Sınav puanı beklediğimden iyi çıktı.”', whyNot: ['予習 よしゅう = derse önceden hazırlanma; okunuş farklı.', '予測 よそく = (veriyle) öngörü; okunuş よそく, よそう değil.', '', '予定 よてい = plan/program; okunuş farklı.'] },
          { no: 14, q: 'これはとても[こうか]なものだ。', opts: ['高値', '高費', '高給', '高価'], a: 3, why: 'こうか = 高価 (pahalı, değerli). 価 か = fiyat (価格 かかく). “Bu çok pahalı bir şey.”', whyNot: ['高値 たかね = yüksek fiyat (borsa); こうか okunmaz.', '高費 diye bir kelime yok.', '高給 こうきゅう = yüksek maaş; okunuş farklı.', ''] },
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
          { no: 15, q: '会社に帰ったら、今回の{出張|しゅっちょう}の（　）をしなければならない。', opts: ['{発言|はつげん}', '{報告|ほうこく}', '{講演|こうえん}', '{応答|おうとう}'], a: 1, why: '出張の報告 = iş seyahati raporu. Şirkete dönünce yapılan şey seyahatin sonucunu bildirmek: 報告をする.', whyNot: ['発言 = (toplantıda) söz alma; seyahatin “sözü” olmaz.', '', '講演 = konferans/konuşma vermek; seyahat sonrası zorunlu iş değil.', '応答 = (soruya) cevap verme; 出張の応答 anlamsız.'] },
          { no: 16, q: '{試合|しあい}を見ていた人にテニスボールが（　）。', opts: ['なぐった', 'うつった', 'あたった', 'うった'], a: 2, why: '〜に当たる あたる = (top vb.) birine çarpmak. Özne top, hedef に ile: 人にボールが当たった.', whyNot: ['なぐった = 殴った (yumrukladı); top yumruklamaz, özne insan olmalı.', 'うつった = 移った/映った (geçti/yansıdı); çarpmak değil.', '', 'うった = 打った (vurdu); top vurulur, kendisi vurmaz; ayrıca nesne を ister.'] },
          { no: 17, q: '{必要|ひつよう}がないものを買うのは、お金の（　）だ。', opts: ['{苦手|にがて}', '{無駄|むだ}', '{貧乏|びんぼう}', '{不用|ふよう}'], a: 1, why: 'お金の無駄 = para israfı. 無駄 = boşa giden. Gereksiz şey almak paranın boşa gitmesidir.', whyNot: ['苦手 = beceremediğin şey; お金の苦手 anlamsız.', '', '貧乏 = yoksul(luk); “paranın yoksulluğu” denmez.', '不用 = kullanılmayan (不用品); お金の不用 kalıp değil.'] },
          { no: 18, q: '今回は三日間の{旅行|りょこう}であまり時間がないが、（　）多くの寺に行きたい。', opts: ['うっかり', 'たいてい', 'そっと', 'なるべく'], a: 3, why: 'なるべく = mümkün olduğunca. Zaman az ama mümkün olduğunca çok tapınak görmek istiyor; istek (〜たい) ile çok uyumlu.', whyNot: ['うっかり = dalgınlıkla (istemeden); istek cümlesine uymaz.', 'たいてい = genellikle; alışkanlık anlatır, bu tek seferlik plan.', 'そっと = sessizce/usulca; tapınak sayısıyla ilgisi yok.', ''] },
          { no: 19, q: '日本に{着|つ}いた（　）、大学で{授業|じゅぎょう}の{説明会|せつめいかい}があった。', opts: ['{翌日|よくじつ}', '{今後|こんご}', '{明日|あした}', '{早速|さっそく}'], a: 0, why: '翌日 = ertesi gün (geçmişteki bir olaya göre). “Japonya’ya vardığım günün ertesi günü” — 着いた + 翌日 + geçmiş zaman あった.', whyNot: ['', '今後 = bundan sonra (gelecek); geçmiş olayla kullanılmaz.', '明日 = yarın (bugüne göre); geçmişteki bir günün ertesi için 翌日 gerekir.', '早速 = hemen (zarf); 着いた早速 dil bilgisel değil (着いて早速 olurdu).'] },
          { no: 20, q: '来年は何か新しいことに（　）しようと思っている。', opts: ['オープン', 'ノック', 'マーク', 'チャレンジ'], a: 3, why: '〜にチャレンジする = bir şeye girişmek, denemek. “Gelecek yıl yeni bir şey denemek istiyorum.”', whyNot: ['オープンする = açılmak (dükkân); 〜にオープン kalıbı yok.', 'ノックする = kapıyı çalmak; yeni şeye “kapı çalınmaz”.', 'マークする = işaretlemek; anlam uymaz.', ''] },
          { no: 21, q: '{駅前|えきまえ}の（　）を安く買った。', opts: ['{住所|じゅうしょ}', '{土地|とち}', '{近所|きんじょ}', '{番地|ばんち}'], a: 1, why: '土地 = arsa/toprak. İstasyon önündeki arsayı ucuza aldı; satın alınabilen tek şey.', whyNot: ['住所 = adres; adres satın alınmaz.', '', '近所 = civar/komşuluk; satın alınacak bir şey değil.', '番地 = kapı numarası; satın alınmaz.'] },
          { no: 22, q: '（　）{電話|でんわ}でお{願|ねが}いした{件|けん}は、どうなりましたか。', opts: ['これから', 'このあいだ', 'ふだん', 'しばらく'], a: 1, why: 'このあいだ = geçen gün. お願いした geçmiş zaman → “Geçen gün telefonda rica ettiğim konu ne oldu?”', whyNot: ['これから = bundan sonra; お願いした (geçmiş) ile çelişir.', '', 'ふだん = genelde; tek seferlik rica için uymaz.', 'しばらく = bir süre (boyunca); belirli bir telefon zamanı göstermez.'] },
          { no: 23, q: 'みんなの{意見|いけん}が（　）で、一つの意見にすることができません。', opts: ['がらがら', 'どきどき', 'ばらばら', 'ずきずき'], a: 2, why: 'ばらばら = dağınık, herkes farklı. Görüşler ばらばら → tek görüşte birleştirilemiyor.', whyNot: ['がらがら = bomboş (tren/dükkân); görüş için kullanılmaz.', 'どきどき = kalp çarpıntısı (heyecan).', '', 'ずきずき = zonklayan ağrı (baş/diş).'] },
          { no: 24, q: '{佐藤|さとう}さんには、{絶対|ぜったい}に{音楽家|おんがくか}になるという強い（　）があるようだ。', opts: ['{満足|まんぞく}', '{将来|しょうらい}', '{努力|どりょく}', '{意志|いし}'], a: 3, why: '強い意志 = güçlü irade. “Mutlaka müzisyen olacağım” kararlılığı → 意志. 〜という意志 kalıbı.', whyNot: ['満足 = tatmin; “güçlü tatmin” ve 〜になるという ile uymaz.', '将来 = gelecek; “güçlü gelecek” denmez.', '努力 = çaba; 強い努力 doğal değil, “olacağım” kararlılığı irade gerektirir.', ''] },
          { no: 25, q: '山田「仕事が終わりましたので、お先に{失礼|しつれい}します。」田中「（　）」', opts: ['おまちどおさま', 'おつかれさま', 'おかえりなさい', 'おかげさまで'], a: 1, why: 'お先に失礼します (önden çıkıyorum) diyen iş arkadaşına cevap: おつかれさま(でした) = kolay gelsin, emeğine sağlık.', whyNot: ['おまちどおさま = beklettim (yemek getirirken); burada kimse beklemedi.', '', 'おかえりなさい = hoş geldin (eve dönen kişiye); çıkan kişiye söylenmez.', 'おかげさまで = sayenizde (hal hatır sorusuna cevap); bağlam yok.'] },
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
          { no: 26, q: '{昨日|きのう}見た{映画|えいが}は本当に[{退屈|たいくつ}だった]。', opts: ['めずらしかった', 'つまらなかった', 'おかしかった', 'おもしろかった'], a: 1, why: '退屈 = sıkıcı. ≒ つまらない (sıkıcı, ilgi çekmeyen).', whyNot: ['めずらしい = nadir, alışılmadık; sıkıcılıkla ilgisi yok.', '', 'おかしい = komik/tuhaf; sıkıcı değil.', 'おもしろい = ilginç/eğlenceli; tam tersi anlam.'] },
          { no: 27, q: '{危険|きけん}なので{絶対|ぜったい}に[ふれないで]ください。', opts: ['{座|すわ}らないで', '走らないで', '{触|さわ}らないで', '休まないで'], a: 2, why: 'ふれる (触れる) = dokunmak ≒ 触る さわる. İkisi de aynı kanji 触. “Tehlikeli, kesinlikle dokunmayın.”', whyNot: ['座らないで = oturmayın; dokunma değil.', '走らないで = koşmayın; anlam farklı.', '', '休まないで = dinlenmeyin/ara vermeyin; ilgisiz.'] },
          { no: 28, q: 'それはとてもいい[{機会|きかい}]だと思います。', opts: ['プレゼント', 'アイディア', 'パーティー', 'チャンス'], a: 3, why: '機会 きかい = fırsat ≒ チャンス. いい機会 = iyi bir fırsat.', whyNot: ['プレゼント = hediye; fırsat değil.', 'アイディア = fikir; fırsat değil.', 'パーティー = parti; ilgisiz.', ''] },
          { no: 29, q: '{今回|こんかい}の仕事は、いつもより[きつかった]。', opts: ['{大変|たいへん}だった', '{簡単|かんたん}だった', '楽しかった', '長かった'], a: 0, why: 'きつい = (iş) ağır, yorucu, zor ≒ 大変だ. “Bu seferki iş her zamankinden ağırdı.”', whyNot: ['', '簡単 = kolay; tam tersi.', '楽しい = eğlenceli; きつい zorluk anlatır.', '長い = uzun; süre değil zorluk söz konusu.'] },
          { no: 30, q: 'なぜ私のこたえが{違|ちが}うのか、友達の{説明|せつめい}を聞いて[{納得|なっとく}した]。', opts: ['少し分かった', 'とてもよく分かった', 'もう一度考えた', '何度も考えた'], a: 1, why: '納得する = tamamen anlayıp ikna olmak, “şimdi oldu, anladım”. ≒ とてもよく分かった.', whyNot: ['少し分かった = biraz anladım; 納得 tam anlamayı gösterir.', '', 'もう一度考えた = tekrar düşündüm; anlamak değil.', '何度も考えた = defalarca düşündüm; sonuç (ikna) yok.'] },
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
          { no: 31, q: '[{集合|しゅうごう}]', opts: ['あしたは{駅前|えきまえ}に7時に集合してください', '{短時間|たんじかん}に雨が集合してふった', 'この店にはおいしいワインが集合している', '私の{趣味|しゅみ}は{切手|きって}を集合することです'], a: 0, why: '集合する = (insanlar belirli yere/saatte) toplanmak. “Yarın 7’de istasyon önünde toplanın.”', whyNot: ['', 'Kısa sürede yoğun yağmur = 集中して降った; yağmur “toplanmaz”.', 'Çeşitli şaraplar bulunuyor = 集まっている / そろっている; eşyalar için 集合 kullanılmaz.', 'Pul biriktirmek = 切手を集める (収集); 集合する nesne (を) almaz.'] },
          { no: 32, q: '[{中古|ちゅうこ}]', opts: ['これは中古の{卵|たまご}なので、早く食べたほうがいいですね', '彼女は、子供のころから{仲良|なかよ}くしている中古の友達です', 'あの店に行けば、中古のカメラが安く買えますよ', 'ここでアルバイトを始めてから3年なので、私は中古の{店員|てんいん}です'], a: 2, why: '中古 = ikinci el (kullanılmış eşya). 中古のカメラ = ikinci el kamera ✓.', whyNot: ['Eski yumurta = 古い卵; yiyecek “ikinci el” olmaz.', 'Eski arkadaş = 古い友達 / 昔からの友達; insan için 中古 denmez.', '', 'Kıdemli çalışan = ベテラン / 古株; insan için 中古 kaba ve yanlış.'] },
          { no: 33, q: '[{追|お}い{抜|ぬ}く]', opts: ['マラソンで前の人を追い抜くときに、{腕|うで}がぶつかってしまった', 'この山を追い抜いたら、向こうに海が見えると思います', 'この国では二十歳を追い抜くと、もう大人だ', '12時を追い抜いたので、お{昼|ひる}ご{飯|はん}にしましょう'], a: 0, why: '追い抜く = (yarışta/yolda) arkadan yetişip geçmek. Maratonda öndekini geçerken kollar çarpıştı ✓.', whyNot: ['', 'Dağı aşmak = 山を越える; dağ geçilecek bir rakip değil.', 'Yirmi yaşını geçmek = 二十歳を過ぎる / 超える.', 'Saat 12’yi geçti = 12時を過ぎた; zaman “sollanmaz”.'] },
          { no: 34, q: '[{見本|みほん}]', opts: ['{今度|こんど}のスピーチ大会には、{川井|かわい}さんが学校の見本で出るそうだ', '私の兄は、日本人の見本の{身長|しんちょう}より10センチくらい高い', 'ここに{申込書|もうしこみしょ}の書き方の見本があるので、{参考|さんこう}にしてください', 'ギターを{弾|ひ}くのが初めての人は、見本から教えてもらえます'], a: 2, why: '見本 = örnek (doldurulmuş form, numune). Başvuru formunun nasıl yazılacağına dair örnek var, ona bakın ✓.', whyNot: ['Okulun temsilcisi = 代表 だいひょう; insan 見本 olarak yarışmaya katılmaz.', 'Ortalama boy = 平均 へいきん; 見本の身長 denmez.', '', 'Temelden öğretmek = 基本 きほん から; 見本 “örnek nesne”dir.'] },
          { no: 35, q: '[だるい]', opts: ['このスープは味がだるいから、{塩|しお}を{足|た}したほうがいい', 'ダイエットをしたら、スカートがだるくなった', 'レポートが終わったら少しだるくしたい', '体がだるくて起きられない'], a: 3, why: 'だるい = (vücut) halsiz, ağır, bitkin. 体がだるくて起きられない = halsizim, kalkamıyorum ✓.', whyNot: ['Tadı hafif = 味が薄い うすい; tat だるい olmaz.', 'Etek bollaştı = ゆるくなった; だるい ↔ ゆるい ses tuzağı.', 'Biraz rahatlamak/gevşemek = ゆっくりしたい / のんびりしたい; だるい istenen bir şey değil.', ''] },
        ],
      },
    ],
  },
]
