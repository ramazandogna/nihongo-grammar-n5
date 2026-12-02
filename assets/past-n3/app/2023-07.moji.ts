import type { ExamSection } from '@/pages/past-n3/types'

/** JLPT N3, Temmuz 2023 — 言語知識（文字・語彙）. */
export const MOJI: ExamSection[] = [
  {
    id: 'm1',
    part: '文字・語彙',
    title: '問題1 · 漢字読み',
    how: 'Altı çizili kanjinin okunuşunu seç. Uzun/kısa ses (ふう ↔ ふ), ゛ ve benzer kelimelere dikkat. Kelimeyi parçalarına ayır: 復 (tekrar) = ふく, 習 = しゅう → ふくしゅう.',
    groups: [
      {
        items: [
          { no: 1, q: '毎日[復習]したので、よくできるようになった。', opts: ['ふうしゅう', 'れんしゅう', 'ふくしゅう', 'れいしゅう'], a: 2, why: '復習 ふくしゅう = tekrar çalışma, ders tekrarı. 復 (geri dönmek, tekrar) = ふく (回復 かいふく, 往復 おうふく), 習 = しゅう. Her gün tekrar ettiği için yapabilir hale geldi. 練習 れんしゅう ile karıştırma (kanji farklı).', whyNot: ['ふうしゅう diye bir kelime yok; 復 uzatılmaz, ふく okunur.', '練習 れんしゅう = alıştırma/antrenman; kanjisi 練, burada yazan 復.', '', 'れいしゅう diye bir kelime yok; 復 hiçbir zaman れい okunmaz.'] },
          { no: 2, q: '[小型]のラジオが欲しいです。', opts: ['こかた', 'しょうがた', 'こがた', 'しょうかた'], a: 2, why: '小型 こがた = küçük boy/küçük model. 小 kelime başında genelde こ (小鳥 ことり), 型 kelime içinde ses yumuşar → がた (大型 おおがた, 新型 しんがた).', whyNot: ['こかた: 型 burada ゛ alır, かた değil がた olur.', 'しょうがた: 小型’da 小 Japonca okunuşla こ, しょう değil.', '', 'しょうかた: hem 小 (こ olmalı) hem 型 (がた olmalı) yanlış.'] },
          { no: 3, q: '理由もないのに、人を[疑って]はいけない。', opts: ['きらって', 'こわがって', 'しかって', 'うたがって'], a: 3, why: '疑う うたがう = şüphelenmek. Sebep yokken insanlardan şüphelenmemeli: 人を疑ってはいけない. 疑問 ぎもん (soru/şüphe) da aynı kanji.', whyNot: ['きらって = 嫌って (sevmemek, nefret etmek); kanjisi 嫌, okunuşu da farklı.', 'こわがって = 怖がって (korkmak); kanjisi 怖.', 'しかって = 叱って (azarlamak); kanjisi 叱.', ''] },
          { no: 4, q: 'ここから先は道が[細く]なっている。', opts: ['ひろく', 'ふとく', 'せまく', 'ほそく'], a: 3, why: '細い ほそい = ince/dar. Yol için “daralmak” = 道が細くなる. 細 sıfat olarak ほそ(い), ayrıca こま(かい) (細かい = ayrıntılı/ufak) okunur.', whyNot: ['ひろく = 広く (geniş); kanji 広, anlam tam ters.', 'ふとく = 太く (kalın); kanji 太, yine ters anlam.', 'せまく = 狭く (dar) anlamca yakın ama kanjisi 狭; 細 せま okunmaz.', ''] },
          { no: 5, q: '{川井|かわい}さんは明日、[退院]するそうです。', opts: ['たいいん', 'たんいん', 'だいいん', 'だんいん'], a: 0, why: '退院 たいいん = hastaneden taburcu olmak. 退 (geri çekilmek) = たい (引退 いんたい), 院 = いん. Karşıtı 入院 にゅういん (hastaneye yatmak).', whyNot: ['', 'たんいん: 退 たん okunmaz; ん yok, sadece たい.', 'だいいん: 退 ゛ almaz; だい 大/代/台 okunuşudur.', 'だんいん: hem ゛ hem ん yanlış; böyle bir kelime yok.'] },
          { no: 6, q: 'パーティーには[夫婦]で参加します。', opts: ['ふうふう', 'ふうふ', 'ふふう', 'ふふ'], a: 1, why: '夫婦 ふうふ = karı-koca. 夫 tek başına おっと ama Çince okunuşta ふう (工夫 くふう), 婦 = ふ (主婦 しゅふ). Uzun + kısa: ふう・ふ.', whyNot: ['ふうふう: 婦 uzamaz, son hece kısa ふ.', '', 'ふふう: uzunluk ters; uzun olan 夫 (ふう), 婦 kısa.', 'ふふ: 夫 burada uzun ふう okunur.'] },
          { no: 7, q: '[留守]の間に誰か来たようだ。', opts: ['るしゅ', 'るす', 'りゅうす', 'りゅうしゅ'], a: 1, why: '留守 るす = evde olmamak, dışarıda olmak. 留 burada istisnai る, 守 す okunur (留守番 るすばん = evi beklemek). 留学 りゅうがく’dan farklı!', whyNot: ['るしゅ: 守 bu kelimede しゅ değil す.', '', 'りゅうす: 留 bu kelimede りゅう değil る.', 'りゅうしゅ: iki kanji de yanlış okunmuş (る・す olmalı).'] },
          { no: 8, q: 'これは、とても[高価]な{花瓶|かびん}だそうです。', opts: ['こうか', 'ごうか', 'こうが', 'ごうが'], a: 0, why: '高価 こうか = pahalı, değerli. 高 = こう (高校), 価 = か (価格 かかく). 高価な花瓶 = pahalı vazo. 豪華 ごうか = lüks (başka kelime).', whyNot: ['', 'ごうか = 豪華 (lüks, gösterişli); 高 ゛ almaz.', 'こうが: 価 か okunur, が değil.', 'ごうが: iki hece de ゛ almış; böyle kelime yok.'] },
        ],
      },
    ],
  },
  {
    id: 'm2',
    part: '文字・語彙',
    title: '問題2 · 表記',
    how: 'Hiragana kelimenin doğru kanjisi. Anlamı bul, o anlamı taşıyan kanjiyi seç; aynı okunan kanjiler (心配／信配, 制服／清服) tuzaktır.',
    groups: [
      {
        items: [
          { no: 9, q: '彼は[たんき]だ。', opts: ['男気', '単気', '短気', '断気'], a: 2, why: '短気 たんき = sabırsız, çabuk sinirlenen: 短 (kısa) + 気 (sabır/ruh) → “sabrı kısa”. Örn: 彼は短気だから、すぐ怒る.', whyNot: ['男気 = おとこぎ (erkeksi yiğitlik); okunuşu ve anlamı farklı.', '単 (tek, basit) たん okunur ama 単気 diye kelime yok.', '', '断 (kesmek, reddetmek) だん okunur; 断気 diye kelime yok.'] },
          { no: 10, q: '{上田|うえだ}さんは少し[しんぱい]しているようだ。', opts: ['心酔', '心配', '信配', '信酔'], a: 1, why: '心配 しんぱい = endişe, kaygı: 心 (kalp) + 配 (dağıtmak, ilgi göstermek). 心配する = endişelenmek; 〜ようだ ile “endişeli görünüyor”.', whyNot: ['心酔 しんすい = hayranlıkla bağlanmak; 酔 すい okunur, ぱい değil.', '', '信 (inanmak) しん okunur ama 信配 diye kelime yok; endişe kalpten → 心.', '信酔 diye kelime yok; iki kanji de yanlış.'] },
          { no: 11, q: '次はこれを[やいて]ください。', opts: ['焼いて', '燃いて', '煙いて', '炊いて'], a: 0, why: '焼く やく = (ateşte/ızgarada/fırında) pişirmek, kızartmak: 肉を焼く, パンを焼く. 焼いてください = pişirin.', whyNot: ['', '燃 = 燃える もえる / 燃やす もやす (yanmak/yakmak); や okunuşu yok, yemek için kullanılmaz.', '煙 けむり = duman; fiil değildir.', '炊く たく = pirinç pişirmek; okunuşu たく, やく değil.'] },
          { no: 12, q: '明日、[かならず]来てください。', opts: ['確ず', '要ず', '必ず', '直ず'], a: 2, why: '必ず かならず = mutlaka, kesinlikle. 必 (gerekli) = 必要 ひつよう’daki kanji. 必ず来てください = mutlaka gelin.', whyNot: ['確 = 確か たしか (kesin, sanırım); 確ず diye yazım yok.', '要 = 要る いる (gerekmek); 要ず diye yazım yok.', '', '直 = 直す なおす / 直接; 直ず diye yazım yok.'] },
          { no: 13, q: '私の学校は[せいふく]がありません。', opts: ['清衣', '制衣', '清服', '制服'], a: 3, why: '制服 せいふく = üniforma: 制 (kural, sistem; 制度) + 服 (giysi). “Kurala bağlı giysi”. 制服がない = üniforma yok.', whyNot: ['清 (temiz) せい okunur ama 衣 (giysi) burada ふく değil; kelime yok.', '制 doğru ama 衣 い/ころも okunur; ふく = 服.', '清 せい okunuşu tutar ama anlamı “temiz”; doğrusu 制.', ''] },
          { no: 14, q: '探していた[やっきょく]が、やっと見つかりました。', opts: ['薬局', '薬曲', '楽局', '楽曲'], a: 0, why: '薬局 やっきょく = eczane: 薬 (ilaç, やく) + 局 (büro, きょく) → やく+きょく → やっきょく. 薬 (ilaç) ↔ 楽 (eğlence) tuzağına dikkat.', whyNot: ['', '曲 きょく = müzik parçası; eczane anlamı vermez.', '楽 (がく/らく) = müzik/rahat; ilaç kanjisi 薬 (üstünde 艹 var).', '楽曲 がっきょく = müzik eseri; eczane değil.'] },
        ],
      },
    ],
  },
  {
    id: 'm3',
    part: '文字・語彙',
    title: '問題3 · 文脈規定',
    how: 'Boşluğa anlamca uyan kelime. Cümlenin önünü ve arkasını oku; kalıp öbekler (あくびが出る, 差が大きい, 付き合う) çok çıkar.',
    groups: [
      {
        items: [
          { no: 15, q: '雨が降ってきましたが、私の家は近いので、傘がなくても（　）です。', opts: ['{平気|へいき}', '安全', '正常', '十分'], a: 0, why: '平気 へいき = sorun değil, umursamamak, rahat. 〜なくても平気 = ~ olmasa da olur/dert değil. Ev yakın → şemsiyesiz de sorun yok.', whyNot: ['', '安全 = güvenli (tehlike yok); şemsiyesizlik bir tehlike meselesi değil.', '正常 = normal, düzgün çalışan (makine, vücut); kişinin durumu için kullanılmaz.', '十分 = yeterli; “şemsiye olmasa da yeterli” anlamsız.'] },
          { no: 16, q: '仕事で疲れているときは、夕飯を作るのが（　）ので、外食することが多い。', opts: ['だらしない', 'めんどうくさい', 'くわしい', 'にくらしい'], a: 1, why: '面倒くさい めんどうくさい = zahmetli, üşendirici. Yorgunken yemek yapmak zahmetli → dışarıda yiyorum. 〜のが面倒くさい kalıbı çok kullanılır.', whyNot: ['だらしない = dağınık, özensiz (kişi/kılık için); yemek yapmak eylemine uymaz.', '', 'くわしい = 詳しい (ayrıntılı, iyi bilen); yemek yapmak “ayrıntılı” olmaz.', 'にくらしい = 憎らしい (nefret uyandıran, sinir bozucu kişi); eylem için uymaz.'] },
          { no: 17, q: 'ゆうべはほとんど寝ていないので、今日は眠くて何度も（　）が出てしまう。', opts: ['しゃっくり', 'くしゃみ', 'せき', 'あくび'], a: 3, why: 'Uykusuzluk → esneme = あくび. あくびが出る = esnemek. Uykulu olunca esnenir; diğerleri hastalık/refleks belirtisi.', whyNot: ['しゃっくり = hıçkırık; uykusuzlukla ilgisi yok.', 'くしゃみ = hapşırık; nezle/alerji ile olur.', 'せき = öksürük; soğuk algınlığı belirtisi.', ''] },
          { no: 18, q: '「私の国の社会問題」という（　）で、レポートを書くことになった。', opts: ['デザイン', 'テーマ', 'サイン', 'ルール'], a: 1, why: 'テーマ = konu, tema. 〜というテーマで書く = ~ konulu yazmak. Rapor konusu “ülkemin sosyal sorunları”.', whyNot: ['デザイン = tasarım; raporun içeriğini anlatmaz.', '', 'サイン = imza; anlamsız.', 'ルール = kural; “~ kuralıyla rapor” olmaz.'] },
          { no: 19, q: 'この季節は、昼と夜の気温の（　）が大きい。', opts: ['台', '段', '{差|さ}', '列'], a: 2, why: '差 さ = fark. 気温の差が大きい = sıcaklık farkı büyük (gece-gündüz). 差がある・差が出る da sık kalıp.', whyNot: ['台 だい = sayaç/zemin (makine sayma, 3台); fark anlamı yok.', '段 だん = basamak, kademe; sıcaklık farkı için kullanılmaz.', '', '列 れつ = sıra, kuyruk; anlamsız.'] },
          { no: 20, q: '（　）して、{鍵|かぎ}をかけないで家を出てしまった。', opts: ['はっきり', 'しっかり', 'ぴったり', 'うっかり'], a: 3, why: 'うっかり = dalgınlıkla, farkında olmadan. Kapıyı kilitlemeden çıkmak tipik dalgınlık hatası: うっかりして忘れた.', whyNot: ['はっきり = açıkça, net; hatayla birleşmez.', 'しっかり = sıkıca, dikkatle; anlam tam tersi.', 'ぴったり = tam oturan, tam uyan; hatayla ilgisi yok.', ''] },
          { no: 21, q: 'まだ{空席|くうせき}が少しあるので、今なら予約は（　）です。', opts: ['完全', '無駄', '可能', '平等'], a: 2, why: '可能 かのう = mümkün. Boş yer var → şimdi rezervasyon yapılabilir: 予約は可能です.', whyNot: ['完全 = tam, eksiksiz; “rezervasyon eksiksiz” anlamsız.', '無駄 = boşuna, israf; boş yer varken tam ters anlam.', '', '平等 = eşit; rezervasyonla ilgisiz.'] },
          { no: 22, q: '私のパソコンは古いので、（　）が遅いです。', opts: ['行動', '活動', '動作', '運動'], a: 2, why: '動作 どうさ = (makinenin) çalışması, hareketi. パソコンの動作が遅い = bilgisayar yavaş çalışıyor. İnsan hareketleri için de kullanılır.', whyNot: ['行動 こうどう = (insanın) davranışı, eylemi; makine için kullanılmaz.', '活動 かつどう = faaliyet (kulüp, gönüllü iş); bilgisayar hızı değil.', '', '運動 うんどう = spor, egzersiz; anlamsız.'] },
          { no: 23, q: '来週の説明会は、今日の12時が申し込みの（　）だ。', opts: ['{期限|きげん}', '期間', '日程', '日常'], a: 0, why: '期限 きげん = son tarih, süre sonu. 申し込みの期限 = başvuru son günü/saati. Belli bir nokta (12:00) olduğu için 期限.', whyNot: ['', '期間 きかん = süre (başlangıç–bitiş aralığı); tek bir saat noktası değil.', '日程 にってい = program, günlerin planı; “son tarih” anlamı yok.', '日常 にちじょう = gündelik hayat; anlamsız.'] },
          { no: 24, q: '外国で生活するのは楽しいが、ときどき国の料理が（　）なる。', opts: ['{恋|こい}しく', '親しく', '苦しく', '貧しく'], a: 0, why: '恋しい こいしい = özlemek, hasret duymak (kişi, memleket, yemek). 〜が恋しくなる = ~yi özler hale gelmek.', whyNot: ['', '親しい = samimi, yakın (insan ilişkisi); yemek için kullanılmaz.', '苦しい = acı veren, zor (nefes, hayat); özlem değil.', '貧しい = fakir; anlamsız.'] },
          { no: 25, q: '夫とは、3年間（　）から結婚しました。', opts: ['取り囲んで', '引き受けて', '思いついて', '付き合って'], a: 3, why: '付き合う つきあう = (sevgili olarak) çıkmak; ayrıca birine eşlik etmek. 3年間付き合ってから結婚した = 3 yıl çıktıktan sonra evlendik.', whyNot: ['取り囲む = etrafını çevirmek, kuşatmak; ilişki anlamı yok.', '引き受ける = (iş, görev) üstlenmek; kişi için kullanılmaz.', '思いつく = aklına gelmek (fikir); süre ile kullanılmaz.', ''] },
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
          { no: 26, q: 'その部屋にある家具の[サイズ]を聞いてきてください。', opts: ['重さ', '数', '形', '大きさ'], a: 3, why: 'サイズ = boyut, ölçü = 大きさ. Mobilyanın ne kadar büyük olduğunu sor.', whyNot: ['重さ = ağırlık; boyut değil.', '数 = sayı, adet; ölçü değil.', '形 = şekil; büyüklük bilgisi vermez.', ''] },
          { no: 27, q: 'この部分を[{暗記|あんき}して]ください。', opts: ['読んで', '書いて', '覚えて', '教えて'], a: 2, why: '暗記する あんき = ezberlemek (暗 = karanlık/ezbere, 記 = kayıt) ≈ 覚える (aklında tutmak). Bu kısmı ezberleyin = 覚えてください.', whyNot: ['読む = okumak; ezberlemek şart değil.', '書く = yazmak; ezber anlamı yok.', '', '教える = öğretmek; tersi yöndeki eylem.'] },
          { no: 28, q: '{伊藤|いとう}さんは魚を料理するのが[{得意|とくい}な]ようだ。', opts: ['あまり好きじゃない', 'あまり上手じゃない', 'とても好きな', 'とても上手な'], a: 3, why: '得意 とくい = bir şeyde iyi/becerikli olmak ≈ とても上手. 魚を料理するのが得意 = balık pişirmede usta. “Sevmek” değil (好き tuzak).', whyNot: ['“pek sevmiyor”: hem sevgi bildiriyor hem olumsuz; 得意 olumludur ve beceri bildirir.', '“pek iyi değil”: beceri ama olumsuz; anlam ters.', '“çok seviyor”: 得意 sevmek değil, iyi yapabilmek demek.', ''] },
          { no: 29, q: '誰にでも[{欠点|けってん}]はあると思う。', opts: ['つまらないところ', 'よくないところ', '間違えるところ', '忘れるところ'], a: 1, why: '欠点 けってん = kusur, eksik yön (欠 = eksik, 点 = nokta) ≈ よくないところ. Karşıtı 長所 ちょうしょ / 利点.', whyNot: ['つまらないところ = sıkıcı yanı; kusur genel olarak “iyi olmayan” yandır.', '', '間違えるところ = hata yaptığı yer; kişilik kusuru değil, belli bir hata.', '忘れるところ = unuttuğu yer; anlamsız.'] },
          { no: 30, q: 'そんなに[どならないで]ください。', opts: ['大声で怒らないで', '強く押さないで', 'たくさん食べないで', '早く歩かないで'], a: 0, why: '怒鳴る どなる = (öfkeyle) bağırmak, haykırmak ≈ 大声で怒る. どならないで = bağırmayın.', whyNot: ['', '強く押さないで = sert itmeyin; fiziksel itme, bağırma değil.', 'たくさん食べないで = çok yemeyin; ilgisiz.', '早く歩かないで = hızlı yürümeyin; ilgisiz.'] },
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
          {
            no: 31,
            q: '[{進歩|しんぽ}]',
            opts: ['この会社は社長が一人で始めたが、今は大きな会社に進歩した', '技術が進歩して、人々の生活は便利になった', '病気が治って、食欲もだんだん進歩してきた', 'アパートの家賃が進歩して、来年から5000円高くなるそうだ'],
            a: 1,
            why: '進歩 しんぽ = (teknoloji, bilim, beceri) daha iyiye ilerleme. 技術が進歩して生活が便利に = teknoloji ilerledi, hayat kolaylaştı.', whyNot: ['Şirketin büyümesi 成長 せいちょう / 発展 olur; 進歩 kalite/teknik ilerleme içindir.', '', 'İştahın geri gelmesi 戻る / 出てくる; 進歩 iştah için kullanılmaz.', 'Kiranın artması 上がる; 進歩 olumlu gelişmedir, fiyat artışı değil.'],
          },
          {
            no: 32,
            q: '[話しかける]',
            opts: ['昨日、駅で観光客に英語で話しかけられた', '次の旅行の行き先は、家族と話しかけて決めようと思う', '名前を話しかけるので、呼ばれた人は手を挙げてください', '先輩にお土産をあげて、お礼を話しかけられました'],
            a: 0,
            why: '話しかける = birine (çoğunlukla tanımadığı) laf atmak, konuşma başlatmak. 観光客に話しかけられた = bir turist bana (İngilizce) seslendi.', whyNot: ['', 'Aileyle konuşup karar vermek 話し合う; 話しかける tek taraflı seslenmedir.', 'İsim okumak 呼ぶ / 読み上げる; 話しかける olmaz.', 'Teşekkür etmek お礼を言う; お礼を話しかける yanlış.'],
          },
          {
            no: 33,
            q: '[{交流|こうりゅう}]',
            opts: ['二つの色が交流して、きれいなピンク色になりました', 'このドレッシングは、野菜と交流するとおいしいですね', '息子の学校は、海外の人たちと交流する機会が多いようだ', 'この引き出しには、兄の物と私の物が交流している'],
            a: 2,
            why: '交流 こうりゅう = (insanlar, kültürler arası) etkileşim, kaynaşma. 海外の人たちと交流する機会 = yabancılarla kaynaşma fırsatı.', whyNot: ['Renklerin karışması 混ざる まざる; 交流 insanlar içindir.', 'Sosun sebzeye uyması 合う あう; 交流 değil.', '', 'Eşyaların karışması 混ざっている; 交流 kullanılmaz.'],
          },
          {
            no: 34,
            q: '[{渋滞|じゅうたい}]',
            opts: ['新しい家の工事が渋滞していて、なかなか引っ越せない', '事故で道が渋滞していたので、遅刻してしまった', '最近仕事が忙しくて、ストレスが渋滞している', 'この商品はあまり売れないので、倉庫の中で渋滞している'],
            a: 1,
            why: '渋滞 じゅうたい = trafik sıkışıklığı. 事故で道が渋滞していた = kaza yüzünden yol sıkışıktı → geç kaldım.', whyNot: ['İnşaatın gecikmesi 遅れる おくれる; 渋滞 sadece trafik/akış için.', '', 'Stresin birikmesi たまる; 渋滞 kullanılmaz.', 'Malın depoda kalması 残る / 在庫; 渋滞 değil.'],
          },
          {
            no: 35,
            q: '[にこにこ]',
            opts: ['ガソリンが少なくなって、車が途中で止まりそうでにこにこした', '大勢の前で歌ったとき、緊張して胸がにこにこした', '昨日から具合が悪くて、今朝も頭が少しにこにこしている', '遊んでいる私たちを見て、祖母はうれしそうににこにこしていた'],
            a: 3,
            why: 'にこにこ = (memnuniyetle) gülümseyerek. Bizi oynarken gören büyükanne mutlu mutlu gülümsüyordu.', whyNot: ['Benzin bitecek diye endişe はらはら / ひやひや; にこにこ sevinç bildirir.', 'Heyecandan kalp çarpması どきどき.', 'Baş ağrısı ずきずき; にこにこ ağrı için kullanılmaz.', ''],
          },
        ],
      },
    ],
  },
]
