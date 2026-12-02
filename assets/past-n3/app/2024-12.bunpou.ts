import type { ExamSection } from '@/pages/past-n3/types'

/**
 * JLPT N3, Aralık 2024 — 言語知識（文法）・読解.
 * Kaynak kâğıtta bazı metinlerin başı eksik basılmış (問題3’ün ilk cümlesi, 問題5(2) ve 問題6’nın girişi);
 * metinler kâğıtta olduğu kadarıyla verildi. Cevap anahtarı 18’de kâğıtla çelişiyor; cevap sıralamadan çıkarıldı.
 */
export const BUNPOU: ExamSection[] = [
  {
    id: 'b1',
    part: '文法',
    title: '問題1 · 文法形式の判断',
    how: 'Boşluğa uyan dilbilgisi kalıbını seç. Önce boşluğun önündeki kelimenin biçimine bak (isim mi, fiilin hangi hâli?), sonra cümlenin genel anlamına: sebep mi, zaman mı, karşıtlık mı? Kalıbı biliyorsan şıklara bakmadan önce kendin tahmin et.',
    groups: [
      {
        items: [
          { no: 1, q: '私は、自分の作ったパンをたくさんの人（　）食べてほしいと思って、パン{屋|や}を始めた。', opts: ['は', 'に', 'まで', 'なら'], a: 1, why: 'Kalıp: (kişi)に〜てほしい = birinin ~ yapmasını istemek. Yapan kişi に ile işaretlenir: たくさんの人に食べてほしい = birçok kişinin yemesini istiyorum.', whyNot: ['は konu işaretler; 〜てほしい’de eylemi yapacak kişi は ile değil に ile gelir.', '', 'まで = ~e kadar (sınır); “insanlara kadar yesin” anlamsız.', 'なら = ~ ise (koşul); istek cümlesinde kişiyi işaretlemez.'] },
          { no: 2, q: '（{研究室|けんきゅうしつ}で）学生「先生、今、よろしいですか。{来週|らいしゅう}の{発表|はっぴょう}（　）、ちょっとご{相談|そうだん}したいのですが。」先生「ええ、いいですよ。」', opts: ['にとって', 'によると', 'のことで', 'のほか'], a: 2, why: '〜のことで = ~ konusunda, ~ ile ilgili olarak (danışmak, konuşmak fiilleriyle). 発表のことで相談したい = sunum hakkında danışmak istiyorum.', whyNot: ['にとって = ~ için, ~ açısından (değerlendirme: 私にとって大切); konu bildirmez.', 'によると = ~e göre (bilgi kaynağı: ニュースによると); danışma konusu değil.', '', 'のほか = ~den başka; “sunumdan başka danışmak” cümleyi bozar.'] },
          { no: 3, q: 'いつもは{宿題|しゅくだい}に2時間{以上|いじょう}かかるが、今日は1時間（　）終わりそうだ。', opts: ['ごろに', 'ごろで', 'ぐらいに', 'ぐらいで'], a: 3, why: 'Süre + で = o süre içinde (bitmek): 1時間ぐらいで終わる = 1 saat kadarda biter. ぐらい süre/miktar için yaklaşık.', whyNot: ['ごろ saat noktası içindir (3時ごろ); süreyle (1時間) kullanılmaz.', 'ごろ yine saat noktası; ごろで olmaz.', 'ぐらいに: に bir zaman noktası gösterir; süre bitişinde で gerekir.', ''] },
          { no: 4, q: '{息子|むすこ}「ねえ、お母さん、おなかすいた。」母「えっ、（　）ご飯食べたばかりなのに、もうおなかすいたの？」', opts: ['そろそろ', 'だんだん', 'さっき', 'ずっと'], a: 2, why: 'さっき = az önce. 〜たばかり ile uyumlu: az önce yemek yedin, şimdiden mi acıktın?', whyNot: ['そろそろ = birazdan, artık (yaklaşan an); geçmiş olayla kullanılmaz.', 'だんだん = gitgide (yavaş değişim).', '', 'ずっと = hep, sürekli; “yemeği yeni yedin” ile çelişir.'] },
          { no: 5, q: '{大事|だいじ}なレシートをズボンのポケットに（　）{洗濯|せんたく}してしまった。', opts: ['入れたまま', '入ったまま', '入れている間', '入っている間'], a: 0, why: '〜たまま = ~ hâliyle, değiştirmeden. Fişi cebe koyduğum hâliyle yıkadım. 入れる (ben koydum: geçişli) + を ile uyumlu: レシートを入れたまま.', whyNot: ['', '入る geçişsizdir: レシートが入ったまま olurdu; cümlede を var.', '〜ている間 = ~ sürerken; “koyuyorken yıkadım” anlamsız.', '〜ている間 + yine を/が uyumsuz; “içindeyken” süresi değil sonuç durumu anlatılıyor.'] },
          { no: 6, q: '（駅の近くで）A「{急|いそ}げば、9時の電車に{間|ま}に{合|あ}うかもしれないよ。走ろうか。」B「いや、（　）もう間に合わないと思うよ。次の電車にしよう。」', opts: ['走ってて', '走ったって', '走らなきゃ', '走っちゃって'], a: 1, why: '〜たって = 〜ても (konuşma dili): koşsak bile artık yetişemeyiz.', whyNot: ['走ってて = koşuyor olup (〜ていて); “bile” anlamı yok.', '', '走らなきゃ = koşmak lazım (〜なければ); B koşmayı reddediyor.', '走っちゃって = koşuverip (〜てしまって); anlam tutmaz.'] },
          { no: 7, q: '私はよくインターネットで買い物をするが、{洋服|ようふく}は買わない。{実際|じっさい}に（　）買いたいからだ。', opts: ['着てみないと', '着ておかないと', '着てみてから', '着ておいてか'], a: 2, why: '〜てみてから = deneyip ondan sonra. Gerçekten üstümde deneyip sonra almak istiyorum, o yüzden internetten almıyorum.', whyNot: ['着てみないと = denemezsem (…olmaz); arkasından 買いたい gelmez.', '着ておく = önceden giyip hazır tutmak; deneme anlamı yok.', '', 'Yarım/bozuk ifade; 〜ておいてから bile “deneme” anlamı vermez.'] },
          { no: 8, q: '（{林|はやし}さんの家で）山下「おいしそうなお料理ですね。」林「どうぞたくさん（　）ください。」山下「ありがとうございます。いただきます。」', opts: ['なさって', 'おっしゃって', 'めしあがって', 'いらっしゃって'], a: 2, why: '召し上がる = 食べる’nın saygı (尊敬語) biçimi. どうぞ召し上がってください = buyurun, yiyin.', whyNot: ['なさる = する’nın saygı biçimi.', 'おっしゃる = 言う’nun saygı biçimi.', '', 'いらっしゃる = 行く/来る/いる’nın saygı biçimi.'] },
          { no: 9, q: 'A「最近、寒くなって（　）ね。」B「ええ。今日は{特|とく}に{冷|ひ}えますね。」', opts: ['いました', 'ありました', 'いきました', 'きました'], a: 3, why: '〜てくる = (şimdiye doğru) değişip gelmek: 寒くなってきました = havalar soğumaya başladı.', whyNot: ['〜ていました = geçmişteki durum; değişimin şimdiye ulaştığını söylemez.', '〜てありました = birinin bilerek yapıp bıraktığı durum; hava için değil.', '〜ていきました = şimdiden ileriye doğru değişim; “son zamanlarda” ile değil.', ''] },
          { no: 10, q: '（大学で）A「日曜日の{留学生交流会|りゅうがくせいこうりゅうかい}、どうだった？」B「楽しかったよ。初めてだったからちょっと{緊張|きんちょう}したけど、新しい友達もできたし、（　）。」', opts: ['行ってよかったよ', '行こうかと思うよ', '行きたかったなあ', '行けたらいいなあ'], a: 0, why: 'Gidip eğlenmiş, arkadaş edinmiş → 行ってよかった = gittiğim iyi oldu. (Kâğıtta boşluk işareti basılmamış; yeri cümlenin sonu.)', whyNot: ['', 'Gelecek niyeti; oysa etkinlik geçti, B zaten gitti.', 'Gidemediğine hayıflanma; B gitmiş.', 'Henüz gitmemiş birinin dileği.'] },
          { no: 11, q: '（大学の{事務所|じむしょ}で）学生「すみません。ペンを（　）。」事務所の人「あ、はい。これを使ってください。」', opts: ['お{貸|か}しできますか', 'お貸しいたしますか', '貸したらいかがですか', '貸していただけませんか'], a: 3, why: '〜ていただけませんか = kibar rica: ödünç verir misiniz? Öğrenci kalem istiyor.', whyNot: ['お貸しする = (ben) ödünç veririm (謙譲語); öğrenci vermiyor, istiyor.', 'お貸しいたします da kendi eylemini alçaltır; “vereyim mi?” gibi tuhaf.', '〜たらいかがですか = ~sanıza (öneri); karşıya kalem vermesini önerir gibi olur.', ''] },
          { no: 12, q: '（家で）{娘|むすめ}「ちょっと{駅前|えきまえ}の本屋に行ってくるね。」父「雨が{降|ふ}っているし、車で（　）？」娘「いいの？ありがとう。」', opts: ['{送|おく}ってこない', '送ってこようか', '送ってあげない', '送ってあげようか'], a: 1, why: '〜ようか = ~eyim mi? (teklif). 送ってこようか = (seni) bırakıp geleyim mi? Kızın “いいの？ありがとう” cevabı teklife uyar.', whyNot: ['送ってこない = bırakıp gelmez misin? → kızdan istiyor gibi; teklif değil.', '', '送ってあげない = bırakmam / bırakmaz mısın; teklif değil.', 'Teklif biçiminde ama baba kendi kızına 〜てあげよう demek “lütfediyorum” tonu taşır; anahtar ve doğal kullanım 2.'] },
          { no: 13, q: '（会社で）{南|みなみ}「{中山|なかやま}さん、今、ちょっといいですか。」中山「あ、これからABC{銀行|ぎんこう}に（　）。{戻|もど}ってきてからでもいいですか。」', opts: ['行くところだからです', '行くところなんです', '行っているところだからです', '行っているところなんです'], a: 1, why: 'Sözlük hâli + ところ = tam ~mak üzereyim. 〜んです durumu açıklar: şimdi bankaya gitmek üzereyim, dönünce olur mu?', whyNot: ['からです soruya sebep cevabı verir (“neden?” sorulmadı); burada açıklama 〜んです ile yapılır.', '', '〜ているところ = şu an ~yor (yoldayım); hâlâ ofiste konuşuyor, ayrıca からです uyumsuz.', '〜ているところ = şu an gitmekte; ama henüz çıkmadı (これから).'] },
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
          { no: 14, q: '{山川|やまかわ}大学では、＿＿ ＿＿ ★ ＿＿ {新入生|しんにゅうせい}にアンケート{調査|ちょうさ}を行っている。', opts: ['大学生活', '持っている', 'に{対|たい}して', 'イメージ'], a: 1, why: 'Sıra: [大学生活][に対して][持っている][イメージ](について) — yeni öğrencilerin üniversite hayatına dair taşıdığı izlenim. 〜に対して持っているイメージ = ~e karşı sahip olunan imaj. ★ 3. boşluk = 持っている.', whyNot: ['大学生活 1. boşlukta; に対して ondan sonra gelmeli.', '', 'に対して 2. boşlukta (大学生活に対して).', 'イメージ 4. boşlukta; 持っている onu niteler.'] },
          { no: 15, q: '来週の{夫|おっと}の{誕生日|たんじょうび}には、＿＿ ＿＿ ★ ＿＿ つもりだ。', opts: ['{最近|さいきん}', 'プレゼントする', 'かばんを', '{欲|ほ}しがっている'], a: 2, why: 'Sıra: [最近][欲しがっている][かばんを][プレゼントする]つもりだ — son zamanlarda istediği çantayı hediye edeceğim. ★ 3. boşluk = かばんを.', whyNot: ['最近 1. boşluk: 欲しがっている’yı niteler.', 'プレゼントする つもりだ’nın hemen önünde (4.).', '', '欲しがっている かばん’ı niteler, 2. boşluk.'] },
          { no: 16, q: '私は、{健康|けんこう}の＿＿ ＿＿ ★ ＿＿。', opts: ['している', 'ために', '毎日8時間以上{寝|ね}る', 'ように'], a: 3, why: 'Sıra: 健康の[ために][毎日8時間以上寝る][ように][している] — sağlığım için her gün 8 saatten fazla uyumaya özen gösteriyorum. 〜ようにしている = alışkanlık olarak ~meye çalışıyorum. ★ 3. = ように.', whyNot: ['している cümlenin sonu (4.).', 'ために 健康の’dan hemen sonra (1.).', '寝る ように’un önünde (2.).', ''] },
          { no: 17, q: '{部長|ぶちょう}が＿＿ ＿＿ ★ ＿＿ クッキーがとてもおいしいので、私も{東京|とうきょう}に行くことがあったら、買おうと思う。', opts: ['たびに', 'ために', 'ように', 'お{土産|みやげ}の'], a: 0, why: 'Kastedilen cümle: 部長が東京に行くたびに買ってくるお土産のクッキー — müdürün Tokyo’ya her gidişinde getirdiği hediyelik kurabiye. 〜たびに = her ~ dığında. Kâğıtta şıklar bozuk basılmış (ために / ように büyük ihtimalle “東京に行く” ve “買ってくる” parçalarının yerine); cevap anahtarı たびに.', whyNot: ['', 'ために (amaç/sebep) bu cümlede bir yere oturmuyor; muhtemelen baskı hatası.', 'ように da cümleye oturmuyor; muhtemelen baskı hatası.', 'お土産の クッキー’nin hemen önünde (4.); ★ değil.'] },
          { no: 18, q: '私はこの{図書館|としょかん}が好きだ。広くて本の数が多い＿＿ ＿＿ ★ ＿＿ いい。', opts: ['{景色|けしき}を楽しみながら', '大きな{窓|まど}から海が見えて', 'だけでなく', '{読書|どくしょ}ができるのも'], a: 0, why: 'Sıra: 多い[だけでなく][大きな窓から海が見えて][景色を楽しみながら][読書ができるのも]いい — sadece geniş değil, pencereden deniz görünüyor ve manzaranın tadını çıkarırken kitap okuyabilmek de güzel. ★ 3. = 景色を楽しみながら. (Cevap anahtarı 2 diyor; sıralamaya göre ★ 1. şık.)', whyNot: ['', '海が見えて 2. boşlukta; manzara (景色) ondan sonra gelir.', 'だけでなく 多い’ya bağlanır, 1. boşluk.', '〜のも いい’ya bağlanır, 4. boşluk.'] },
        ],
      },
    ],
  },
  {
    id: 'b3',
    part: '文法',
    title: '問題3 · 文章の文法',
    how: 'Bir metindeki boşlukları doldur. Cevap tek cümlede değil, metnin akışındadır: boşluktan önceki ve sonraki cümleyi oku. Bağlaçlarda (でも, それで, また) önceki cümle ile ilişkiye bak: ekleme mi, karşıtlık mı?',
    groups: [
      {
        title: '夏休みの思い出',
        passage: [
          { jp: '以下は、{留学生|りゅうがくせい}の{作文|さくぶん}である。', tr: 'Aşağıdaki, yabancı bir öğrencinin kompozisyonudur.' },
          { jp: '（kâğıtta metnin ilk cümlesi basılmamış: yazar yaz tatilinde bir Japon arkadaşının evinde kalmış; arkadaşı onu evine davet etmiş → [19]）', tr: '(Kaynakta ilk cümle eksik. Bağlam: yazarı Japon bir arkadaşı yaz tatilinde evine davet etmiş.)' },
          { jp: '（友達は）お母さん、中学生の{妹|いもうと}さんと住んでいます。日本人の家に{泊|と}まるのは初めてだったので、行く前は少し{不安|ふあん}な気持ちもありました。[20]、行ってみたらとても楽しかったです。', tr: '(Arkadaşım) annesi ve ortaokul öğrencisi kız kardeşiyle yaşıyor. Bir Japon evinde kalmak ilk kezdi, bu yüzden gitmeden önce biraz huzursuzdum. Ama gidince çok eğlenceliydi.' },
          { jp: '{印象|いんしょう}に{残|のこ}っているのは、家の{畑|はたけ}で{育|そだ}てた{野菜|やさい}を使って、みんなで料理を作ったことです。友達のお母さんは、畑でいろいろな野菜を育てていました。私たちは、その野菜を使ってみんなで料理をしました。', tr: 'Aklımda kalan, evin tarlasında yetiştirilen sebzelerle hep birlikte yemek yapmamız. Arkadaşımın annesi tarlada çeşitli sebzeler yetiştiriyordu. O sebzelerle hep birlikte yemek yaptık.' },
          { jp: '私は、お店で売られている野菜 [21] 食べたことがありませんでした。家で育てた野菜を食べたのは初めてでしたが、とてもおいしかったです。', tr: 'Ben o güne kadar sadece dükkânda satılan sebzeleri yemiştim. Evde yetişen sebzeyi ilk kez yedim, çok lezzetliydi.' },
          { jp: '友達に「私も野菜を育ててみたいけど、畑がないから育てられない。」と言ったら、それを聞いていたお母さんが、家の中でも育てることができる野菜について教えてくれました。', tr: 'Arkadaşıma “Ben de sebze yetiştirmek isterdim ama tarlam yok, yetiştiremem” deyince, bunu duyan annesi ev içinde de yetiştirilebilen sebzeleri anlattı.' },
          { jp: 'お母さんに教えてもらったやり方で、私も野菜を [22]。今、2{種類|しゅるい}の野菜を育てています。野菜の{世話|せわ}をしながら、楽しかった夏休みのことをいつも思い出しています。', tr: 'Annesinin öğrettiği yöntemle ben de sebze yetiştirmeye karar verdim. Şimdi iki çeşit sebze yetiştiriyorum. Sebzelere bakarken o güzel yaz tatilini hep hatırlıyorum.' },
        ],
        items: [
          { no: 19, q: '[19]', opts: ['{招待|しょうたい}してくれたのです', '招待してくれたはずです', '招待してくれたばかりです', '招待してくれたそうです'], a: 0, why: 'Yazar kendi yaşadığı olayı açıklıyor: arkadaşım beni (evine) davet etti. 〜のです açıklama/arka plan verir. (Metnin bu cümlesi kâğıtta eksik; cevap anahtara göre.)', whyNot: ['', '〜はずです = (mantıken) ~mış olmalı; kendi başından geçen olay için tahmin yapılmaz.', '〜たばかり = daha yeni ~dı; yaz tatili anısı anlatılıyor, “az önce” değil.', '〜そうです = ~mış (duyduğuma göre); kendi deneyimini başkasından duymuş gibi anlatmaz.'] },
          { no: 20, q: '[20]', opts: ['それで', 'でも', '{実|じつ}は', 'また'], a: 1, why: 'Önce “huzursuzdum”, sonra “çok eğlenceliydi” → karşıtlık: でも (ama).', whyNot: ['それで = bu yüzden (sonuç); huzursuzluk eğlencenin sebebi değil.', '', '実は = aslında (sır/itiraf açma); karşıtlık bağlamaz.', 'また = ayrıca (ekleme); zıt iki duygu ekleme değil.'] },
          { no: 21, q: '[21]', opts: ['は', 'などを', 'しか', 'だけ'], a: 2, why: 'Arkası olumsuz (食べたことがありませんでした) → 〜しか〜ない = sadece ~. “Sadece dükkân sebzesi yemiştim.”', whyNot: ['は: “dükkân sebzesini yemedim” olur; anlam tersine döner.', 'などを: “dükkân sebzesi gibi şeyleri yemedim” — yine anlam ters.', '', 'だけ olumsuzla “sadece onu yemedim” olur; しか gerekir.'] },
          { no: 22, q: '[22]', opts: ['育ててみてほしいです', '育ててみてもいいです', '育ててみようとしました', '育ててみることにしました'], a: 3, why: '〜ことにしました = ~meye karar verdim. Ardından “şimdi iki çeşit yetiştiriyorum” geliyor → karar verdi ve yapıyor.', whyNot: ['〜てほしい = başkasının yapmasını istemek; yazar kendisi yetiştiriyor.', '〜てもいい = yapabilirim/olur (izin); geçmiş anlatıya uymaz.', '〜ようとしました = denemeye kalkıştım (çoğu zaman başarısız); oysa şimdi yetiştiriyor.', ''] },
        ],
      },
    ],
  },
  {
    id: 'r4',
    part: '読解',
    title: '問題4 · 内容理解（短文）',
    how: 'Kısa metin (e-posta, not, makale) + tek soru. Önce SORUYU oku, metinde neyi arayacağını bil. Not/mesajda “お願いします / 〜てください” rica cümlesidir; “まず” sorusunda zaman ifadelerine (すぐに, 明日, 今日中に) bak.',
    groups: [
      {
        title: '(1) 今川さんのメール',
        passage: [
          { jp: 'これは、{今川|いまかわ}さんがミゲルさんに書いたメールである。', tr: 'Bu, Imakawa’nın Miguel’e yazdığı e-postadır.' },
          { jp: 'ミゲルさん　メールをありがとう。同じ会社で働くことになって、うれしいです。{住|す}む所についてアドバイスをくださいと書いてあったので、お答えします。', tr: 'Miguel, e-postan için teşekkürler. Aynı şirkette çalışacağımıza sevindim. Oturacağın yer hakkında tavsiye istemişsin, cevaplıyorum.' },
          { jp: '会社まで歩いて行きたいと書いてありましたが、会社の{周|まわ}りはオフィスばかりで、アパートはほとんどありません。', tr: 'Şirkete yürüyerek gitmek istediğini yazmışsın ama şirketin çevresi hep ofis, neredeyse hiç apartman yok.' },
          { jp: '[[電車{通勤|つうきん}になりますが、私が{以前|いぜん}住んでいた{緑野|みどりの}という町はいいですよ。緑野駅から会社のある{北園|きたぞの}駅まで電車で15分だし、いろいろなお店があって{便利|べんり}です。]]', tr: 'Trenle işe gidip gelmen gerekecek ama eskiden oturduğum Midorino diye bir kasaba iyidir. Midorino istasyonundan şirketin olduğu Kitazono istasyonuna trenle 15 dakika, bir sürü dükkân da var, kullanışlı.' },
          { jp: 'いい所が見つかるといいですね。会えるのを楽しみにしています。今川', tr: 'Umarım iyi bir yer bulursun. Görüşmeyi dört gözle bekliyorum. Imakawa' },
        ],
        items: [
          { no: 23, q: '今川さんは、ミゲルさんの住む所について、どんなアドバイスをしているか。', opts: ['生活に便利な所より、通勤のしやすい所にしたらどうか', '会社に歩いて行きたいなら、緑野にしたらどうか', '北園駅まで電車で15分で行けるし、店も多いので、緑野にしたらどうか', 'いろいろな店があって便利なので、北園駅の近くにしたらどうか'], a: 2, why: 'Öneri: Midorino — şirketin istasyonu Kitazono’ya trenle 15 dk + çok dükkân var → 3.', whyNot: ['Metin “yaşam kolaylığı yerine işe kolay ulaşım” diye bir karşılaştırma yapmıyor; Midorino ikisini birden sağlıyor.', 'Midorino’dan trenle gidiliyor (電車通勤); yürüyerek değil.', '', 'Kitazono (şirketin çevresi) ofis dolu, apartman yok; dükkânlar Midorino’da.'] },
        ],
      },
      {
        title: '(2) マキの「いいこと」',
        passage: [
          { jp: '友達のマキは、いいことがあったという話をよくする。だから私は、マキは{運|うん}がいいのだと思っていた。しかし、最近、そうではないと気づいた。', tr: 'Arkadaşım Maki sık sık “güzel bir şey oldu” diye anlatır. Bu yüzden Maki’nin şanslı olduğunu düşünürdüm. Ama son zamanlarda öyle olmadığını fark ettim.' },
          { jp: '{先日|せんじつ}二人で出かけたとき、{事故|じこ}で電車が止まっていて、何キロも歩いて帰ることになった。{嫌|いや}だなと思っている私に、マキは「知らない町を歩けるね。」とうれしそうに言った。', tr: 'Geçen gün ikimiz dışarı çıktığımızda kaza yüzünden trenler durmuştu, kilometrelerce yürüyerek dönmek zorunda kaldık. “Ne kötü” diye düşünen bana Maki sevinçle “Tanımadığımız bir kasabada yürüyebileceğiz!” dedi.' },
          { jp: '[[こんなことでも、マキは楽しめてしまうのだ。]]今まで私が聞いた話も、マキだから「いいこと」だと感じたのだろうと思う。', tr: 'Maki böyle bir şeyden bile keyif alabiliyor. Şimdiye kadar dinlediğim hikâyeleri de Maki olduğu için “güzel şey” diye hissetmiştir sanırım.' },
        ],
        items: [
          { no: 24, q: '最近、「私」はマキのことをどのような人だと思うようになったか。', opts: ['「いいこと」ばかりが起きる、運がいい人', '「私」と一緒に経験したことは、何でも「いいこと」だと思える人', 'ほかの人に起こった「いいこと」を一緒に喜んであげられる人', 'ほかの人が「いいこと」だと思わないことも「いいこと」だと思える人'], a: 3, why: 'Yazar için kötü olan (kilometrelerce yürümek) Maki için güzel → başkalarının iyi saymadığını bile iyi sayabilen biri = 4.', whyNot: ['Bu eski düşüncesi; “öyle olmadığını fark ettim” diyor.', '“Benimle yaşadığı her şey” diye bir sınırlama yok; hikâyeler genel.', 'Başkalarının sevincine ortak olmak anlatılmıyor.', ''] },
        ],
      },
      {
        title: '(3) 原口課長のメモ',
        passage: [
          { jp: '（会社で）ミンさんが{席|せき}に{戻|もど}ると、{机|つくえ}の上に、{原口|はらぐち}{課長|かちょう}からのメモが{置|お}いてあった。', tr: '(Şirkette) Min yerine döndüğünde masasında Müdür Haraguchi’den bir not vardı.' },
          { jp: 'ミンさん　子どもが{熱|ねつ}を出したので、{早退|そうたい}します。午後、明日の会議の{進行|しんこう}について{確認|かくにん}する{約束|やくそく}だったのに、すみません。', tr: 'Min, çocuğum ateşlendi, erken çıkıyorum. Öğleden sonra yarınki toplantının akışını kontrol edecektik, kusura bakma.' },
          { jp: '[[午後の話し合いのために{予約|よやく}していた{小会議室|しょうかいぎしつ}はキャンセルしてくれますか。席に戻ったら、すぐにお願いします。]]', tr: 'Öğleden sonraki görüşme için ayırttığımız küçük toplantı odasını iptal eder misin? Yerine dönünce hemen lütfen.' },
          { jp: '会議の進行については、明日の朝、最初に確認して、そのあとに会議室の{準備|じゅんび}をしましょう。', tr: 'Toplantının akışını yarın sabah ilk iş kontrol edelim, sonra toplantı odasını hazırlarız.' },
          { jp: 'それから、ミンさんの作った{資料|しりょう}ですが、問題ないので、今日中に8人分{印刷|いんさつ}しておいてください。よろしくお願いします。9月8日 12:10　原口', tr: 'Bir de hazırladığın belgeler sorunsuz, bugün içinde 8 kişilik bastır lütfen. 8 Eylül 12:10, Haraguchi' },
        ],
        items: [
          { no: 25, q: 'このメモを読んで、ミンさんはまず何をしなければならないか。', opts: ['会議の進行について原口課長と確認する', '小会議室をキャンセルする', '会議室の準備をする', '会議の資料を8人分印刷する'], a: 1, why: '“席に戻ったら、すぐに” = yerine döner dönmez → küçük toplantı odasını iptal etmek ilk iş = 2.', whyNot: ['Müdür erken çıktı; akış kontrolü yarın sabah.', '', 'Toplantı odası hazırlığı yarın, kontrolden sonra.', 'Baskı “今日中に” (gün içinde); “hemen” olan iptal.'] },
        ],
      },
      {
        title: '(4) ファミリーレストランの色',
        passage: [
          { jp: '日本のファミリーレストランは、店の{壁|かべ}やソファーなどに、赤やオレンジ色のような{暖|あたた}かさを感じさせる色、つまり、{暖色|だんしょく}を使うことが多い。', tr: 'Japonya’daki aile restoranları duvar ve koltuklarda kırmızı, turuncu gibi sıcaklık hissettiren renkleri, yani sıcak renkleri sık kullanır.' },
          { jp: '[[暖色には{食欲|しょくよく}を感じさせる{効果|こうか}があるので、暖色に{囲|かこ}まれていると、料理がおいしそうに見える。]]', tr: 'Sıcak renklerin iştah açan bir etkisi olduğundan, sıcak renklerle çevriliyken yemekler lezzetli görünür.' },
          { jp: '[[また、暖色は、時間を{実際|じっさい}より長く感じさせる効果もある。客は、店にいた時間が短くても、ゆっくりできたように感じるのだ。]]', tr: 'Ayrıca sıcak renkler zamanı gerçekte olduğundan uzun hissettirir. Müşteri dükkânda kısa kalsa bile rahat rahat vakit geçirmiş gibi hisseder.' },
        ],
        items: [
          { no: 26, q: '日本のファミリーレストランが、暖色を多く使うのはなぜか。', opts: ['店の{暖房|だんぼう}にあまりお金がかからないようにするため', '客に、店の料理と店で過ごす時間にいい印象を持ってもらうため', '店をおしゃれに見せて、客に店に入りたいと思ってもらうため', '客に長く店にいてもらって、料理をたくさん注文してもらうため'], a: 1, why: 'İki etki: yemek lezzetli görünür + kısa sürede bile rahat vakit geçirmiş hissi → yemek ve zaman hakkında iyi izlenim = 2.', whyNot: ['“Sıcak renk” ısıtma tasarrufu demek değil; metin hisle ilgili.', '', 'Şıklık ya da içeri çekmek anlatılmıyor.', 'Tersine: kısa kalsa bile uzun kalmış gibi hissetsin; uzun tutmak amaç değil.'] },
        ],
      },
    ],
  },
  {
    id: 'r5',
    part: '読解',
    title: '問題5 · 内容理解（中文）',
    how: 'Orta uzunlukta metin, 3 soru. Sorular genelde paragraf sırasıyla gider: 1. soru 1–2. paragrafta, son soru metnin sonunda. Altı çizili ifade için hemen önceki ve sonraki cümleyi oku — 〜のです ile biten cümle çoğu zaman sebebi verir.',
    groups: [
      {
        title: '(1) 母の香辛料',
        passage: [
          { jp: '日本に{留学|りゅうがく}に来る前、母が持っていきなさいと言って、私の国でよく売っている{粉|こな}の{香辛料|こうしんりょう}をくれました。', tr: 'Japonya’ya okumaya gelmeden önce annem “götür” diyerek ülkemde çok satılan toz bir baharat verdi.' },
          { jp: '私が{普段|ふだん}あまり使わないものでしたが、{役|やく}に立つかもしれないと母が言うので、{荷物|にもつ}に入れました。最近、それが本当に役に立ちました。', tr: 'Normalde pek kullanmadığım bir şeydi ama annem işe yarayabilir deyince bavula koydum. Son zamanlarda gerçekten işe yaradı.' },
          { jp: '先月、[[①ちょっと困ったことがありました]]。ある留学生{交流会|こうりゅうかい}に、国の料理を何か作ってきてほしいと言われたのです。[[私にも{得意|とくい}な料理はあるのですが、日本では買えない{材料|ざいりょう}を使うので作れません。]]そのとき、私はあの香辛料を思い出したのです。', tr: 'Geçen ay biraz sıkıntıya düştüm. Bir yabancı öğrenci buluşmasına ülkemden bir yemek yapıp getirmem istendi. Benim de iyi yaptığım yemekler var ama Japonya’da bulunmayan malzeme gerektiriyor, yapamıyorum. O an o baharatı hatırladım.' },
          { jp: '[[私は、{肉|にく}と{卵|たまご}を使ってチャーハンを作り、香辛料をかけてみました。]]すると、日本によくある{普通|ふつう}のチャーハンが、私の国らしい味と{香|かお}りの②{特別|とくべつ}なチャーハンになったのです。', tr: 'Et ve yumurtayla pilav (çahan) yapıp baharatı serptim. Böylece Japonya’da her yerde olan sıradan pilav, ülkeme özgü tat ve kokuda özel bir pilava dönüştü.' },
          { jp: '交流会でも、みんな、おいしいおいしいと言って食べてくれて、{安心|あんしん}しました。', tr: 'Buluşmada herkes “çok lezzetli” diyerek yedi, içim rahatladı.' },
          { jp: '[[あのとき、母はこういうことを{予想|よそう}していたのでしょうか。]]明日電話するので、③母に聞いてみようと思います。', tr: 'Annem o zaman böyle bir şeyi önceden tahmin etmiş miydi acaba? Yarın arayacağım, anneme sormayı düşünüyorum.' },
        ],
        items: [
          { no: 27, q: '①ちょっと困ったことがありましたとあるが、「私」が困ったのはなぜか。', opts: ['母に、普段あまり使わない香辛料を持っていくように言われたから', '得意な料理がないのに、国の料理を作ってきてほしいと言われたから', '国の料理を作ってきてほしいと言われたが、日本では得意な料理が作れないから', 'チャーハンが作れないのに、チャーハンを作ってきてほしいと言われたから'], a: 2, why: 'Hemen sonraki cümleler: ülke yemeği istendi + iyi yaptığım yemek var ama malzemesi Japonya’da yok → 3.', whyNot: ['Bu, Japonya’ya gelmeden önceki olay; “geçen ay”ki sıkıntı değil.', 'Metin tersini söylüyor: 私にも得意な料理はある.', '', 'Çahan istenmedi; kendisi sonradan çözüm olarak yaptı.'] },
          { no: 28, q: '②特別なチャーハンとは、どのようなチャーハンか。', opts: ['日本で売っている材料でチャーハンを作って、国の香辛料をかけたもの', '日本で売っている材料でチャーハンを作って、日本の香辛料をかけたもの', '国から持ってきた材料でチャーハンを作って、国の香辛料をかけたもの', '国から持ってきた材料でチャーハンを作って、日本の香辛料をかけたもの'], a: 0, why: 'Et + yumurta (Japonya’da her yerde) ile sıradan çahan, üstüne anneden gelen ülke baharatı → 1.', whyNot: ['', 'Baharat Japon değil, annenin verdiği ülke baharatı.', 'Ülkeden getirdiği tek şey baharat; et ve yumurta Japonya’dan.', 'İki unsur da ters.'] },
          { no: 29, q: '③母に聞いてみようと思いますとあるが、「私」はどのようなことを聞くと考えられるか。', opts: ['国の香辛料がどうして日本で役に立つと思ったのか', 'どんな料理を作るときに国の香辛料を使えばいいのか', '「私」が日本に留学することを予想していたかどうか', '次の留学生交流会に、どんな料理を持っていけばいいと思うか'], a: 0, why: 'Önceki cümle: “annem böyle olacağını tahmin etmiş miydi?” → baharatın Japonya’da işe yarayacağını neden düşündüğünü soracak = 1.', whyNot: ['', 'Kullanım tarifini sormak metinde yok; zaten kendisi buldu.', 'Okumaya gideceği belliydi; tahmin edilen şey baharatın işe yaraması.', 'Bir sonraki buluşmadan söz edilmiyor.'] },
        ],
      },
      {
        title: '(2) 海のごみから服と靴',
        passage: [
          { jp: '（kâğıtta metnin başı eksik basılmış: denizdeki plastik çöplerin canlılara etkisinden söz ediliyor）……{重大|じゅうだい}な{影響|えいきょう}が出ている。このような問題に{関心|かんしん}を持つ{企業|きぎょう}や{消費者|しょうひしゃ}は、日本でも{海外|かいがい}でも（増え）ている。', tr: '(Başı eksik.) …ciddi etkiler ortaya çıkıyor. Bu tür sorunlarla ilgilenen şirketler ve tüketiciler hem Japonya’da hem yurt dışında artıyor.' },
          { jp: '服や{靴|くつ}を作っている、ある海外のファッションの会社が始めた{活動|かつどう}がある。まず、{漁師|りょうし}たち、つまり魚をとって生活している人たちに{頼|たの}んで、魚をとるときに{一緒|いっしょ}にとれるごみを、{港|みなと}に持ち帰ってもらう。', tr: 'Giysi ve ayakkabı üreten bir yabancı moda şirketinin başlattığı bir faaliyet var. Önce balıkçılardan, yani balık tutarak geçinen insanlardan, balık tutarken ağa takılan çöpleri limana getirmelerini istiyorlar.' },
          { jp: '[[そして、会社がそのごみを{回収|かいしゅう}、{分別|ぶんべつ}し、その中のプラスチックを{繊維|せんい}に変え、服や靴にして売るというリサイクル活動である。]]', tr: 'Sonra şirket o çöpü toplayıp ayrıştırıyor, içindeki plastiği elyafa dönüştürüyor, giysi ve ayakkabı yapıp satıyor; bir geri dönüşüm faaliyeti.' },
          { jp: '実は、{以前|いぜん}、漁師たちはごみがとれても海に戻していた。[[港に持ち帰ると{捨|す}てるのにお金がかかるからだ。この活動は、漁師にとっても、自分のお金を使わずに海をきれいにできる良さがあるのだ。]]', tr: 'Aslında eskiden balıkçılar çöp çıksa bile denize geri atıyordu, çünkü limana getirince atmak para tutuyordu. Bu faaliyetin balıkçılara da faydası var: kendi paralarını harcamadan denizi temizleyebiliyorlar.' },
          { jp: '[[これらの服や靴は、最近日本でも売られ始めた。デザインも悪くない。消費者の{意識|いしき}が{変化|へんか}している今、日本でもきっと受け入れられるだろう。]]', tr: 'Bu giysi ve ayakkabılar son zamanlarda Japonya’da da satılmaya başladı. Tasarımları da fena değil. Tüketici bilincinin değiştiği bugün, Japonya’da da mutlaka benimsenecektir.' },
        ],
        items: [
          { no: 30, q: '「海外のファッションの会社」がしていることとして、合っているのはどれか。', opts: ['漁師たちと一緒に、海にごみをとりに行っている', '漁師たちから港でごみを受け取って、海に持ち帰っている', '漁師たちがプラスチックごみから服や靴を作るのを助けて、それを売っている', '漁師たちが海でとったプラスチックごみを利用して、服や靴を作っている'], a: 3, why: 'Balıkçılar çöpü limana getirir → şirket plastiği elyafa çevirip giysi/ayakkabı yapar → 4.', whyNot: ['Şirket denize çıkmıyor; çöpü balıkçılar getiriyor.', 'Çöpü denize geri götürmek tam tersi (eskiden balıkçıların yaptığı).', 'Giysiyi balıkçılar değil şirket yapıyor.', ''] },
          { no: 31, q: '漁師たちは、なぜ「海外のファッションの会社」が始めた活動に参加するのか。', opts: ['ほかの漁師たちとの{協力関係|きょうりょくかんけい}ができるから', '自分たちのお金をかけずに、海のごみを減らすことができるから', '魚をとるためにかかっていたお金を減らすことができるから', '自分たちが少しお金を出すだけで、海をきれいにしてもらえるから'], a: 1, why: '“自分のお金を使わずに海をきれいにできる” → 2.', whyNot: ['Balıkçılar arası işbirliğinden söz edilmiyor.', '', 'Tasarruf edilen para çöp atma masrafı; balık tutma masrafı değil.', 'Hiç para ödemiyorlar; “biraz para” yanlış.'] },
          { no: 32, q: 'この文章を書いた人は、日本で売られ始めた「海外のファッションの会社」の服や靴について、どのように考えているか。', opts: ['海外のファッションに関心を持つ人が増えているので、売れるだろう', '{環境問題|かんきょうもんだい}に関心を持つ人が増えているし、デザインも悪くないので、売れるだろう', 'デザインの良さで{製品|せいひん}を選ぶ人が増えているので、値段が高くても売れるだろう', '製品のデザインが日本の消費者には合わないので、あまり売れないだろう'], a: 1, why: 'Son paragraf: tasarım fena değil + tüketici bilinci değişiyor (çevre sorunlarına ilgi artıyor, 1. paragraf) → satılacak = 2.', whyNot: ['Artan ilgi yabancı modaya değil, çevre sorununa.', '', 'Fiyattan hiç söz edilmiyor.', 'Yazar tersini düşünüyor: “きっと受け入れられる”.'] },
        ],
      },
    ],
  },
  {
    id: 'r6',
    part: '読解',
    title: '問題6 · 内容理解（長文）',
    how: 'Uzun bir metin, 4 soru. Her soru kendi altı çizili yerinin etrafında cevaplanır; son soru (boşluk) metnin ana fikrini ister. Not: “önce ne vardı → kim ne yaptı → sonuç ne oldu” zincirini kâğıda yaz.',
    groups: [
      {
        title: 'K さんと古民家',
        passage: [
          { jp: '（kâğıtta metnin başı eksik basılmış: K-san’ın taşındığı T köyünde kimsenin oturmadığı, harap olmuş birçok eski ev (古民家) olduğu anlatılıyor; K-san bunlardan birini…）', tr: '(Başı eksik. Bağlam: T köyünde boş ve harap çok sayıda eski ev vardı; K-san birini satın aldı.)' },
          { jp: '（……）{自分|じぶん}が住むために{直|なお}し始めた。日本の{古民家|こみんか}には、{丈夫|じょうぶ}で{立派|りっぱ}な木の材料が使われている。それを{利用|りよう}して直せば、長く住めるいい家になると考えたのだ。', tr: '…kendisi oturmak için onarmaya başladı. Japon eski evlerinde sağlam ve kaliteli ahşap kullanılmıştır. Bunu kullanarak onarırsa uzun süre oturulacak iyi bir ev olacağını düşündü.' },
          { jp: '[[Kさんの直し方はこうだ。まず、家を一度バラバラにする。そして、材料の悪くなっている部分は取り{替|か}えるが、そのまま使える材料はできるだけ使って、前と同じように{組|く}み立てる。直しながら壁の色を変えたり、最新の{暖房|だんぼう}を入れたりもする。]]この方法なら、古民家が時代に合った住みやすい家になるのだ。', tr: 'K-san’ın yöntemi şöyle: önce evi bir kez tamamen söker. Sonra bozulmuş malzemeleri değiştirir ama olduğu gibi kullanılabilenleri mümkün olduğunca kullanarak eskisi gibi yeniden kurar. Onarırken duvar rengini değiştirir, en yeni ısıtmayı da koyar. Bu yöntemle eski ev, çağa uygun, yaşaması kolay bir ev olur.' },
          { jp: 'Kさんは、家を直して住み始めたあと、T村にあるほかの古民家もそのままにしておくのはもったいないと思い、友人にお金を借りて直し始めた。[[自分のように古民家を直した家の良さがわかり、買ってくれる人がいるはずだと信じていたのだ。]]実際、すぐに[[そのような人]]は見つかった。', tr: 'K-san evi onarıp oturmaya başladıktan sonra T köyündeki diğer eski evleri öylece bırakmanın yazık olduğunu düşündü ve arkadaşından borç alıp onları da onarmaya başladı. Kendisi gibi onarılmış eski evin değerini anlayıp satın alacak birilerinin mutlaka olacağına inanıyordu. Gerçekten de böyle insanlar hemen bulundu.' },
          { jp: 'そして、その後、直した古民家を{見学|けんがく}しに{全国各地|ぜんこくかくち}の人がT村に来るようになった。', tr: 'Ve sonrasında onarılan eski evleri görmek için ülkenin her yerinden insanlar T köyüne gelmeye başladı.' },
          { jp: '日本では、古い家を直すより新しい家を建てたほうがいいという考えが、まだまだ強い。Kさんの{行動|こうどう}は、日本人に（　）を教えてくれているのだと思う。', tr: 'Japonya’da eski evi onarmaktansa yeni ev yapmanın daha iyi olduğu düşüncesi hâlâ çok güçlü. Bence K-san’ın yaptıkları Japonlara (eski evi değerlendirip onararak kullanmanın güzelliğini) öğretiyor.' },
        ],
        items: [
          { no: 33, q: 'Kさんが住む前のT村は、どのような{状態|じょうたい}だったか。', opts: ['ほとんど{壊|こわ}れていないのに、誰も住んでいない古民家がたくさんあった', '住みやすいように直されているのに、誰も住んでいない古民家がたくさんあった', '壊れたまま直さずに人が住んでいる古民家がたくさんあった', '誰も住んでいない壊れた古民家がたくさんあった'], a: 3, why: 'Kimsenin oturmadığı, harap eski evler vardı; K-san onları onarıyor → 4. (Metnin bu kısmı kâğıtta eksik; cevap anahtara ve “直す / そのままにしておくのはもったいない” ifadelerine dayanıyor. Kâğıtta şıkta 壊れた yerine 疲れた basılmış.)', whyNot: ['Evler harap olmasa K-san onları sökerek onarmazdı.', 'Onarılmış değillerdi; onaran K-san.', 'İçinde insan yaşamıyordu (boştu).', ''] },
          { no: 34, q: 'Kさんの方法で直した古民家は、どのような家になるか。', opts: ['新しい材料をできるだけ使っていて、壁の色や暖房も新しく変えた家', '新しい材料をできるだけ使っているが、壁の色や暖房は昔と変わらない家', '古い材料をできるだけ使っていて、壁の色や暖房も昔と変わらない家', '古い材料をできるだけ使っているが、壁の色や暖房は新しく変えた家'], a: 3, why: 'Kullanılabilir eski malzeme mümkün olduğunca kullanılır + duvar rengi değişir, en yeni ısıtma eklenir → 4.', whyNot: ['Malzeme yeni değil, mümkün olduğunca eski.', 'İkisi de ters.', 'Duvar rengi ve ısıtma değiştiriliyor.', ''] },
          { no: 35, q: 'そのような人とあるが、どのような人か。', opts: ['Kさんが直して住み始めた古民家を買ってくれる人', 'T村の古民家を直そうとするKさんに、お金を貸してくれる人', 'T村にある壊れた古民家を買って、Kさんに直してもらおうとする人', '古民家を直した家の良さがKさんのようにわかって、買ってくれる人'], a: 3, why: 'Hemen önceki cümle: 自分のように古民家を直した家の良さがわかり、買ってくれる人 → 4.', whyNot: ['K-san’ın kendi oturduğu ev satılık değil; satılan diğer evler.', 'Borç veren “arkadaş”; そのような人 o değil.', 'Harap evi alıp onartan kişiden söz edilmiyor; K-san onarıp satıyor.', ''] },
          { no: 36, q: '（　）に入れるのに最もよいものはどれか。', opts: ['古い家を自分で直すことの面白さ', '古い家にはない、新しい家の素晴らしさ', '古い家を利用し、直して使っていくことの良さ', '古い家を変えずに、そのまま残していくことの価値'], a: 2, why: '“Yeni ev daha iyi” düşüncesine karşı K-san eski evi kullanıp onararak yaşamanın değerini gösteriyor → 3.', whyNot: ['“Kendin onarmanın eğlencesi” konu değil; mesele eski evin değeri.', 'Tam tersi: K-san eski evin değerini gösteriyor.', '', 'K-san evleri değiştiriyor (söküyor, ısıtma ekliyor); “hiç değiştirmeden” değil.'] },
        ],
      },
    ],
  },
  {
    id: 'r7',
    part: '読解',
    title: '問題7 · 情報検索',
    how: 'Bir ilan/broşür ve 2 soru. Metnin hepsini okuma! Soruda verilen koşulları (öğleden önce, ofis dışında, her hafta) yaz; ilanda sadece o koşulun satırını bul. ※ ile başlayan notlar ve “〜まで” süreleri hep bir sorunun cevabıdır.',
    groups: [
      {
        title: '東山公園 · 園内活動の協力者を募集します',
        passage: [
          { jp: '{東山|ひがしやま}公園内の活動に、4月から新しく{協力|きょうりょく}してくださる方を{募集|ぼしゅう}します。一緒に公園で活動しませんか。', tr: 'Higashiyama Parkı içindeki faaliyetlere Nisan’dan itibaren yeni gönüllüler arıyoruz. Parkta birlikte çalışmaz mısınız?' },
          { jp: '[[① 花や木の{世話|せわ}：毎週火曜日 9時〜11時。{園内|えんない}で、花や木の世話をします。花の世話が初めての方も{歓迎|かんげい}します。]]', tr: '① Çiçek ve ağaç bakımı: her salı 9–11. Park içinde çiçek ve ağaçlara bakılır. İlk kez yapanlar da hoş karşılanır.' },
          { jp: '② ホームページ作り：毎週火曜日 9時〜11時。公園の{事務所|じむしょ}で、ホームページの{記事|きじ}を書きます。※パソコンが{扱|あつか}える方にお願いします。', tr: '② Web sitesi: her salı 9–11. Park ofisinde web sitesi yazıları yazılır. ※ Bilgisayar kullanabilenler.' },
          { jp: '③ 公園の{緑|みどり}：毎週木曜日 14時〜16時。園内で、ごみ{拾|ひろ}いなどをします。多くの方の協力が必要な活動です。', tr: '③ Parkın yeşili: her perşembe 14–16. Park içinde çöp toplama vb. Çok kişinin yardımı gereken bir faaliyet.' },
          { jp: '④ 公園の{案内|あんない}：毎月第2日曜日 9時〜11時。園内を歩いて、公園を案内します。', tr: '④ Park rehberliği: her ayın 2. pazarı 9–11. Parkı gezerek ziyaretçilere rehberlik edilir.' },
          { jp: '【{応募|おうぼ}できる方】東山市に住んでいる18歳以上の方で、{説明会|せつめいかい}に参加できる方。※4つの活動に分けて募集していますが、[[{複数|ふくすう}の活動への応募も可能です]]。', tr: '[Başvurabilecekler] Higashiyama’da oturan, 18 yaş üstü ve bilgilendirme toplantısına katılabilenler. ※ 4 faaliyete ayrı ayrı alım var ama birden fazlasına başvurmak da mümkün.' },
          { jp: '【説明会】以下のAかBの[[どちらかに]]参加してください（AとBの内容は同じです）。[[参加{希望日|きぼうび}の{前日|ぜんじつ}までに、事務所へ電話で{連絡|れんらく}してください。]] A：3月19日（土）14時（約30分）東山文化センター2階会議室　B：（kâğıtta okunamıyor）', tr: '[Bilgilendirme toplantısı] A ya da B’den birine katılın (içerik aynı). Katılmak istediğiniz günden bir gün öncesine kadar ofisi telefonla arayın. A: 19 Mart (cmt) 14:00 (~30 dk), Higashiyama Kültür Merkezi 2. kat. B: (kaynakta okunamıyor).' },
          { jp: '【応募方法】説明会でお{渡|わた}しする応募用紙に必要な{情報|じょうほう}を書いて、事務所へ{持参|じさん}、または{郵送|ゆうそう}してください。', tr: '[Başvuru] Toplantıda verilen formu doldurup ofise elden getirin ya da postalayın.' },
          { jp: '【応募の前に活動に参加してみたい方】①〜③の活動に参加してみたい方は、それぞれの活動日・時間に事務所に来てください。特に連絡は必要ありません。東山公園事務所', tr: '[Başvurudan önce denemek isteyenler] ①–③’ü denemek isteyenler o gün ve saatte ofise gelsin; önceden haber vermek gerekmez. Higashiyama Parkı Ofisi' },
        ],
        items: [
          { no: 37, q: 'コウさんは、園内活動のどれかに応募したいと思っている。午前中に事務所以外で行われる活動で、毎週参加できるものがいい。コウさんの希望に合うのはどれか。', opts: ['①', '②', '③', '④'], a: 0, why: 'Koşullar: öğleden önce + ofis dışı + her hafta. ① salı 9–11, park içinde, her hafta → 1.', whyNot: ['', '② öğleden önce ve her hafta ama ofiste yapılıyor.', '③ her hafta ve dışarıda ama öğleden sonra (14–16).', '④ öğleden önce ve dışarıda ama ayda bir (2. pazar).'] },
          { no: 38, q: '園内活動の協力者になりたいと思っている人が、気をつけなければならないことはどれか。', opts: ['複数の活動に応募することはできない', '説明会は、AとBの両方に参加しなければならない', '説明会に参加するために、参加希望日の前日までに電話で連絡しなければならない', '応募用紙は、必要な情報を書いて、事務所に持参しなければならない'], a: 2, why: '“参加希望日の前日までに、事務所へ電話で連絡してください” → 3.', whyNot: ['Tersine: birden fazlasına başvurmak mümkün.', 'Sadece birine (どちらか) katılmak yeterli; içerik aynı.', '', 'Elden getirmek ya da postalamak serbest; “mutlaka elden” değil.'] },
        ],
      },
    ],
  },
]
