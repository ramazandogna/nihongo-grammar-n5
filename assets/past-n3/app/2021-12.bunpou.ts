import type { ExamSection } from '@/pages/past-n3/types'

/** JLPT N3, Aralık 2021 — 言語知識（文法）・読解. */
export const BUNPOU: ExamSection[] = [
  {
    id: 'b1',
    part: '文法',
    title: '問題1 · 文法形式の判断',
    how: 'Boşluğa uyan dilbilgisi kalıbını seç. Önce boşluğun önündeki kelimenin biçimine bak (isim mi, fiilin hangi hâli?), sonra cümlenin genel anlamına: sebep mi, zaman mı, karşıtlık mı? Kalıbı biliyorsan şıklara bakmadan önce kendin tahmin et.',
    groups: [
      {
        items: [
          { no: 1, q: '母は、{留学|りゅうがく}している兄と久しぶりに電話で話して、とてもうれしそうな顔（　）していた。', opts: ['へ', 'が', 'を', 'の'], a: 2, why: '〜な顔をする = … bir yüz ifadesi takınmak. 顔 する’nın nesnesi → を. “Annem çok mutlu bir yüzle duruyordu.”', whyNot: ['へ yön bildirir; 顔へする anlamsız.', 'が ile 顔がする olur; “yüz ifadesi takınmak” kalıbı を ister.', '', 'の ile 顔のしていた dil bilgisel değil.'] },
          { no: 2, q: '長い間{建設中|けんせつちゅう}だったABCビルが、{昨日|きのう}（　）{完成|かんせい}した。', opts: ['ずっと', '今にも', '{次第|しだい}に', 'ついに'], a: 3, why: 'ついに = sonunda, nihayet (uzun bir sürecin sonunda). 長い間 → ついに完成した.', whyNot: ['ずっと = hep, sürekli; tek anlık “tamamlandı” ile uymaz.', '今にも = neredeyse (〜そうだ ile); geçmiş olayla kullanılmaz.', '次第に = yavaş yavaş (değişim); tamamlanma anı için değil.', ''] },
          { no: 3, q: '{店長|てんちょう}「{大下|おおした}さん、急で申し{訳|わけ}ないんですけど、明日{出勤|しゅっきん}することはできますか。」大下「午後（　）行けますが、それでも大丈夫ですか。」店長「ありがとうございます。お願いします。」', opts: ['でなら', 'からなら', 'へでも', 'までにも'], a: 1, why: '午後からなら = öğleden sonradan itibaren ise (gelebilirim). から (başlangıç) + なら (koşul): “sadece öğleden sonra olursa”.', whyNot: ['でなら: で zaman başlangıcı göstermez; 午後でなら doğal değil.', '', 'へでも: へ yön partikeli, zamanla kullanılmaz.', 'までにも: “öğleden sonraya kadar da” — anlam ve akış uymaz.'] },
          { no: 4, q: '{音楽会|おんがくかい}は、あすの11時からさくら{広場|ひろば}（　）{開|ひら}かれます。', opts: ['に対して', 'によって', 'について', 'において'], a: 3, why: '〜において = … -de (resmî yer/zaman). 広場において開かれる = meydanda düzenlenecek (で’nin resmî hâli).', whyNot: ['に対して = … -e karşı / … -e yönelik; yer bildirmez.', 'によって = … tarafından / … -e göre; edilgende yapanı gösterir, yer değil.', 'について = … hakkında; konu bildirir.', ''] },
          { no: 5, q: '去年{姉|あね}に子供が生まれた。2、3か月に1回ぐらい会っているが、会う（　）大きくなっていて、びっくりする。', opts: ['たびに', 'うちに', '{間|あいだ}に', '前に'], a: 0, why: '〜たびに = her … -dığında. Her görüşte bebek büyümüş oluyor → 会うたびに.', whyNot: ['', 'うちに = … iken (bir süre içinde); tekrar eden buluşmalar için değil.', '間に = … süresince; “buluşma sırasında büyüdü” mantıksız.', '前に = … -den önce; görmeden önce büyüdüğünü bilemez.'] },
          { no: 6, q: '私は10年前から同じかばんを（　）{続|つづ}けている。', opts: ['使う', '使い', '使おう', '使った'], a: 1, why: 'Fiilin ます-kökü + 続ける = … -meye devam etmek. 使い続けている = kullanmaya devam ediyorum.', whyNot: ['Sözlük hâli 続ける’ya bağlanmaz.', '', 'İstek hâli (使おう) 続ける ile birleşmez.', 'Geçmiş hâl ます-kökü değil.'] },
          { no: 7, q: '田中さんがわたしの方に（　）見えました。', opts: ['走っていくことが', '走ってくることが', '走っていくのが', '走ってくるのが'], a: 3, why: 'Bana doğru → 〜てくる (konuşana yaklaşma). 見える/聞こえる gibi algı fiillerinden önce の ile isimleştirilir, こと değil → 走ってくるのが.', whyNot: ['いく uzaklaşmayı anlatır (bana doğru değil) ve algı fiiliyle こと kullanılmaz.', 'くる doğru ama 見える önünde ことが olmaz, のが gerekir.', 'のが doğru ama いく “benden uzaklaşma”; わたしの方に ile çelişir.', ''] },
          { no: 8, q: '山田「ジョンくんは、毎日バスケットボールの{練習|れんしゅう}をしているんですか。」ジョン「はい。早く{試合|しあい}に（　）なりたいんです。」', opts: ['出られるように', '出られるために', '出させるように', '出させるために'], a: 0, why: '〜ようになる = … yapabilir hâle gelmek. 出られる (yapabilme) + ようになりたい = maça çıkabilir hâle gelmek istiyorum.', whyNot: ['', 'ために なる ile birleşmez; ayrıca ために iradeli fiil ister.', '出させる = (başkasını) çıkartmak; kendisi oynamak istiyor.', 'Hem ettirgen hem ために — iki hata.'] },
          { no: 9, q: '今朝はすごい雨だったが、今はもう（　）。', opts: ['降っている', '降っていない', '降る', '降らない'], a: 1, why: '〜が (ama) karşıtlık + もう〜ていない = artık … -mıyor. “Sabah çok yağdı ama şimdi artık yağmıyor.”', whyNot: ['降っている = yağıyor; が karşıtlığıyla çelişir.', '', '降る = yağacak (gelecek/genel); “şimdi” durumu değil.', '降らない = yağmayacak (gelecek); şu anki durum 〜ていない ile anlatılır.'] },
          { no: 10, q: '{西川|にしかわ}「あ、{森|もり}さん、{携帯電話|けいたいでんわ}がポケットから（　）よ。」森「本当だ。ありがとうございます。」', opts: ['落ちるそうです', '落ちそうです', '落とすそうです', '落としそうです'], a: 1, why: 'Görünüşe dayalı tahmin: ます-kökü + そうだ (… -cek gibi). Telefon kendiliğinden düşüyor → geçişsiz 落ちる → 落ちそうです.', whyNot: ['落ちるそうです = düşeceğini duydum (aktarma); göz önündeki durum değil.', '', '落とす geçişli (birini düşürmek) + aktarma そうだ; iki hata.', '落とす geçişli; telefon kendisi “düşürmez”.'] },
          { no: 11, q: 'A「今度駅前に新しいケーキ屋さんができる（　）ね。」B「本当ですか。楽しみですね。」', opts: ['でしょう', 'といい', 'ほうがいい', 'みたいだ'], a: 3, why: 'みたいだ = (duyduğuma/gördüğüme göre) … gibi. Haber aktarıyor, B “gerçekten mi?” diye şaşırıyor → みたいだね.', whyNot: ['でしょうね = tahmin/onay sorma; B’nin “gerçekten mi?” tepkisi yeni bilgiye verilir.', 'といいね = olsa iyi olur (dilek); B “gerçekten mi?” demez.', 'ほうがいい = … olsa daha iyi (tavsiye); dükkân açılmasına uymaz.', ''] },
          { no: 12, q: 'この花は、土が{乾|かわ}いたら水をやる必要があるが、（　）。水が多いと{根|ね}が{腐|くさ}ってしまう。', opts: ['やりすぎるのもよくない', 'やらなくていいのがいい', 'やってやるのもよくない', 'やらないでおくのがいい'], a: 0, why: 'が (ama) + sonraki cümle “su fazla olunca kök çürür” → 〜すぎるのもよくない = fazla vermek de iyi değil.', whyNot: ['', '“Vermemek iyi” — öncesinde “vermek gerek” diyor, çelişir.', 'やってやる = (birine) yapıp vermek; fazlalık anlamı yok.', '“Vermeden bırakmak iyi” ilk cümleyle çelişir.'] },
          { no: 13, q: '（{患者|かんじゃ}が病院に電話をする）{受付|うけつけ}の人「はい。山田病院でございます。」患者「すみません。10時に{予約|よやく}した田中と申しますが、11時に（　）。」', opts: ['変えましょうか', '変えたほうがいいですか', '変えていただきましょう', '変えていただけないでしょうか'], a: 3, why: 'Hasta randevusunu değiştirmeyi rica ediyor: 〜ていただけないでしょうか = … yapabilir misiniz acaba (en kibar rica).', whyNot: ['変えましょうか = değiştireyim mi? (teklif); hastanenin sözü olurdu.', '変えたほうがいいですか = değiştirsem iyi olur mu? (tavsiye isteme); amacı rica.', '〜ていただきましょう = (biz) yaptıralım; karşıdakine rica değil, üçüncü kişiye.', ''] },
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
          { no: 14, q: 'この{小学生|しょうがくせい}は ＿＿ ＿＿ ★ ＿＿ 問題を{簡単|かんたん}に{解|と}いてしまう。', opts: ['大人', 'ような', 'でも', '解けない'], a: 3, why: 'Doğru sıra: [大人][でも][解けない][ような]問題 — “yetişkinlerin bile çözemediği türden soruları”. 〜でも〜ない = … bile … -maz. Bu kâğıtta ★ 3. boşlukta → 解けない. (Cevap anahtarı 3 = でも diyor; o, ★’ın 2. boşlukta olduğu baskıya göre. Sıra her iki durumda aynı.)', whyNot: ['大人 1. boşlukta (でも’dan önce); ★ değil.', 'ような 4. boşlukta, 問題’yi niteler; ★ değil.', 'でも 2. boşlukta (大人でも = yetişkin bile); ★ 3. boşlukta.', ''] },
          { no: 15, q: '去年、初めて一人で{海外|かいがい}を{旅行|りょこう}した。行く前は{心配|しんぱい}なこともあったが、＿＿ ＿＿ ★ ＿＿ だった。', opts: ['楽しいこと', 'ばかり', '旅行していた', '2週間は'], a: 0, why: 'Sıra: [旅行していた][2週間は][楽しいこと][ばかり]だった — gezdiğim iki hafta hep güzel şeylerle geçti. 〜ばかり = hep, sadece. ★ 3. boşluk = 楽しいこと.', whyNot: ['', 'ばかり 4. boşlukta, だった’dan hemen önce; ★ değil.', '旅行していた 1. boşlukta, 2週間’i niteler; ★ değil.', '2週間は 2. boşlukta (konu); ★ değil.'] },
          { no: 16, q: 'A「昨日は日曜日だったから、{遊園地|ゆうえんち}は人が多かったでしょう？」B「いや、＿＿ ＿＿ ★ ＿＿ いませんでしたよ。」', opts: ['いた', '{込|こ}んで', 'ほど', '思って'], a: 2, why: 'Sıra: [思って][いた][ほど][込んで]いませんでした — sandığım kadar kalabalık değildi. 〜ほど〜ない = … kadar değil. ★ 3. boşluk = ほど.', whyNot: ['いた 2. boşlukta (思っていた); ★ değil.', '込んで 4. boşlukta, いませんでした ile birleşir; ★ değil.', '', '思って 1. boşlukta; ★ değil.'] },
          { no: 17, q: '一人{暮|ぐ}らしを始めて、{両親|りょうしん}が毎日仕事を ＿＿ ＿＿ ★ ＿＿ 大変なことだったか、よくわかった。', opts: ['どれだけ', 'しながら', '{食事|しょくじ}の{準備|じゅんび}や{洗濯|せんたく}を', 'してくれていたことが'], a: 3, why: 'Sıra: 仕事を[しながら][食事の準備や洗濯を][してくれていたことが][どれだけ]大変なことだったか — çalışırken bir yandan yemek ve çamaşırı yapmalarının ne kadar zor olduğunu anladım. 〜ながら = … yaparken; どれだけ〜か = ne kadar … olduğu. ★ 3. boşluk = してくれていたことが. (Kâğıtta 洗濯 yerine 選択 diye baskı hatası var.)', whyNot: ['どれだけ 4. boşlukta, 大変なことだったか ile birleşir; ★ değil.', 'しながら 1. boşlukta, 仕事を’ya bağlanır; ★ değil.', '食事の準備や洗濯を 2. boşlukta (してくれていた’nın nesnesi); ★ değil.', ''] },
          { no: 18, q: '{患者|かんじゃ}「先生、おふろには入ってもいいんでしょうか。」{医者|いしゃ}「＿＿ ＿＿ ★ ＿＿ いいですよ。」', opts: ['なって', 'いたら', '{熱|ねつ}が下がって', 'あしたに'], a: 2, why: 'Sıra: [あしたに][なって][熱が下がって][いたら]いいですよ — yarın olunca ateşin düşmüşse girebilirsiniz. 〜ていたら = (o zamana kadar) … olmuşsa; 〜たらいい = … olursa olur. ★ 3. boşluk = 熱が下がって.', whyNot: ['なって 2. boşlukta (あしたになって); ★ değil.', 'いたら 4. boşlukta, いいですよ’dan önce; ★ değil.', '', 'あしたに 1. boşlukta; ★ değil.'] },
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
        title: '{桜|さくら}の絵の{傘|かさ}',
        passage: [
          { jp: 'パーカー　キャサリン', tr: 'Parker Catherine (yazar)' },
          { jp: '私は4月に日本に来ました。{授業|じゅぎょう}がないときや休みの日には、{花見|はなみ}をしたり、買い物をしたり、大好きなテニスをしたりして、楽しく{過|す}ごしていました。[19]、6月になると、{梅雨|つゆ}で雨の日が多くなりました。', tr: 'Nisan’da Japonya’ya geldim. Dersim olmadığında ve tatil günlerinde hanami yapıyor, alışveriş yapıyor, çok sevdiğim tenisi oynuyor, keyifli vakit geçiriyordum. [19] Haziran gelince yağmur mevsimi yüzünden yağmurlu günler çoğaldı.' },
          { jp: '雨の日は、傘を持って歩くのがめんどうくさいし、テニスもできません。私は雨の日は{嫌|いや}だと思っていました。雨の日が何日も続いたので、雨がほとんど{降|ふ}らないふるさとが{懐|なつ}かしくなりました。', tr: 'Yağmurlu günlerde şemsiyeyle yürümek zahmetli, tenis de oynanmıyor. Yağmurlu günlerden hoşlanmıyordum. Yağmur günlerce sürünce, neredeyse hiç yağmur yağmayan memleketimi özledim.' },
          { jp: 'そんなとき、[20]が傘をプレゼントしてくれました。それまで、私はコンビニで買った黒い傘を使っていました。プレゼントの傘も黒で、私が持っている傘と{似|に}ていました。', tr: 'O sırada [20] bana bir şemsiye hediye etti. O zamana kadar marketten aldığım siyah bir şemsiyeyi kullanıyordum. Hediye şemsiye de siyahtı, benimkine benziyordu.' },
          { jp: 'ところが、傘を開くと{内側|うちがわ}は全く違っていました。友達がくれた傘は内側に美しい桜の絵が[21]。傘をさすと、まるで桜の木の下にいるようでした。私は楽しかった花見を思い出しました。', tr: 'Ama şemsiyeyi açınca içi bambaşkaydı. Arkadaşımın verdiği şemsiyenin içinde güzel bir kiraz çiçeği resmi [21]. Şemsiyeyi açınca sanki kiraz ağacının altındaymışım gibi oldu. Keyifli hanamiyi hatırladım.' },
          { jp: '今は、この傘があるので雨の日が嫌ではありません。{晴|は}れの日が続いたときに、雨が降ってほしいなあと[22]。傘だけで気持ちがこんなに変わることに{驚|おどろ}きました。', tr: 'Şimdi bu şemsiye sayesinde yağmurlu günlerden hoşlanmıyor değilim. Güneşli günler sürünce “keşke yağmur yağsa” diye [22]. Sadece bir şemsiyeyle duygularımın bu kadar değişmesine şaşırdım.' },
        ],
        items: [
          { no: 19, q: '[19]', opts: ['だから', 'つまり', 'でも', 'そのうえ'], a: 2, why: 'Önce “keyifli vakit geçiriyordum”, sonra “yağmurlu günler çoğaldı, hoşlanmadım” → karşıtlık: でも (ama).', whyNot: ['だから = bu yüzden; keyifli geçirmek yağmurun sebebi değil.', 'つまり = yani (özetleme); sonraki cümle öncekini açıklamıyor.', '', 'そのうえ = üstelik (aynı yönde ekleme); iki cümle zıt yönde.'] },
          { no: 20, q: '[20]', opts: ['その友達', 'こういう友達', 'どちらかの友達', '友達'], a: 3, why: 'Arkadaş metinde ilk kez geçiyor → gösterme sözcüğü olmadan sade 友達. Sonraki cümlede 友達がくれた傘 diye devam ediyor.', whyNot: ['その友達 = o arkadaş; daha önce bahsedilmiş bir arkadaş yok.', 'こういう友達 = böyle bir arkadaş; tarif edilen bir arkadaş tipi yok.', 'どちらかの友達 = (ikiden) birinin arkadaşı; iki kişi söz konusu değil.', ''] },
          { no: 21, q: '[21]', opts: ['かいてあったそうです', 'かいてあったのです', 'かいてあったはずです', 'かいてあったおかげです'], a: 1, why: 'Yazar kendi gözüyle gördüğünü açıklıyor: “içi bambaşkaydı — çünkü içinde resim vardı”. 〜のです önceki cümleyi açıklar/vurgular. 〜てある = (birinin yaptığı) durum: çizilmiş.', whyNot: ['〜そうです (duyum) = çizilmiş olduğunu duydum; kendisi görüyor.', '', '〜はずです = olması gerekir (tahmin); kendi gözüyle gördüğü şey için tahmin olmaz.', '〜おかげです = sayesinde; cümlede sonuç yok, yapı eksik kalır.'] },
          { no: 22, q: '[22]', opts: ['思うこともあります', '思ったらいいです', '思うことができません', '思わなくなりました'], a: 0, why: '〜こともある = bazen … olur. Güneşli günler sürünce bazen “yağmur yağsa” diye düşündüğü oluyor → şemsiye sayesinde değişim.', whyNot: ['', '思ったらいいです = düşünsen iyi olur (tavsiye); kendi duygusu için uymaz.', '思うことができません = düşünemiyorum; metnin olumlu sonucuyla çelişir.', '思わなくなりました = artık düşünmüyorum; tersine şimdi yağmur istiyor.'] },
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
        title: '(1) 山川市マラソン大会のボランティア',
        passage: [
          { jp: '第3回山川市マラソン{大会|たいかい}　大会当日に{手伝|てつだ}ってくださる方、大{募集|ぼしゅう}！', tr: '3. Yamakawa Şehri Maratonu — yarış günü yardım edecek kişiler aranıyor!' },
          { jp: '日時：4月17日（土）午前7時〜午後3時ごろ　場所：山川{市民|しみん}{運動場|うんどうじょう}　内容：当日の{準備|じゅんび}や場所{案内|あんない}など　募集人数：約100人', tr: 'Tarih: 17 Nisan (cmt) 07:00–15:00 civarı · Yer: Yamakawa Halk Spor Alanı · İş: o günün hazırlığı, yön gösterme vb. · Aranan: yaklaşık 100 kişi' },
          { jp: '{応募|おうぼ}{期間|きかん}：1月8日（金）〜2月12日（金）　お願いする{具体的|ぐたいてき}な内容は、3月{下旬|げじゅん}に{郵送|ゆうそう}でお知らせいたします。', tr: 'Başvuru dönemi: 8 Ocak (cuma) – 12 Şubat (cuma). Rica edeceğimiz işin ayrıntısı Mart sonunda posta ile bildirilecek.' },
          { jp: '応募できる方：山川市民で18{歳|さい}{以上|いじょう}の方　[[大会当日の午前7時からの{説明会|せつめいかい}に{参加|さんか}できる方]]　特に、マラソン大会を手伝った{経験|けいけん}がある方は{歓迎|かんげい}します。', tr: 'Başvurabilecekler: 18 yaş üstü Yamakawa sakinleri; yarış günü sabah 7’deki bilgilendirme toplantısına katılabilecekler. Özellikle daha önce maratona yardım etmiş olanlar memnuniyetle karşılanır.' },
          { jp: '応募方法：スポーツ{課|か}ホームページからお願いします。ホームページが見られない方は、スポーツ課{窓口|まどぐち}でも受け付けをいたします。　山川市{役所|やくしょ}スポーツ課マラソン大会{係|がかり}', tr: 'Başvuru: Spor Biriminin internet sitesinden. Siteye giremeyenler Spor Birimi gişesinden de başvurabilir. — Yamakawa Belediyesi Spor Birimi, Maraton Görevlisi' },
        ],
        items: [
          { no: 23, q: 'お知らせの内容に合っているのはどれか。', opts: ['応募は、1月8日までにスポーツ課ホームページからしなければならない', '応募した人がどんなことを手伝うかは、当日にならないとわからない', '大会当日の朝の説明会に行けない人は応募できない', 'マラソン大会を手伝ったことがある人だけが応募できる'], a: 2, why: 'Başvuru şartlarından biri “yarış günü sabah 7’deki toplantıya katılabilmek”. Katılamayan şartı sağlamaz → başvuramaz = 3.', whyNot: ['1月8日 başvurunun BAŞLANGICI; son gün 2月12日. Ayrıca gişeden de başvurulabilir.', 'Görev ayrıntısı Mart sonunda posta ile bildirilecek; yarış günü değil.', '', 'Deneyimliler sadece “özellikle hoş karşılanır” (歓迎); deneyim şart değil.'] },
        ],
      },
      {
        title: '(2) 朝日市の新しい規則',
        passage: [
          { jp: '朝日市は、市民全員が力を合わせて美しい町を作り、気持ちのいい生活が送れるように、新しい{規則|きそく}を作った。', tr: 'Asahi şehri, tüm halkın el ele verip güzel bir şehir kurması ve hoş bir hayat sürebilmesi için yeni kurallar koydu.' },
          { jp: 'その規則では、次の三つのことを{禁止|きんし}している。①ごみ{箱|ばこ}などの決められた場所{以外|いがい}にごみを{捨|す}てること、[[②歩きながらたばこを{吸|す}うこと]]、③{指定|してい}の場所以外に{自転車|じてんしゃ}をとめること、である。', tr: 'Bu kurallar şu üç şeyi yasaklıyor: ① çöp kutusu gibi belirlenmiş yerler dışına çöp atmak, ② yürürken sigara içmek, ③ belirlenmiş yerler dışına bisiklet park etmek.' },
          { jp: '守らなかった場合は、お金を{払|はら}わされることもあるそうだ。', tr: 'Uymayanlara para cezası ödetildiği de oluyormuş.' },
        ],
        items: [
          { no: 24, q: 'この規則について、正しいものはどれか。', opts: ['自分の家以外では、ごみを捨ててはならない', '道を歩きながら、たばこを吸ってはいけない', '自転車は、決められた場所以外走ってはいけない', '規則を守らない人は、全員お金を払わなければならない'], a: 1, why: 'Yasak ②: 歩きながらたばこを吸うこと → “yolda yürürken sigara içilmez” = 2.', whyNot: ['Yasak “çöp kutusu gibi belirlenmiş yerler dışına” atmak; “evin dışında hiç atılmaz” değil.', '', 'Yasak park etmek (とめる), sürmek (走る) değil.', 'お金を払わされることもある = ödetildiği DE olur (bazen); “herkes öder” değil.'] },
        ],
      },
      {
        title: '(3) 鈴木電気工業からの手紙',
        passage: [
          { jp: '10月15日　田中電気{株式会社|かぶしきがいしゃ}{営業部|えいぎょうぶ}　{青山|あおやま}{一郎|いちろう}様', tr: '15 Ekim — Tanaka Denki A.Ş. Satış Bölümü, Sayın Ichiro Aoyama' },
          { jp: '鈴木電気工業株式会社　営業第二課　山本{和男|かずお}', tr: 'Suzuki Denki Kogyo A.Ş., Satış 2. Birimi — Kazuo Yamamoto' },
          { jp: '{拝啓|はいけい}　いつもお{世話|せわ}になっております。{先日|せんじつ}はわが{社|しゃ}の新{製品|せいひん}説明会にご参加くださいまして、ありがとうございました。', tr: 'Sayın yetkili, her zamanki ilginiz için teşekkür ederiz. Geçen gün şirketimizin yeni ürün tanıtımına katıldığınız için teşekkürler.' },
          { jp: '[[その他の製品についての説明を、ということでしたので、パンフレットと説明書、{価格表|かかくひょう}をお送りいたします。]]よろしくお願いいたします。', tr: 'Diğer ürünler hakkında da bilgi istediğiniz için broşür, kullanım kılavuzu ve fiyat listesini gönderiyoruz. Saygılarımızla.' },
        ],
        items: [
          { no: 25, q: '山本さんがしたことはどれか。', opts: ['田中電気の新製品のパンフレットと説明書、価格表を送った', '鈴木電気の新製品のパンフレットと説明書、価格表を送った', '田中電気の新製品以外のパンフレットと説明書、価格表を送った', '鈴木電気の新製品以外のパンフレットと説明書、価格表を送った'], a: 3, why: 'Yamamoto Suzuki Denki’de; yeni ürünler zaten tanıtımda anlatıldı, Aoyama “diğer ürünler” (その他の製品) hakkında bilgi istedi → Suzuki’nin yeni ürünleri DIŞINDAKİ ürünlerin belgeleri = 4.', whyNot: ['Tanaka Denki alıcı firma; kendi ürünlerinin belgesini Yamamoto göndermez.', 'Yeni ürünler tanıtımda anlatıldı; istenen その他 (diğer) ürünler.', 'Ürünler Tanaka’nın değil, Yamamoto’nun şirketi Suzuki’nin.', ''] },
        ],
      },
      {
        title: '(4) クリーニング店',
        passage: [
          { jp: '先日、私は白い服をインクで{汚|よご}してしまった。[[近所のクリーニング店に持っていったら、この汚れは落とせないと{断|ことわ}られてしまった。]]', tr: 'Geçen gün beyaz kıyafetimi mürekkeple lekeledim. Yakındaki kuru temizlemeciye götürdüm, “bu leke çıkmaz” diye geri çevrildim.' },
          { jp: 'そこで、インターネットで{探|さが}すと、家からは遠いが、引き受けてくれそうな店が見つかった。服は郵送しなければならないが、{相談|そうだん}のために電話をしてみたら落とせそうだと言われたので、送ってみることにした。', tr: 'Bunun üzerine internette aradım; evden uzak ama işi kabul edecek gibi görünen bir dükkân buldum. Kıyafeti postalamak gerekiyordu ama danışmak için aradığımda çıkabilir dediler, göndermeye karar verdim.' },
          { jp: 'きれいになって戻ってきたが、{値段|ねだん}が高いので、この店に{頼|たの}むのは[今回のように{仕方|しかた}ないとき]だけにしようと思う。', tr: 'Tertemiz geri geldi ama fiyat yüksek olduğu için bu dükkâna sadece bu seferki gibi başka çare olmadığında başvuracağım.' },
        ],
        items: [
          { no: 26, q: '今回のように仕方ないときとあるが、どのようなときか。', opts: ['近所の店に行く時間がないとき', '近所の店に断られたとき', '白い服を汚したとき', 'あまりお金がないとき'], a: 1, why: '仕方ない = başka çare yok. Bu sefer çaresiz kalmasının sebebi yakındaki dükkânın “çıkmaz” diye reddetmesi → 2.', whyNot: ['Zaman yokluğundan söz edilmiyor; dükkâna gitti.', '', 'Lekelemek sadece başlangıç; çaresizlik, yakındaki dükkânın reddiyle oldu.', 'Tersine: pahalı olduğu için sadece mecbur kalınca kullanacak; parasızlık bir sebep değil.'] },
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
        title: '(1) 母とスポーツクラブ',
        passage: [
          { jp: 'スポーツクラブは運動するために行くところだ。しかし、私の母にとっては、それ{以上|いじょう}の場所であった。', tr: 'Spor kulübü egzersiz yapmak için gidilen yerdir. Ama annem için ondan daha fazlasıydı.' },
          { jp: '85歳になる母は、今、スポーツクラブに{通|かよ}っている。実は、[[母は半年前に{転|ころ}んで{腕|うで}を{骨折|こっせつ}し、それ{以来|いらい}すっかり{元気|げんき}をなくしてしまっていた]]。', tr: '85 yaşındaki annem şimdi spor kulübüne gidiyor. Aslında altı ay önce düşüp kolunu kırmış ve o zamandan beri bütün enerjisini kaybetmişti.' },
          { jp: '{食欲|しょくよく}が落ち、{体重|たいじゅう}も{減|へ}った。骨折は3週間で{治|なお}ったが、腕を動かす{訓練|くんれん}のための病院へはあまり行きたがらなかった。', tr: 'İştahı azaldı, kilosu da düştü. Kırık üç haftada iyileşti ama kolunu hareket ettirme egzersizleri için hastaneye pek gitmek istemiyordu.' },
          { jp: 'ところが、そんな母がある日、友達に{誘|さそ}われて近くのスポーツクラブに通い始めた。すると、たった1か月で全く違う人のように元気になったのだ。', tr: 'Ama öyle bir annem bir gün arkadaşının daveti üzerine yakındaki spor kulübüne gitmeye başladı. Sonra sadece bir ayda bambaşka biri gibi canlandı.' },
          { jp: '病院でもスポーツクラブでも、{無理|むり}をせずにできるトレーニングを一人一人に考えてくれる。[[しかし、元気な若い人たちと同じ場所で運動したり、同じくらいの年の{仲間|なかま}と一緒に{頑張|がんば}ったりすることは、スポーツクラブだからできたのである。]]', tr: 'Hastanede de spor kulübünde de herkese zorlanmadan yapabileceği antrenman düşünülüyor. Ama enerjik gençlerle aynı yerde egzersiz yapmak ve yaşıt arkadaşlarla birlikte çabalamak ancak spor kulübünde mümkündü.' },
          { jp: '[[そして、それが母の生きる力を引き出してくれたのだろう。]]', tr: 'Ve sanırım annemin yaşama gücünü ortaya çıkaran da buydu.' },
          { jp: 'スポーツクラブは運動するだけの場所ではない。それ以上の{価値|かち}があるのだ。私は、今、母の通うスポーツクラブに心から{感謝|かんしゃ}している。', tr: 'Spor kulübü sadece egzersiz yeri değil; ondan fazla değeri var. Şimdi annemin gittiği spor kulübüne yürekten minnettarım.' },
        ],
        items: [
          { no: 27, q: '母が元気をなくした原因は何か。', opts: ['食欲が落ちたから', '体重が減ったから', '腕を骨折したから', 'けがが治らないから'], a: 2, why: '腕を骨折し、それ以来すっかり元気をなくして → sebep kolun kırılması = 3. それ以来 = o olaydan beri.', whyNot: ['İştahsızlık enerjisizliğin SONUCU, sebebi değil.', 'Kilo kaybı da sonuç.', '', 'Kırık 3 haftada iyileşti (治った).'] },
          { no: 28, q: '母が病院ではなく、スポーツクラブで元気になれたのはなぜか。', opts: ['無理をせずにできるトレーニングを自分用に作ってもらったから', '若い人たちがいるところで運動したり、仲間と頑張ったりできたから', 'たった1か月で効果が出るようなトレーニングを考えてもらったから', '元気な人と仲間になったり、若い人たちと同じ運動をしたりしたから'], a: 1, why: 'Fark: “gençlerle aynı yerde egzersiz + yaşıt arkadaşlarla çabalamak スポーツクラブだからできた” → 2.', whyNot: ['Kişiye özel antrenman hastanede de vardı (病院でもスポーツクラブでも); fark bu değil.', '', '“1 ayda etki eden antrenman” metinde yok; 1 ay sadece sonucun süresi.', 'Gençlerle “aynı YERDE” egzersiz; “aynı egzersiz” değil, ve arkadaşlar “enerjik kişiler” değil yaşıtlar.'] },
          { no: 29, q: 'この文章を書いた人は、スポーツクラブにはどんな特別な価値があると考えているか。', opts: ['自分は生きる価値のある人間だと気づかせてくれる', '運動不足にならないようにしてくれる', 'けがを早く治す方法を考えてくれる', '生きる力を引き出してくれる'], a: 3, why: 'それが母の生きる力を引き出してくれた + それ以上の価値がある → “yaşama gücünü ortaya çıkarır” = 4.', whyNot: ['“Yaşamaya değer biri olduğunu fark ettirmek” metinde yok; 価値 kelimesiyle oynayan tuzak.', 'Egzersiz eksikliğini önlemek “sadece egzersiz yeri” işlevi; yazar bundan FAZLASINI söylüyor.', 'Sakatlık zaten iyileşmişti; tedavi yöntemi söz konusu değil.', ''] },
        ],
      },
      {
        title: '(2) 部屋が片付けられない人',
        passage: [
          { jp: '「部屋が{片付|かたづ}けられない」と{悩|なや}む人から{相談|そうだん}を受けることがある。詳しく話を聞いてみると、{整理|せいり}が下手なのではなく、買い物のしかたに{原因|げんいん}があることが多い。', tr: '“Odamı toplayamıyorum” diye dertlenen insanlardan danışma alıyorum. Ayrıntılı dinleyince sebep çoğu zaman düzensizlik değil, alışveriş biçimi oluyor.' },
          { jp: '[[「セール」や「{割引|わりびき}」の{看板|かんばん}を見つけると、喜んで、つい店に入ってしまう。そして、安くなっているのを見ると、それが必要かどうか深く考えず、]][①{財布|さいふ}を開く]。その結果、部屋に物があふれるのだ。', tr: '“İndirim” tabelası görünce sevinip farkında olmadan dükkâna giriyorlar. Ucuzladığını görünce gerekli mi diye derin düşünmeden cüzdanı açıyorlar. Sonuçta oda eşyayla taşıyor.' },
          { jp: 'このような人には、次のように[②アドバイスをしている]。[[買う前に、まず、必要かどうかを考える。必要だと思ったら、次に、同じような物を持っていないかどうかを考える。持っていなければ、最後に、それをしまう場所があるかどうかを考える。]]場所がなければ、あきらめる。そこまで考えて、必要だったら、買えばいい。', tr: 'Böylelerine şöyle tavsiye veriyorum: Almadan önce önce gerekli mi diye düşün. Gerekliyse, sonra benzerine sahip olup olmadığını düşün. Yoksa, son olarak onu koyacak yer var mı diye düşün. Yer yoksa vazgeç. Bunca düşündükten sonra gerekliyse al.' },
          { jp: '安いからといって、必要のない物やしまう場所のない物を次々と買えば、部屋が片付かないのは{当然|とうぜん}だ。', tr: 'Ucuz diye gereksiz ya da koyacak yeri olmayan şeyleri peş peşe alırsan, odanın toplanmaması doğaldır.' },
          { jp: 'もうすぐ、あちこちのデパートでセールが始まるが、（　）。', tr: 'Yakında her yerdeki büyük mağazalarda indirim başlıyor ama (　).' },
        ],
        items: [
          { no: 30, q: '①財布を開くとあるが、どうしてですか。', opts: ['まだ部屋に物を入れる場所があるから', '何も買わずに店を出るのは悪いと思うから', '安い値段がうれしくて買いたくなるから', '自分にきっと必要な物に違いないと思うから'], a: 2, why: 'İndirim tabelasına sevinip giriyor, ucuzladığını görünce düşünmeden cüzdanı açıyor → ucuz fiyata sevindiği için = 3.', whyNot: ['Tersine: yer olup olmadığını düşünmüyor; odası taşıyor.', 'Mahcubiyetten satın almaktan söz edilmiyor.', '', 'Gerekli mi diye hiç düşünmüyor (深く考えず); “kesin gerekli” sanmıyor.'] },
          { no: 31, q: '買い物についての②アドバイスの内容に合っているものは、どれか。', opts: ['しまえる場所があったら、同じような物を持っていても、買えばいい', '必要な物だと思ったら、いろいろなことを考えずに、すぐ買えばいい', '必要かどうか、同じような物がないか、しまう場所があるかを、よく考える', '似た物を持っていないか、しまう場所があるか、本当に安いかを、よく考える'], a: 2, why: 'Tavsiyenin üç adımı: gerekli mi → benzeri var mı → koyacak yer var mı = 3.', whyNot: ['Benzeri varsa almamalı; yer olması tek başına yetmez.', 'Gerekli olsa bile diğer iki adımı düşünmek gerek.', '', '“Gerçekten ucuz mu” adımı yok; ilk adım “gerekli mi” eksik.'] },
          { no: 32, q: '（　）に入れるのに、最もよいものはどれか。', opts: ['部屋の整理が下手な人も、買い物を楽しもう', '買い物が好きな人は、値段をよく見て買おう', '安い物を買いたい人は、急いで店に行こう', '部屋の整理に悩んでいる人は、気をつけよう'], a: 3, why: 'Metnin ana fikri: oda toplayamayanların sorunu indirimde düşünmeden almak. İndirim yaklaşıyor → “odası dağınık olanlar dikkat etsin” = 4.', whyNot: ['“İndirimin keyfini çıkarın” metnin uyarısıyla çelişir.', 'Fiyata bakmak tam da tuzak; yazar gerekliliğe bakmayı söylüyor.', '“Ucuz için acele edin” metnin tam tersi.', ''] },
        ],
      },
    ],
  },
  {
    id: 'r6',
    part: '読解',
    title: '問題6 · 内容理解（長文）',
    how: 'Uzun bir metin (burada bir mektup), 4 soru. Her soru metnin bir bölümünde cevaplanır. Zaman çizgisine dikkat: “10 yıl”, “4 yıl” gibi sayılar karışıyor — kim, ne zaman, ne yaptı, kâğıda yaz.',
    groups: [
      {
        title: '大山先生への手紙',
        passage: [
          { jp: '大山先生', tr: 'Sayın Ōyama Hocam,' },
          { jp: '{暑|あつ}かった夏が過ぎ、{涼|すず}しい風が吹き始めました。大山先生、いかがお過ごしでしょうか。', tr: 'Sıcak yaz geçti, serin rüzgârlar esmeye başladı. Hocam, nasılsınız?' },
          { jp: '[[先生と最後にお会いしたのは、{卒業|そつぎょう}後10年を{記念|きねん}して集まったクラス会の席でした。]]あの時はなつかしい仲間たちと先生を{囲|かこ}んで、学生時代の思い出話をしましたね。', tr: 'Sizi en son mezuniyetin 10. yılı anısına toplandığımız sınıf buluşmasında görmüştüm. O zaman eski arkadaşlarla sizin etrafınızda öğrencilik anılarımızı konuşmuştuk.' },
          { jp: 'みんな家族ができ、それぞれ仕事でもがんばっているようでしたが、{中身|なかみ}は昔とちっとも変わっていないと感じました。[[あれからもう4年も{経|た}ってしまいました。]]', tr: 'Herkes aile kurmuş, işinde de çabalıyor gibiydi ama özünde eskisinden hiç değişmemiş olduğunu hissettim. O günden bu yana tam 4 yıl geçti.' },
          { jp: '先日京都に{参|まい}りましたときに、高校の先生をしている川上君、マツダ銀行の木下君と会い、先生のご様子をうかがいました。', tr: 'Geçenlerde Kyoto’ya gittiğimde lise öğretmeni Kawakami ve Matsuda Bankası’ndaki Kinoshita ile görüştüm ve sizin hâlinizi sordum.' },
          { jp: '[[もう大学をおやめになったと聞いて驚きました。しかし、{相変|あいか}わらずお元気で、{奥様|おくさま}との自由でゆっくりした生活を楽しんでいらっしゃるそうで、]]安心いたしました。', tr: 'Üniversiteden ayrıldığınızı duyunca şaşırdım. Ama her zamanki gibi sağlıklıymışsınız ve eşinizle özgür, sakin bir hayatın tadını çıkarıyormuşsunuz; içim rahatladı.' },
          { jp: '私は前と同じ会社で働いており、{出張|しゅっちょう}で国内外へ行くことの多い生活です。先生もご{存知|ぞんじ}のとおり、昔から体は{丈夫|じょうぶ}ですから、仕事が大変だと思ったことはありません。家族も皆、元気に過ごしております。', tr: 'Ben eskisi gibi aynı şirkette çalışıyorum; iş gezileriyle yurt içi ve yurt dışına sık gidiyorum. Bildiğiniz gibi eskiden beri sağlamımdır, işi hiç ağır bulmadım. Ailem de sağlıklı.' },
          { jp: '[[京都で二人と会った時の写真をお送りいたします。]]二人とも以前より{太|ふと}っていたのでそれを笑ったら、「お前も{腹|はら}が出てきたじゃないか」と言われました。みんないつまでも若くはないということですね。', tr: 'Kyoto’da ikisiyle buluştuğumuzdaki fotoğrafı gönderiyorum. İkisi de eskisinden kilolu olduğu için güldüm; “Senin de göbeğin çıkmış!” dediler. Demek ki kimse sonsuza dek genç kalmıyor.' },
          { jp: 'これからは時々先生にもお目にかかって、みんなでなつかしい思い出話がしたいと話し合いました。近いうちにまたご{連絡|れんらく}を申し上げます。', tr: 'Bundan sonra arada sizinle de görüşüp hep birlikte anılarımızı konuşmak istediğimizi konuştuk. Yakında yine haber vereceğim.' },
          { jp: 'では、本日はこれで失礼いたします。どうぞお体を大切に。　9月10日　小川{進|すすむ}', tr: 'Bugünlük bu kadar. Lütfen sağlığınıza dikkat edin. — 10 Eylül, Susumu Ogawa' },
        ],
        items: [
          { no: 33, q: 'この手紙を書いた小川さんはどんな人か。', opts: ['川上君、木下君と同じ会社で働いている人', '出張の時に京都で大山先生と会った人', '大山先生と同じ大学で教えていた人', '大学の時、大山先生に教えてもらった人'], a: 3, why: 'Ogawa “mezuniyetten 10 yıl sonra sınıf buluşmasında hocayla” görüşmüş; öğrencilik anıları; hoca üniversiteden ayrılmış → Ogawa onun eski üniversite öğrencisi = 4.', whyNot: ['Kawakami lise öğretmeni, Kinoshita bankacı; aynı şirkette değiller.', 'Kyoto’da hocayla değil, iki arkadaşla görüştü.', 'Ogawa bir şirkette çalışıyor; öğretim üyesi değil.', ''] },
          { no: 34, q: '小川さんが大山先生と最後に会ったのはいつか。', opts: ['4年前', '6年前', '10年前', '14年前'], a: 0, why: 'Son görüşme = 10. yıl buluşması; “o günden bu yana 4 yıl geçti” → 4 yıl önce = 1. 10 mezuniyetten sonraki süre, tuzak.', whyNot: ['', '6 = 10 − 4; metinde böyle bir hesap yok.', '10 yıl, buluşmanın mezuniyetten kaç yıl sonra olduğu; bugünden değil.', '14 yıl mezuniyetten bugüne geçen süre; son görüşme değil.'] },
          { no: 35, q: '大山先生は今、どうしているか。', opts: ['相変わらず京都の大学で教えている', '出張で国内外へ行くような生活をしている', '仕事をやめて奥さんと生活を楽しんでいる', '体を壊して自宅でゆっくりと過ごしている'], a: 2, why: 'もう大学をおやめになった + 奥様との自由でゆっくりした生活を楽しんでいらっしゃる → 3.', whyNot: ['Üniversiteden ayrıldı; artık öğretmiyor.', 'İş gezisi hayatı Ogawa’nın kendisi.', '', 'Tersine: 相変わらずお元気 = her zamanki gibi sağlıklı.'] },
          { no: 36, q: '小川さんが手紙といっしょに送った写真には、小川さんのほかにだれが写っているか。', opts: ['小川さんの家族', '川上君と木下君', '大山先生と奥さん', 'クラス会に集まった人たち'], a: 1, why: '“Kyoto’da ikisiyle (二人) buluştuğumuzdaki fotoğraf”; iki kişi = Kawakami ve Kinoshita → 2.', whyNot: ['Aile fotoğrafından söz edilmiyor.', '', 'Hocayla Kyoto’da görüşmedi; sadece hâlini sordu.', 'Sınıf buluşması 4 yıl önceydi; gönderilen Kyoto fotoğrafı.'] },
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
        title: 'あおい市 · 市立図書館のご利用案内',
        passage: [
          { jp: 'A　あおい市　市立{図書館|としょかん}のご{利用|りよう}{案内|あんない}', tr: 'A — Aoi Şehri belediye kütüphaneleri kullanım rehberi' },
          { jp: '各図書館の{開館|かいかん}時間・{休館日|きゅうかんび}：[[{深川町|ふかがわちょう}図書館 9時〜18時 毎週月曜]]／{南田町|みなみだちょう}図書館 9時〜20時 毎週火曜／[[{大山町|おおやまちょう}図書館 9時〜18時 毎週月曜]]', tr: 'Açılış saatleri / kapalı günler: Fukagawa-chō 9–18, her pazartesi kapalı · Minamida-chō 9–20, her salı kapalı · Ōyama-chō 9–18, her pazartesi kapalı' },
          { jp: '借り方・返し方　本・{雑誌|ざっし}：借りる→三つの図書館から合計10冊、2週間まで借りることができます。返す→三つの図書館のどちらでも返すことができます。開館中：{窓口|まどぐち}にお返しください。[[{閉館|へいかん}中：入口にあるブックポストに入れてください。]]', tr: 'Kitap/dergi: üç kütüphaneden toplam 10 adet, 2 haftaya kadar ödünç alınır. İade: üçünden herhangi birine. Açıkken gişeye; kapalıyken girişteki kitap iade kutusuna.' },
          { jp: 'CD・DVD：借りる→三つの図書館から合計5枚、1週間まで借りることができます。返す→開館中に、お借りになった図書館の窓口にお返しください。', tr: 'CD/DVD: toplam 5 adet, 1 haftaya kadar. İade: açıkken, alındığı kütüphanenin gişesine.' },
          { jp: 'B　あおい市　市立図書館（{読書会|どくしょかい}のお知らせ）', tr: 'B — Aoi Şehri belediye kütüphaneleri (okuma kulübü duyurusu)' },
          { jp: '★大山町図書館★　[[4月12日（土）10：00〜11：00]]／大山町図書館ロビー　今月のテーマは「大人も楽しめる{絵本|えほん}」です。[[{親子|おやこ}での参加も可能です。]]昔から人気のある絵本、最近人気のある絵本、世界中で読まれている絵本など、様々な絵本を読んでみましょう。', tr: '★ Ōyama-chō ★ 12 Nisan (cmt) 10:00–11:00, lobi. Bu ayın teması “yetişkinlerin de sevebileceği resimli kitaplar”. Ebeveyn-çocuk birlikte katılabilir. Eskiden beri sevilen, son dönemde popüler, dünyada okunan çeşitli resimli kitapları okuyalım.' },
          { jp: '★南田町図書館★　4月19日（14：00〜15：00）／南田町図書館2階{会議室|かいぎしつ}　今月のテキストは、小林ゆり「てぶくろ」です。本が好きな方、図書館で語り合ってみませんか。[[大学生から参加できます。]]主に{感想|かんそう}を話し合いますので、テキストを読んでからご参加ください。', tr: '★ Minamida-chō ★ 19 Nisan 14:00–15:00, 2. kat toplantı odası. Bu ayın metni: Yuri Kobayashi “Eldiven”. Kitap seven herkes, kütüphanede sohbet edelim. Üniversite öğrencisinden itibaren katılım. Çoğunlukla izlenim konuşulacağı için metni okuyup gelin.' },
          { jp: '＜ご参加方法＞[[参加{希望|きぼう}日の三日前までに、]]それぞれの図書館の窓口か、お電話で申し込んでください。南田町図書館 電話：056-123-4567　大山町図書館 電話：056-123-4578', tr: '<Katılım> Katılmak istediğiniz günden üç gün öncesine kadar ilgili kütüphanenin gişesinden ya da telefonla başvurun.' },
        ],
        items: [
          { no: 37, q: 'コウさんは火曜日の19時ごろ、深川町図書館に本を返しに行こうと思っている。コウさんはどうしなければならないか。', opts: ['窓口に返す', 'ブックポストに返す', '窓口かブックポストに返す', '返せないので、違う日に行く'], a: 1, why: 'Fukagawa 18:00’de kapanıyor → 19:00’da kapalı. Kitap kapalıyken girişteki iade kutusuna → 2. (Salı Fukagawa’nın kapalı günü değil; zaten kapalıyken de kutuya atılabilir.)', whyNot: ['Gişe sadece açık saatlerde (9–18); 19:00’da kapalı.', '', 'Kapalıyken gişe seçeneği yok; sadece kutu.', 'Kitaplar kapalıyken de kutuya iade edilebilir; başka güne gerek yok.'] },
          { no: 38, q: 'ビルさんは小学生の息子と一緒に参加できる読書会に行きたいと思っている。電話で申し込みをする場合、どうしなければならないか。', opts: ['4月9日までの月曜以外の日に、大山町図書館に電話をする', '4月9日までの火曜以外の日に、大山町図書館に電話をする', '4月12日までの月曜以外の日に、大山町図書館に電話をする', '4月16日までの火曜以外の日に、南田町図書館に電話をする'], a: 0, why: 'İlkokullu oğulla → ebeveyn-çocuk katılımı olan Ōyama (Minamida üniversiteliden itibaren). 12 Nisan’dan 3 gün önce = 9 Nisan’a kadar. Ōyama pazartesi kapalı → pazartesi dışında ara = 1.', whyNot: ['', 'Ōyama’nın kapalı günü pazartesi; salı Minamida’nınki.', '12 Nisan etkinlik günü; başvuru 3 gün önceye (9 Nisan) kadar.', 'Minamida’ya çocuk katılamaz (大学生から).'] },
        ],
      },
    ],
  },
]
