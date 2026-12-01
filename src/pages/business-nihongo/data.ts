import type { Lesson } from '@/components/textbook/types'

/**
 * ISI Career Academy, ビジネス日本語 中級Ⅰ, lesson by lesson.
 * Source: photos in assets/ss_data/business-nihongo/. The dialogue in the
 * handout has blanks; the [[marked]] parts are model fills, not the book's.
 */
export const LESSONS: Lesson[] = [
  {
    id: '1',
    title: '{中級|ちゅうきゅう}Ⅰ 1{課|か} · {社内|しゃない}のお{知|し}らせ',
    sub: 'Şirket duyurusu okumak · üst kıdemliyi 敬語 ile davet etmek',
    goals: [
      'Şirket içi duyurudan (お知らせ) gerekli bilgiyi okuyup aktarabilmek.',
      'İş yazışmalarındaki kalıpların anlamını bilip anlatabilmek.',
      'Şirketteki kıdemlini (先輩) 敬語 ile davet edebilmek.',
      'Karşının sorusuna doğru cevap verip, davet edilince sevindirecek ifadeler kullanabilmek.',
    ],
    readings: [
      {
        title: '{新入社員歓迎会|しんにゅうしゃいんかんげいかい}のお{知|し}らせ',
        intro:
          'İnsan kaynaklarının tüm çalışanlara gönderdiği resmî duyuru. Başlık, selam kalıbı, maddeler ve ※ notları tipik iş yazısı düzeni.',
        lines: [
          {
            who: '',
            jp: '20XX{年|ねん}4{月|がつ}{吉日|きちじつ}',
            tr: '20XX yılı Nisan, uğurlu bir gün (resmî yazılarda tarih kalıbı)',
          },
          { who: '', jp: '{社員各位|しゃいんかくい}', tr: 'Tüm çalışanlara' },
          {
            who: '',
            jp: 'ISIグローバル{株式会社|かぶしきがいしゃ}　{人事|じんじ}　{山田太郎|やまだたろう}',
            tr: 'ISI Global A.Ş. — İnsan Kaynakları, Yamada Tarō',
          },
          {
            who: '',
            jp: '[[{新入社員歓迎会|しんにゅうしゃいんかんげいかい}のお{知|し}らせ]]',
            tr: 'Yeni çalışanlara hoş geldin partisi duyurusu',
          },
          {
            who: '',
            jp: 'この{度|たび}、{新|あたら}しく{入社|にゅうしゃ}されたイーさん、ファンさんの{歓迎会|かんげいかい}を{行|おこな}いたいと{思|おも}います。',
            tr: 'Bu kez şirketimize yeni katılan Yi ve Fan için bir hoş geldin partisi yapmak istiyoruz.',
          },
          {
            who: '',
            jp: 'つきましては、{皆様|みなさま}との{親睦|しんぼく}を{深|ふか}めるために、ささやかながら{下記|かき}の{通|とお}り{歓迎会|かんげいかい}を{開催|かいさい}します。',
            tr: 'Bu nedenle, hepinizle kaynaşmak amacıyla, mütevazı da olsa aşağıdaki şekilde bir parti düzenliyoruz.',
          },
          {
            who: '',
            jp: 'いろいろお{仕事|しごと}がお{忙|いそが}しいと{思|おも}いますが、ぜひ{皆|みな}さんご{参加|さんか}ください。',
            tr: 'İşlerinizin yoğun olduğunu biliyoruz ama hepinizi mutlaka bekliyoruz.',
          },
          {
            who: '1.',
            jp: '{日時|にちじ}：[[5{月|がつ}7{日|か}（{金|きん}）18:00〜20:00]]',
            tr: 'Tarih-saat: 7 Mayıs (cuma) 18:00–20:00',
          },
          {
            who: '2.',
            jp: '{場所|ばしょ}：ホテルISI　6{階|かい}　{桜|さくら}の{間|ま}',
            tr: 'Yer: Otel ISI, 6. kat, “Sakura” salonu',
          },
          {
            who: '3.',
            jp: '{会費|かいひ}：[[{無料|むりょう}（{福利厚生費|ふくりこうせいひ}より）]]',
            tr: 'Katılım ücreti: ücretsiz (çalışan sosyal yardım bütçesinden)',
          },
          {
            who: '※',
            jp: '{当日|とうじつ}はビンゴゲームを{開催|かいさい}いたします。{豪華景品|ごうかけいひん}が{当|あ}たるかも？！',
            tr: 'O gün bingo oynanacak. Lüks ödüller çıkabilir!',
          },
          {
            who: '※',
            jp: '[[{出欠|しゅっけつ}は4{月|がつ}30{日|にち}（{金|きん}）{定時|ていじ}までに、{幹事|かんじ}の{山田|やまだ}まで]]ご{連絡|れんらく}ください。',
            tr: 'Katılıp katılmayacağınızı 30 Nisan (cuma) mesai bitimine kadar organizatör Yamada’ya bildirin.',
          },
          {
            who: '※',
            jp: '{急|きゅう}な{変更|へんこう}がある{場合|ばあい}は090-1234-5678までお{願|ねが}いします。',
            tr: 'Ani bir değişiklik olursa 090-1234-5678’i arayın.',
          },
        ],
        questions: [
          { q: '{何|なん}のお{知|し}らせですか。', a: 'Yeni çalışanlar (Yi ve Fan) için hoş geldin partisi duyurusu.' },
          {
            q: '{参加|さんか}したい{場合|ばあい}はいつまでに{誰|だれ}に{申|もう}し{込|こ}めばいいですか。',
            a: '4月30日（金）の定時までに、幹事の山田さんに.',
          },
          {
            q: 'このお{知|し}らせから、どんなことがわかりますか。',
            a: '7 Mayıs cuma 18–20, Otel ISI 6. kat; ücretsiz (福利厚生費); bingo ve ödüller var; ani değişiklikte telefonla.',
          },
        ],
      },
      {
        title: '{会話|かいわ} · {先輩|せんぱい}を{誘|さそ}う',
        intro:
          'A (2. yıl çalışan) duyuruyu görüp kıdemlisi B’yi partiye davet ediyor. Ders kâğıdındaki boşlukları [[işaretli]] örnek cevaplarla doldurdum.',
        lines: [
          {
            who: 'A',
            jp: '{先輩|せんぱい}、{新入社員歓迎会|しんにゅうしゃいんかんげいかい}のお{知|し}らせを[[ご{覧|らん}になりましたか]]。',
            tr: 'Abla/abi, yeni çalışanların hoş geldin partisi duyurusunu gördünüz mü?',
          },
          { who: 'B', jp: 'ううん。まだ。いつあるの？', tr: 'Hayır, daha değil. Ne zaman?' },
          {
            who: 'A',
            jp: '5{月|がつ}10{日|か}の{金曜日|きんようび}の18{時|じ}からだそうです。',
            tr: '10 Mayıs cuma saat 18’den itibarenmiş.',
          },
          { who: 'B', jp: 'へえ。5{月|がつ}かぁ。', tr: 'Hmm, mayıs demek.' },
          {
            who: 'A',
            jp: '{先輩|せんぱい}、[[よろしければ、ご{一緒|いっしょ}にいかがですか]]。',
            tr: 'Uygunsanız birlikte gitmeye ne dersiniz?',
          },
          { who: 'B', jp: 'どうしようかなぁ。', tr: 'Bilmem ki…' },
          {
            who: 'A',
            jp: '{参加費|さんかひ}が{無料|むりょう}なんですよ。[[{福利厚生費|ふくりこうせいひ}]]を{使|つか}うみたいです。',
            tr: 'Katılım ücretsiz. Sosyal yardım bütçesi kullanılıyormuş.',
          },
          { who: 'B', jp: 'そうなんだ。', tr: 'Öyle mi.' },
          {
            who: 'A',
            jp: 'あの、{先輩|せんぱい}、[[{福利厚生費|ふくりこうせいひ}]]って{何|なん}ですか。',
            tr: 'Şey, 福利厚生費 ne demek?',
          },
          {
            who: 'B',
            jp: 'ああ、[[{福利厚生費|ふくりこうせいひ}]]っていうのは、[[{社員|しゃいん}が{気持|きも}ちよく{働|はたら}ける]]ために、[[{会社|かいしゃ}が{出|だ}す]]{給料以外|きゅうりょういがい}のサービスだよ。',
            tr: 'Ha, 福利厚生費 çalışanların rahat çalışabilmesi için şirketin maaş dışında karşıladığı hizmetler.',
          },
          {
            who: 'A',
            jp: '{給料以外|きゅうりょういがい}のサービス。…ああ、あの、{無料|むりょう}で{飲|の}めるコーヒーとかですか。',
            tr: 'Maaş dışı hizmet… Ha, bedava içilebilen kahve gibi mi?',
          },
          {
            who: 'B',
            jp: 'そうそう。{確|たし}かに{無料|むりょう}なのはうれしいね。',
            tr: 'Aynen. Ücretsiz olması gerçekten güzel.',
          },
          {
            who: 'A',
            jp: '[[ビンゴゲームもあって、{豪華|ごうか}な{景品|けいひん}が{当|あ}たるかもしれないそうです]]。{先輩|せんぱい}が{来|く}ると{盛|も}り{上|あ}がるので、[[ぜひいらっしゃってください]]。',
            tr: 'Bingo da varmış, lüks ödüller çıkabilirmiş. Siz gelince ortam canlanıyor, mutlaka gelin lütfen.',
          },
          {
            who: 'B',
            jp: 'よし、じゃあ、{私|わたし}も{参加|さんか}しようかな。',
            tr: 'Tamam, o zaman ben de katılayım.',
          },
          {
            who: 'A',
            jp: 'ありがとうございます。[[よろしければ]]、{一緒|いっしょ}に{申|もう}し{込|こ}んでおきますが…。',
            tr: 'Teşekkürler. İsterseniz sizin için de başvuruyu yapayım…',
          },
          { who: 'B', jp: 'お、ありがとう。じゃあ、{頼|たの}むよ。', tr: 'Oo, sağ ol. O zaman sana bırakıyorum.' },
        ],
      },
      {
        title: '{第|だい}23{回|かい} ISI{恒例|こうれい} {納涼祭|のうりょうさい}',
        intro:
          'Şirketin her yıl yaptığı yaz festivali afişi. Saatleri, etkinlikleri ve stantları okuyup soruları cevapla.',
        lines: [
          {
            who: '',
            jp: '8{月|がつ}15{日|にち}（{金|きん}）16:00〜20:00　ISIガーデンホール6{階|かい}',
            tr: '15 Ağustos (cuma) 16:00–20:00, ISI Garden Hall 6. kat',
          },
          { who: '', jp: '【{催|もよお}し{物|もの}】', tr: '[Etkinlikler]' },
          { who: '16:00', jp: 'あいさつ', tr: 'açılış konuşması' },
          { who: '16:10', jp: 'カラオケ{大会|たいかい}', tr: 'karaoke yarışması' },
          { who: '17:00', jp: 'ビンゴゲーム', tr: 'bingo' },
          { who: '18:00', jp: '{盆踊|ぼんおど}り', tr: 'Bon dansı (yaz festivali halk dansı)' },
          { who: '19:00', jp: '{花火大会|はなびたいかい}', tr: 'havai fişek gösterisi' },
          { who: '20:00', jp: '{終|お}わりのことば', tr: 'kapanış konuşması' },
          {
            who: '',
            jp: '【{出店|しゅってん}】やきとり、かき{氷|ごおり}、やきそば、フライドポテト、カレー、フランクフルト、{綿|わた}あめ',
            tr: '[Stantlar] tavuk şiş, kar buzu, yakisoba, patates kızartması, köri, sosis, pamuk şeker',
          },
          {
            who: '',
            jp: 'ジュース、ノンアルコール、{生|なま}ビール、ワイン、サワー',
            tr: 'meyve suyu, alkolsüz içecek, fıçı bira, şarap, sour (meyveli kokteyl)',
          },
          {
            who: '',
            jp: '{主催|しゅさい}：ISIホールディングス　{企画部|きかくぶ}：{山田|やまだ}、{鈴木|すずき}　{連絡先|れんらくさき}：03-1234-5678',
            tr: 'Düzenleyen: ISI Holdings · Planlama bölümü: Yamada, Suzuki · İletişim: 03-1234-5678',
          },
        ],
        questions: [
          { q: '{何|なん}のお{祭|まつ}りですか。', a: 'ISI’nin her yıl yaptığı 23. yaz serinleme festivali (納涼祭).' },
          {
            q: 'どんなイベントがありますか。',
            a: 'Karaoke yarışması, bingo, Bon dansı, havai fişek; yiyecek-içecek stantları.',
          },
          { q: '{花火大会|はなびたいかい}は{何時|なんじ}からですか。', a: '19:00' },
          {
            q: '【A】{入社|にゅうしゃ}2{年目|ねんめ}のあなた：お{世話|せわ}になっている{先輩|せんぱい}を{敬語|けいご}で{誘|さそ}ってください。',
            a: '先輩、8月15日の納涼祭のお知らせをご覧になりましたか。19時から花火大会があるそうです。よろしければ、ご一緒にいかがですか。',
          },
          {
            q: '【B】{入社|にゅうしゃ}5{年目|ねんめ}のあなた：{後輩|こうはい}に{誘|さそ}われました。どんなイベントか{聞|き}いてください。',
            a: 'へえ、何があるの？何時から？会費はかかるの？',
          },
        ],
      },
    ],
    grammar: [
      {
        title: '{尊敬語|そんけいご} · {特別|とくべつ}な{動詞|どうし}',
        form: '{見|み}る→ご{覧|らん}になる · {食|た}べる→{召|め}し{上|あ}がる · する→なさる · {行|い}く／{来|く}る／いる→いらっしゃる',
        meaning:
          'Kıdemlinin, müşterinin, üstün <b>yaptığı şeyi</b> yüceltmek için fiilin özel hâli. Kendi yaptığın şey için kullanılmaz.',
        note: 'Davet ederken karşı tarafın eylemi söz konusu: “gelir misiniz?” = いらっしゃいませんか.',
        examples: [
          [
            '{新入社員歓迎会|しんにゅうしゃいんかんげいかい}のお{知|し}らせを[[ご{覧|らん}になりました]]か。',
            'Yeni çalışan partisi duyurusunu gördünüz mü?',
          ],
          ['{昼|ひる}ご{飯|はん}はもう[[{召|め}し{上|あ}がりました]]か。', 'Öğle yemeğini yediniz mi?'],
          ['{勉強会|べんきょうかい}に{参加|さんか}[[なさいます]]か。', 'Çalışma toplantısına katılacak mısınız?'],
          ['{先輩|せんぱい}も[[いらっしゃいません]]か。', 'Siz de gelmez misiniz?'],
        ],
      },
      {
        title: '〜ていただく · 〜ていただけませんか',
        form: 'Vて ＋ いただく（もらう の{謙譲語|けんじょうご}）',
        meaning:
          '<b>“(Sizin) ~ yapmanızı rica etmek”</b>. 〜てもらう’nun kibar hâli. İstek: 〜ていただきたいです · Soru-rica: 〜ていただけませんか.',
        examples: [
          ['{先輩|せんぱい}に{来|き}て[[いただきたい]]です。', 'Sizin gelmenizi çok isterim.'],
          ['{先輩|せんぱい}、{来|き}て[[いただけませんか]]。', 'Gelmeniz mümkün mü acaba?'],
          ['{手伝|てつだ}って[[いただける]]と、{助|たす}かります。', 'Yardım ederseniz çok iyi olur.'],
        ],
      },
      {
        title: 'よろしければ · ご{都合|つごう}がよろしければ · いかがですか',
        form: 'よければ→よろしければ · {都合|つごう}→ご{都合|つごう} · どうですか→いかがですか · {一緒|いっしょ}に→ご{一緒|いっしょ}に',
        meaning: 'Davet ve teklifin kibar kalıpları. Karşıyı zorlamadan, seçimi ona bırakarak davet etmek.',
        examples: [
          ['[[よろしければ]]、[[ご{一緒|いっしょ}にいかがですか]]。', 'Uygunsanız birlikte gelmeye ne dersiniz?'],
          ['[[ご{都合|つごう}がよろしければ]]、いらっしゃいませんか。', 'Müsaitseniz gelmez misiniz?'],
          [
            '[[よろしければ]]、{一緒|いっしょ}に{申|もう}し{込|こ}んでおきますが…。',
            'İsterseniz başvurunuzu da ben yaparım…',
          ],
        ],
      },
      {
        title: '〜っていうのは〜（ということ）だ',
        form: 'N ＋ っていうのは ＋ {説明|せつめい}',
        meaning:
          'Bilmediğin bir kelimeyi sorunca gelen <b>tanım</b>: “~ dediğimiz şey ~dir.” Soru: 〜って{何|なん}ですか.',
        examples: [
          ['{福利厚生費|ふくりこうせいひ}[[って{何|なん}ですか]]。', '福利厚生費 ne demek?'],
          [
            '{福利厚生費|ふくりこうせいひ}[[っていうのは]]、{会社|かいしゃ}が{出|だ}す{給料以外|きゅうりょういがい}のサービスだよ。',
            '福利厚生費, şirketin maaş dışında karşıladığı hizmetler demek.',
          ],
        ],
      },
    ],
    boxes: [
      {
        title: 'ビジネス{文書|ぶんしょ}の{表現|ひょうげん}',
        items: [
          ['〇〇{各位|かくい}', 'Tüm ~ lere (社員各位 = tüm çalışanlara)'],
          ['〇{月|がつ}{吉日|きちじつ}', 'resmî yazıda tarih: ~ ayın uğurlu bir günü'],
          ['この{度|たび}', 'bu kez, bu vesileyle'],
          ['つきましては', 'bu nedenle, buna istinaden'],
          ['ささやかながら', 'mütevazı da olsa'],
          ['{下記|かき}の{通|とお}り', 'aşağıdaki şekilde'],
          ['ぜひご{参加|さんか}ください', 'katılımınızı rica ederiz'],
          ['{出欠|しゅっけつ}', 'katılım / katılmama'],
          ['{定時|ていじ}までに', 'mesai bitimine kadar'],
          ['ご{連絡|れんらく}ください', 'bildirin lütfen'],
          ['{急|きゅう}な{変更|へんこう}がある{場合|ばあい}は', 'ani değişiklik olursa'],
        ],
      },
    ],
    words: [
      ['{各位|かくい}', 'herkese (yazı başı)'],
      ['{人事|じんじ}', 'insan kaynakları'],
      ['{親睦|しんぼく}を{深|ふか}める', 'kaynaşmak, yakınlaşmak'],
      ['ささやかな', 'mütevazı, küçük'],
      ['{開催|かいさい}する', 'düzenlemek (etkinlik)'],
      ['{福利厚生費|ふくりこうせいひ}', 'çalışan sosyal yardım gideri'],
      ['{豪華|ごうか}な', 'lüks, gösterişli'],
      ['{景品|けいひん}', 'ödül, hediye'],
      ['{定時|ていじ}', 'mesai bitiş saati'],
      ['{幹事|かんじ}', 'organizatör'],
      ['{吉日|きちじつ}', 'uğurlu gün'],
      ['つきましては', 'bu nedenle'],
      ['{下記|かき}', 'aşağıda yazılan'],
      ['{出欠|しゅっけつ}', 'katılım durumu'],
      ['{会費|かいひ}', 'katılım ücreti'],
      ['{当日|とうじつ}', 'o gün, etkinlik günü'],
      ['{当|あ}たる', '(piyango) çıkmak'],
      ['{変更|へんこう}', 'değişiklik'],
      ['{新入社員|しんにゅうしゃいん}', 'yeni çalışan'],
      ['{歓迎会|かんげいかい}', 'hoş geldin partisi'],
      ['{入社|にゅうしゃ}', 'şirkete girmek'],
      ['{先輩|せんぱい}', 'kıdemli'],
      ['{後輩|こうはい}', 'kıdemsiz, alt dönem'],
      ['お{世話|せわ}になる', 'birinin ilgisini görmek'],
      ['{誘|さそ}う', 'davet etmek'],
      ['{給料以外|きゅうりょういがい}', 'maaş dışında'],
      ['{盛|も}り{上|あ}がる', '(ortam) canlanmak'],
      ['{申|もう}し{込|こ}む', 'başvurmak'],
      ['{恒例|こうれい}', 'her yıl yapılan, geleneksel'],
      ['{納涼祭|のうりょうさい}', 'yaz serinleme festivali'],
      ['{催|もよお}し{物|もの}', 'etkinlik'],
      ['{出店|しゅってん}', 'stant'],
      ['{盆踊|ぼんおど}り', 'Bon dansı'],
      ['{花火大会|はなびたいかい}', 'havai fişek gösterisi'],
      ['{主催|しゅさい}', 'düzenleyen'],
      ['{企画部|きかくぶ}', 'planlama bölümü'],
      ['{連絡先|れんらくさき}', 'iletişim bilgisi'],
      ['ご{覧|らん}になる', 'görmek (尊敬語)'],
      ['{召|め}し{上|あ}がる', 'yemek (尊敬語)'],
      ['いらっしゃる', 'gelmek/gitmek/olmak (尊敬語)'],
    ],
    exercises: [
      {
        title: '4. {敬語|けいご}の{練習|れんしゅう}',
        items: [
          {
            q: '{例|れい}：{新入社員歓迎会|しんにゅうしゃいんかんげいかい}のお{知|し}らせを{見|み}ましたか。',
            a: '…お{知|し}らせをご{覧|らん}になりましたか。',
          },
          {
            q: '① {昼|ひる}ご{飯|はん}はもう{食|た}べましたか。',
            a: '{昼|ひる}ご{飯|はん}はもう{召|め}し{上|あ}がりましたか。',
          },
          {
            q: '② {勉強会|べんきょうかい}に{参加|さんか}しますか。',
            a: '{勉強会|べんきょうかい}に{参加|さんか}なさいますか。',
            note: 'ご参加になりますか da olur.',
          },
          { q: '③ よければ{一緒|いっしょ}にどうですか。', a: 'よろしければご{一緒|いっしょ}にいかがですか。' },
          {
            q: '④ {都合|つごう}がよければ、{行|い}きませんか。',
            a: 'ご{都合|つごう}がよろしければ、いらっしゃいませんか。',
          },
          { q: '⑤ {先輩|せんぱい}も{来|き}ませんか。', a: '{先輩|せんぱい}もいらっしゃいませんか。' },
          { q: '⑥ {先輩|せんぱい}に{来|き}てもらいたいです。', a: '{先輩|せんぱい}に{来|き}ていただきたいです。' },
          { q: '⑦ {先輩|せんぱい}、{来|き}てもらえませんか。', a: '{先輩|せんぱい}、{来|き}ていただけませんか。' },
        ],
      },
      {
        title: '1. {予習|よしゅう} · ことばの{意味|いみ}と{例文|れいぶん}',
        items: [
          { q: '{各位|かくい}', a: 'herkese — {社員各位|しゃいんかくい}、ご{確認|かくにん}ください。' },
          {
            q: '{人事|じんじ}',
            a: 'insan kaynakları — {人事|じんじ}の{山田|やまだ}さんに{書類|しょるい}を{出|だ}しました。',
          },
          {
            q: '{親睦|しんぼく}を{深|ふか}める',
            a: 'kaynaşmak — {社員|しゃいん}の{親睦|しんぼく}を{深|ふか}めるために{旅行|りょこう}に{行|い}きます。',
          },
          { q: 'ささやかな', a: 'mütevazı — ささやかなプレゼントですが、どうぞ。' },
          { q: '{開催|かいさい}する', a: 'düzenlemek — {来月|らいげつ}、{会議|かいぎ}を{開催|かいさい}します。' },
          {
            q: '{福利厚生費|ふくりこうせいひ}',
            a: 'sosyal yardım gideri — {歓迎会|かんげいかい}は{福利厚生費|ふくりこうせいひ}で{払|はら}います。',
          },
          { q: '{豪華|ごうか}な', a: 'lüks — {豪華|ごうか}なホテルに{泊|と}まりました。' },
          { q: '{景品|けいひん}', a: 'ödül — ビンゴの{景品|けいひん}はテレビです。' },
          { q: '{定時|ていじ}', a: 'mesai bitimi — {今日|きょう}は{定時|ていじ}に{帰|かえ}ります。' },
          { q: '{幹事|かんじ}', a: 'organizatör — {忘年会|ぼうねんかい}の{幹事|かんじ}をすることになりました。' },
        ],
      },
    ],
    quiz: [
      {
        q: '「{見|み}ましたか」の{尊敬語|そんけいご}は？',
        opts: [
          'ご{覧|らん}になりましたか',
          '{拝見|はいけん}しましたか',
          '{見|み}られましたか',
          'お{見|み}えしましたか',
        ],
        a: 0,
        why: '見る → ご覧になる (karşının eylemi). 拝見する kendi eylemin için (謙譲語).',
      },
      {
        q: '「{食|た}べましたか」の{尊敬語|そんけいご}は？',
        opts: ['{召|め}し{上|あ}がりましたか', 'いただきましたか', '{食|た}べさせましたか', 'お{食|た}べしましたか'],
        a: 0,
        why: '食べる → 召し上がる. いただく kendin için.',
      },
      {
        q: '「{来|き}ませんか」の{尊敬語|そんけいご}は？',
        opts: ['いらっしゃいませんか', 'まいりませんか', 'うかがいませんか', '{来|こ}られますか'],
        a: 0,
        why: '来る → いらっしゃる. まいる／うかがう kendin için.',
      },
      {
        q: '「{来|き}てもらえませんか」をもっと{丁寧|ていねい}に。',
        opts: [
          '{来|き}ていただけませんか',
          '{来|き}てくださいませんでした',
          '{来|き}てあげませんか',
          '{来|き}させてもらえませんか',
        ],
        a: 0,
        why: 'もらう → いただく.',
      },
      {
        q: '「よければ{一緒|いっしょ}にどうですか」を{敬語|けいご}に。',
        opts: [
          'よろしければご{一緒|いっしょ}にいかがですか',
          'よかったら{一緒|いっしょ}にどう？',
          'よければご{一緒|いっしょ}でございますか',
          'よろしいので{一緒|いっしょ}にどうですか',
        ],
        a: 0,
        why: 'よければ→よろしければ, どう→いかが.',
      },
      {
        q: 'お{知|し}らせの「{社員各位|しゃいんかくい}」の{意味|いみ}は？',
        opts: ['tüm çalışanlara', 'çalışan sayısı', 'kıdemli çalışanlar', 'yeni çalışanlar'],
        a: 0,
        why: '各位 = yazının hitap ettiği herkes.',
      },
      {
        q: '{歓迎会|かんげいかい}の{出欠|しゅっけつ}はいつまでに{連絡|れんらく}しますか。',
        opts: [
          '4{月|がつ}30{日|にち}の{定時|ていじ}まで',
          '5{月|がつ}7{日|か}の18{時|じ}まで',
          '4{月|がつ}{吉日|きちじつ}まで',
          '5{月|がつ}10{日|か}まで',
        ],
        a: 0,
        why: '「出欠は4月30日（金）定時までに」.',
      },
      {
        q: '{歓迎会|かんげいかい}の{会費|かいひ}は？',
        opts: [
          '{無料|むりょう}（{福利厚生費|ふくりこうせいひ}）',
          '3,000{円|えん}',
          '{各自|かくじ}{払|はら}う',
          '{先輩|せんぱい}が{払|はら}う',
        ],
        a: 0,
        why: '「会費：無料（福利厚生費より）」.',
      },
      {
        q: '「{福利厚生費|ふくりこうせいひ}」っていうのは？',
        opts: ['şirketin maaş dışı çalışan hizmetleri gideri', 'maaş', 'vergi', 'eğitim ücreti'],
        a: 0,
        why: '給料以外のサービス = maaş dışı hizmetler.',
      },
      {
        q: '{納涼祭|のうりょうさい}で19{時|じ}から{何|なに}がありますか。',
        opts: ['{花火大会|はなびたいかい}', '{盆踊|ぼんおど}り', 'ビンゴゲーム', 'カラオケ{大会|たいかい}'],
        a: 0,
        why: '19:00〜花火大会.',
      },
      {
        q: '「{盛|も}り{上|あ}がる」の{意味|いみ}は？',
        opts: ['ortam canlanmak', 'yüksek yere çıkmak', 'yemek artmak', 'sinirlenmek'],
        a: 0,
        why: '先輩が来ると盛り上がる = siz gelince ortam canlanıyor.',
      },
    ],
  },
]
