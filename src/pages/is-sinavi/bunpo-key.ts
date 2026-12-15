/**
 * できる日本語 中級 4課 ことば・文法まとめ: the four-page worksheet, solved,
 * in its own order. The answer in each line is inside 【…】.
 */
export interface KeyLine {
  n: string
  jp: string
  tr: string
  note?: string
}
export interface KeySection {
  title: string
  instr: string
  instrTr: string
  box?: string
  lines: KeyLine[]
}

export const KEY: KeySection[] = [
  {
    title: '1-A',
    instr: '（　）に{入|はい}る{言葉|ことば}を{選|えら}んで{書|か}いてください。',
    instrTr: 'Boşluğa uygun kelimeyi seç.',
    box: '{芸術|げいじゅつ}・{号室|ごうしつ}・{通路|つうろ}・{斜|なな}め・{本人|ほんにん}・{方針|ほうしん}',
    lines: [
      { n: '①', jp: '{壁|かべ}にかかっている{絵|え}が【{斜|なな}め】になっていたので、まっすぐに{直|なお}しました。', tr: 'Duvardaki resim eğik durduğu için düzelttim.' },
      { n: '②', jp: '{銀行|ぎんこう}の{口座|こうざ}を{作|つく}るときは、【{本人|ほんにん}】が{行|い}って、{申|もう}し{込|こ}まなければなりません。', tr: 'Banka hesabı açarken kişinin kendisi gidip başvurmalı.' },
      { n: '③', jp: '{会社|かいしゃ}の{会議|かいぎ}で、これからの【{方針|ほうしん}】が{決|き}まりました。', tr: 'Şirket toplantısında bundan sonraki yol (politika) belirlendi.' },
      { n: '④', jp: '【{芸術|げいじゅつ}】{学部|がくぶ}に{入|はい}って、{絵画|かいが}について{学|まな}びたいと{思|おも}っています。', tr: 'Sanat fakültesine girip resim öğrenmek istiyorum.' },
      { n: '⑤', jp: '{会議|かいぎ}は10{時|じ}から、5{階|かい}の503【{号室|ごうしつ}】で{行|おこな}われます。', tr: 'Toplantı saat 10’da, 5. kattaki 503 numaralı odada.' },
      { n: '⑥', jp: '〈マンションの{注意書|ちゅういが}き〉【{通路|つうろ}】には{自分|じぶん}の{荷物|にもつ}を{置|お}かないようにしてください。', tr: '(Apartman uyarısı) Koridora eşyanızı koymayın.' },
    ],
  },
  {
    title: '1-B',
    instr: '（　）に{入|はい}る{言葉|ことば}を{選|えら}んで{書|か}いてください。',
    instrTr: 'Boşluğa uygun kelimeyi seç.',
    box: '{正面|しょうめん}・{知識|ちしき}・{特徴|とくちょう}・{灰色|はいいろ}・{日当|ひあ}たり・{郵便物|ゆうびんぶつ}',
    lines: [
      { n: '①', jp: 'ゾウは{鼻|はな}が{長|なが}いのが【{特徴|とくちょう}】です。', tr: 'Filin özelliği hortumunun uzun olması.' },
      { n: '②', jp: '302{号室|ごうしつ}のリンさんに{国|くに}から【{郵便物|ゆうびんぶつ}】が{届|とど}いています。', tr: '302 numaradaki Lin’e ülkesinden posta gelmiş.' },
      { n: '③', jp: 'この{部屋|へや}は{洗濯物|せんたくもの}が{乾|かわ}かなくて{困|こま}る。もっと【{日当|ひあ}たり】のいい{部屋|へや}に{引|ひ}っ{越|こ}したい。', tr: 'Bu odada çamaşır kurumuyor. Daha çok güneş alan bir odaya taşınmak istiyorum.' },
      { n: '④', jp: 'あそこに{見|み}える{銀行|ぎんこう}の【{正面|しょうめん}】にある{建物|たてもの}が{映画館|えいがかん}です。', tr: 'Şuradaki bankanın tam karşısındaki bina sinema.' },
      { n: '⑤', jp: '{大学|だいがく}で{学|まな}んだ【{知識|ちしき}】が{生|い}かせる{仕事|しごと}をしたいです。', tr: 'Üniversitede öğrendiğim bilgiyi kullanabileceğim bir iş istiyorum.' },
      { n: '⑥', jp: '{私|わたし}の{家|いえ}は、あの【{灰色|はいいろ}】の{屋根|やね}の{家|いえ}です。', tr: 'Benim evim şu gri çatılı ev.' },
    ],
  },
  {
    title: '1-C',
    instr: '（　）に{入|はい}る{言葉|ことば}を{選|えら}んで{書|か}いてください。',
    instrTr: 'Boşluğa uygun kelimeyi seç.',
    box: 'ソファ・トレーニング・バレーボール・ロビー',
    lines: [
      { n: '①', jp: 'この{器具|きぐ}はスポーツ{選手|せんしゅ}が【トレーニング】するのに{使|つか}います。', tr: 'Bu aleti sporcular antrenman için kullanır.' },
      { n: '②', jp: '{午後|ごご}3{時|じ}にホテルの【ロビー】で{友達|ともだち}と{会|あ}う{約束|やくそく}をしています。', tr: 'Saat 3’te otel lobisinde arkadaşımla buluşacağım.' },
      { n: '③', jp: 'あちらの【ソファ】におかけになってお{待|ま}ちください。', tr: 'Lütfen şuradaki kanepeye oturup bekleyin.' },
      { n: '④', jp: 'このスポーツセンターでは、{空手|からて}、テニス、【バレーボール】などができます。', tr: 'Bu spor merkezinde karate, tenis, voleybol yapılabilir.' },
    ],
  },
  {
    title: '2-A',
    instr: '①〜⑥の{言葉|ことば}の{意味|いみ}はどれですか。{線|せん}で{結|むす}んでください。',
    instrTr: 'Kelimeyi anlamıyla eşleştir.',
    lines: [
      { n: '①', jp: 'せんもんか（{専門家|せんもんか}）→【あることにとても{詳|くわ}しい{人|ひと}】', tr: 'uzman → bir konuyu çok iyi bilen kişi' },
      { n: '②', jp: 'じたく（{自宅|じたく}）→【{自分|じぶん}の{家|いえ}】', tr: 'kendi evi' },
      { n: '③', jp: 'なかま（{仲間|なかま}）→【{友達|ともだち}、{一緒|いっしょ}に{何|なに}かする{人|ひと}】', tr: 'arkadaş, birlikte bir şey yapılan kişi' },
      { n: '④', jp: 'せいべつ（{性別|せいべつ}）→【{男性|だんせい}か{女性|じょせい}か】', tr: 'cinsiyet → erkek mi kadın mı' },
      { n: '⑤', jp: 'ゆうべ（{昨夜|ゆうべ}）→【{昨日|きのう}の{夜|よる}】', tr: 'dün gece' },
      { n: '⑥', jp: 'ねんれい（{年齢|ねんれい}）→【{生|う}まれてからの{年|とし}】', tr: 'yaş → doğduğundan beri geçen yıl' },
    ],
  },
  {
    title: '2-B',
    instr: '{線|せん}で{結|むす}んでください。',
    instrTr: 'Kelimeyi anlamıyla eşleştir.',
    lines: [
      { n: '①', jp: 'じさんする（{持参|じさん}する）→【{持|も}っていく】', tr: 'yanında götürmek' },
      { n: '②', jp: 'しどうする（{指導|しどう}する）→【{教|おし}える】', tr: 'öğretmek, eğitmek' },
      { n: '③', jp: 'かいせつする（{解説|かいせつ}する）→【{説明|せつめい}する】', tr: 'açıklamak' },
      { n: '④', jp: 'しようする（{使用|しよう}する）→【{使|つか}う】', tr: 'kullanmak' },
      { n: '⑤', jp: 'うむ（{有無|うむ}）→【あることとないこと】', tr: 'olup olmaması' },
      { n: '⑥', jp: 'かいが（{絵画|かいが}）→【{絵|え}】', tr: 'resim, tablo' },
    ],
  },
  {
    title: '3-A',
    instr: '（　）に{入|はい}る{言葉|ことば}を{選|えら}んで{書|か}いてください。{必要|ひつよう}なら{形|かたち}を{変|か}えてください。',
    instrTr: 'Uygun kelimeyi seç, gerekirse biçimini değiştir.',
    box: 'うかがう・とりかえる・ながめる・よろこぶ',
    lines: [
      { n: '①', jp: '{私|わたし}は{電車|でんしゃ}の{窓|まど}から{外|そと}の{景色|けしき}を【{眺|なが}める】のが{好|す}きです。', tr: 'Trenin penceresinden dışarıyı seyretmeyi severim.' },
      { n: '②', jp: '{買|か}った{服|ふく}のサイズが{合|あ}わなかったので、{店|みせ}で【{取|と}り{替|か}えて】もらいました。', tr: 'Aldığım giysinin bedeni uymadı, mağazada değiştirttim.' },
      { n: '③', jp: '{母|はは}は、{妹|いもうと}の{合格|ごうかく}を{知|し}って、とても【{喜|よろこ}んで】いました。', tr: 'Annem kız kardeşimin kazandığını öğrenince çok sevindi.' },
      { n: '④', jp: 'すみません、ちょっとお【{伺|うかが}い】したいことがあるんですが…。', tr: 'Affedersiniz, size bir şey sormak istiyordum…' },
    ],
  },
  {
    title: '3-B',
    instr: '（　）に{入|はい}る{言葉|ことば}を{選|えら}んで{書|か}いてください。{必要|ひつよう}なら{形|かたち}を{変|か}えてください。',
    instrTr: 'Uygun kelimeyi seç, gerekirse biçimini değiştir.',
    box: '{工夫|くふう}する・{解決|かいけつ}する・{納得|なっとく}する・{返事|へんじ}する・{鑑賞|かんしょう}する・{在学|ざいがく}する',
    lines: [
      { n: '①', jp: '{隣|となり}の{部屋|へや}の{人|ひと}がうるさくて{困|こま}っていましたが、{管理人|かんりにん}さんが【{解決|かいけつ}して】くれました。', tr: 'Yan odadaki gürültücüydü ama yönetici sorunu çözdü.' },
      { n: '②', jp: 'こちらの{学校|がっこう}に{今|いま}【{在学|ざいがく}している】{学生|がくせい}は{全部|ぜんぶ}で{何人|なんにん}ですか。', tr: 'Bu okulda şu an kayıtlı kaç öğrenci var?' },
      { n: '③', jp: '{私|わたし}の{趣味|しゅみ}は{映画|えいが}を【{鑑賞|かんしょう}する】ことです。', tr: 'Hobim film izlemek.' },
      { n: '④', jp: '{時間|じかん}を{有効|ゆうこう}に{使|つか}えるように、{例|たと}えば、タイマーを{活用|かつよう}するなど、いろいろ【{工夫|くふう}して】います。', tr: 'Zamanı iyi kullanmak için, örneğin zamanlayıcı kullanmak gibi, çeşitli yollar deniyorum.' },
      { n: '⑤', jp: '{専門家|せんもんか}の{詳|くわ}しい{解説|かいせつ}を{聞|き}いて、「そうか。」とやっと【{納得|なっとく}した】。', tr: 'Uzmanın ayrıntılı açıklamasını dinleyince “anladım” diye sonunda ikna oldum.' },
      { n: '⑥', jp: '{田中|たなか}さんにパーティーの{連絡|れんらく}をしましたが、{出席|しゅっせき}できるかどうかの【{返事|へんじ}】をまだもらっていません。', tr: 'Tanaka’ya parti haberini verdim ama katılıp katılmayacağına dair cevap gelmedi.', note: '返事する → isim: 返事' },
    ],
  },
  {
    title: '4',
    instr: 'どちらがいいですか。',
    instrTr: 'Hangisi uygun?',
    lines: [
      { n: '①', jp: 'この{博物館|はくぶつかん}のイベントに{参加|さんか}すると、{科学|かがく}の{知識|ちしき}を【{増|ふ}やす】ことができます。', tr: 'Bu müzenin etkinliğine katılınca bilim bilgini artırabilirsin.', note: '増える ✗ (を alan: 増やす)' },
      { n: '②', jp: 'オリンピックに{間|ま}に{合|あ}うように{工事|こうじ}を【{進|すす}めて】います。', tr: 'Olimpiyata yetişsin diye inşaatı ilerletiyorlar.', note: '進んで ✗ (を alan: 進める)' },
      { n: '③', jp: '{来週|らいしゅう}から{夏|なつ}のセールが{始|はじ}まるので、{今|いま}その{服|ふく}を{買|か}うのは【{損|そん}】です。', tr: 'Gelecek hafta indirim başlıyor, şimdi almak zarar.', note: '得 = kâr ✗' },
      { n: '④', jp: 'A：この{近|ちか}くにコンビニはありませんか。B：コンビニなら、あの{銀行|ぎんこう}の【{先|さき}】にありますよ。', tr: 'Market, şu bankanın ilerisinde.' },
      { n: '⑤', jp: 'さくら{公園|こうえん}はさくら{市|し}の{市民|しみん}にとって、とても【{身近|みぢか}な】{施設|しせつ}です。', tr: 'Sakura parkı şehir halkı için çok yakın (gündelik) bir tesis.' },
      { n: '⑥', jp: '〈イベントの{申|もう}し{込|こ}みサイトで〉{何|なに}かご{質問|しつもん}がありましたら、いつでも【{気軽|きがる}に】ご{連絡|れんらく}ください。', tr: 'Sorunuz olursa her zaman çekinmeden yazın.' },
      { n: '⑦', jp: 'ご{飯|はん}を{食|た}べに{入|はい}った{店|みせ}で、【{偶然|ぐうぜん}】{先生|せんせい}に{会|あ}いました。', tr: 'Yemek yemeye girdiğim dükkânda tesadüfen öğretmenle karşılaştım.' },
      { n: '⑧', jp: '{明日|あした}は{漢字|かんじ}テストがある。【さらに】、{教科書|きょうかしょ}4{課|か}のテストもある。', tr: 'Yarın kanji sınavı var. Üstelik 4. ders sınavı da var.' },
      { n: '⑨', jp: '{電車|でんしゃ}が{混|こ}んでいて、【ずっと】{立|た}っていたので、{疲|つか}れました。', tr: 'Tren kalabalıktı, hep ayakta kaldım, yoruldum.' },
      { n: '⑩', jp: '{効率的|こうりつてき}に{勉強|べんきょう}するためには、{時間管理|じかんかんり}が{重要|じゅうよう}です。【たとえば】、{毎日|まいにち}{同|おな}じ{時間|じかん}に{勉強|べんきょう}を{始|はじ}めることで、{勉強|べんきょう}することが{習慣|しゅうかん}になって、{集中|しゅうちゅう}しやすくなります。', tr: 'Verimli çalışmak için zaman yönetimi önemli. Örneğin her gün aynı saatte başlarsan alışkanlık olur.' },
      { n: '⑪', jp: 'A：この{書類|しょるい}は{今日中|きょうじゅう}に{出|だ}さなければなりませんか。B：いいえ、{明日|あした}でも【かまいません】よ。', tr: 'Bu belgeyi bugün vermek zorunda mıyım? — Hayır, yarın da olur.' },
    ],
  },
  {
    title: '5',
    instr: '{線|せん}で{結|むす}んでください。',
    instrTr: 'Eşleştir.',
    lines: [
      { n: '①', jp: 'ホテルの{予約|よやく}を →【{取|と}る】', tr: 'otel rezervasyonu yapmak' },
      { n: '②', jp: '{園内|えんない}を{効率|こうりつ}よく →【{回|まわ}る】', tr: 'parkı verimli şekilde gezmek' },
      { n: '③', jp: 'コンビニに →【{寄|よ}る】', tr: 'markete uğramak' },
      { n: '④', jp: '{通路|つうろ}の{電気|でんき}が →【{切|き}れる】', tr: 'koridorun ışığı (ampulü) bitmek/sönmek' },
    ],
  },
  {
    title: '6',
    instr: '（　）に{入|はい}る{言葉|ことば}を{選|えら}んで{書|か}いてください。',
    instrTr: 'Uygun eki seç.',
    box: '{各|かく}・{者|しゃ}',
    lines: [
      { n: '', jp: '{水泳|すいえい}{教室|きょうしつ}、ヨガ{教室|きょうしつ}、{空手|からて}{教室|きょうしつ} {参加|さんか}【{者|しゃ}】{募集中|ぼしゅうちゅう}！', tr: 'Yüzme, yoga, karate kursları: katılımcı aranıyor!' },
      { n: '', jp: '{定員|ていいん}：【{各|かく}】15{人|にん}', tr: 'Kontenjan: her biri 15 kişi' },
    ],
  },
  {
    title: '7',
    instr: '{正|ただ}しい{形|かたち}にしてください。',
    instrTr: 'Doğru biçime çevir.',
    lines: [
      { n: '①', jp: 'ご{住所|じゅうしょ}やお{名前|なまえ}がわかる{物|もの}を【お{持|も}ち】ですか。', tr: 'Adres ve adınızın yazdığı bir şeyiniz var mı?', note: '持ちます → お持ち（です）' },
      { n: '②', jp: 'みんなが【{集|あつ}まり】{次第|しだい}、{出発|しゅっぱつ}します。', tr: 'Herkes toplanır toplanmaz yola çıkacağız.', note: 'Vます＋次第' },
      { n: '③', jp: '{図書館|としょかん}の{本|ほん}を【{借|か}りる】には、{貸|か}し{出|だ}しカードが{必要|ひつよう}です。', tr: 'Kütüphaneden kitap almak için kart gerekli.', note: 'Vる＋には' },
      { n: '④', jp: '{実際|じっさい}に{会|あ}って【{見|み}ない】ことには、その{人|ひと}がどんな{人|ひと}かわかりません。', tr: 'Gerçekten görüşmedikçe o kişinin nasıl biri olduğunu bilemezsin.', note: 'Vない＋ことには' },
      { n: '⑤', jp: '{部屋|へや}に【{入|はい}ろう】としたとき、チャイムが{鳴|な}りました。', tr: 'Odaya girmek üzereyken zil çaldı.', note: 'Vよう＋とする. (Listede はいった yazıyor ama dilbilgisi olarak 入ろう doğru.)' },
      { n: '⑥', jp: '{飲|の}み{放題|ほうだい}は、お{酒|さけ}を【{飲|の}む】【{飲|の}まない】にかかわらず、みんな{同|おな}じ{値段|ねだん}です。', tr: 'Sınırsız içki menüsünde içsen de içmesen de fiyat aynı.', note: 'Vる Vない＋にかかわらず' },
    ],
  },
  {
    title: '8',
    instr: '（　）に{入|はい}る{言葉|ことば}を{選|えら}んで{書|か}いてください。',
    instrTr: 'Kutudan seç.',
    box: '{場合|ばあい}・{途中|とちゅう}・として・{沿|そ}って・{背|せ}にして・にかかわらず',
    lines: [
      { n: '①', jp: '{駅|えき}へ{行|い}く【{途中|とちゅう}】に{公園|こうえん}があるので、よくそこで{休|やす}みます。', tr: 'İstasyona giderken yolda park var, orada sık dinlenirim.' },
      { n: '②', jp: 'それでは、{資料|しりょう}に【{沿|そ}って】ご{説明|せつめい}します。', tr: 'O hâlde belgelere uygun olarak (sırasıyla) açıklayayım.' },
      { n: '③', jp: '{写真|しゃしん}を{撮|と}りますから、そこの{壁|かべ}を【{背|せ}にして】{座|すわ}ってください。', tr: 'Fotoğraf çekeceğiz, şu duvarı arkanıza alarak oturun.' },
      { n: '④', jp: 'このイベントは{天候|てんこう}【にかかわらず】、{行|おこな}われる{予定|よてい}です。', tr: 'Bu etkinlik hava ne olursa olsun yapılacak.' },
      { n: '⑤', jp: '{学校|がっこう}を{休|やす}む【{場合|ばあい}】、{必|かなら}ず{連絡|れんらく}してください。', tr: 'Okula gelmeyeceğin durumda mutlaka haber ver.' },
      { n: '⑥', jp: 'この{町|まち}では、{使|つか}わなくなった{学校|がっこう}の{建物|たてもの}をホテル【として】{使|つか}っています。', tr: 'Bu kasabada kullanılmayan okul binasını otel olarak kullanıyorlar.' },
    ],
  },
]
