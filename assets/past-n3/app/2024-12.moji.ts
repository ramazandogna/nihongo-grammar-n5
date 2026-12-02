import type { ExamSection } from '@/pages/past-n3/types'

/**
 * JLPT N3, Aralık 2024 — 言語知識（文字・語彙）.
 * Kaynak kâğıtta 25. soru yok (sayfa 24’ten 26’ya atlıyor) — dahil edilmedi.
 * Cevap anahtarı 26, 29, 34, 35’te kâğıtla çelişiyor; bu dördünün cevabı kâğıttan çıkarıldı.
 */
export const MOJI: ExamSection[] = [
  {
    id: 'm1',
    part: '文字・語彙',
    title: '問題1 · 漢字読み',
    how: 'Altı çizili kanjinin okunuşunu seç. Tuzaklar hep aynı: uzun/kısa ses (しゅ ↔ しゅう), ゛ (かん ↔ がん), っ ve benzer okunuşlu başka bir kelime. Önce kelimeyi parçalarına ayır, her kanjinin bildiğin okunuşunu birleştir.',
    groups: [
      {
        items: [
          { no: 1, q: '{山田|やまだ}さんがちらしを[配った]。', opts: ['ひろった', 'くばった', 'やぶった', 'はった'], a: 1, why: '配る くばる = dağıtmak. ちらしを配る = el ilanı dağıtmak. 配 kanjisi 心配 しんぱい, 配達 はいたつ’da da geçer.', whyNot: ['ひろう 拾う = yerden almak, toplamak; kanjisi 拾.', '', 'やぶる 破る = yırtmak; kanjisi 破.', 'はる 貼る/張る = yapıştırmak, germek; ilan “asılır” ama 配 はる okunmaz.'] },
          { no: 2, q: '私の国は[石油]を{輸入|ゆにゅう}しています。', opts: ['いしゅ', 'せきう', 'せきゆ', 'いしう'], a: 2, why: '石油 せきゆ = petrol. 石 on-okunuşu せき (化石 かせき), 油 ゆ (しょう油 しょうゆ).', whyNot: ['石 burada kun-okunuş いし değil, ゆ de しゅ değil.', '油 ゆ okunur, う değil.', '', 'Hem いし (kun) hem う yanlış.'] },
          { no: 3, q: '{卒業式|そつぎょうしき}には{生徒|せいと}の[父母]もたくさん来ていた。', opts: ['ふば', 'ふぼ', 'ふうぼ', 'ふうば'], a: 1, why: '父母 ふぼ = anne-baba, veliler. 父 ふ (kısa), 母 ぼ (母国 ぼこく).', whyNot: ['母 ば okunmaz; ぼ okunur.', '', '父 kısa ふ; ふう diye uzatılmaz (夫婦 ふうふ ile karıştırma).', 'Hem uzatma hem ば yanlış.'] },
          { no: 4, q: 'この町の[主要]な{産業|さんぎょう}は何ですか。', opts: ['じゅうおう', 'しゅおう', 'じゅうよう', 'しゅよう'], a: 3, why: '主要 しゅよう = başlıca, ana. 主 しゅ (主人 しゅじん), 要 よう (必要 ひつよう).', whyNot: ['じゅう 重 okunuşudur; 要 de おう değil.', '要 おう okunmaz.', 'じゅうよう = 重要 (önemli); kanji farklı, tuzak.', ''] },
          { no: 5, q: 'これは[加熱]して食べてください。', opts: ['かねつ', 'かあつ', 'かいねつ', 'かいあつ'], a: 0, why: '加熱 かねつ = ısıtmak (pişirmek). 加 か (参加 さんか), 熱 ねつ (熱がある).', whyNot: ['', 'かあつ = 加圧 (basınç uygulamak); 熱 あつ diye on-okunmaz (熱い あつい kun-okunuştur).', '加 かい okunmaz (かい 開/会).', 'Hem かい hem あつ yanlış.'] },
          { no: 6, q: '{川|かわ}はあの{辺|あた}りで[深く]なっている。', opts: ['ふかく', 'あさく', 'ひろく', 'せまく'], a: 0, why: '深い ふかい = derin. Nehir o civarda derinleşiyor.', whyNot: ['', 'あさい 浅い = sığ; zıt anlamlısı, kanjisi 浅.', 'ひろい 広い = geniş; kanjisi 広.', 'せまい 狭い = dar; kanjisi 狭.'] },
          { no: 7, q: '{文句|もんく}を言われたので、つい[感情的]になってしまった。', opts: ['がんじょうてき', 'かんしょうてき', 'かんじょうてき', 'がんしょうてき'], a: 2, why: '感情的 かんじょうてき = duygusal, öfkeye kapılmış. 感 かん (゛ yok), 情 じょう (゛ var: 友情 ゆうじょう).', whyNot: ['感 がん değil かん okunur.', 'かんしょうてき = 感傷的 (hüzünlü, duygusallaşmış); 情 ise じょう.', '', 'Hem が hem しょう yanlış.'] },
          { no: 8, q: 'これは[残さないで]ください。', opts: ['なくさないで', 'よごさないで', 'こぼさないで', 'のこさないで'], a: 3, why: '残す のこす = artık bırakmak. 残さないでください = (yemeği) bırakmayın, bitirin.', whyNot: ['なくす 無くす = kaybetmek.', 'よごす 汚す = kirletmek.', 'こぼす = dökmek (sıvıyı).', ''] },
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
          { no: 9, q: 'ここから[じゅんばん]に見てください。', opts: ['順番', '項番', '順審', '項審'], a: 0, why: '順番 じゅんばん = sıra. 順 = sıra, düzen (順序); 番 = numara, sıra (番号).', whyNot: ['', '項 こう = madde (項目); じゅん okunmaz.', '審 しん = yargılamak (審判); ばん okunmaz.', 'İki kanji de yanlış.'] },
          { no: 10, q: '父は{銀行|ぎんこう}に[つとめて]います。', opts: ['勤めて', '働めて', '仕めて', '労めて'], a: 0, why: '勤める つとめる = bir yerde çalışmak (〜に勤める). 勤 = 通勤 つうきん, 勤務 きんむ.', whyNot: ['', '働 はたらく için kullanılır; 働める diye bir yazılış yok.', '仕 = 仕事; 仕める yok.', '労 = emek (労働); 労める yok.'] },
          { no: 11, q: 'ポケットが[さゆう]にあるんですね。', opts: ['裏表', '右左', '表裏', '左右'], a: 3, why: '左右 さゆう = sağ ve sol (iki yanda). Sıra Japoncada hep 左→右.', whyNot: ['裏表 うらおもて = arka-ön, iç-dış.', '右左 みぎひだり diye okunur, さゆう değil.', '表裏 ひょうり = ön ve arka yüz.', ''] },
          { no: 12, q: '昨日の{試合|しあい}は[まけて]しまいました。', opts: ['退けて', '負けて', '失けて', '欠けて'], a: 1, why: '負ける まける = yenilmek. Zıttı 勝つ かつ.', whyNot: ['退ける しりぞける = geri çekmek; まける okunmaz.', '', '失 = kaybetmek (失う うしなう); 失ける yok.', '欠ける かける = eksik olmak, kırılmak.'] },
          { no: 13, q: '[かこ]の{例|れい}も{調|しら}べてみましょう。', opts: ['適去', '過古', '過去', '適古'], a: 2, why: '過去 かこ = geçmiş. 過 (geçmek: 過ぎる) + 去 (gitmek: 去年).', whyNot: ['適 てき = uygun (適当); か okunmaz.', '古 = eski ama こ burada 去 ile yazılır.', '', 'İki kanji de yanlış.'] },
          { no: 14, q: 'この{資料|しりょう}はページが[ぎゃく]になっていますよ。', opts: ['達', '変', '逆', '別'], a: 2, why: '逆 ぎゃく = ters. Sayfalar ters sırada.', whyNot: ['達 たつ = ulaşmak (友達).', '変 へん = tuhaf.', '', '別 べつ = ayrı, başka.'] },
        ],
      },
    ],
  },
  {
    id: 'm3',
    part: '文字・語彙',
    title: '問題3 · 文脈規定',
    how: 'Boşluğa anlamca uyan kelimeyi seç. Önce cümlenin tamamını oku; boşluğun önü ve arkası (hangi partikel, hangi fiil) çoğu şıkkı eler. Kalıp öbekleri (汗をかく, 目が覚める) ezberlemek çok kazandırır.',
    groups: [
      {
        items: [
          { no: 15, q: '{大雪|おおゆき}で朝から{電車|でんしゃ}が（　）している。', opts: ['{縮小|しゅくしょう}', '{滞在|たいざい}', '{延期|えんき}', '{運休|うんきゅう}'], a: 3, why: '運休 うんきゅう = seferin iptali (運行休止). Kar yüzünden trenler sabahtan çalışmıyor.', whyNot: ['縮小 = küçültmek (boyut/ölçek); trene uymaz.', '滞在 = bir yerde kalmak (otelde); insan için.', '延期 = ertelemek; etkinlik/toplantı ertelenir, “tren ertelenmez”.', ''] },
          { no: 16, q: '今日は{暑|あつ}かったので、シャツが（　）でぬれてしまった。', opts: ['いびき', 'あくび', 'あせ', 'いき'], a: 2, why: '汗 あせ = ter. Sıcaktan gömlek terle ıslandı.', whyNot: ['いびき = horlama.', 'あくび = esneme.', '', 'いき 息 = nefes; gömleği ıslatmaz.'] },
          { no: 17, q: '{皆|みな}さんに声がよく聞こえるように、（　）を使って話してください。', opts: ['サイレン', 'エンジン', 'ノック', 'マイク'], a: 3, why: 'Sesin herkese duyulması için mikrofon (マイク) kullanılır.', whyNot: ['サイレン = siren (ambulans).', 'エンジン = motor.', 'ノック = kapıyı tıklatma.', ''] },
          { no: 18, q: '昨日は早く{寝|ね}たが、{夜中|よなか}に大きな音がして目が（　）しまった。', opts: ['{嫌|いや}がって', '{覚|さ}めて', '{驚|おどろ}いて', '{怖|こわ}がって'], a: 1, why: 'Kalıp: 目が覚める = uyanmak. Gece gürültüyle uyandım.', whyNot: ['嫌がる = (başkası) bir şeyi istememek; 目が ile kullanılmaz.', '', '驚く = şaşırmak; özne kişidir, “göz şaşırmaz”.', '怖がる = korkmak (başkası için); 目が ile olmaz.'] },
          { no: 19, q: '{林|はやし}さんはいつも{冗談|じょうだん}ばかり言うので、その話も{本当|ほんとう}かどうか（　）。', opts: ['あやしい', 'おそろしい', 'にくらしい', 'まずしい'], a: 0, why: '怪しい あやしい = şüpheli. Hep şaka yaptığı için doğru mu, şüpheli.', whyNot: ['', 'おそろしい 恐ろしい = korkunç.', 'にくらしい 憎らしい = nefret uyandıran, gıcık.', 'まずしい 貧しい = yoksul.'] },
          { no: 20, q: '{本日|ほんじつ}の{面接|めんせつ}の{結果|けっか}は、1{週間|しゅうかん}{以内|いない}にメールで（　）します。', opts: ['{広告|こうこく}', '{合図|あいず}', '{通知|つうち}', '{伝言|でんごん}'], a: 2, why: '通知 つうち = resmî bildirim. Mülakat sonucunu e-postayla bildireceğiz.', whyNot: ['広告 = reklam.', '合図 = işaret (el işareti, sinyal).', '', '伝言 = başkası aracılığıyla bırakılan mesaj.'] },
          { no: 21, q: '{兄|あに}はいつも（　）シャツを着ているので、{遠|とお}くにいてもすぐに見つかる。', opts: ['{派手|はで}な', '{盛|さか}んな', 'わがままな', '{身近|みぢか}な'], a: 0, why: '派手 はで = gösterişli, cırtlak renkli. Uzaktan bile hemen fark ediliyor.', whyNot: ['', '盛ん = canlı, yaygın (spor, sanayi); giysi için değil.', 'わがまま = bencil, şımarık; kişi için.', '身近 = yakın, gündelik (konu, insan).'] },
          { no: 22, q: 'ここに車を{止|と}めることは{規則|きそく}で（　）されていますから、すぐに{移動|いどう}してください。', opts: ['{支配|しはい}', '英窺', '{禁止|きんし}', '{批判|ひはん}'], a: 2, why: '禁止 きんし = yasak. Kuralla yasaklanmış, hemen çekin.', whyNot: ['支配 = hükmetmek, yönetmek.', 'Kâğıtta bu şık bozuk basılmış (okunamıyor); “kuralla ~ edilmiş, hemen çek” anlamını sadece 禁止 verir.', '', '批判 = eleştiri; kural eleştirmez.'] },
          { no: 23, q: 'このコートは古いがまだ着られるので、{捨|す}ててしまうのは（　）。', opts: ['もったいない', 'しかたない', 'かわいらしい', 'こいいかない'], a: 0, why: 'もったいない = israf, yazık. Hâlâ giyilebilen şeyi atmak yazık.', whyNot: ['', 'しかたない = yapacak bir şey yok; “atmak zorunlu” anlamı verir, “hâlâ giyilebilir” ile çelişir.', 'かわいらしい = sevimli; bağlamla ilgisiz.', 'Kâğıtta böyle (muhtemelen baskı hatası); anlamlı bir kelime değil.'] },
          { no: 24, q: '{弟|おとうと}への{誕生日|たんじょうび}プレゼントは、誕生日まで弟に見つからないように、たんすの{奥|おく}に（　）。', opts: ['{包|つつ}んだ', '{隠|かく}した', '{囲|かこ}んだ', '{閉|と}じた'], a: 1, why: '隠す かくす = saklamak. Bulmasın diye dolabın dibine sakladım. (Kâğıtta 奥 yanlışlıkla 実 basılmış.)', whyNot: ['包む = paketlemek; “bulunmasın diye” amacına cevap vermez.', '', '囲む = etrafını çevirmek.', '閉じる = kapamak (göz, kitap).'] },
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
          { no: 26, q: '{皆|みな}さん、[{避難|ひなん}して]ください。', opts: ['ならんで', '入って', 'にげて', '{急|いそ}いで'], a: 2, why: '避難する = tehlikeden kaçıp güvenli yere gitmek → 逃げる にげる. (Cevap anahtarı 1 diyor ama kâğıtla uyuşmuyor.)', whyNot: ['並ぶ = sıraya girmek; tahliye değil.', '入る = girmek.', '', '急ぐ = acele etmek; kaçmak anlamı yok.'] },
          { no: 27, q: '{来週|らいしゅう}、ここで[{企業|きぎょう}]の{説明会|せつめいかい}があります。', opts: ['{旅行|りょこう}', '{会社|かいしゃ}', '{大学|だいがく}', '{建物|たてもの}'], a: 1, why: '企業 きぎょう = şirket, işletme → 会社. 企業説明会 = şirket tanıtım toplantısı (iş arayanlar için).', whyNot: ['旅行 = seyahat.', '', '大学 = üniversite.', '建物 = bina.'] },
          { no: 28, q: 'ちょっと[バックして]ください。', opts: ['前に{進|すす}んで', '{後|うし}ろに{下|さ}がって', '{横|よこ}に{動|うご}いて', 'そこで止まって'], a: 1, why: 'バックする = geri gitmek (araba geri vitese takmak) → 後ろに下がる.', whyNot: ['前に進む = ileri gitmek; tam tersi.', '', '横に動く = yana kaymak.', '止まる = durmak.'] },
          { no: 29, q: 'このやり{方|かた}が[ベストだ]。', opts: ['{最|もっと}もよい', '最もよくない', '最も{難|むずか}しい', '最も難しくない'], a: 0, why: 'ベスト = best = en iyi → 最もよい. (Cevap anahtarı 4 diyor ama açıkça 1.)', whyNot: ['', 'En kötü (ワースト) anlamı.', 'En zor; ベスト zorlukla ilgili değil.', 'En kolay; “en iyi” ile aynı değil.'] },
          { no: 30, q: '{田中|たなか}さんが[ようやく]来てくれました。', opts: ['{楽|らく}に', 'すぐに', 'やっと', '{初|はじ}めて'], a: 2, why: 'ようやく = nihayet (uzun bekleyişten sonra) → やっと.', whyNot: ['楽に = rahatça, zahmetsizce.', 'すぐに = hemen; ようやく’nın tam tersi (uzun bekleme).', '', '初めて = ilk kez.'] },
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
          { no: 31, q: '{内容|ないよう}', opts: ['{修理|しゅうり}のため、エアコンの[内容]を一度取り出します。', '{鍋|なべ}の中にカレーの[内容]を入れて、1時間くらい{煮|に}てください。', '古い{財布|さいふ}から新しい財布へ[内容]を{移|うつ}しました。', 'この手紙の[内容]は、ほかの人には{秘密|ひみつ}にしてください。'], a: 3, why: '内容 = içerik (yazı, konuşma, kitabın anlattığı şey). Mektubun içeriği gizli.', whyNot: ['Makinenin içindeki parça 中身 なかみ / 部品 olur.', 'Yemeğin malzemesi 材料 ざいりょう / 具 ぐ.', 'Cüzdanın içindekiler 中身 なかみ.', ''] },
          { no: 32, q: '{活動|かつどう}', opts: ['{彼|かれ}は{有名|ゆうめい}なロック{歌手|かしゅ}だったが、今は[活動]していない。', '山に{登|のぼ}ると、{新鮮|しんせん}な{空気|くうき}が[活動]していて気持ちがいい。', 'さっきまで[活動]していたパソコンが、急に動かなくなった。', '{駅前|えきまえ}のコンビニは24時間[活動]しているので{便利|べんり}だ。'], a: 0, why: '活動 = (insanın/grubun) faaliyeti, sahnede aktif olmak. Şarkıcı artık faaliyette değil.', whyNot: ['', 'Hava 活動 etmez; “taze hava var” 新鮮な空気がある.', 'Bilgisayar için 動く / 起動する.', 'Dükkân için 営業する (açık olmak).'] },
          { no: 33, q: '{落|お}ち{着|つ}く', opts: ['この{辺|あた}りは、冬になると雪が[落ち着いて]、春になるまで{溶|と}けません。', 'シャツにしみが[落ち着いて]しまって、洗ってもきれいになりません。', 'あそこの木の上に美しい鳥が[落ち着いて]います。', '{大好|だいす}きなこの曲を聞くと、いつも気持ちが[落ち着き]ます。'], a: 3, why: '落ち着く = sakinleşmek, huzur bulmak. 気持ちが落ち着く = içi rahatlamak.', whyNot: ['Kar için 積もる つもる (birikmek).', 'Leke için しみが付く / 残る.', 'Kuş için 止まる (konmak).', ''] },
          { no: 34, q: 'ぐっすり', opts: ['{遠慮|えんりょ}しないで、[ぐっすり]食べてください。', '{優勝|ゆうしょう}できたのは、毎日[ぐっすり]{練習|れんしゅう}したからだと思う。', '今日は{疲|つか}れているので、朝まで[ぐっすり]{眠|ねむ}れそうだ。', '古い友人と{久|ひさ}しぶりに会って、[ぐっすり]おしゃべりした。'], a: 2, why: 'ぐっすり sadece uyku için: derin derin uyumak. (Cevap anahtarı 2 diyor ama ぐっすり練習 olmaz; doğrusu 3.)', whyNot: ['Bol bol yemek たっぷり / たくさん.', 'Sıkı çalışmak しっかり / みっちり.', '', 'Doya doya sohbet たっぷり / ゆっくり.'] },
          { no: 35, q: '{性格|せいかく}', opts: ['日本の古い[性格]に{興味|きょうみ}があるので、{神社|じんじゃ}やお{寺|てら}によく行きます。', '{森|もり}さんはおとなしい[性格]で、自分の{意見|いけん}はあまり言いません。', '{値段|ねだん}が高くても、{丈夫|じょうぶ}で[性格]のいい車を買うつもりです。', '音楽の[性格]を{伸|の}ばすために、5{歳|さい}から{専門家|せんもんか}の{指導|しどう}を受けました。'], a: 1, why: '性格 = insanın karakteri, mizacı. おとなしい性格 = sakin, çekingen yapılı. (Cevap anahtarı 3 diyor ama kâğıtla uyuşmuyor; 3. şıkta kâğıt bozuk, 丈夫で diye okundu.)', whyNot: ['Eski kültür/tarih 文化 / 歴史 olur.', '', 'Araba için 性能 せいのう (performans).', 'Yetenek 才能 さいのう geliştirilir.'] },
        ],
      },
    ],
  },
]
