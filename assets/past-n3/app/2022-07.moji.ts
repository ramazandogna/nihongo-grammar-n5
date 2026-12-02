import type { ExamSection } from '@/pages/past-n3/types'

/** JLPT N3, Temmuz 2022 — 言語知識（文字・語彙）. */
export const MOJI: ExamSection[] = [
  {
    id: 'm1',
    part: '文字・語彙',
    title: '問題1 · 漢字読み',
    how: 'Altı çizili kanjinin okunuşunu seç. Uzun/kısa ses (じょう ↔ ちょう), ゛ ve benzer kelimelere dikkat. Kelimeyi parçalarına ayır: 情 = じょう, 報 = ほう → じょうほう.',
    groups: [
      {
        items: [
          { no: 1, q: 'その会社の[{情報|じょうほう}]は、インターネットで見ました。', opts: ['じょうほう', 'ちょうほう', 'じょうぼう', 'ちょうぼう'], a: 0, why: '情報 じょうほう = bilgi. 情 = じょう (感情 かんじょう), 報 = ほう (天気予報 てんきよほう). Şirketin bilgisini internette gördüm.', whyNot: ['', 'ちょうほう = 諜報 (istihbarat); 情 ちょう okunmaz.', 'じょうぼう: 報 burada ゛ almaz, ほう kalır.', 'ちょうぼう = 眺望 (manzara); hem kanji hem okunuş farklı.'] },
          { no: 2, q: '兄は、[{現在|げんざい}]は海外で働いています。', opts: ['けんさい', 'げんさい', 'けんざい', 'げんざい'], a: 3, why: '現在 げんざい = şu an, halen. 現 = げん (現金 げんきん), 在 = ざい (存在 そんざい). Abim şu anda yurt dışında çalışıyor.', whyNot: ['けんさい: 現 ゛ ile げん, 在 de ざい okunur; ikisi de eksik.', 'げんさい = 減殺 (azaltma); 在 burada ざい.', 'けんざい = 建材 (inşaat malzemesi); 現 げん okunur.', ''] },
          { no: 3, q: '小さくて[丸い]いすがほしい。', opts: ['くろい', 'まるい', 'あおい', 'かるい'], a: 1, why: '丸い まるい = yuvarlak. Küçük ve yuvarlak bir sandalye istiyorum. 丸 = まる (丸 = daire, ○).', whyNot: ['くろい = 黒い (siyah); kanji 黒.', '', 'あおい = 青い (mavi); kanji 青.', 'かるい = 軽い (hafif); kanji 軽.'] },
          { no: 4, q: 'その歌は日本でも[{有名|ゆうめい}]です。', opts: ['ゆめ', 'ゆめい', 'ゆうめ', 'ゆうめい'], a: 3, why: '有名 ゆうめい = ünlü. 有 = ゆう (uzun ses), 名 = めい (氏名 しめい). Her ikisi de uzun.', whyNot: ['ゆめ = 夢 (rüya); başka kelime.', 'ゆめい: 有 uzun okunur → ゆう.', 'ゆうめ: 名 burada めい (uzun), め değil.', ''] },
          { no: 5, q: 'そこの通りの[角]に、コンビニができるそうです。', opts: ['かど', 'そば', 'はし', 'よこ'], a: 0, why: '角 かど = köşe (sokak köşesi). Sokağın köşesine market açılacakmış. (Bir de つの = boynuz okunuşu var.)', whyNot: ['', 'そば = 側/傍 (yanı); kanji farklı.', 'はし = 橋 (köprü) / 端 (kenar); kanji farklı.', 'よこ = 横 (yan); kanji farklı.'] },
          { no: 6, q: '大切な物なので、{丁寧|ていねい}に[{包|つつ}んで]ください。', opts: ['たたんで', 'はこんで', 'すすんで', 'つつんで'], a: 3, why: '包む つつむ = sarmak, paketlemek. Önemli bir şey olduğu için özenle sarın. 包 → 包丁 ほうちょう da aynı kanji.', whyNot: ['たたんで = 畳んで (katlamak); kanji 畳.', 'はこんで = 運んで (taşımak); kanji 運.', 'すすんで = 進んで (ilerlemek); kanji 進.', ''] },
          { no: 7, q: 'それは、もう[{計算|けいさん}]しました。', opts: ['けいけん', 'けけん', 'けいさん', 'けさん'], a: 2, why: '計算 けいさん = hesaplama. 計 = けい (uzun; 時計 とけい), 算 = さん. Onu zaten hesapladım.', whyNot: ['けいけん = 経験 (tecrübe); başka kelime.', 'けけん: hem 計 uzun değil hem 算 けん değil.', '', 'けさん: 計 uzun okunur → けい.'] },
        ],
      },
    ],
  },
  {
    id: 'm2',
    part: '文字・語彙',
    title: '問題2 · 表記',
    how: 'Hiragana kelimenin doğru kanjisi. Anlamı bul, o anlamı taşıyan kanjiyi seç; aynı okunan veya benzer görünen kanjiler (記／基, 広／校, 検／健) tuzaktır.',
    groups: [
      {
        items: [
          { no: 8, q: '私は毎日、どのくらい歩いたか[きろく]している。', opts: ['基緑', '記緑', '基録', '記録'], a: 3, why: '記録 きろく = kayıt. 記 (yazmak, 日記 にっき) + 録 (kaydetmek, 金 radikalli). Her gün ne kadar yürüdüğümü kaydediyorum.', whyNot: ['基 (temel, き) ve 緑 (yeşil, みどり) — ikisi de yanlış.', '記 doğru ama 緑 = yeşil; kayıt için 金 radikalli 録 gerekir.', '基 = temel (基本); “yazmak” anlamı yok.', ''] },
          { no: 9, q: '駅で新しい[こうこく]を見ました。', opts: ['校告', '校営', '広営', '広告'], a: 3, why: '広告 こうこく = reklam, ilan. 広 (geniş, yaymak) + 告 (duyurmak): geniş kitleye duyurmak. İstasyonda yeni bir reklam gördüm.', whyNot: ['校 = okul (学校); “yaymak” anlamı yok.', '校 ve 営 (işletmek, えい) — ikisi de yanlış.', '広 doğru ama 営 えい okunur (営業); こく değil.', ''] },
          { no: 10, q: '体がすっかり[ひえて]しまいました。', opts: ['冷えて', '寒えて', '氷えて', '低えて'], a: 0, why: '冷える ひえる = soğumak, üşümek. Vücudum tamamen üşüdü. 冷 = つめたい / ひえる (冷蔵庫 れいぞうこ).', whyNot: ['', '寒 = さむい; 寒える diye bir fiil yok.', '氷 = こおり (buz); 氷える diye bir fiil yok.', '低 = ひくい (alçak); 低える yok.'] },
          { no: 11, q: '[けんさ]はしたが何も問題はなかった。', opts: ['健査', '検査', '検察', '健察'], a: 1, why: '検査 けんさ = muayene, kontrol, test. 検 (incelemek, 木 radikalli) + 査 (araştırmak, 調査). Kontrol yaptırdım ama sorun çıkmadı.', whyNot: ['健 = sağlık (健康); “incelemek” değil, けんさ’da 検 kullanılır.', '', '検察 けんさつ = savcılık; okunuşu da farklı.', '健察 diye bir kelime yok.'] },
          { no: 12, q: 'その話は[たしか]ですか。', opts: ['定か', '確か', '必か', '常か'], a: 1, why: '確か たしか = kesin, doğru, emin. 確 (確認 かくにん). O hikâye doğru mu?', whyNot: ['定か = さだか (açık/belli, edebi); たしか okunmaz.', '', '必 = かならず; 必か diye kelime yok.', '常 = つね; 常か diye kelime yok.'] },
          { no: 13, q: '私の{祖父|そふ}は、日本の[かいが]をたくさん持っている。', opts: ['絵面', '図面', '絵画', '図画'], a: 2, why: '絵画 かいが = resim (sanat eseri). 絵 burada かい, 画 = が. Dedemin birçok Japon resmi var.', whyNot: ['絵面 えづら = görüntü/sahne görünüşü; かいが değil.', '図面 ずめん = teknik çizim, plan.', '', '図画 ずが = (okulda) resim dersi/çizim; かいが değil.'] },
        ],
      },
    ],
  },
  {
    id: 'm3',
    part: '文字・語彙',
    title: '問題3 · 文脈規定',
    how: 'Boşluğa anlamca uyan kelime. Cümlenin önünü ve arkasını oku; kalıp öbekler (皮をむく, のどがかわく, 事故を防ぐ, 歯がずきずき) çok çıkar.',
    groups: [
      {
        items: [
          { no: 14, q: 'たまねぎとにんじんは皮を（　）から料理に使ってください。', opts: ['むいて', 'ほって', '{破|やぶ}って', '{離|はな}して'], a: 0, why: '皮をむく = kabuğunu soymak. Soğan ve havucu soyduktan sonra yemekte kullanın. 皮 ile hep むく kullanılır.', whyNot: ['', 'ほって = 掘って (kazmak); toprak kazılır, kabuk değil.', '破って = yırtmak (kâğıt vb.); sebze kabuğu için kullanılmaz.', '離して = ayırmak, uzaklaştırmak; kabuk soymak anlamı yok.'] },
          { no: 15, q: 'この国には{石油|せきゆ}やガスなどの（　）があまりありません。', opts: ['{栄養|えいよう}', '{資源|しげん}', '{内容|ないよう}', '{部品|ぶひん}'], a: 1, why: '資源 しげん = (doğal) kaynak. Petrol ve gaz doğal kaynaktır: bu ülkede kaynak pek yok.', whyNot: ['栄養 = besin değeri; petrol/gaz besin değil.', '', '内容 = içerik; petrol ve gaz “içerik” değil.', '部品 = parça (makine parçası); petrol parça değil.'] },
          { no: 16, q: '{一生懸命|いっしょうけんめい}頑張ったのに、試合に負けてしまって、とても（　）です。', opts: ['まずしかった', 'あやしかった', 'くやしかった', 'ずるかった'], a: 2, why: 'くやしい = (kaybedince/haksızlıkta) içi içini yemek, hırslanmak. Çok çalıştım ama kaybettim → くやしかった.', whyNot: ['まずしい = 貧しい (yoksul); maçla ilgisi yok.', 'あやしい = şüpheli/tuhaf; duyguyu anlatmaz.', '', 'ずるい = kurnaz, haksızlık eden; kendi duygusu değil, başkası için söylenir.'] },
          { no: 17, q: '旅行に行けなくなったので、ホテルの予約を（　）した。', opts: ['ピックアップ', 'キャンセル', 'ディスカウント', 'チェックアウト'], a: 1, why: 'キャンセル = iptal. Seyahate gidemediğim için otel rezervasyonunu iptal ettim.', whyNot: ['ピックアップ = (birini/bir şeyi) almak, seçmek; rezervasyon için değil.', '', 'ディスカウント = indirim; anlam uymuyor.', 'チェックアウト = otelden çıkış; gitmediğine göre çıkış da yok.'] },
          { no: 18, q: 'コーヒーをこぼして、白いズボンに（　）ができてしまった。', opts: ['{穴|あな}', '{影|かげ}', 'こぶ', 'しみ'], a: 3, why: 'しみ = leke. Kahve döktüm, beyaz pantolonda leke oldu. しみができる kalıbı.', whyNot: ['穴 = delik; kahve delik açmaz.', '影 = gölge; dökülen kahveyle ilgisi yok.', 'こぶ = (vücutta) şişlik/yumru; kumaşta olmaz.', ''] },
          { no: 19, q: '兄を起こすために、部屋の外からドアを強く（　）。', opts: ['たたいた', 'さわった', 'つかまえた', 'なでた'], a: 0, why: 'ドアをたたく = kapıyı vurmak/çalmak. Abimi uyandırmak için dışarıdan kapıya sertçe vurdum. 強く ile uyumlu.', whyNot: ['', 'さわった = dokundum; dokunmakla kimse uyanmaz, 強く ile uymaz.', 'つかまえた = yakaladım; kapı yakalanmaz.', 'なでた = okşadım; 強く ile çelişir.'] },
          { no: 20, q: '交通事故を（　）ために、ここに{横断歩道|おうだんほどう}を作るそうです。', opts: ['{直|なお}す', '{逃|に}がす', '{防|ふせ}ぐ', '{守|まも}る'], a: 2, why: '防ぐ ふせぐ = önlemek. Trafik kazalarını önlemek için yaya geçidi yapılacak. 事故を防ぐ kalıp.', whyNot: ['直す = düzeltmek/onarmak; kaza onarılmaz.', '逃がす = kaçırmak, salıvermek; anlam uymaz.', '', '守る = korumak (kuralı/kişiyi); 事故を守る denmez, kaza korunmaz.'] },
          { no: 21, q: 'のどが（　）ので、何か飲みたいです。', opts: ['へった', 'すいた', 'かわいた', 'やせた'], a: 2, why: 'のどがかわく = susamak (boğaz kurumak). Susadım, bir şey içmek istiyorum.', whyNot: ['へった: おなかがへった = acıktım; のど ile kullanılmaz.', 'すいた: おなかがすいた = acıktım; のど değil.', '', 'やせた = zayıfladım; boğazla ilgisi yok.'] },
          { no: 22, q: '行きは{佐藤|さとう}さんと2人で来たが、帰りは（　）だった。', opts: ['{様々|さまざま}', '{半々|はんはん}', '{別々|べつべつ}', '{色々|いろいろ}'], a: 2, why: '別々 べつべつ = ayrı ayrı. Gelirken Sato ile ikimiz geldik ama dönüşte ayrı ayrıydık. 2人で ile karşıtlık.', whyNot: ['様々 = çeşit çeşit; iki kişinin dönüşü için uymaz.', '半々 = yarı yarıya; anlamsız.', '', '色々 = türlü türlü; anlam uymaz.'] },
          { no: 23, q: '{留学|りゅうがく}については、{両親|りょうしん}とよく（　）、決めるつもりだ。', opts: ['{取|と}り{込|こ}んで', '{言|い}い{返|かえ}して', '{受|う}け{取|と}って', '{話|はな}し{合|あ}って'], a: 3, why: '話し合う = karşılıklı konuşmak, görüşmek. Yurt dışı eğitimi ailemle iyice konuşup karar vereceğim.', whyNot: ['取り込む = içeri almak (çamaşır vb.); anlam uymaz.', '言い返す = karşılık vermek, cevap yapıştırmak; olumsuz, karar için değil.', '受け取る = teslim almak; konuşma değil.', ''] },
          { no: 24, q: '昨日の夜から歯が痛くて、（　）します。', opts: ['とんとん', 'ざあざあ', 'ずきずき', 'からから'], a: 2, why: 'ずきずき = zonklayan ağrı (diş, baş). 歯がずきずきする kalıp.', whyNot: ['とんとん = tık tık (hafifçe vurma sesi).', 'ざあざあ = şakır şakır (yağmur).', '', 'からから = kupkuru / tıkır tıkır; ağrı değil.'] },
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
          { no: 25, q: '[ふだん]と同じようにやってください。', opts: ['みんな', '{昔|むかし}', 'いつも', '{例|れい}'], a: 2, why: 'ふだん (普段) = her zamanki, olağan → いつも. Her zamanki gibi yapın.', whyNot: ['みんな = herkes; “her zamanki” değil.', '昔 = eskiden; geçmiş, alışkanlık değil.', '', '例 = örnek; anlam farklı.'] },
          { no: 26, q: 'あの人は[{短気|たんき}]だ。', opts: ['すぐ{怒|おこ}る', 'すぐ{謝|あやま}る', 'すぐ{驚|おどろ}く', 'すぐ喜ぶ'], a: 0, why: '短気 たんき = sabırsız, çabuk sinirlenen (kısa 気) → すぐ怒る.', whyNot: ['', 'すぐ謝る = hemen özür dileyen; 短気 değil.', 'すぐ驚く = çabuk şaşıran; 短気 değil.', 'すぐ喜ぶ = çabuk sevinen; tam ters yönde.'] },
          { no: 27, q: '12時に[グラウンド]に来てください。', opts: ['{屋上|おくじょう}', '{体育館|たいいくかん}', '公園', '{運動場|うんどうじょう}'], a: 3, why: 'グラウンド (ground) = spor sahası, okul bahçesi → 運動場.', whyNot: ['屋上 = çatı katı; グラウンド değil.', '体育館 = kapalı spor salonu; グラウンド açık alan.', '公園 = park; spor sahası değil.', ''] },
          { no: 28, q: '私の[おい]は東京に住んでいます。', opts: ['姉の{息子|むすこ}', '姉の{娘|むすめ}', '父の弟', '父の妹'], a: 0, why: 'おい (甥) = erkek yeğen → kardeşin oğlu = 姉の息子.', whyNot: ['', '姉の娘 = kız yeğen = めい (姪).', '父の弟 = amca = おじ.', '父の妹 = hala = おば.'] },
          { no: 29, q: 'もっと[くわしく]説明してください。', opts: ['早く', '{細|こま}かく', '{簡単|かんたん}に', '{熱心|ねっしん}に'], a: 1, why: 'くわしく (詳しく) = ayrıntılı → 細かく (inceden inceye).', whyNot: ['早く = hızlı; ayrıntı değil.', '', '簡単に = basitçe; tam tersi.', '熱心に = hevesle; ayrıntılı anlamı yok.'] },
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
          { no: 30, q: '[{諦|あきら}める]', opts: ['今日は天気がいいから、{傘|かさ}を諦めてよさそうだ', '{台風|たいふう}が来そうなので、あしたの{登山|とざん}を諦めることにした', '家を出てすぐに、{鍵|かぎ}をかけるのを諦めたことに気づいた', '悲しい{小説|しょうせつ}だったので、泣くのを諦められなかった'], a: 1, why: '諦める = vazgeçmek (yapmak istediği bir şeyden). Tayfun geleceği için yarınki dağ tırmanışından vazgeçtim → doğru.', whyNot: ['Hava güzel, şemsiyeyi bırakabilirsin denmek isteniyor → 持っていかなくて; 諦める istenen şey için kullanılır.', '', 'Kilitlemeyi unuttuğunu fark etmek → 忘れた olmalı.', 'Ağlamamaya engel olamamak → 我慢できなかった / 泣くのを止められなかった olmalı.'] },
          { no: 31, q: '[{参加|さんか}]', opts: ['赤ちゃんが家族に参加したので、生活が変わった', '山川さんが事故に参加して、足をけがしたそうだ', 'あしたは{息子|むすこ}と一緒にパーティーに参加するつもりだ', '父は{貿易|ぼうえき}会社に参加しているので、{出張|しゅっちょう}は海外が多い'], a: 2, why: '参加 = (bir etkinliğe) katılmak: パーティーに参加する doğru.', whyNot: ['Aileye bebek katılması → 家族が増えた / 生まれた; 参加 etkinlik içindir.', 'Kazaya karışmak → 事故にあって; kaza katılınan bir etkinlik değil.', '', 'Şirkette çalışmak → 勤めている; 参加 değil.'] },
          { no: 32, q: '[{盛|さか}ん]', opts: ['あしたは試合なので、今日は練習時間が盛んだった', '今日は荷物が盛んなので、大きなかばんが必要だ', 'このレストランは、魚も野菜も盛んでおいしい', 'この町は以前から外国人との{交流|こうりゅう}が盛んだ'], a: 3, why: '盛ん = canlı, yaygın, faal (etkinlik/ilişki). 交流が盛ん = etkileşim canlı/yoğun → doğru.', whyNot: ['Antrenman süresi uzundu → 長かった; 盛ん süre için değil.', 'Eşya çok → 多い; 盛ん miktar için değil.', 'Balık/sebze taze ve bol → 新鮮/豊富; 盛ん değil.', ''] },
          { no: 33, q: '[{整理|せいり}]', opts: ['机の引き出しを整理して、いらない物を捨てました', '家の{廊下|ろうか}が汚れていたので、ぞうきんで整理しました', '長い間使っていない部屋の窓を開けて、空気を整理した', '{虫歯|むしば}になると困るので、毎回、食事の後で歯を整理している'], a: 0, why: '整理 = düzenlemek, toparlamak (gereksizi ayıklayarak). Çekmeceyi düzenleyip gereksizleri attım → doğru.', whyNot: ['', 'Bezle silmek → 掃除しました / ふきました.', 'Havayı değiştirmek → 入れ替えた / 換気した.', 'Dişleri temizlemek → 磨いている.'] },
          { no: 34, q: '[{通|とお}り{過|す}ぎる]', opts: ['さっき店の前を自転車で通り過ぎたのは、{木村|きむら}さんだと思う', 'バスが遅れて、待ち合わせの時間を通り過ぎてしまった', '今日はご飯の量を通り過ぎて、おなかがいっぱいだ', '{締|し}め{切|き}りを通り過ぎないように、書類は早めに出したほうがいい'], a: 0, why: '通り過ぎる = (bir yerin) önünden geçip gitmek. Dükkânın önünden bisikletle geçen Kimura’ydı → doğru (yer + を).', whyNot: ['', 'Saati geçirmek → 過ぎてしまった / 遅れてしまった; 通り過ぎる mekân içindir.', 'Fazla yemek → 食べ過ぎて.', 'Son tarihi geçirmek → 過ぎないように / 遅れないように.'] },
        ],
      },
    ],
  },
]
