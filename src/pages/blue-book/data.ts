import type { Lesson } from '@/components/textbook/types'

/**
 * The school's blue book, unit by unit. A new unit is one more object here.
 * Source: photos in assets/ss_data/blue-book/.
 */
export const LESSONS: Lesson[] = [
  {
    id: '1-1',
    title: '1課－1 · ウェルカムパーティー',
    sub: 'Etkinlik afişi · 〜において · 〜上で · 〜てほしい',
    goals: [
      'Bir etkinlik afişini okuyup yer, zaman, ücret ve başvuru bilgisini bulabilmek.',
      'Resmî yer/durum ifadesi: 〜において／〜における.',
      'Sıra bildirmek: 〜した上で.',
      'Başkasından bir şey istemek: 〜てほしい／〜てもらいたい.',
    ],
    readings: [
      {
        title: 'チャレンジ · {友達|ともだち}を{作|つく}ろう！ウェルカムパーティー',
        intro: 'Bir etkinliğe katılmak için ilan panosuna bakarken aşağıdaki afişi buldun (さくら市交流協会).',
        lines: [
          {
            who: '',
            jp: 'イベントに{参加|さんか}しようと{思|おも}って{掲示板|けいじばん}を{見|み}ていたら、{下|した}のポスターを{見|み}つけました。',
            tr: 'Bir etkinliğe katılmayı düşünüp ilan panosuna bakarken aşağıdaki afişi buldum.',
          },
          {
            who: '',
            jp: 'さくら{公園|こうえん}のバーベキュー{広場|ひろば}[[において]]、ウェルカムパーティーを{行|おこな}います。',
            tr: 'Sakura Parkı’nın barbekü alanında bir hoş geldin partisi düzenliyoruz.',
          },
          {
            who: '',
            jp: '{新|あたら}しく{日本|にほん}に{来|き}た{外国人|がいこくじん}の{方|かた}、「{日本人|にほんじん}の{友達|ともだち}がなかなかできない！」と{思|おも}っている{外国人|がいこくじん}の{方|かた}、{一緒|いっしょ}にバーベキューをしませんか。',
            tr: 'Japonya’ya yeni gelen yabancılar, “Bir türlü Japon arkadaş edinemiyorum!” diyen yabancılar, birlikte barbekü yapmaz mısınız?',
          },
          {
            who: '',
            jp: '{食|た}べながらおしゃべりしたり、ゲームをしたりして、{交流|こうりゅう}しましょう。{近|ちか}くの{大学|だいがく}の{学生|がくせい}もたくさん{来|き}ます。{生活便利|せいかつべんり}ガイドブックもプレゼント!!',
            tr: 'Yemek yerken sohbet edip oyun oynayarak kaynaşalım. Yakındaki üniversiteden de çok öğrenci geliyor. Günlük yaşam rehberi kitapçığı da hediye!',
          },
          {
            who: '',
            jp: '{日時|にちじ}：◇{月|がつ}△{日|にち}（{土|ど}）10:30～14:00ごろ',
            tr: 'Tarih ve saat: ◇ ay △ gün (cumartesi), 10:30 – yaklaşık 14:00',
          },
          {
            who: '',
            jp: '{場所|ばしょ}：さくら{公園|こうえん}（バーベキュー{広場|ひろば}）',
            tr: 'Yer: Sakura Parkı (barbekü alanı)',
          },
          {
            who: '',
            jp: '{参加募集人数|さんかぼしゅうにんずう}：{先着|せんちゃく}50{名|めい}',
            tr: 'Katılımcı sayısı: ilk gelen 50 kişi',
          },
          { who: '', jp: '{参加費|さんかひ}：300{円|えん}', tr: 'Katılım ücreti: 300 yen' },
          {
            who: '',
            jp: '{申|もう}し{込|こ}み{方法|ほうほう}：{電話|でんわ}または{協会窓口|きょうかいまどぐち}でお{申|もう}し{込|こ}みの[[上]]、{当日|とうじつ}{参加費|さんかひ}をお{支払|しはら}いください。どこに{住|す}んでいる{人|ひと}でも{参加|さんか}できます！',
            tr: 'Başvuru: telefonla ya da derneğin danışma masasından başvurduktan sonra ücreti etkinlik günü ödeyin. Nerede oturursanız oturun katılabilirsiniz!',
          },
          { who: '', jp: '＊{雨天中止|うてんちゅうし}!!', tr: '* Yağmur yağarsa iptal!' },
          {
            who: '',
            jp: 'たくさんの{人|ひと}に{来|き}て[[ほしい]]です！{待|ま}ってまーす!!',
            tr: 'Çok kişinin gelmesini istiyoruz! Bekliyoruz!',
          },
        ],
        questions: [
          {
            q: 'パーティーはどこで{行|おこな}われますか。',
            a: 'Sakura Parkı’nın barbekü alanında (さくら公園のバーベキュー広場)',
          },
          { q: '{何時|なんじ}から{何時|なんじ}までですか。', a: '10:30’dan yaklaşık 14:00’e kadar' },
          { q: '{何人|なんにん}{参加|さんか}できますか。', a: 'İlk gelen 50 kişi (先着50名)' },
          { q: '{参加費|さんかひ}はいくらで、いつ{払|はら}いますか。', a: '300 yen; etkinlik günü (当日) ödenir' },
          { q: 'どうやって{申|もう}し{込|こ}みますか。', a: 'Telefonla ya da derneğin danışma masasından (窓口)' },
          { q: '{雨|あめ}の{日|ひ}はどうなりますか。', a: 'İptal edilir (雨天中止)' },
        ],
      },
    ],
    grammar: [
      {
        title: '〜において／〜における N',
        form: 'N ＋ において　·　N ＋ における ＋ N',
        meaning:
          '<b>“~de (yer ya da durum)”</b> — で’nin resmî, yazı dili karşılığı (改まった表現). Afişte, haberde, konuşmada kullanılır. Ardından isim gelirse <b>における</b> olur. <span class="text-ink-soft">N2 ★★★</span>',
        note: 'Gündelik, küçük yerlerde kullanılmaz: 私のうち<b>において</b>パーティー ✗ → 私のうち<b>で</b> ✓',
        examples: [
          [
            'ウェルカムパーティーはさくら{公園|こうえん}[[において]]{行|おこな}われる{予定|よてい}です。',
            'Hoş geldin partisinin Sakura Parkı’nda yapılması planlanıyor.',
          ],
          [
            'さくら{公園|こうえん}のバーベキュー{広場|ひろば}[[において]]、ウェルカムパーティーを{行|おこな}います。',
            'Sakura Parkı’nın barbekü alanında hoş geldin partisi düzenliyoruz. (metinden)',
          ],
          [
            '{日本|にほん}[[における]]{自動車産業|じどうしゃさんぎょう}の{発展|はってん}',
            'Japonya’daki otomobil sanayisinin gelişimi',
          ],
        ],
      },
      {
        title: '〜{上|うえ}（で）',
        form: 'V た{形|けい}／N の ＋ {上|うえ}（で）',
        meaning:
          '<b>“~dıktan sonra (önce onu yapıp)”</b> — 〜てから／〜たあとで anlamında, biraz resmî (少し硬い言い方). Önce bir işi tamamlayıp ona dayanarak sonrakini yap. <span class="text-ink-soft">N2 ★★★</span>',
        note: 'N, “N する” biçiminde kullanılan isim olur: 確認<b>の上</b>, 申し込み<b>の上</b>. Gündelik sıralama için 〜てから daha doğal.',
        examples: [
          [
            '{金額|きんがく}を{確認|かくにん}した[[上で]]{領収書|りょうしゅうしょ}にサインをしてください。',
            'Tutarı kontrol ettikten sonra makbuzu imzalayın.',
          ],
          [
            '{電話|でんわ}または{協会窓口|きょうかいまどぐち}でお{申|もう}し{込|こ}みの[[上]]、{当日|とうじつ}{参加費|さんかひ}をお{支払|しはら}いください。',
            'Telefonla ya da danışmadan başvurduktan sonra ücreti etkinlik günü ödeyin. (metinden)',
          ],
        ],
      },
      {
        title: '〜てほしい／〜てもらいたい',
        form: 'V て{形|けい} ＋ ほしい　·　V ナイ{形|けい} ＋ ないでほしい',
        meaning:
          '<b>“(Başkasının) ~ yapmasını istiyorum”</b> — başka bir kişinin ya da şeyin bir şey yapmasını / yapmamasını istemek. Yapacak kişi <b>に</b> ile gösterilir. <span class="text-ink-soft">N3 ★★</span>',
        note: 'Kendin yapmak istersen 〜たい: 私が行き<b>たい</b>. Başkası yapsın istersen: 友達に来て<b>ほしい</b>.',
        examples: [
          [
            'このイベントにはたくさんの{人|ひと}に{来|き}て[[ほしい]]です。',
            'Bu etkinliğe çok kişinin gelmesini istiyoruz.',
          ],
          ['みんなに{食|た}べて[[もらいたい]]と{思|おも}って。', 'Herkesin yemesini istedim de.'],
          ['{忙|いそが}しいので、やめないで[[ほしい]]と{言|い}われた。', 'Yoğun olduğumuz için bırakmamamı istediler.'],
        ],
      },
    ],
    words: [
      ['{掲示板|けいじばん}', 'ilan panosu'],
      ['{参加|さんか}する', 'katılmak'],
      ['{交流|こうりゅう}', 'kaynaşma, etkileşim'],
      ['{協会|きょうかい}', 'dernek'],
      ['{広場|ひろば}', 'meydan, açık alan'],
      ['{行|おこな}う', 'düzenlemek, yapmak'],
      ['{日時|にちじ}', 'tarih ve saat'],
      ['{募集|ぼしゅう}', 'alım, katılımcı arama'],
      ['{先着|せんちゃく}', 'ilk gelen'],
      ['{参加費|さんかひ}', 'katılım ücreti'],
      ['{申|もう}し{込|こ}む', 'başvurmak'],
      ['{窓口|まどぐち}', 'danışma / gişe'],
      ['{当日|とうじつ}', 'o gün (etkinlik günü)'],
      ['{支払|しはら}う', 'ödemek'],
      ['{雨天中止|うてんちゅうし}', 'yağmurda iptal'],
      ['{金額|きんがく}', 'tutar, miktar'],
      ['{確認|かくにん}する', 'kontrol etmek'],
      ['{領収書|りょうしゅうしょ}', 'makbuz'],
      ['{注意事項|ちゅういじこう}', 'dikkat edilecek hususlar'],
      ['{問|と}い{合|あ}わせ', 'bilgi alma, soru'],
      ['{履歴書|りれきしょ}', 'özgeçmiş'],
      ['{面接|めんせつ}', 'mülakat'],
      ['{研究|けんきゅう}', 'araştırma'],
      ['{産業|さんぎょう}', 'sanayi'],
      ['{発展|はってん}', 'gelişme'],
      ['{人生|じんせい}', 'hayat'],
    ],
    exercises: [
      {
        title: '1. 〜において／〜における',
        items: [
          {
            q: 'スピーチコンテストは{渋谷文化|しぶやぶんか}センターにおいて（　）。',
            a: '{行|おこな}われます',
            note: 'において resmî; fiil de resmî seçilir.',
          },
          {
            q: '{私|わたし}の{研究|けんきゅう}テーマは、{日本|にほん}［において・における］{自動車産業|じどうしゃさんぎょう}の{発展|はってん}です。',
            hint: 'Doğru olanı seç.',
            a: 'における',
            note: 'Arkasından isim (自動車産業) geliyor → における.',
          },
          {
            q: '{人生|じんせい}において{一番大切|いちばんたいせつ}なものは（　）だと{思|おも}います。',
            hint: 'Serbest.',
            a: '{健康|けんこう}',
            note: 'Örnek. 家族／友達 da olur.',
          },
          {
            q: '{今晩|こんばん}、{私|わたし}のうち［において・で］パーティーがあります。',
            hint: 'Doğru olanı seç.',
            a: 'で',
            note: 'Kendi evin gibi gündelik yerde において kullanılmaz.',
          },
        ],
      },
      {
        title: '2. 〜上（で）',
        items: [
          {
            q: '〈イベント{案内|あんない}〉{注意事項|ちゅういじこう}をよく（　）、お{申込|もうしこ}みください。',
            a: '{読|よ}んだ{上|うえ}で',
            note: 'お読みの上 de olur.',
          },
          {
            q: '〈アルバイト{募集|ぼしゅう}〉{電話|でんわ}でお{問|と}い{合|あ}わせの{上|うえ}、（　）を{持|も}って{面接|めんせつ}に{来|き}てください。',
            a: '{履歴書|りれきしょ}',
          },
          {
            q: '{私|わたし}はいつも{次|つぎ}の{日|ひ}の{服|ふく}を［{用意|ようい}した{上|うえ}で・{用意|ようい}してから］{寝|ね}ます。',
            hint: 'Doğru olanı seç.',
            a: '{用意|ようい}してから',
            note: 'Gündelik alışkanlık → 〜てから. 上で resmî bir işlem / karar öncesi kullanılır.',
          },
        ],
      },
      {
        title: '3. 〜てほしい／〜てもらいたい',
        items: [
          {
            q: 'A：Bさん、どうぞ。B：わあ、おいしそう。Aさんが{作|つく}ったの？A：うん、みんなに（　）と{思|おも}って。',
            a: '{食|た}べてほしい',
            note: '食べてもらいたい da olur.',
          },
          {
            q: 'アルバイト{先|さき}の{店長|てんちょう}にやめたいと{言|い}ったら、{忙|いそが}しいので（　）と{言|い}われた。',
            a: 'やめないでほしい',
            note: 'Olumsuz istek: ナイ形 + ないでほしい.',
          },
        ],
      },
    ],
    quiz: [
      {
        q: 'パーティーはさくら{公園|こうえん}（　）{行|おこな}われます。',
        opts: ['において', 'における', 'によって', 'について'],
        a: 0,
        why: 'Yer + fiil → において (resmî で).',
      },
      {
        q: '{日本|にほん}（　）{自動車産業|じどうしゃさんぎょう}の{発展|はってん}',
        opts: ['における', 'において', 'にとって', 'にかけて'],
        a: 0,
        why: 'Arkasından isim geliyor → における.',
      },
      {
        q: '{今晩|こんばん}、{私|わたし}のうち（　）パーティーがあります。',
        opts: ['で', 'において', 'における', 'にとって'],
        a: 0,
        why: 'Gündelik küçük yer → で.',
      },
      {
        q: '{金額|きんがく}を{確認|かくにん}した（　）、サインをしてください。',
        opts: ['{上|うえ}で', 'うちに', 'わりに', 'ほど'],
        a: 0,
        why: 'Önce kontrol et, sonra imzala → 上で.',
      },
      {
        q: 'お{申|もう}し{込|こ}み（　）{上|うえ}、{参加費|さんかひ}をお{支払|しはら}いください。',
        opts: ['の', 'に', 'を', 'が'],
        a: 0,
        why: 'N + の + 上.',
      },
      {
        q: 'たくさんの{人|ひと}に{来|き}て（　）です。',
        opts: ['ほしい', 'たい', 'あげたい', 'くれたい'],
        a: 0,
        why: 'Başkasının gelmesini istemek → 〜てほしい.',
      },
      {
        q: '{店長|てんちょう}に「やめ（　）ほしい」と{言|い}われた。',
        opts: ['ないで', 'なくて', 'ず', 'ない'],
        a: 0,
        why: 'Olumsuz istek: 〜ないでほしい.',
      },
      {
        q: '「{先着|せんちゃく}50{名|めい}」の{意味|いみ}は？',
        opts: ['ilk gelen 50 kişi', 'en az 50 kişi', '50 yaş üstü', '50 yen'],
        a: 0,
        why: '先着 = önce gelen.',
      },
      {
        q: '「{雨天中止|うてんちゅうし}」の{意味|いみ}は？',
        opts: ['yağmurda iptal', 'yağmurda da yapılır', 'yağmurda ertelenir', 'kapalı alanda yapılır'],
        a: 0,
        why: '雨天 = yağmurlu hava, 中止 = iptal.',
      },
      {
        q: '{参加費|さんかひ}はいつ{払|はら}いますか。',
        opts: ['{当日|とうじつ}', '{申|もう}し{込|こ}みのとき', '{前|まえ}の{日|ひ}', '{払|はら}わない'],
        a: 0,
        why: 'Afiş: 当日参加費をお支払いください.',
      },
    ],
  },
  {
    id: '1-2',
    title: '1課－2 · {交流会|こうりゅうかい}に{誘|さそ}う',
    sub: 'Arkadaşı davet · 〜よね · 〜とか〜とか · 〜だけ',
    goals: [
      'Arkadaşına bir etkinliği anlatıp davet edebilmek.',
      'Teyit istemek: 〜よね.',
      'Örnek sıralamak: 〜とか〜とか.',
      '“~ebildiği kadar” demek: 〜だけ.',
    ],
    readings: [
      {
        title: '{使|つか}ってみよう · {交流会|こうりゅうかい}',
        intro: 'ワン (ワ) ilan panosunda gördüğü kaynaşma partisine Maryam’ı (マ) davet ediyor.',
        lines: [
          { who: 'ワ', jp: '{掲示板|けいじばん}のお{知|し}らせ{見|み}た？', tr: 'Panodaki duyuruyu gördün mü?' },
          {
            who: 'マ',
            jp: 'ううん、まだ。{何|なに}かおもしろそうなイベントあった？',
            tr: 'Hayır, daha görmedim. İlginç bir etkinlik var mıydı?',
          },
          {
            who: 'ワ',
            jp: 'うん。{来週|らいしゅう}、{交流会|こうりゅうかい}があるんだって。{一緒|いっしょ}に{行|い}ってみない？',
            tr: 'Evet. Haftaya kaynaşma partisi varmış. Birlikte gitmeyi denemez miyiz?',
          },
          { who: 'マ', jp: '{交流会|こうりゅうかい}かあ。', tr: 'Kaynaşma partisi ha…' },
          {
            who: 'ワ',
            jp: 'うん。マリヤムさん、{日本人|にほんじん}と{友達|ともだち}になりたいって{言|い}ってた[[よね]]。{大学生|だいがくせい}も{来|く}るって{書|か}いてあるし、とてもいい{機会|きかい}だと{思|おも}うよ。',
            tr: 'Evet. Maryam, Japonlarla arkadaş olmak istiyorum demiştin, değil mi? Üniversite öğrencileri de gelecekmiş, bence çok iyi bir fırsat.',
          },
          {
            who: 'マ',
            jp: 'うーん、{行|い}ってみたいけど……。どんなことするの？',
            tr: 'Hmm, gitmek isterim ama… Neler yapılıyor?',
          },
          {
            who: 'ワ',
            jp: 'バーベキュー[[とか]]ゲーム[[とか]]を{一緒|いっしょ}にしたり、{生活|せいかつ}の{役|やく}に{立|た}つ{情報|じょうほう}を{教|おし}えてもらえたりするらしいよ。',
            tr: 'Barbekü, oyun falan birlikte yapılıyor, günlük hayatta işe yarayan bilgiler de öğretiliyormuş.',
          },
          { who: 'マ', jp: 'ふーん。', tr: 'Hmm.' },
          {
            who: 'ワ',
            jp: '{新|あたら}しい{友達|ともだち}ができたらラッキーだし、{行|い}ってみようよ。',
            tr: 'Yeni arkadaş edinirsen ne güzel olur, hadi gidip görelim.',
          },
          { who: 'マ', jp: 'そうだね。じゃ、{行|い}ってみようかな……。', tr: 'Haklısın. O zaman gideyim mi acaba…' },
          {
            who: 'ワ',
            jp: 'そうだよ。{行|い}こうよ。{定員|ていいん}があるから、{行|い}くならできる[[だけ]]{早|はや}く{申|もう}し{込|こ}んだほうがいいらしいよ。',
            tr: 'Evet, gidelim. Kontenjan varmış, gideceksen mümkün olduğunca erken başvurmak iyiymiş.',
          },
          {
            who: 'マ',
            jp: 'そっか。じゃ、{行|い}くかどうかできるだけ{早|はや}く{決|き}めるね。',
            tr: 'Anladım. O zaman gidip gitmeyeceğime en kısa sürede karar veririm.',
          },
        ],
        questions: [
          {
            q: 'ワンさんはマリヤムさんをどこに{誘|さそ}いましたか。',
            a: 'Haftaya yapılacak kaynaşma partisine (交流会)',
          },
          {
            q: 'マリヤムさんは{前|まえ}に{何|なん}と{言|い}っていましたか。',
            a: 'Japonlarla arkadaş olmak istediğini',
          },
          {
            q: '{交流会|こうりゅうかい}では{何|なに}をしますか。',
            a: 'Barbekü, oyun; günlük hayata yarayan bilgiler öğretiliyor',
          },
          { q: 'どうして{早|はや}く{申|もう}し{込|こ}んだほうがいいですか。', a: 'Kontenjan (定員) olduğu için' },
        ],
      },
    ],
    grammar: [
      {
        title: '〜よね',
        form: '{文|ぶん} ＋ よね',
        meaning:
          '<b>“~, değil mi?”</b> — bildiğini sandığın bir şeyi teyit ederken ya da karşıdakinin onayını beklerken kullanılır (確認・同意を求める).',
        note: 'Karşıdakinin bilmediği bir bilgiyi verirken / düzeltirken <b>よ</b>: 10時からです<b>よ</b>. よね sadece teyit içindir.',
        examples: [
          ['{確|たし}か、{明日|あした}テストだ[[よね]]。', 'Yanılmıyorsam yarın sınav var, değil mi?'],
          [
            'A：Bさん、{来週|らいしゅう}の{飲|の}み{会|かい}には{行|い}けないんだ[[よね]]。B：うん、{残念|ざんねん}だけど{用事|ようじ}があるから。',
            'A: B, haftaya içmeye gelemiyorsun, değil mi? B: Evet, ne yazık ki işim var.',
          ],
          [
            'マリヤムさん、{日本人|にほんじん}と{友達|ともだち}になりたいって{言|い}ってた[[よね]]。',
            'Maryam, Japonlarla arkadaş olmak istiyorum demiştin, değil mi? (metinden)',
          ],
        ],
      },
      {
        title: '〜とか〜とか',
        form: '{普通形|ふつうけい}（ナA（だ）／N（だ））＋ とか',
        meaning:
          '<b>“~, ~ gibi; ~ falan ~ falan”</b> — örnek sayarken (〜や〜など’nin konuşma hâli). Fiil ve cümlelerle de kullanılır. <span class="text-ink-soft">N3 ★★</span>',
        examples: [
          [
            'うん、{大好|だいす}き。プリン[[とか]]ゼリー[[とか]]{甘|あま}くてやわらかい{物|もの}が{好|す}き。',
            'Evet, bayılırım. Puding, jöle gibi tatlı ve yumuşak şeyleri severim.',
          ],
          [
            'えっ、{海|うみ}へ{行|い}く[[とか]]、{美術館|びじゅつかん}へ{行|い}く[[とか]]してみたら？',
            'Ne? Denize gitmek, müzeye gitmek gibi bir şey yapsana?',
          ],
          [
            'バーベキュー[[とか]]ゲーム[[とか]]を{一緒|いっしょ}にしたり…',
            'Barbekü, oyun falan birlikte yapıp… (metinden)',
          ],
        ],
      },
      {
        title: '〜だけ／〜だけの N',
        form: '{普通形|ふつうけい}の{肯定形|こうていけい}（ナAな）＋ だけ',
        meaning:
          '<b>“~ebildiği / istediği kadar (hepsini)”</b> — yapılabilen ya da istenen miktarın tamamı. <span class="text-ink-soft">N3 ★</span>',
        note: 'N ile kullanılmaz. Genelde olasılık fiilleri ve istek ifadeleriyle gelir: 〜られる, ほしい, 〜たい, 好きな, 必要な.',
        examples: [
          ['{遠慮|えんりょ}しないで、{好|す}きな[[だけ]]{食|た}べてください。', 'Çekinmeden istediğin kadar ye.'],
          [
            '{試合|しあい}に{勝|か}つために、やれる[[だけ]]のことを{全部|ぜんぶ}しておきたいです。',
            'Maçı kazanmak için yapabileceğim her şeyi yapmak istiyorum.',
          ],
          [
            '{映画|えいが}を{見|み}て{泣|な}きたい[[だけ]]{泣|な}いたら{気分|きぶん}がすっきりした。',
            'Filmi izleyip istediğim kadar ağlayınca rahatladım.',
          ],
          [
            'できる[[だけ]]{早|はや}く{申|もう}し{込|こ}んだほうがいいらしいよ。',
            'Mümkün olduğunca erken başvurmak iyiymiş. (metinden)',
          ],
        ],
      },
    ],
    words: [
      ['お{知|し}らせ', 'duyuru'],
      ['{交流会|こうりゅうかい}', 'kaynaşma partisi'],
      ['{機会|きかい}', 'fırsat'],
      ['{役|やく}に{立|た}つ', 'işe yaramak'],
      ['{情報|じょうほう}', 'bilgi'],
      ['{定員|ていいん}', 'kontenjan'],
      ['{決|き}める', 'karar vermek'],
      ['{確|たし}か', 'yanılmıyorsam'],
      ['{飲|の}み{会|かい}', 'içki buluşması'],
      ['{用事|ようじ}', 'iş, yapılacak şey'],
      ['{残念|ざんねん}', 'yazık'],
      ['{甘|あま}い', 'tatlı'],
      ['{美術館|びじゅつかん}', 'sanat müzesi'],
      ['{遠慮|えんりょ}する', 'çekinmek'],
      ['{試合|しあい}', 'maç'],
      ['{勝|か}つ', 'kazanmak'],
      ['{泣|な}く', 'ağlamak'],
      ['すっきりする', 'ferahlamak'],
      ['{会議|かいぎ}', 'toplantı'],
      ['{貸|か}す', 'ödünç vermek'],
      ['{返|かえ}す', 'geri vermek'],
      ['{飲|の}み{放題|ほうだい}', 'sınırsız içecek'],
      ['{幹事|かんじ}', 'organizatör (parti)'],
      ['お{正月|しょうがつ}', 'yılbaşı tatili'],
    ],
    exercises: [
      {
        title: '4. 〜よね',
        items: [
          {
            q: 'A：{明日|あした}テストだって、Cさんが{言|い}うんだけど、（　）よね？B：うん、そうだよ。',
            hint: 'Teyit iste.',
            a: 'テストはあさってだった',
            note: 'Örnek. Bildiğini sandığın bilgiyi teyit et: 明日じゃなかった／来週だった da olur.',
          },
          {
            q: '〈{音楽|おんがく}を{聞|き}いていて〉A：このバンド、{本当|ほんとう}に（　）。B：うん。',
            a: 'かっこいいよね',
            note: 'Karşıdan onay bekleniyor → よね.',
          },
          {
            q: 'A：{会議|かいぎ}は11{時|じ}からですよね。B：いえ、10{時|じ}からです［よ・ね］。',
            hint: 'Doğru olanı seç.',
            a: 'よ',
            note: 'Karşıdakinin bilmediği / yanlış bildiği bilgiyi düzeltirken よ.',
          },
        ],
      },
      {
        title: '5. 〜とか〜とか',
        items: [
          {
            q: 'A：Bさんの{国|くに}の{料理|りょうり}ってどんなのがあるの？B：うーん、{有名|ゆうめい}なのは（　）とか（　）とかかな。',
            hint: 'Kendi ülkeni anlat.',
            a: 'ケバブ／バクラヴァ',
            note: 'Örnek (Türkiye).',
          },
          {
            q: '{彼|かれ}にお{金|かね}を{貸|か}していますが、（　）とか（　）とか{言|い}って、{全然|ぜんぜん}{返|かえ}してくれません。',
            a: '{今|いま}お{金|かね}がない／{来月|らいげつ}{返|かえ}す',
            note: 'Örnek. Cümle de とか ile sayılabilir.',
          },
        ],
      },
      {
        title: '6. 〜だけ／〜だけのN',
        items: [
          {
            q: '〈パーティーで〉{幹事|かんじ}：{今日|きょう}は{飲|の}み{放題|ほうだい}なので、{好|す}きなだけ（　）ください！',
            a: '{飲|の}んで',
          },
          {
            q: 'お{正月|しょうがつ}などの{長|なが}い{休|やす}みは、（　）だけ{食|た}べ、（　）だけ{寝|ね}るという{人|ひと}が{多|おお}い。',
            a: '{食|た}べたい／{寝|ね}たい',
            note: '食べられる／寝られる da olur.',
          },
        ],
      },
    ],
    quiz: [
      {
        q: '{確|たし}か、{明日|あした}テストだ（　）。',
        opts: ['よね', 'よ', 'か', 'わ'],
        a: 0,
        why: 'Bildiğini teyit ediyor → よね.',
      },
      {
        q: 'A：{会議|かいぎ}は11{時|じ}からですよね。B：いえ、10{時|じ}からです（　）。',
        opts: ['よ', 'よね', 'ね', 'か'],
        a: 0,
        why: 'Yanlışı düzeltip yeni bilgi veriyor → よ.',
      },
      {
        q: 'プリン（　）ゼリー（　）{甘|あま}い{物|もの}が{好|す}き。',
        opts: ['とか／とか', 'も／も', 'の／の', 'だけ／だけ'],
        a: 0,
        why: 'Örnek sayma → 〜とか〜とか.',
      },
      {
        q: '{海|うみ}へ{行|い}く（　）、{美術館|びじゅつかん}へ{行|い}くとかしてみたら？',
        opts: ['とか', 'だけ', 'ほど', 'わりに'],
        a: 0,
        why: 'Fiil ile de とか kullanılır.',
      },
      {
        q: '{遠慮|えんりょ}しないで、{好|す}きな（　）{食|た}べてください。',
        opts: ['だけ', 'ほど', 'とか', 'ばかり'],
        a: 0,
        why: 'İstediğin kadar → 好きなだけ.',
      },
      {
        q: '{試合|しあい}に{勝|か}つために、やれる（　）のことを{全部|ぜんぶ}しておきたい。',
        opts: ['だけ', 'ほど', 'まで', 'しか'],
        a: 0,
        why: 'Yapabileceğin her şey → やれるだけのこと.',
      },
      {
        q: '「〜だけ（〜ebildiği kadar）」と{一緒|いっしょ}に{使|つか}わないのはどれ？',
        opts: ['N（{名詞|めいし}）', '{可能動詞|かのうどうし}', '〜たい', '{好|す}きな'],
        a: 0,
        why: 'Bu anlamda N ile kullanılmaz.',
      },
      {
        q: '{定員|ていいん}があるから、できるだけ{早|はや}く（　）ほうがいい。',
        opts: ['{申|もう}し{込|こ}んだ', '{申|もう}し{込|こ}む', '{申|もう}し{込|こ}んで', '{申|もう}し{込|こ}み'],
        a: 0,
        why: '〜たほうがいい: tavsiye.',
      },
      {
        q: '「{定員|ていいん}」の{意味|いみ}は？',
        opts: ['kontenjan', 'personel', 'ücret', 'başvuru'],
        a: 0,
        why: '定員 = belirlenmiş kişi sayısı.',
      },
      {
        q: '「{役|やく}に{立|た}つ」の{意味|いみ}は？',
        opts: ['işe yaramak', 'ayağa kalkmak', 'rol oynamak', 'yardım istemek'],
        a: 0,
        why: '役に立つ = faydalı olmak.',
      },
    ],
  },
  {
    id: '1-3',
    title: '1課－3 · {天気予報|てんきよほう}',
    sub: 'Hava durumu · 〜でしょう · 〜から〜にかけて · 〜と',
    goals: [
      'Hava durumu sunumunu anlayabilmek (televizyon, radyo).',
      'Tahmin bildirmek: 〜でしょう／〜だろう.',
      'Zaman ve yer aralığı söylemek: 〜から〜にかけて.',
      'Arkadaşını bir etkinliğe davet edebilmek.',
    ],
    readings: [
      {
        title: '{使|つか}ってみよう · {天気予報|てんきよほう}',
        intro:
          'Televizyonda sunucu (キ = キャスター) ile meteoroloji uzmanı (気 = 気象予報士) hafta sonu havasını konuşuyor.',
        lines: [
          {
            who: 'キ',
            jp: '{明日|あした}からのお{天気|てんき}はどうですか。',
            tr: 'Yarından itibaren hava nasıl olacak?',
          },
          {
            who: '気',
            jp: 'はい、{金曜日|きんようび}は{一日中|いちにちじゅう}、いい{天気|てんき}になりそうです。{青空|あおぞら}が{広|ひろ}がる[[でしょう]]。{日中|にっちゅう}は{今日|きょう}より4{度|ど}{高|たか}く、{最高気温|さいこうきおん}は25{度|ど}の{見込|みこ}みです。{汗|あせ}ばむ{陽気|ようき}になりそうです。',
            tr: 'Evet, cuma günü bütün gün güzel bir hava olacak gibi. Gökyüzü masmavi açılacak. Gündüz bugünden 4 derece yüksek, en yüksek sıcaklığın 25 derece olması bekleniyor. Hafif terletecek kadar ılık bir hava olacak.',
          },
          {
            who: 'キ',
            jp: '{洗濯日和|せんたくびより}になりそうですね。',
            tr: 'Çamaşır yıkamak için tam bir gün olacak gibi.',
          },
          {
            who: '気',
            jp: 'そうですね。{夜|よる}もきれいな{星空|ほしぞら}が{見|み}られる[[でしょう]]。{土曜日|どようび}の{天気|てんき}は{晴|は}れのち{雨|あめ}になりそうです。{午前中|ごぜんちゅう}は{前日|ぜんじつ}の{天気|てんき}が{続|つづ}いて、{青空|あおぞら}が{見|み}られますが、{夕方|ゆうがた}[[から]]{日曜日|にちようび}の{朝|あさ}[[にかけて]]{雨|あめ}になりそうです。',
            tr: 'Evet. Gece de güzel bir yıldızlı gökyüzü görülecek. Cumartesi hava açık, sonra yağmurlu olacak gibi. Öğleden önce önceki günün havası sürüp mavi gökyüzü görülecek ama akşamüstünden pazar sabahına kadar yağmur bekleniyor.',
          },
          {
            who: 'キ',
            jp: 'お{出|で}かけの{方|かた}は{傘|かさ}があったほうがよさそうですね。',
            tr: 'Dışarı çıkacakların yanına şemsiye alması iyi olacak gibi.',
          },
          {
            who: '気',
            jp: 'はい。{折|お}りたたみ{傘|がさ}がある[[と]]{便利|べんり}でしょう。{続|つづ}いて{日曜日|にちようび}のお{天気|てんき}です。{日曜日|にちようび}の{朝|あさ}も{雨|あめ}が{続|つづ}くでしょう。{日中|にっちゅう}のお{天気|てんき}は{曇|くも}りときどき{雨|あめ}、{気温|きおん}は{平年並|へいねんな}みの{予想|よそう}ですが、{風|かぜ}が{強|つよ}くなりそうです。{夜|よる}は{肌寒|はだざむ}く{感|かん}じるかもしれません。',
            tr: 'Evet. Katlanır şemsiye olursa kullanışlı olur. Sırada pazar günün havası var. Pazar sabahı da yağmur sürecek. Gündüz bulutlu, ara ara yağmurlu; sıcaklık mevsim normallerinde bekleniyor ama rüzgâr sertleşecek gibi. Gece biraz serin hissedilebilir.',
          },
          {
            who: 'キ',
            jp: 'そうですか。お{帰|かえ}りが{遅|おそ}くなりそうな{方|かた}は{上着|うわぎ}があったほうがいいですね。',
            tr: 'Öyle mi. Eve geç dönecek olanların yanına ceket alması iyi olur.',
          },
          { who: '気', jp: 'はい、そうですね。', tr: 'Evet, öyle.' },
        ],
        questions: [
          {
            q: '{金曜日|きんようび}の{最高気温|さいこうきおん}は{何度|なんど}ですか。',
            a: '25度 (bugünden 4 derece yüksek)',
          },
          {
            q: '{土曜日|どようび}はいつ{雨|あめ}になりますか。',
            a: 'Akşamüstünden pazar sabahına kadar (夕方から日曜日の朝にかけて)',
          },
          {
            q: '{日曜日|にちようび}の{夜|よる}は{何|なに}があったほうがいいですか。',
            a: 'Ceket (上着) — gece serin olacak (肌寒い)',
          },
          {
            q: '「{洗濯日和|せんたくびより}」はどんな{日|ひ}ですか。',
            a: 'Çamaşırı yıkayıp kurutmak için ideal, güneşli gün',
          },
        ],
      },
    ],
    grammar: [
      {
        title: '〜でしょう／〜だろう',
        form: '{普通形|ふつうけい}（ナA／N：だ がつかない）＋ でしょう',
        meaning:
          '<b>“Muhtemelen ~, ~ olacak”</b> — kesin söyleyemediğin bir tahmin. Hava durumunda, haberlerde çok duyulur. だろう aynı anlamın sade (yazı/erkek konuşması) hâli.',
        note: 'Na-sıfat ve isimde だ düşer: 晴れ<b>だ</b>でしょう ✗ → 晴れでしょう ✓ · 静かでしょう ✓',
        examples: [
          ['{明日|あした}は{雨|あめ}が{降|ふ}る[[でしょう]]。', 'Yarın muhtemelen yağmur yağacak.'],
          ['{連休|れんきゅう}はどこも{混|こ}んでいる[[でしょう]]。', 'Uzun tatilde her yer muhtemelen kalabalık olur.'],
          [
            '{公園|こうえん}で{遊|あそ}んでいる{子|こ}どもを{迎|むか}えに{来|き}たのは、きっと{父親|ちちおや}[[だろう]]。',
            'Parkta oynayan çocuğu almaya gelen kişi büyük ihtimalle babasıdır.',
          ],
          ['{青空|あおぞら}が{広|ひろ}がる[[でしょう]]。', 'Gökyüzü masmavi açılacak. (metinden)'],
        ],
      },
      {
        title: '〜から〜にかけて',
        form: 'N ＋ から ＋ N ＋ にかけて',
        meaning:
          '<b>“~ den ~ e kadar (o aralıkta)”</b> — zaman ya da yer aralığı. Başı ve sonu kesin çizgiyle belli olmayan şeyler için kullanılır.',
        note: '〜から〜まで: başlangıç ve bitiş net (9:00〜17:00). 〜から〜にかけて: aralığın içinde bir yerde, yayılmış (hava, festival, yağmur).',
        examples: [
          [
            '{明日|あした}は{東北地方|とうほくちほう}[[から]]{関東地方|かんとうちほう}[[にかけて]]{天気|てんき}が{崩|くず}れるでしょう。',
            'Yarın Tohoku bölgesinden Kanto bölgesine kadar hava bozacak.',
          ],
          [
            '9{月|がつ}[[から]]10{月|がつ}[[にかけて]]、{各地|かくち}で{祭|まつ}りが{行|おこな}われます。',
            'Eylülden ekime kadar her yerde festivaller yapılır.',
          ],
          [
            '{夕方|ゆうがた}[[から]]{日曜日|にちようび}の{朝|あさ}[[にかけて]]{雨|あめ}になりそうです。',
            'Akşamüstünden pazar sabahına kadar yağmur bekleniyor. (metinden)',
          ],
        ],
      },
      {
        title: '〜と、A／V',
        form: '{普通形|ふつうけい}の{現在形|げんざいけい} ＋ と、A／V',
        meaning:
          '<b>“~ınca (her zaman) ~”</b> — bir şey olunca doğal olarak ortaya çıkan sonuç. Arkasından gelen kısımda çoğu zaman bir <b>değerlendirme ya da duygu</b> olur (便利だ, 助かる, 迷惑になる).',
        note: 'と’dan önce hep şimdiki zaman (sözlük/ない hâli): 置く<b>と</b> ✓ · 置いた<b>と</b> ✗',
        examples: [
          [
            'ここに{荷物|にもつ}を{置|お}く[[と]]、{迷惑|めいわく}になるから、あそこに{置|お}こう。',
            'Eşyayı buraya koyarsak (başkalarına) rahatsızlık olur, şuraya koyalım.',
          ],
          [
            'A：お{手伝|てつだ}いしましょうか。B：ありがとうございます。{手伝|てつだ}っていただける[[と]]、{助|たす}かります。',
            'A: Yardım edeyim mi? B: Teşekkürler. Yardım ederseniz çok iyi olur.',
          ],
          [
            '{折|お}りたたみ{傘|がさ}がある[[と]]{便利|べんり}でしょう。',
            'Katlanır şemsiye olursa kullanışlı olur. (metinden)',
          ],
        ],
      },
    ],
    boxes: [
      {
        title: '{天気予報|てんきよほう}でよく{聞|き}くことば・{表現|ひょうげん}',
        items: [
          ['〜のち…', '~, sonra … (晴れのち雨 = önce açık, sonra yağmur)'],
          ['ときどき…', 'ara ara … (曇りときどき雨)'],
          ['〜{一時|いちじ}…', 'bir süreliğine … (晴れ一時雨)'],
          ['{天気|てんき}が{崩|くず}れる', 'hava bozmak'],
          ['{天気|てんき}が{回復|かいふく}する', 'hava düzelmek'],
          ['（{平年|へいねん}）{並|な}み', 'mevsim normallerinde'],
          ['{汗|あせ}ばむ', 'hafif terlemek (ılık hava)'],
          ['{冷|ひ}え{込|こ}む', 'havanın iyice soğuması'],
          ['{梅雨|つゆ}', 'yağmur mevsimi (haziran–temmuz)'],
          ['{夏日|なつび}', 'en yüksek sıcaklığın 25°C’yi geçtiği gün'],
          ['{熱帯夜|ねったいや}', 'gece sıcaklığın 25°C altına inmediği gece'],
          ['{秋晴|あきば}れ', 'sonbaharın açık, berrak günü'],
          ['{蒸|む}し{暑|あつ}い', 'nemli ve sıcak, bunaltıcı'],
          ['{日差|ひざ}しが{強|つよ}い', 'güneş yakıcı'],
          ['{肌寒|はだざむ}い', 'serin, hafif üşütücü'],
          [
            '（お{出|で}かけ／{洗濯|せんたく}／{行楽|こうらく}…）{日和|びより}',
            '(gezmek / çamaşır / piknik…) için ideal gün',
          ],
          ['ぽかぽか', 'güneşli ve içi ısıtan ılık'],
          ['じめじめ', 'nemli, rutubetli'],
          ['からっと', 'kuru ve ferah (nem yok)'],
        ],
      },
      {
        title: '{友達|ともだち}を{誘|さそ}うときに{使|つか}う{表現|ひょうげん}',
        items: [
          ['よかったら、', 'istersen, …'],
          ['{時間|じかん}があったら、', 'vaktin olursa, …'],
          ['{興味|きょうみ}があったら、', 'ilgini çekerse, …'],
          ['{一緒|いっしょ}に〜ない？', 'birlikte ~ yapmaz mıyız? (ゆっくり誘う)'],
          ['{一緒|いっしょ}に〜てみない？', 'birlikte ~ yapmayı denemez misin?'],
          ['{一緒|いっしょ}に〜たいと{思|おも}って……', 'birlikte ~ yapmak istiyorum da… (yumuşak davet)'],
          ['{一緒|いっしょ}に〜てみようよ', 'hadi birlikte ~ deneyelim!'],
          [
            '{例|れい}：よかったら、{一緒|いっしょ}に{花火大会|はなびたいかい}に{行|い}ってみない？',
            'Örnek: İstersen birlikte havai fişek festivaline gitmeyi denemez miyiz?',
          ],
        ],
      },
    ],
    words: [
      ['{天気予報|てんきよほう}', 'hava durumu'],
      ['{気象予報士|きしょうよほうし}', 'meteoroloji uzmanı'],
      ['キャスター', 'sunucu (haber)'],
      ['{一日中|いちにちじゅう}', 'bütün gün'],
      ['{青空|あおぞら}', 'mavi gökyüzü'],
      ['{広|ひろ}がる', 'yayılmak, açılmak'],
      ['{日中|にっちゅう}', 'gündüz vakti'],
      ['{最高気温|さいこうきおん}', 'en yüksek sıcaklık'],
      ['{見込|みこ}み', 'beklenti, tahmin'],
      ['{陽気|ようき}', 'hava (mevsimin havası)'],
      ['{星空|ほしぞら}', 'yıldızlı gökyüzü'],
      ['{晴|は}れのち{雨|あめ}', 'açık, sonra yağmurlu'],
      ['{午前中|ごぜんちゅう}', 'öğleden önce'],
      ['{前日|ぜんじつ}', 'önceki gün'],
      ['{続|つづ}く', 'sürmek, devam etmek'],
      ['{折|お}りたたみ{傘|がさ}', 'katlanır şemsiye'],
      ['{曇|くも}り', 'bulutlu'],
      ['{予想|よそう}', 'tahmin'],
      ['{上着|うわぎ}', 'ceket, üstlük'],
      ['{連休|れんきゅう}', 'art arda tatil günleri'],
      ['{迎|むか}えに{来|く}る', 'almaya gelmek'],
      ['{各地|かくち}', 'her yer, çeşitli yerler'],
      ['{天気|てんき}が{崩|くず}れる', 'hava bozmak'],
      ['{天気|てんき}が{回復|かいふく}する', 'hava düzelmek'],
      ['{平年並|へいねんな}み', 'mevsim normali'],
      ['{汗|あせ}ばむ', 'hafif terlemek'],
      ['{冷|ひ}え{込|こ}む', 'havanın iyice soğuması'],
      ['{梅雨|つゆ}', 'yağmur mevsimi'],
      ['{夏日|なつび}', '25°C üstü gün'],
      ['{熱帯夜|ねったいや}', 'sıcak gece (25°C üstü)'],
      ['{秋晴|あきば}れ', 'sonbaharın açık günü'],
      ['{蒸|む}し{暑|あつ}い', 'nemli sıcak'],
      ['{日差|ひざ}しが{強|つよ}い', 'güneş yakıcı'],
      ['{肌寒|はだざむ}い', 'serin'],
      ['{洗濯日和|せんたくびより}', 'çamaşır için ideal gün'],
      ['ぽかぽか', 'ılık ve güneşli'],
      ['じめじめ', 'rutubetli'],
      ['からっと', 'kuru ve ferah'],
      ['{迷惑|めいわく}', 'rahatsızlık, zahmet'],
      ['{助|たす}かる', 'işine yaramak, kurtarmak'],
      ['{誘|さそ}う', 'davet etmek'],
      ['{興味|きょうみ}', 'ilgi'],
    ],
    exercises: [
      {
        title: '7. 〜でしょう／〜だろう',
        items: [
          {
            q: '{気象予報士|きしょうよほうし}：{東京|とうきょう}は{明日|あした}も（{晴|は}れです→　）でしょう。',
            hint: 'Kalıba uydur.',
            a: '{晴|は}れ（でしょう）',
            note: 'İsimde だ／です düşer: 晴れでしょう.',
          },
          {
            q: 'あさってもいい{天気|てんき}になって、（{暖|あたた}かくなります→　）でしょう。',
            a: '{暖|あたた}かくなる（でしょう）',
            note: 'Fiil sade hâle: なります → なる.',
          },
          {
            q: '〈ニュース{番組|ばんぐみ}で〉{専門家|せんもんか}：これからも{日本|にほん}へ{来|く}る{留学生|りゅうがくせい}の{数|かず}は（　）。',
            hint: 'Serbest — tahmin cümlesi kur.',
            a: '{増|ふ}えていくでしょう',
            note: 'Örnek cevap. 減るでしょう／変わらないでしょう da olur.',
          },
        ],
      },
      {
        title: '8. 〜から〜にかけて',
        items: [
          {
            q: '{東京|とうきょう}は6{月|がつ}{下旬|げじゅん}から7{月|がつ}{下旬|げじゅん}にかけて（　）の{日|ひ}が{続|つづ}きます。この{時期|じき}を「{梅雨|つゆ}」と{言|い}います。',
            a: '{雨|あめ}',
            note: '梅雨 = yağmur mevsimi, yani yağmurlu günler.',
          },
          {
            q: '{明日|あした}は{夕方|ゆうがた}から{夜|よる}にかけて、（　）そうだ。',
            hint: 'Serbest — hava ile ilgili bir şey söyle.',
            a: '{雨|あめ}が{降|ふ}る',
            note: 'Örnek. 風が強くなる／雪が降る da olur. 〜そうだ = ~mış (duydum).',
          },
          {
            q: 'A：（あなたの{国|くに}・{町|まち}）に{行|い}きたいと{思|おも}っていますが、いつごろがおすすめですか。B：そうですね。（　）{月|がつ}から（　）{月|がつ}にかけてがおすすめですよ。（　）から。',
            hint: 'Kendi ülkeni anlat.',
            a: '4{月|がつ}から5{月|がつ}にかけて…{暖|あたた}かくて、{花|はな}がたくさん{咲|さ}いている',
            note: 'Örnek: Türkiye — nisandan mayısa, hava ılık ve her yer çiçekli.',
          },
        ],
      },
      {
        title: '9. 〜と、A／V',
        items: [
          {
            q: '{現代社会|げんだいしゃかい}では（　）がないと、{不便|ふべん}です。',
            hint: 'Serbest.',
            a: 'スマートフォン',
            note: 'Örnek. インターネット／クレジットカード da olur.',
          },
          {
            q: '{恋人|こいびと}の{誕生日|たんじょうび}に（　）と、{喜|よろこ}ぶと{思|おも}います。',
            hint: 'と’dan önce şimdiki zaman.',
            a: '{花|はな}をあげる',
            note: 'Örnek. 手紙を書く／おいしい店に連れて行く da olur.',
          },
        ],
      },
    ],
    quiz: [
      {
        q: '{明日|あした}は{雨|あめ}が（　）でしょう。',
        opts: ['{降|ふ}る', '{降|ふ}ります', '{降|ふ}って', '{降|ふ}れ'],
        a: 0,
        why: 'でしょう’dan önce sade hâl: 降る.',
      },
      {
        q: '{東京|とうきょう}は{明日|あした}も（　）でしょう。',
        opts: ['{晴|は}れ', '{晴|は}れだ', '{晴|は}れな', '{晴|は}れの'],
        a: 0,
        why: 'İsimde だ düşer: 晴れでしょう.',
      },
      {
        q: '{公園|こうえん}の{子|こ}どもを{迎|むか}えに{来|き}たのは、きっと{父親|ちちおや}（　）。',
        opts: ['だろう', 'だろうか', 'なら', 'ので'],
        a: 0,
        why: 'きっと + だろう = büyük ihtimalle.',
      },
      {
        q: '6{月|がつ}{下旬|げじゅん}から7{月|がつ}{下旬|げじゅん}（　）{雨|あめ}の{日|ひ}が{続|つづ}きます。',
        opts: ['にかけて', 'までに', 'について', 'によって'],
        a: 0,
        why: 'Net sınırı olmayan dönem: 〜から〜にかけて.',
      },
      {
        q: '{東北地方|とうほくちほう}（　）{関東地方|かんとうちほう}にかけて{天気|てんき}が{崩|くず}れるでしょう。',
        opts: ['から', 'まで', 'に', 'で'],
        a: 0,
        why: 'Kalıp: から … にかけて.',
      },
      {
        q: 'ここに{荷物|にもつ}を（　）と、{迷惑|めいわく}になります。',
        opts: ['{置|お}く', '{置|お}いた', '{置|お}いて', '{置|お}き'],
        a: 0,
        why: 'と’dan önce şimdiki zaman: 置く.',
      },
      {
        q: '{手伝|てつだ}っていただける（　）、{助|たす}かります。',
        opts: ['と', 'のに', 'ても', 'から'],
        a: 0,
        why: 'Sonuç + duygu (助かる): 〜と.',
      },
      {
        q: '「{晴|は}れのち{雨|あめ}」の{意味|いみ}は？',
        opts: ['önce açık, sonra yağmur', 'açık ve yağmurlu karışık', 'bütün gün yağmur', 'önce yağmur, sonra açık'],
        a: 0,
        why: 'のち = sonra.',
      },
      {
        q: '「{肌寒|はだざむ}い」の{意味|いみ}は？',
        opts: ['biraz serin', 'çok sıcak', 'çok nemli', 'rüzgârlı'],
        a: 0,
        why: '肌 (cilt) + 寒い: cilde serin gelen.',
      },
      {
        q: '「{洗濯日和|せんたくびより}」の{意味|いみ}は？',
        opts: ['çamaşır için ideal gün', 'çamaşır yıkanamayan gün', 'yağmurlu gün', 'çamaşır yıkama makinesi'],
        a: 0,
        why: '〜日和 = ~ için ideal hava.',
      },
      {
        q: '「{汗|あせ}ばむ{陽気|ようき}」はどんな{天気|てんき}？',
        opts: ['hafif terletecek kadar ılık', 'dondurucu soğuk', 'fırtınalı', 'sisli'],
        a: 0,
        why: '汗ばむ = hafif terlemek.',
      },
      {
        q: '{友達|ともだち}を{誘|さそ}う{表現|ひょうげん}はどれ？',
        opts: [
          'よかったら、{一緒|いっしょ}に{行|い}ってみない？',
          '{行|い}かないでください。',
          '{行|い}ったことがあります。',
          '{行|い}けばよかった。',
        ],
        a: 0,
        why: 'よかったら + 一緒に〜てみない？ = davet.',
      },
    ],
  },
  {
    id: '1-4',
    title: '1課－4 · {自己紹介|じこしょうかい}',
    sub: 'Kendini tanıtma · 〜がきっかけで · 〜っぽい · 〜でも',
    goals: [
      'Kendini, ilgi alanlarını ve karakterini anlatabilmek.',
      'Bir şeyin başlangıç sebebini söylemek: 〜がきっかけで.',
      'Karakter ve izlenim anlatmak: 〜っぽい.',
      '“~ bile” demek: 〜でも.',
    ],
    readings: [
      {
        title: '{使|つか}ってみよう · {王華|おうか}さんの{自己紹介|じこしょうかい}',
        intro: 'Pekinli 王華 (Wang Hua) yeni ortamda kendini tanıtıyor.',
        lines: [
          {
            who: '',
            jp: '{初|はじ}めまして、こんにちは。{中国|ちゅうごく}の{北京|ペキン}から{参|まい}りました。{王華|おうか}と{申|もう}します。{王華|おうか}の{華|か}は{中華|ちゅうか}の{華|か}です。',
            tr: 'Merhaba, tanıştığımıza memnun oldum. Çin’in Pekin şehrinden geldim. Adım Wang Hua. Hua, 中華’daki 華.',
          },
          {
            who: '',
            jp: '{友達|ともだち}から「ワンさん」とか「はなちゃん」と{呼|よ}ばれています。{皆|みな}さんもよかったら、「はなちゃん」と{呼|よ}んでください。{日本|にほん}に{来|き}て1{年半|ねんはん}になります。',
            tr: 'Arkadaşlarım bana “Wang-san” ya da “Hana-chan” diyor. İsterseniz siz de “Hana-chan” deyin. Japonya’ya geleli bir buçuk yıl oldu.',
          },
          {
            who: '',
            jp: 'インターネットで{日本人|にほんじん}の{友達|ともだち}ができたこと[[がきっかけで]]、{日本|にほん}や{日本語|にほんご}に{興味|きょうみ}を{持|も}つようになりました。',
            tr: 'İnternette Japon bir arkadaş edinmem sayesinde Japonya’ya ve Japoncaya ilgi duymaya başladım.',
          },
          {
            who: '',
            jp: '{人|ひと}からはしっかりしていると{言|い}われますが、{実|じつ}はおっちょこちょいです。{忘|わす}れ[[っぽい]]{性格|せいかく}で、よく{物|もの}をどこに{置|お}いたかわからなくなります。{大切|たいせつ}な{物|もの}[[でも]]よくいろいろな{所|ところ}に{置|お}いてきてしまいます。',
            tr: 'İnsanlar beni aklı başında biri sanır ama aslında çok dalgınım. Unutkan biriyim; eşyayı nereye koyduğumu sık sık bilemem. Önemli eşyaları bile çoğu zaman oraya buraya bırakıp gelirim.',
          },
          {
            who: '',
            jp: '{趣味|しゅみ}は{料理|りょうり}です。{日本|にほん}の{料理|りょうり}も{習|なら}いたいと{思|おも}っています。{日本|にほん}に{来|き}てタイ{人|じん}の{友達|ともだち}ができてタイ{料理|りょうり}にも{興味|きょうみ}を{持|も}っています。',
            tr: 'Hobim yemek yapmak. Japon yemeklerini de öğrenmek istiyorum. Japonya’da Taylandlı bir arkadaş edindim, Tay mutfağıyla da ilgileniyorum.',
          },
          {
            who: '',
            jp: '{映画|えいが}やドラマを{見|み}るのも{好|す}きで、{特|とく}に{明|あか}るくてハッピーになれるストーリーのものが{好|す}きです。{映画|えいが}やドラマが{好|す}きな{方|かた}、あとでお{薦|すす}めを{教|おし}えてください。',
            tr: 'Film ve dizi izlemeyi de severim, özellikle neşeli, insanı mutlu eden hikâyeleri. Film ve dizi seven varsa sonra bana öneri versin.',
          },
        ],
        questions: [
          {
            q: '{王華|おうか}さんは{友達|ともだち}から{何|なん}と{呼|よ}ばれていますか。',
            a: '“ワンさん” ya da “はなちゃん”',
          },
          {
            q: '{日本|にほん}に{興味|きょうみ}を{持|も}ったきっかけは{何|なん}ですか。',
            a: 'İnternette Japon bir arkadaş edinmesi',
          },
          {
            q: '{王華|おうか}さんはどんな{性格|せいかく}ですか。',
            a: 'Dışarıdan aklı başında görünür ama aslında dalgın ve unutkandır (おっちょこちょい・忘れっぽい)',
          },
          { q: '{趣味|しゅみ}は{何|なん}ですか。', a: 'Yemek yapmak; film ve dizi izlemek' },
        ],
      },
      {
        title: '{知|し}って{楽|たの}しむ · おしゃべりのきっかけ',
        intro: 'Sohbeti başlatmak için bir oyun: yolculukta yanındaki beş hayvandan hangisinden önce vazgeçersin?',
        lines: [
          {
            who: '',
            jp: '{初|はじ}めて{会|あ}った{人|ひと}と{何|なに}を{話|はな}したらいいかわからないときや、{中心|ちゅうしん}になって{話|はな}したいけど、{日本語|にほんご}だと{聞|き}く{立場|たちば}になってしまうときはありませんか。おしゃべりのきっかけがほしいとき、とても{便利|べんり}で{楽|たの}しいゲームがあります。{今|いま}からちょっと{試|ため}してみませんか。',
            tr: 'İlk tanıştığın biriyle ne konuşacağını bilemediğin ya da sohbeti sen yönetmek isteyip Japonca olunca dinleyici kaldığın olmuyor mu? Sohbet başlatmak istediğinde çok kullanışlı ve eğlenceli bir oyun var. Şimdi biraz deneyelim mi?',
          },
          {
            who: '',
            jp: 'あなたは{長|なが}い{長|なが}い{旅|たび}に{出|で}ることになりました。{旅|たび}のお{供|とも}は5{種類|しゅるい}の{動物|どうぶつ}、{羊|ひつじ}、{馬|うま}、{猿|さる}、ライオン、{牛|うし}です。',
            tr: 'Çok uzun bir yolculuğa çıkıyorsun. Yol arkadaşların beş tür hayvan: koyun, at, maymun, aslan ve inek.',
          },
          {
            who: '',
            jp: 'その{動物|どうぶつ}たちと{協力|きょうりょく}し{合|あ}って{旅|たび}をしていましたが、お{金|かね}がなくなって、1{匹|ぴき}ずつ{売|う}ってしまわなければならなくなりました。さて、あなたならどの{動物|どうぶつ}から{順|じゅん}に{手放|てばな}しますか。{一番初|いちばんはじ}めに{手放|てばな}す{動物|どうぶつ}から{順|じゅん}に5{番|ばん}まで{番号|ばんごう}を{付|つ}けてください。',
            tr: 'Bu hayvanlarla yardımlaşarak yolculuk ederken paran bitti ve onları birer birer satmak zorunda kaldın. Peki sen olsan hangi hayvandan başlayarak vazgeçerdin? İlk vazgeçeceğinden başlayarak 1’den 5’e numara ver.',
          },
          {
            who: '',
            jp: '{動物|どうぶつ}にはそれぞれが{象徴|しょうちょう}しているものがあります。{羊|ひつじ}は{恋人|こいびと}、{馬|うま}は{仕事|しごと}、{猿|さる}は{友達|ともだち}、ライオンは{親|おや}、{牛|うし}は{財産|ざいさん}です。',
            tr: 'Her hayvanın simgelediği bir şey var: koyun sevgili, at iş, maymun arkadaş, aslan anne-baba, inek servet.',
          },
          {
            who: '',
            jp: '{暖|あたた}かくてやわらかな{羊|ひつじ}は{恋人|こいびと}の{象徴|しょうちょう}です。{寒|さむ}い{日|ひ}はそばにいるだけでほっとします。{乗|の}って{移動|いどう}することができる{馬|うま}はあなたの{生活|せいかつ}の{手段|しゅだん}、{仕事|しごと}を{表|あらわ}します。{猿|さる}はいつもそばにいる{友達|ともだち}です。',
            tr: 'Sıcak ve yumuşak koyun sevgilinin simgesidir; soğuk günde yanında olması bile içini rahatlatır. Binip yol alabildiğin at, geçim aracını yani işini temsil eder. Maymun hep yanında olan arkadaştır.',
          },
          {
            who: '',
            jp: 'ライオンは{強|つよ}くて、{他|ほか}の{怖|こわ}い{動物|どうぶつ}、つまりいろいろな{困難|こんなん}からあなたを{守|まも}ってくれるので{親|おや}を{表|あらわ}します。{栄養|えいよう}たっぷりな{牛乳|ぎゅうにゅう}を{与|あた}えてくれる{牛|うし}は{財産|ざいさん}を{表|あらわ}します。',
            tr: 'Aslan güçlüdür ve seni diğer korkunç hayvanlardan, yani türlü zorluklardan koruduğu için anne-babayı temsil eder. Besin dolu süt veren inek ise serveti temsil eder.',
          },
          {
            who: '',
            jp: '{手放|てばな}してもいいと{思|おも}う{動物|どうぶつ}の{順番|じゅんばん}はそのままあなたが{人生|じんせい}で{困難|こんなん}に{出合|であ}ったとき、{手放|てばな}してもいいと{思|おも}うものの{順番|じゅんばん}になります。',
            tr: 'Vazgeçebileceğin hayvanların sırası, hayatta bir zorlukla karşılaştığında vazgeçebileceğin şeylerin sırasının ta kendisidir.',
          },
          {
            who: '',
            jp: '{相手|あいて}の{人|ひと}に{手放|てばな}す{順番|じゅんばん}を{書|か}いてもらったら、どうしてその{順番|じゅんばん}にしたのか、なぜその{動物|どうぶつ}を{残|のこ}したのかなどを{話|はな}します。{最後|さいご}にそれぞれの{動物|どうぶつ}が{何|なに}を{表|あらわ}しているかを{発表|はっぴょう}します。そうすると、{自然|しぜん}に{自分|じぶん}の{考|かんが}えや{相手|あいて}の{考|かんが}えがわかって、おしゃべりが{楽|たの}しくなります。',
            tr: 'Karşındakine sırayı yazdırdıktan sonra neden bu sırayı seçtiğini, neden o hayvanı bıraktığını konuşursunuz. En sonda her hayvanın neyi temsil ettiğini açıklarsın. Böylece kendi düşünceni de karşındakinin düşüncesini de doğal olarak anlar, sohbet keyiflenir.',
          },
        ],
        questions: [
          {
            q: '{旅|たび}のお{供|とも}はどんな{動物|どうぶつ}ですか。',
            a: 'Koyun, at, maymun, aslan, inek (羊・馬・猿・ライオン・牛)',
          },
          {
            q: '{馬|うま}は{何|なに}を{表|あらわ}しますか。どうしてですか。',
            a: 'İşi (仕事); binip yol alınabildiği için geçim aracını temsil eder',
          },
          { q: 'ライオンはどうして{親|おや}を{表|あらわ}しますか。', a: 'Güçlüdür ve seni zorluklardan korur' },
          {
            q: '{手放|てばな}す{順番|じゅんばん}は{何|なに}を{表|あらわ}していますか。',
            a: 'Hayatta zorlukla karşılaşınca vazgeçebileceğin şeylerin sırası',
          },
        ],
      },
    ],
    grammar: [
      {
        title: '〜がきっかけで',
        form: 'N ＋ がきっかけで',
        meaning:
          '<b>“~ sayesinde / ~ yüzünden (başladı)”</b> — bir şey oldu ve oradan yeni bir şey başladı. <span class="text-ink-soft">N2 ★</span>',
        note: 'Fiil cümlesini isim yapmak için こと: 友達ができた<b>こと</b>がきっかけで.',
        examples: [
          [
            '{日本|にほん}のアニメ[[がきっかけで]]{日本語|にほんご}の{勉強|べんきょう}を{始|はじ}めました。',
            'Japon animeleri sayesinde Japonca öğrenmeye başladım.',
          ],
          [
            '{音楽|おんがく}[[がきっかけで]]イギリスに{興味|きょうみ}を{持|も}つようになりました。',
            'Müzik sayesinde İngiltere’ye ilgi duymaya başladım.',
          ],
          [
            'オリンピックで{試合|しあい}を{見|み}たこと[[がきっかけで]]テニスが{好|す}きになりました。',
            'Olimpiyatlarda maç izlemem sayesinde tenisi sevdim.',
          ],
        ],
      },
      {
        title: '〜っぽい',
        form: 'a. V マス{形|けい} ＋ っぽい　·　b. N ＋ っぽい',
        meaning:
          '<b>a. “sık sık ~ yapan (kişilik)”</b>: 忘れっぽい (unutkan), 怒りっぽい (çabuk kızan), 飽きっぽい (çabuk sıkılan). <b>b. “~ gibi hissettiren, ~msı”</b>: 子どもっぽい, 黒っぽい. <span class="text-ink-soft">N3 ★★</span>',
        note: 'b. çoğu zaman olumsuz tını taşır: 子どもっぽい = çocukça. Olumlu “yetişkin gibi” için 大人っぽい.',
        examples: [
          [
            '{兄|あに}は{気|き}が{短|みじか}くて{怒|おこ}り[[っぽい]]{性格|せいかく}です。',
            'Ağabeyim sabırsız ve çabuk kızan biri.',
          ],
          [
            '{田中|たなか}さんはもう24{歳|さい}なのに、{行動|こうどう}がずいぶん{子|こ}ども[[っぽい]]。',
            'Tanaka 24 yaşında olduğu hâlde davranışları epey çocukça.',
          ],
          ['{彼|かれ}はいつも{黒|くろ}[[っぽい]]{服|ふく}を{着|き}ている。', 'O hep siyahımsı kıyafetler giyer.'],
        ],
      },
      {
        title: '〜でも',
        form: 'N（＋{助詞|じょし}）＋ でも',
        meaning:
          '<b>“~ bile (o yüzden diğerleri de elbette)”</b> — uç bir örneği verip “bu bile olursa, gerisi zaten olur” demek. <span class="text-ink-soft">N3 ★</span>',
        note: '誰<b>にでも</b>: soru kelimesi + (助詞) + でも = “her ~”.',
        examples: [
          [
            'この{料理|りょうり}は{火|ひ}を{使|つか}わないので、{小|ちい}さい{子|こ}ども[[でも]]{作|つく}れます。',
            'Bu yemekte ateş kullanılmadığı için küçük çocuklar bile yapabilir.',
          ],
          ['{誰|だれ}に[[でも]]{欠点|けってん}はある。', 'Herkesin bir kusuru vardır.'],
          [
            '{大切|たいせつ}な{物|もの}[[でも]]よくいろいろな{所|ところ}に{置|お}いてきてしまいます。',
            'Önemli eşyaları bile oraya buraya bırakıp gelirim. (metinden)',
          ],
        ],
      },
    ],
    words: [
      ['{参|まい}る', 'gelmek (alçakgönüllü)'],
      ['{申|もう}す', 'demek / adı … olmak (alçakgönüllü)'],
      ['{呼|よ}ぶ', 'çağırmak, hitap etmek'],
      ['{興味|きょうみ}を{持|も}つ', 'ilgi duymak'],
      ['しっかりしている', 'aklı başında, güvenilir'],
      ['おっちょこちょい', 'dalgın, sakar'],
      ['{忘|わす}れっぽい', 'unutkan'],
      ['{怒|おこ}りっぽい', 'çabuk kızan'],
      ['{飽|あ}きっぽい', 'çabuk sıkılan'],
      ['{性格|せいかく}', 'karakter'],
      ['{趣味|しゅみ}', 'hobi'],
      ['お{薦|すす}め', 'öneri'],
      ['{欠点|けってん}', 'kusur'],
      ['{行動|こうどう}', 'davranış'],
      ['{立場|たちば}', 'konum, durum'],
      ['{試|ため}す', 'denemek'],
      ['{旅|たび}', 'yolculuk'],
      ['{羊|ひつじ}', 'koyun'],
      ['{馬|うま}', 'at'],
      ['{猿|さる}', 'maymun'],
      ['{牛|うし}', 'inek'],
      ['{協力|きょうりょく}する', 'iş birliği yapmak'],
      ['{手放|てばな}す', 'elden çıkarmak, vazgeçmek'],
      ['{象徴|しょうちょう}', 'simge'],
      ['{財産|ざいさん}', 'servet'],
      ['{手段|しゅだん}', 'araç, yol'],
      ['{表|あらわ}す', 'temsil etmek, ifade etmek'],
      ['{困難|こんなん}', 'zorluk'],
      ['{守|まも}る', 'korumak'],
      ['{発表|はっぴょう}する', 'açıklamak, sunmak'],
    ],
    exercises: [
      {
        title: '10. 〜がきっかけで',
        items: [
          {
            q: '（　）がきっかけで、{日本語|にほんご}の{勉強|べんきょう}を{始|はじ}めました。',
            hint: 'Serbest.',
            a: '{日本|にほん}のドラマ',
            note: 'Örnek. 日本人の友達ができたこと da olur (fiil + こと).',
          },
          {
            q: '（　）がきっかけで、（　）に{興味|きょうみ}を{持|も}つようになりました。',
            hint: 'Serbest.',
            a: '{健康診断|けんこうしんだん}の{結果|けっか}／{運動|うんどう}',
            note: 'Örnek.',
          },
        ],
      },
      {
        title: '11. 〜っぽい',
        items: [
          {
            q: '{私|わたし}は［{忘|わす}れっぽい・{飽|あ}きっぽい］{性格|せいかく}で、よく{傘|かさ}をどこかへ{置|お}いてきてしまいます。',
            hint: 'Doğru olanı seç.',
            a: '{忘|わす}れっぽい',
          },
          {
            q: '{妹|いもうと}は［{忘|わす}れっぽい・{飽|あ}きっぽい］{性格|せいかく}で、{始|はじ}めた{習|なら}い{事|ごと}をすぐやめてしまいます。',
            hint: 'Doğru olanı seç.',
            a: '{飽|あ}きっぽい',
            note: 'Hemen bırakmak = çabuk sıkılmak.',
          },
          {
            q: 'あの{子|こ}はまだ{小学生|しょうがくせい}なのに、{話|はな}し{方|かた}が（　）。（{大人|おとな}のようだ）',
            a: '{大人|おとな}っぽい',
          },
          { q: '{彼女|かのじょ}は（　）{性格|せいかく}です。（{男|おとこ}のような）', a: '{男|おとこ}っぽい' },
        ],
      },
      {
        title: '12. 〜でも',
        items: [
          {
            q: 'この{料理|りょうり}はとても{簡単|かんたん}なので、［{料理|りょうり}が{苦手|にがて}な・{料理|りょうり}が{得意|とくい}な］{人|ひと}でも{作|つく}れます。',
            hint: 'Doğru olanı seç.',
            a: '{料理|りょうり}が{苦手|にがて}な',
            note: 'Uç örnek: beceriksiz biri bile yapabilir.',
          },
          {
            q: '{北海道|ほっかいどう}は［{夏|なつ}・{冬|ふゆ}］でも{涼|すず}しくて、{過|す}ごしやすいです。',
            hint: 'Doğru olanı seç.',
            a: '{夏|なつ}',
            note: 'Yazın bile serin → uç örnek 夏.',
          },
        ],
      },
    ],
    quiz: [
      {
        q: '{日本|にほん}のアニメ（　）、{日本語|にほんご}の{勉強|べんきょう}を{始|はじ}めました。',
        opts: ['がきっかけで', 'において', 'にとって', 'によって'],
        a: 0,
        why: 'Başlangıç sebebi → がきっかけで.',
      },
      {
        q: '{友達|ともだち}ができた（　）がきっかけで、{日本|にほん}に{興味|きょうみ}を{持|も}った。',
        opts: ['こと', 'もの', 'の', 'ところ'],
        a: 0,
        why: 'Fiil cümlesi + こと + がきっかけで.',
      },
      {
        q: 'よく{傘|かさ}を{置|お}いてきてしまう。{私|わたし}は（　）{性格|せいかく}だ。',
        opts: ['{忘|わす}れっぽい', '{飽|あ}きっぽい', '{怒|おこ}りっぽい', '{子|こ}どもっぽい'],
        a: 0,
        why: 'Sık unutmak → 忘れっぽい.',
      },
      {
        q: '{始|はじ}めた{習|なら}い{事|ごと}をすぐやめる{人|ひと}は（　）。',
        opts: ['{飽|あ}きっぽい', '{忘|わす}れっぽい', '{大人|おとな}っぽい', '{黒|くろ}っぽい'],
        a: 0,
        why: 'Çabuk sıkılmak → 飽きっぽい.',
      },
      {
        q: '24{歳|さい}なのに、{行動|こうどう}が（　）。',
        opts: ['{子|こ}どもっぽい', '{大人|おとな}っぽい', '{忘|わす}れっぽい', '{男|おとこ}っぽい'],
        a: 0,
        why: 'Yaşına göre çocukça → 子どもっぽい.',
      },
      {
        q: '{火|ひ}を{使|つか}わないので、{小|ちい}さい{子|こ}ども（　）{作|つく}れます。',
        opts: ['でも', 'だけ', 'こそ', 'とか'],
        a: 0,
        why: 'Uç örnek → でも (bile).',
      },
      {
        q: '{誰|だれ}に（　）{欠点|けってん}はある。',
        opts: ['でも', 'だけ', 'しか', 'こそ'],
        a: 0,
        why: '誰にでも = herkeste.',
      },
      {
        q: '「おっちょこちょい」の{意味|いみ}は？',
        opts: ['dalgın, sakar', 'çok çalışkan', 'utangaç', 'konuşkan'],
        a: 0,
        why: 'Dikkatsiz, aceleci biri.',
      },
      {
        q: '{羊|ひつじ}は{何|なに}の{象徴|しょうちょう}ですか。',
        opts: ['{恋人|こいびと}', '{仕事|しごと}', '{親|おや}', '{財産|ざいさん}'],
        a: 0,
        why: 'Metin: 羊は恋人.',
      },
      {
        q: '{牛|うし}は{何|なに}を{表|あらわ}しますか。',
        opts: ['{財産|ざいさん}', '{友達|ともだち}', '{仕事|しごと}', '{親|おや}'],
        a: 0,
        why: 'Besin dolu süt veren inek → servet.',
      },
    ],
  },
  {
    id: '2-1',
    title: '2課－1 · レストランの{紹介|しょうかい}',
    sub: 'Restoran tanıtımı · 〜ている · 〜によって · 〜うちに · 〜わりに',
    goals: [
      'Bir restoranın menüsünü ve özelliklerini anlatabilmek.',
      'Gidip orada olmak: 来ている／行っている.',
      'Değişkenlik: 〜によって.',
      '“Durum değişmeden önce”: 〜うちに.',
      'Beklentiye göre: 〜わりに.',
    ],
    readings: [
      {
        title: '{使|つか}ってみよう · レストラン「オランジェ」',
        intro: 'Muhabir (リ) Sakura şehrindeki “Orange” restoranını tanıtıyor; 店 = garson.',
        lines: [
          {
            who: 'リ',
            jp: '{今日|きょう}はさくら{市|し}にあるレストラン「オランジェ」に{来|き}て[[います]]。こちらのランチは{人気|にんき}があるそうで、{見|み}てください、{私|わたし}の{後|うし}ろ、たくさんの{方|かた}が{並|なら}んでいます。{今|いま}、やっと{中|なか}に{入|はい}れます。',
            tr: 'Bugün Sakura şehrindeki “Orange” restoranındayız. Buranın öğle menüsü çok popülermiş; bakın, arkamda bir sürü insan sırada. Şimdi nihayet içeri girebiliyoruz.',
          },
          {
            who: '店',
            jp: 'いらっしゃいませ。こちらへどうぞ……こちら、メニューです。',
            tr: 'Hoş geldiniz. Buyurun bu taraftan… Menünüz.',
          },
          {
            who: 'リ',
            jp: 'ありがとうございます。あ、{今週|こんしゅう}のランチが{書|か}いてあります。ああ、ランチのメイン{料理|りょうり}は{曜日|ようび}[[によって]]{変|か}わるんですね。あ、{今日|きょう}のメインは「{春野菜|はるやさい}と{鶏肉|とりにく}のグラタンとニンジンサラダ」。いいですね。あっ、すみません！',
            tr: 'Teşekkürler. A, bu haftanın öğle menüsü yazıyor. Ana yemek güne göre değişiyormuş. Bugünkü: “bahar sebzeli tavuk graten ve havuç salatası”. Güzel. Pardon!',
          },
          { who: '店', jp: 'はい。', tr: 'Buyurun.' },
          {
            who: 'リ',
            jp: '{今日|きょう}のランチを{一|ひと}つお{願|ねが}いします。',
            tr: 'Günün menüsünden bir tane lütfen.',
          },
          { who: '店', jp: 'はい、かしこまりました。', tr: 'Tabii efendim.' },
          {
            who: '店',
            jp: 'お{待|ま}たせいたしました。どうぞ{温|あたた}かい[[うちに]]{召|め}し{上|あ}がってください。パンは{無料|むりょう}でお{代|か}わりができます。',
            tr: 'Beklettiğim için kusura bakmayın. Lütfen sıcakken yiyin. Ekmeği ücretsiz tazeleyebilirsiniz.',
          },
          {
            who: 'リ',
            jp: 'あ、ありがとうございます。パンは{食|た}べ{放題|ほうだい}なんですね。このグラタンとサラダとスープ、わあ、みんなおいしそう！あのう、このランチのお{値段|ねだん}は？',
            tr: 'Teşekkürler. Ekmek sınırsızmış. Graten, salata, çorba… hepsi çok lezzetli görünüyor! Bu menünün fiyatı ne kadar?',
          },
          { who: '店', jp: '600{円|えん}です。', tr: '600 yen.' },
          {
            who: 'リ',
            jp: 'えっ、600{円|えん}！わあ。{量|りょう}の[[わりに]]{値段|ねだん}が{安|やす}いですね。',
            tr: 'Ne, 600 yen mi! Porsiyona göre fiyat çok ucuz.',
          },
          {
            who: '店',
            jp: 'こちらで{使|つか}っている{野菜|やさい}などは{全部|ぜんぶ}シェフが{自分|じぶん}で{作|つく}っているので、{安|やす}い{値段|ねだん}にできるんです。',
            tr: 'Burada kullandığımız sebzeleri şefimiz kendisi yetiştiriyor, o yüzden fiyatı düşük tutabiliyoruz.',
          },
          {
            who: 'リ',
            jp: 'そうですか。これはお{得|とく}ですねえ。では、いただきます！うーん、{野菜|やさい}が{新鮮|しんせん}でおいしいです。{人気|にんき}があるのがわかりました。ここはさくら{駅|えき}から……',
            tr: 'Öyle mi? Bu gerçekten kârlı. Afiyetle! Hmm, sebzeler taze ve lezzetli. Neden popüler olduğunu anladım. Burası Sakura istasyonundan…',
          },
        ],
        questions: [
          {
            q: 'ランチのメイン{料理|りょうり}は{何|なに}によって{変|か}わりますか。',
            a: 'Haftanın gününe göre (曜日によって)',
          },
          { q: '{何|なに}が{無料|むりょう}ですか。', a: 'Ekmek — ücretsiz tazelenir (食べ放題)' },
          {
            q: 'ランチはいくらですか。{量|りょう}と{比|くら}べてどうですか。',
            a: '600 yen; porsiyona göre ucuz (量のわりに安い)',
          },
          { q: 'どうして{安|やす}くできるんですか。', a: 'Sebzeleri şef kendisi yetiştiriyor' },
        ],
      },
    ],
    grammar: [
      {
        title: '〜ている（{来|き}ている・{行|い}っている）',
        form: 'V テ{形|けい}（{行|い}って／{来|き}て／{帰|かえ}って）＋ いる',
        meaning:
          '<b>“(gitmiş/gelmiş) orada bulunuyor”</b> — bir yere gidip / gelip / dönüp hâlâ orada olmak (動作の結果の状態). “Gidiyor” değil, <b>gitmiş ve orada</b>.',
        examples: [
          [
            'アナウンサー：{今日|きょう}、{私|わたし}は{駅前|えきまえ}にできた{新|あたら}しいデパートに{来|き}て[[います]]。',
            'Spiker: Bugün istasyon önünde açılan yeni alışveriş merkezindeyim.',
          ],
          ['{兄|あに}は{中国|ちゅうごく}に{行|い}って[[います]]。', 'Ağabeyim Çin’e gitti (şu an orada).'],
        ],
      },
      {
        title: '〜によって',
        form: 'N ＋ によって',
        meaning:
          '<b>“~ e göre (değişir / farklıdır / çeşitlidir)”</b> — N değişince sonuç da değişir. <span class="text-ink-soft">N3 ★★★</span>',
        examples: [
          ['{人|ひと}[[によって]]{好|この}みは{様々|さまざま}だ。', 'Zevkler kişiden kişiye değişir.'],
          ['{食事|しょくじ}のマナーは{国|くに}[[によって]]{異|こと}なります。', 'Sofra adabı ülkeye göre farklıdır.'],
          [
            'ランチのメイン{料理|りょうり}は{曜日|ようび}[[によって]]{変|か}わるんですね。',
            'Ana yemek güne göre değişiyormuş. (metinden)',
          ],
        ],
      },
      {
        title: '〜うちに',
        form: 'V {辞書形|じしょけい}・ない{形|けい}／イAい／ナAな／Nの ＋ うちに',
        meaning:
          '<b>“~ iken (durum değişmeden önce) …”</b> — şimdiki durum değişmeden bir şey yap. <span class="text-ink-soft">N3 ★★★</span>',
        examples: [
          [
            '{溶|と}けない[[うちに]]{早|はや}くこのアイスクリームを{食|た}べましょう。',
            'Erimeden bu dondurmayı hemen yiyelim.',
          ],
          [
            '{祖父|そふ}が{元気|げんき}な[[うちに]]、{家族|かぞく}みんなで{旅行|りょこう}をしたいと{思|おも}っている。',
            'Dedem sağlıklıyken bütün aile seyahat etmek istiyoruz.',
          ],
          [
            '{夜|よる}は{寒|さむ}くなるから、{昼|ひる}の[[うちに]]{洗濯|せんたく}をしておこう。',
            'Gece soğuyacak, çamaşırı gündüz yıkayalım.',
          ],
          ['どうぞ{温|あたた}かい[[うちに]]{召|め}し{上|あ}がってください。', 'Lütfen sıcakken yiyin. (metinden)'],
        ],
      },
      {
        title: '〜わりに',
        form: '{普通形|ふつうけい}（ナAな・である／Nの・である）＋ わりに',
        meaning:
          '<b>“~ e göre (beklenenden farklı olarak)”</b> — tahmin ya da beklentiden farklı bir sonuç. <span class="text-ink-soft">N2 ★★★</span>',
        examples: [
          [
            '{今日|きょう}のテストは{勉強|べんきょう}しなかった[[わりに]]、よくできた。',
            'Bugünkü sınav çalışmadığıma göre iyi geçti.',
          ],
          [
            '{昨日|きのう}、ディズニーランドへ{行|い}ったら、{日曜日|にちようび}の[[わりに]]{空|す}いていた。',
            'Dün Disneyland’e gittim, pazar gününe göre boştu.',
          ],
          ['{量|りょう}の[[わりに]]{値段|ねだん}が{安|やす}いですね。', 'Porsiyona göre fiyat ucuz. (metinden)'],
        ],
      },
    ],
    boxes: [
      {
        title:
          '{飲食店|いんしょくてん}のメニューの{特徴|とくちょう}を{紹介|しょうかい}するときに{使|つか}われる{表現|ひょうげん}',
        items: [
          ['〜は{曜日|ようび}によって{変|か}わる', '~ güne göre değişir'],
          ['{無料|むりょう}で／{自由|じゆう}にお{代|か}わりができる', 'ücretsiz / dilediğin kadar tazelenebilir'],
          ['お{得|とく}な{日替|ひが}わりメニュー／セットメニューがある', 'uygun fiyatlı günün menüsü / set menü var'],
          ['ご{飯|はん}を{大盛|おおも}りに／{少|すく}なめにできる', 'pilavı büyük / az porsiyon yapabilirsin'],
        ],
      },
    ],
    words: [
      ['{人気|にんき}', 'popülerlik'],
      ['{並|なら}ぶ', 'sıraya girmek'],
      ['{曜日|ようび}', 'haftanın günü'],
      ['{鶏肉|とりにく}', 'tavuk eti'],
      ['かしこまりました', 'tabii efendim (anladım)'],
      ['{召|め}し{上|あ}がる', 'yemek (saygı dili)'],
      ['{無料|むりょう}', 'ücretsiz'],
      ['お{代|か}わり', 'tazeleme, ikinci porsiyon'],
      ['{食|た}べ{放題|ほうだい}', 'sınırsız yemek'],
      ['{値段|ねだん}', 'fiyat'],
      ['{量|りょう}', 'miktar, porsiyon'],
      ['お{得|とく}', 'kârlı, uygun'],
      ['{新鮮|しんせん}', 'taze'],
      ['{好|この}み', 'zevk, tercih'],
      ['{異|こと}なる', 'farklı olmak'],
      ['{溶|と}ける', 'erimek'],
      ['{祖父|そふ}', 'dede'],
      ['{空|す}く', 'boşalmak (kalabalık değil)'],
      ['{日替|ひが}わり', 'her gün değişen'],
      ['{大盛|おおも}り', 'büyük porsiyon'],
      ['{出張|しゅっちょう}', 'iş seyahati'],
      ['{両親|りょうしん}', 'anne-baba'],
      ['{地域|ちいき}', 'bölge'],
      ['{旅館|りょかん}', 'Japon tarzı otel'],
    ],
    exercises: [
      {
        title: '13. 〜ている',
        items: [
          {
            q: 'A：{明日|あした}のアルバイト、{代|か}わってくれない？B：{今|いま}、{国|くに}から{両親|りょうしん}が［{来|き}た・{来|き}ている］から、{明日|あした}は…。ごめんね。',
            hint: 'Doğru olanı seç.',
            a: '{来|き}ている',
            note: 'Gelmişler ve hâlâ buradalar.',
          },
          {
            q: '〈{会社|かいしゃ}の{電話|でんわ}で〉A：{田中|たなか}さん、いますか？B：{今|いま}{出張|しゅっちょう}で{北海道|ほっかいどう}に（　）。',
            a: '{行|い}っています',
          },
        ],
      },
      {
        title: '14. 〜によって',
        items: [
          { q: 'ラーメンは{地域|ちいき}や{店|みせ}によって（　）が{違|ちが}います。', a: '{味|あじ}や{値段|ねだん}' },
          {
            q: '（　）は{国|くに}によって{違|ちが}います。',
            hint: 'Serbest.',
            a: '{文化|ぶんか}や{言葉|ことば}',
            note: 'Örnek.',
          },
          {
            q: 'A：いつも{帰|かえ}るのは{遅|おそ}いんですか。B：そんなことないですよ。（　）によって{違|ちが}います。',
            a: '{日|ひ}',
            note: 'Örnek. 仕事の量 da olur.',
          },
          {
            q: '{天気|てんき}によって、ここから［{富士山|ふじさん}が{見|み}えたり{見|み}えなかったりする・{富士山|ふじさん}は{見|み}えない］。',
            hint: 'Doğru olanı seç.',
            a: '{富士山|ふじさん}が{見|み}えたり{見|み}えなかったりする',
            note: 'によって arkasından değişen bir sonuç gelir.',
          },
        ],
      },
      {
        title: '15. 〜うちに',
        items: [
          { q: '{今|いま}、4{時|じ}だ。{明|あか}るいうちに、（　）ておこう。', a: '{家|いえ}に{帰|かえ}っ' },
          { q: '〈{早|はや}くメモしないと、{忘|わす}れてしまう…〉（　）うちに、メモします。', a: '{忘|わす}れない' },
          {
            q: '〈{国|くに}に{帰|かえ}ったら、〜できなくなる。だから…〉{日本|にほん}にいるうちに、（　）。',
            hint: 'Serbest.',
            a: '{富士山|ふじさん}に{登|のぼ}りたいです',
            note: 'Örnek.',
          },
        ],
      },
      {
        title: '16. 〜わりに',
        items: [
          {
            q: 'このレストランは{有名|ゆうめい}なわりに、［{値段|ねだん}が{高|たか}い・{値段|ねだん}が{安|やす}い］。',
            hint: 'Doğru olanı seç.',
            a: '{値段|ねだん}が{安|やす}い',
            note: 'Ünlü → pahalı beklenir; beklentinin tersi.',
          },
          { q: 'あのレストランは、{高|たか}いわりにあまり（　）。', a: 'おいしくない' },
          {
            q: 'A：Bさん、この{間|あいだ}の{旅館|りょかん}どうだった？B：{値段|ねだん}のわりに、（　）。',
            a: '{部屋|へや}がきれいでよかったです',
            note: 'Örnek. Ucuz fiyata göre beklenenden iyi.',
          },
        ],
      },
    ],
    quiz: [
      {
        q: '{兄|あに}は{今|いま}、{中国|ちゅうごく}に（　）。（そこにいる）',
        opts: ['{行|い}っています', '{行|い}きます', '{行|い}きました', '{行|い}くところです'],
        a: 0,
        why: 'Gitmiş ve hâlâ orada → 行っている.',
      },
      {
        q: '{食事|しょくじ}のマナーは{国|くに}（　）{異|こと}なります。',
        opts: ['によって', 'にとって', 'において', 'について'],
        a: 0,
        why: 'Ülkeye göre değişir → によって.',
      },
      {
        q: '{溶|と}けない（　）{早|はや}く{食|た}べましょう。',
        opts: ['うちに', 'わりに', 'ほど', 'だけ'],
        a: 0,
        why: 'Durum değişmeden önce → うちに.',
      },
      {
        q: '{祖父|そふ}が{元気|げんき}（　）うちに、{旅行|りょこう}したい。',
        opts: ['な', 'の', 'だ', 'に'],
        a: 0,
        why: 'ナA + な + うちに.',
      },
      {
        q: '{昼|ひる}（　）うちに{洗濯|せんたく}をしておこう。',
        opts: ['の', 'な', 'に', 'で'],
        a: 0,
        why: 'N + の + うちに.',
      },
      {
        q: '{勉強|べんきょう}しなかった（　）、よくできた。',
        opts: ['わりに', 'うちに', 'によって', 'ために'],
        a: 0,
        why: 'Beklentinin tersi → わりに.',
      },
      {
        q: '{日曜日|にちようび}（　）わりに{空|す}いていた。',
        opts: ['の', 'な', 'で', 'が'],
        a: 0,
        why: 'N + の + わりに.',
      },
      {
        q: '「お{代|か}わりができる」の{意味|いみ}は？',
        opts: ['tekrar alabilirsin (ikinci porsiyon)', 'değiştirilebilir', 'paketlenebilir', 'iade edilebilir'],
        a: 0,
        why: 'お代わり = ikinci porsiyon.',
      },
      {
        q: '「{召|め}し{上|あ}がってください」の{意味|いみ}は？',
        opts: ['lütfen yiyin', 'lütfen bekleyin', 'lütfen oturun', 'lütfen ödeyin'],
        a: 0,
        why: '召し上がる = 食べる’nın saygı dili.',
      },
      {
        q: '{有名|ゆうめい}なわりに、（　）。',
        opts: ['{値段|ねだん}が{安|やす}い', '{値段|ねだん}が{高|たか}い', '{人|ひと}が{多|おお}い', 'おいしい'],
        a: 0,
        why: 'Beklenenin tersi gelir: ünlü ama ucuz.',
      },
    ],
  },
  {
    id: '2-2',
    title: '2課－2 · お{店|みせ}の{情報|じょうほう}を{探|さが}す',
    sub: 'Restoran önerisi · 〜（が）いいんじゃない？ · 〜ようになっている',
    goals: [
      'Arkadaşına bir yer önerebilmek.',
      'Öneri sunmak: 〜（が）いいんじゃない？',
      'Bir sistemin nasıl çalıştığını anlatmak: 〜ようになっている.',
    ],
    readings: [
      {
        title: '{使|つか}ってみよう · {焼|や}き{肉|にく}の{食|た}べ{放題|ほうだい}',
        intro: 'Mira (ミ) ülkesinden gelecek arkadaşı için bir mekân arıyor; Nataphon (ナ) öneriyor.',
        lines: [
          {
            who: 'ミ',
            jp: '{今度|こんど}、{国|くに}から{友達|ともだち}が{来|く}るから、{一緒|いっしょ}に{焼|や}き{肉|にく}の{食|た}べ{放題|ほうだい}に{行|い}こうと{思|おも}ってるんだけど、どこかいい{食|た}べ{放題|ほうだい}の{店|みせ}、{知|し}らない？',
            tr: 'Yakında ülkemden bir arkadaşım gelecek, birlikte sınırsız yakiniku’ya gitmeyi düşünüyorum. İyi bir yer biliyor musun?',
          },
          {
            who: 'ナ',
            jp: '{焼|や}き{肉|にく}の{食|た}べ{放題|ほうだい}……あ、「モーモーBBQ」なんか[[いいんじゃない]]？',
            tr: 'Sınırsız yakiniku… A, “Moo-Moo BBQ” falan iyi olmaz mı?',
          },
          { who: 'ミ', jp: 'モーモーBBQ？', tr: 'Moo-Moo BBQ mi?' },
          {
            who: 'ナ',
            jp: 'うん、やなぎ{駅|えき}の{近|ちか}くにあるんだ。{焼|や}き{肉|にく}だけじゃなくて、サラダとかデザートとかも{食|た}べ{放題|ほうだい}なんだよ。{食|た}べ{放題|ほうだい}の{時間|じかん}が70{分|ぷん}って{決|き}まってるから、あまり{待|ま}たないと{思|おも}うよ。',
            tr: 'Evet, Yanagi istasyonunun yakınında. Sadece et değil, salata, tatlı da sınırsız. Süre 70 dakika ile sınırlı olduğu için pek beklemezsin.',
          },
          { who: 'ミ', jp: 'そうなんだ。{駅|えき}からどのくらい？', tr: 'Öyle mi. İstasyondan ne kadar?' },
          { who: 'ナ', jp: '{歩|ある}いて5{分|ふん}くらいかな。', tr: 'Yürüyerek 5 dakika kadar.' },
          { who: 'ミ', jp: '{高|たか}い？', tr: 'Pahalı mı?' },
          {
            who: 'ナ',
            jp: 'そんなに{高|たか}くない。1,500{円|えん}。あ、お{店|みせ}のホームページにクーポンがあるから、{持|も}って{行|い}くと、{安|やす}くなるよ。',
            tr: 'Çok değil, 1.500 yen. Mekânın sitesinde kupon var, götürürsen ucuzluyor.',
          },
          {
            who: 'ミ',
            jp: 'ありがとう。ナタポンさんはいつもどうやってお{店|みせ}の{情報|じょうほう}を{探|さが}してる？',
            tr: 'Teşekkürler. Sen mekân bilgilerini hep nasıl buluyorsun?',
          },
          {
            who: 'ナ',
            jp: '{友達|ともだち}に{教|おし}えてもらったんだけど、「ぐるぐる」というサイトでいろいろなお{店|みせ}が{探|さが}せるんだよ。{場所|ばしょ}や{食|た}べたい{料理|りょうり}と{予算|よさん}を{入|い}れて{検索|けんさく}すると、たくさん{店|みせ}が{出|で}てくるんだ。それを{見|み}て、{比較|ひかく}できる[[ようになってる]]よ。',
            tr: 'Bir arkadaşım söyledi: “Guru-guru” diye bir sitede bir sürü mekân aranabiliyor. Yeri, yemek türünü ve bütçeyi girip arayınca çok mekân çıkıyor; onlara bakıp karşılaştırabileceğin şekilde yapılmış.',
          },
          { who: 'ミ', jp: 'へえ。', tr: 'Vay.' },
          {
            who: 'ナ',
            jp: 'それに{口|くち}コミといって、そのお{店|みせ}に{行|い}った{人|ひと}のコメントもあるから、それも{参考|さんこう}にするといいよ。おいしかったとかお{店|みせ}のサービスがよかったとか{書|か}いてあるよ。',
            tr: 'Üstelik “kuchikomi” denen, oraya gitmiş kişilerin yorumları da var; onlara da bakmak iyi olur. Lezzetliydi, hizmet iyiydi gibi şeyler yazıyor.',
          },
          {
            who: 'ミ',
            jp: 'そうなんだ。おもしろそうだね。あとで{見|み}てみる。',
            tr: 'Öyle mi. İlginçmiş. Sonra bakarım.',
          },
        ],
        questions: [
          { q: 'ナタポンさんはどの{店|みせ}を{勧|すす}めましたか。', a: '“モーモーBBQ” (Yanagi istasyonu yakınında)' },
          { q: 'どうしてあまり{待|ま}たないと{思|おも}いますか。', a: 'Sınırsız yeme süresi 70 dakika ile sınırlı' },
          { q: 'どうすると{安|やす}くなりますか。', a: 'Sitedeki kuponu götürürsen' },
          {
            q: '「ぐるぐる」で{何|なに}ができますか。',
            a: 'Yer, yemek türü ve bütçeye göre mekân arayıp karşılaştırmak; yorumları (口コミ) okumak',
          },
        ],
      },
    ],
    grammar: [
      {
        title: '〜（が）いいんじゃない？',
        form: 'N ＋ が／なんか ＋ いいんじゃない？',
        meaning: '<b>“~ iyi olur bence, ne dersin?”</b> — karşıdakine öneri sunarken (提案). Arkadaş dili (友達言葉).',
        note: 'なんか = “mesela, falan”: 意見を柔らかくする. Kibar hâli: 〜がいいんじゃないでしょうか.',
        examples: [
          [
            '{彼女|かのじょ}の{誕生日|たんじょうび}プレゼント、これが[[いいんじゃない]]？',
            'Kız arkadaşının doğum günü hediyesi için bu iyi olmaz mı?',
          ],
          ['「モーモーBBQ」なんか[[いいんじゃない]]？', '“Moo-Moo BBQ” falan iyi olmaz mı? (metinden)'],
        ],
      },
      {
        title: '〜ようになっている',
        form: 'V {辞書形|じしょけい}・ナイ{形|けい} ＋ ようになっている',
        meaning:
          '<b>“~ yapacak / yapmayacak şekilde ayarlanmış, kurulmuş”</b> — makine ya da sistemin işleyişini anlatırken. <span class="text-ink-soft">N2 ★★</span>',
        examples: [
          [
            'このドアは{安全|あんぜん}のため、ボタンを{押|お}さないと{開|あ}かない[[ようになっている]]。',
            'Bu kapı güvenlik için düğmeye basmadan açılmayacak şekilde yapılmış.',
          ],
          [
            'それを{見|み}て、{比較|ひかく}できる[[ようになってる]]よ。',
            'Onlara bakıp karşılaştırabileceğin şekilde yapılmış. (metinden)',
          ],
        ],
      },
    ],
    words: [
      ['{焼|や}き{肉|にく}', 'yakiniku (ızgara et)'],
      ['{今度|こんど}', 'yakında, bu sefer'],
      ['{決|き}まる', 'belirlenmek'],
      ['クーポン', 'kupon'],
      ['{情報|じょうほう}', 'bilgi'],
      ['{予算|よさん}', 'bütçe'],
      ['{検索|けんさく}する', 'aramak (internette)'],
      ['{比較|ひかく}する', 'karşılaştırmak'],
      ['{口|くち}コミ', 'ağızdan ağıza yorum'],
      ['{参考|さんこう}にする', 'referans almak'],
      ['{提案|ていあん}', 'öneri'],
      ['{安全|あんぜん}', 'güvenlik'],
      ['{押|お}す', 'basmak'],
      ['{自動的|じどうてき}に', 'otomatik olarak'],
      ['{暗証番号|あんしょうばんごう}', 'şifre (PIN)'],
      ['{銀行|ぎんこう}', 'banka'],
      ['{小説|しょうせつ}', 'roman'],
      ['{図書館|としょかん}', 'kütüphane'],
    ],
    exercises: [
      {
        title: '17. 〜（が）いいんじゃない？',
        items: [
          {
            q: 'A：お{母|かあ}さんの{誕生日|たんじょうび}プレゼント、どうしよう。{何|なに}がいいかな。B：（　）がいいんじゃない？',
            hint: 'Serbest.',
            a: '{花|はな}',
            note: 'Örnek. スカーフ／手紙 da olur.',
          },
          {
            q: 'A：{来週|らいしゅう}、{国|くに}の{友達|ともだち}が{日本|にほん}に{来|く}るんだけど、どこに{行|い}ったらいいと{思|おも}う？B：（　）なんかいいんじゃない？（　）し。',
            hint: 'Serbest.',
            a: '{京都|きょうと}／お{寺|てら}がたくさんあってきれいだ',
            note: 'Örnek.',
          },
        ],
      },
      {
        title: '18. 〜ようになっている',
        items: [
          { q: 'このライトは、{夜|よる}になると{自動的|じどうてき}に（　）ようになっています。', a: 'つく' },
          {
            q: '{銀行|ぎんこう}のカードは{暗証番号|あんしょうばんごう}を{入|い}れないと（　）ようになっています。',
            a: 'お{金|かね}が{引|ひ}き{出|だ}せない',
          },
          {
            q: '〈{図書館|としょかん}で〉{私|わたし}：すみません。「{手紙|てがみ}」という{小説|しょうせつ}はありますか。{図書館|としょかん}の{人|ひと}：そのパソコンで（　）ようになっていますよ。',
            a: '{本|ほん}が{検索|けんさく}できる',
          },
        ],
      },
    ],
    quiz: [
      {
        q: 'プレゼント、これ（　）いいんじゃない？',
        opts: ['が', 'を', 'に', 'で'],
        a: 0,
        why: 'Öneri: N + が + いいんじゃない？',
      },
      {
        q: '「モーモーBBQ」（　）いいんじゃない？',
        opts: ['なんか', 'だけ', 'しか', 'ほど'],
        a: 0,
        why: 'なんか = mesela, yumuşatır.',
      },
      {
        q: '「〜いいんじゃない？」はどんなときに{使|つか}う？',
        opts: ['öneri sunarken', 'özür dilerken', 'izin isterken', 'reddederken'],
        a: 0,
        why: '相手に提案するとき.',
      },
      {
        q: 'ボタンを{押|お}さないと{開|あ}かない（　）。',
        opts: ['ようになっている', 'ようにする', 'ことになる', 'はずだ'],
        a: 0,
        why: 'Sistemin işleyişi → ようになっている.',
      },
      {
        q: '{夜|よる}になると{自動的|じどうてき}に（　）ようになっている。',
        opts: ['つく', 'ついた', 'ついて', 'つけ'],
        a: 0,
        why: 'Sözlük hâli + ようになっている.',
      },
      {
        q: '「{口|くち}コミ」の{意味|いみ}は？',
        opts: ['müşteri yorumları', 'ağız sağlığı', 'reklam', 'menü'],
        a: 0,
        why: 'Gidenlerin yorumları.',
      },
      {
        q: '「{予算|よさん}」の{意味|いみ}は？',
        opts: ['bütçe', 'tahmin', 'rezervasyon', 'indirim'],
        a: 0,
        why: '予算 = harcanacak para sınırı.',
      },
      {
        q: '「{比較|ひかく}する」の{意味|いみ}は？',
        opts: ['karşılaştırmak', 'aramak', 'seçmek', 'yorum yapmak'],
        a: 0,
        why: '比較 = karşılaştırma.',
      },
    ],
  },
  {
    id: '2-3',
    title: '2課－3 · セールのチラシ',
    sub: 'İndirim ilanları · 〜に限り · 〜こそ／〜からこそ · 〜につき',
    goals: [
      'Mağaza ilanı ve tabelalardaki ifadeleri anlayabilmek.',
      'Kısıtlama: 〜に限り.',
      'Vurgu: 〜こそ／〜からこそ.',
      'Duyuru dilinde sebep: 〜につき.',
    ],
    readings: [],
    grammar: [
      {
        title: '〜に{限|かぎ}り',
        form: 'N ＋ に{限|かぎ}り',
        meaning:
          '<b>“sadece ~ (için geçerli)”</b> — だけ anlamında, yazı dili (書き言葉); ilan ve duyurularda. <span class="text-ink-soft">N2 ★★</span>',
        examples: [
          [
            '3000{円|えん}{以上|いじょう}お{買|か}い{上|あ}げのお{客様|きゃくさま}[[に限り]]、{次回|じかい}の{割引券|わりびきけん}をプレゼント！',
            '3000 yen ve üzeri alışveriş yapan müşterilere özel, bir sonraki alışveriş için indirim kuponu hediye!',
          ],
        ],
      },
      {
        title: '〜こそ／〜からこそ',
        form: 'a. N（＋{助詞|じょし}）＋ こそ　·　b. {普通形|ふつうけい} ＋ からこそ',
        meaning:
          '<b>a. “işte ~ / bu sefer kesinlikle ~”</b> — o şeyi öne çıkarır. <b>b. “tam da ~ olduğu için”</b> — sebebi vurgular (強調). <span class="text-ink-soft">N2 ★★</span>',
        note: 'Teşekküre karşılık: こちら<b>こそ</b> = “asıl ben teşekkür ederim”.',
        examples: [
          ['{今年|ことし}の{夏|なつ}[[こそ]]{海|うみ}に{行|い}こう！', 'Bu yaz kesinlikle denize gidelim!'],
          [
            'いえいえ、こちら[[こそ]]、いつも{助|たす}けてもらって{感謝|かんしゃ}しています。',
            'Yok canım, asıl ben her zaman yardım ettiğin için minnettarım.',
          ],
        ],
      },
      {
        title: '〜につき',
        form: 'N ＋ につき',
        meaning:
          '<b>“~ olduğundan, ~ nedeniyle”</b> — tabela ve duyurularda sık kullanılır; yazı dili. <span class="text-ink-soft">N2 ★★</span>',
        examples: [['{閉店|へいてん}[[につき]]、{大|だい}セール！', 'Kapanış nedeniyle büyük indirim!']],
      },
    ],
    boxes: [
      {
        title: 'セールのチラシや{看板|かんばん}でよく{使|つか}われることば',
        items: [
          ['サマー／ウインターセール', 'yaz / kış indirimi'],
          ['クリアランスセール', 'stok eritme indirimi'],
          ['{感謝|かんしゃ}セール', 'müşteriye teşekkür indirimi'],
          ['{本日|ほんじつ}', 'bugün'],
          ['〜%{引|び}き', '~% indirim'],
          ['{店内全商品|てんないぜんしょうひん}', 'mağazadaki tüm ürünler'],
          ['〜{点|てん}', '~ adet (ürün)'],
          ['{期間限定|きかんげんてい}', 'sınırlı süre'],
          ['{大特価|だいとっか}', 'büyük fırsat fiyatı'],
          ['お{買|か}い{得|どく}', 'kârlı alışveriş'],
        ],
      },
    ],
    words: [
      ['チラシ', 'el ilanı, broşür'],
      ['{看板|かんばん}', 'tabela'],
      ['お{買|か}い{上|あ}げ', 'satın alma (müşteriye saygı)'],
      ['{次回|じかい}', 'bir dahaki sefer'],
      ['{割引券|わりびきけん}', 'indirim kuponu'],
      ['{割引|わりび}く', 'indirim yapmak'],
      ['{会員|かいいん}', 'üye'],
      ['{感謝|かんしゃ}', 'minnettarlık'],
      ['{遅刻|ちこく}', 'geç kalma'],
      ['{頑張|がんば}る', 'çabalamak'],
      ['{閉店|へいてん}', 'dükkânın kapanması'],
      ['{注意書|ちゅういが}き', 'uyarı notu'],
      ['{張|は}り{紙|がみ}', 'duvar ilanı'],
      ['{雨天|うてん}', 'yağmurlu hava'],
      ['{工事中|こうじちゅう}', 'inşaat / tadilat var'],
      ['{本日|ほんじつ}', 'bugün'],
      ['{期間限定|きかんげんてい}', 'sınırlı süre'],
      ['{大特価|だいとっか}', 'büyük fırsat fiyatı'],
    ],
    exercises: [
      {
        title: '19. 〜に限り',
        items: [
          {
            q: 'このチラシを（　）{方|かた}に{限|かぎ}り、30%{割引|わりび}いたします。',
            a: 'お{持|も}ちになった',
            note: '持ってきた da olur.',
          },
          {
            q: 'この{交流会|こうりゅうかい}に{参加|さんか}できるのは、（　）に{限|かぎ}ります。',
            a: '{会員|かいいん}の{方|かた}',
          },
        ],
      },
      {
        title: '20. 〜こそ／〜からこそ',
        items: [
          {
            q: 'いつもあのチームに{負|ま}けてしまいます。{次|つぎ}こそ{絶対|ぜったい}に（　）たいです。',
            a: '{勝|か}ち',
          },
          {
            q: 'A：{本当|ほんとう}にお{世話|せわ}になりました。B：いえいえ、（　）こそ、いつも{助|たす}けてもらって{感謝|かんしゃ}しています。',
            a: 'こちら',
          },
          {
            q: 'A：{毎日|まいにち}が{休|やす}みだったらいいのに。B：（　）からこそ、{休|やす}みがうれしいんだよ。',
            a: '{毎日|まいにち}{休|やす}みじゃない',
            note: 'Sebep vurgusu: her gün tatil olmadığı için.',
          },
          {
            q: 'a.［{明日|あした}こそ・{明日|あした}だけ］{遅刻|ちこく}しないように{頑張|がんば}る。　b.［{明日|あした}こそ・{明日|あした}だけ］{休|やす}みをいただけませんか。',
            hint: 'Doğru olanı seç.',
            a: 'a. {明日|あした}こそ　b. {明日|あした}だけ',
            note: 'a: bu sefer kesinlikle; b: sadece yarın (kısıtlama).',
          },
        ],
      },
      {
        title: '21. 〜につき',
        items: [
          {
            q: '〈{店|みせ}の{入|い}り{口|ぐち}の{注意書|ちゅういが}き〉（　）につき、もうしばらくお{待|ま}ちください。',
            a: '{準備中|じゅんびちゅう}',
            note: '工事中 da olur.',
          },
          {
            q: '〈イベント{会場|かいじょう}の{張|は}り{紙|がみ}〉{雨天|うてん}につき、{本日|ほんじつ}のイベントは（　）。',
            a: '{中止|ちゅうし}とさせていただきます',
          },
        ],
      },
    ],
    quiz: [
      {
        q: '3000{円|えん}{以上|いじょう}お{買|か}い{上|あ}げのお{客様|きゃくさま}（　）、{割引券|わりびきけん}をプレゼント！',
        opts: ['に{限|かぎ}り', 'につき', 'にとって', 'によって'],
        a: 0,
        why: 'Sadece bu müşterilere → に限り.',
      },
      {
        q: '{今年|ことし}の{夏|なつ}（　）{海|うみ}に{行|い}こう！',
        opts: ['こそ', 'だけ', 'でも', 'とか'],
        a: 0,
        why: 'Bu sefer kesinlikle → こそ.',
      },
      {
        q: 'A：お{世話|せわ}になりました。B：いえいえ、こちら（　）。',
        opts: ['こそ', 'だけ', 'しか', 'まで'],
        a: 0,
        why: 'こちらこそ = asıl ben.',
      },
      {
        q: '{毎日|まいにち}{休|やす}みじゃない（　）、{休|やす}みがうれしい。',
        opts: ['からこそ', 'のに', 'わりに', 'につき'],
        a: 0,
        why: 'Sebebi vurgulamak → からこそ.',
      },
      {
        q: '［　］{休|やす}みをいただけませんか。（sadece yarın）',
        opts: ['{明日|あした}だけ', '{明日|あした}こそ', '{明日|あした}につき', '{明日|あした}でも'],
        a: 0,
        why: 'Kısıtlama → だけ.',
      },
      {
        q: '{閉店|へいてん}（　）、{大|だい}セール！',
        opts: ['につき', 'に{限|かぎ}り', 'において', 'にかけて'],
        a: 0,
        why: 'Tabelada sebep → につき.',
      },
      {
        q: '「{期間限定|きかんげんてい}」の{意味|いみ}は？',
        opts: ['sınırlı süre', 'sınırlı adet', 'sadece üyeler', 'bugün kapalı'],
        a: 0,
        why: '期間 = süre, 限定 = sınırlı.',
      },
      {
        q: '「{店内全商品|てんないぜんしょうひん}20%{引|び}き」の{意味|いみ}は？',
        opts: ['mağazadaki tüm ürünlerde %20 indirim', 'sadece 20 ürün', '%20 zam', '20 yen indirim'],
        a: 0,
        why: '全商品 = tüm ürünler, 引き = indirim.',
      },
    ],
  },
  {
    id: '2-4',
    title: '2課－4 · お{店|みせ}で{頼|たの}む',
    sub: 'Terzide sipariş · 〜ということだ · 〜でしょうか',
    goals: [
      'Dükkânda bir işi sipariş edip süre ve ücreti sorabilmek.',
      'Duyduğunu teyit etmek: 〜ということだ.',
      'Kibar rica / soru: 〜でしょうか.',
    ],
    readings: [
      {
        title: '{使|つか}ってみよう · {裾|すそ}{上|あ}げ',
        intro: 'Anna (ア) bir terzide pantolonunun paçasını kısaltmak istiyor; 店 = çalışan.',
        lines: [
          { who: 'ア', jp: 'すみません。', tr: 'Affedersiniz.' },
          { who: '店', jp: 'いかがですか。', tr: 'Buyurun, nasıl yardımcı olabilirim?' },
          {
            who: 'ア',
            jp: 'ちょっと{裾|すそ}が{長|なが}いので、{短|みじか}くしてもらえませんか。',
            tr: 'Paçası biraz uzun, kısaltabilir misiniz?',
          },
          { who: '店', jp: 'はい、かしこまりました。', tr: 'Tabii efendim.' },
          { who: 'ア', jp: 'あのう、どのくらい{時間|じかん}がかかりますか。', tr: 'Ne kadar sürer acaba?' },
          {
            who: '店',
            jp: 'そうですね。いつもは1{時間|じかん}くらいなんですが、{今日|きょう}は{混|こ}んでいるので、2{時間|じかん}ほど{待|ま}っていただいているんですが……。',
            tr: 'Normalde bir saat kadar sürüyor ama bugün yoğunuz, iki saat kadar bekletiyoruz…',
          },
          {
            who: 'ア',
            jp: '2{時間|じかん}ですか。じゃ、{今|いま}、3{時|じ}だから、5{時|じ}になる[[ということ]]ですね。',
            tr: 'İki saat mi? O zaman şimdi saat üç, yani beş olacak demek.',
          },
          { who: '店', jp: 'ええ。5{時|じ}{以降|いこう}になります。', tr: 'Evet, saat beşten sonra olur.' },
          {
            who: 'ア',
            jp: 'そうですか。あのう、ちょっと{急|いそ}いでいるので、4{時|じ}ごろに{受|う}け{取|と}ることはできない[[でしょうか]]。',
            tr: 'Öyle mi. Biraz acelem var, saat dört gibi alabilmem mümkün olmaz mı acaba?',
          },
          {
            who: '店',
            jp: 'お{急|いそ}ぎのときには、{特別料金|とくべつりょうきん}をいただくことになっているんですが……。',
            tr: 'Acil işlerde ek ücret alıyoruz…',
          },
          { who: 'ア', jp: 'あ、いくらですか。', tr: 'A, ne kadar?' },
          { who: '店', jp: '{特別料金|とくべつりょうきん}は200{円|えん}いただいています。', tr: 'Ek ücret 200 yen.' },
          { who: 'ア', jp: 'そうですか。じゃ、お{願|ねが}いします。', tr: 'Öyle mi. O zaman lütfen yapın.' },
        ],
        questions: [
          { q: 'アンナさんは{何|なに}を{頼|たの}みましたか。', a: 'Paçanın (裾) kısaltılmasını' },
          {
            q: 'いつもはどのくらい{時間|じかん}がかかりますか。{今日|きょう}は？',
            a: 'Normalde 1 saat; bugün yoğun olduğu için 2 saat',
          },
          { q: 'アンナさんは{何時|なんじ}に{受|う}け{取|と}りたいですか。', a: 'Saat 4 gibi' },
          { q: '{急|いそ}ぐときはいくら{払|はら}いますか。', a: '200 yen ek ücret (特別料金)' },
        ],
      },
    ],
    grammar: [
      {
        title: '〜ということだ',
        form: '{普通形|ふつうけい} ＋ ということだ',
        meaning:
          '<b>“yani ~ demek (oluyor)”</b> — 〜という意味だ. 「〜ということですか」 biçiminde karşıdakinin söylediğini teyit ederken de kullanılır (確認). <span class="text-ink-soft">N3 ★★★</span>',
        note: 'Konuşmada kısaltma: 〜って<b>こと</b>？',
        examples: [
          [
            '{今|いま}、3{時|じ}だから、5{時|じ}になる[[ということ]]ですね。',
            'Şimdi saat üç, yani beş olacak demek. (metinden)',
          ],
          [
            'A：{土曜日|どようび}なので、あいにくキャンセル{待|ま}ちの{方|かた}が{多|おお}くて……。B：そうですか。{今|いま}からでは{予約|よやく}できない[[ということ]]ですね。',
            'A: Cumartesi olduğu için iptal bekleyen çok kişi var… B: Öyle mi. Yani şu andan itibaren rezervasyon yapılamıyor demek.',
          ],
          [
            'じゃ、{雨|あめ}が{降|ふ}ったら、{日曜日|にちようび}になるっていうこと？',
            'Yani yağmur yağarsa pazara mı kalıyor?',
          ],
        ],
      },
      {
        title: '〜でしょうか',
        form: '{普通形|ふつうけい}（ナA／N）＋ でしょうか',
        meaning:
          '<b>“~ acaba?”</b> — 〜ますか／〜ですか’nın daha kibar söylenişi (丁寧な言い方). Ricalarda: 〜てもらえない<b>でしょうか</b>. <span class="text-ink-soft">N3 ★</span>',
        examples: [
          [
            'すみません、そちらに{行|い}きたいんですが、{駅|えき}からの{道|みち}を{教|おし}えてもらえない[[でしょうか]]。',
            'Affedersiniz, oraya gitmek istiyorum; istasyondan yolu tarif edebilir misiniz acaba?',
          ],
          [
            '4{時|じ}ごろに{受|う}け{取|と}ることはできない[[でしょうか]]。',
            'Saat dört gibi almam mümkün olmaz mı acaba? (metinden)',
          ],
        ],
      },
    ],
    words: [
      ['{裾|すそ}', 'paça, etek ucu'],
      ['{短|みじか}くする', 'kısaltmak'],
      ['{混|こ}む', 'kalabalık olmak'],
      ['{以降|いこう}', '~ den sonra'],
      ['{急|いそ}ぐ', 'acele etmek'],
      ['{受|う}け{取|と}る', 'teslim almak'],
      ['{特別料金|とくべつりょうきん}', 'ek ücret'],
      ['{合格|ごうかく}', 'geçmek (sınav)'],
      ['{食事会|しょくじかい}', 'yemek buluşması'],
      ['{進学|しんがく}', 'üst okula geçiş'],
      ['{卒業|そつぎょう}', 'mezuniyet'],
      ['{修理|しゅうり}', 'tamir'],
      ['{札幌|さっぽろ}', 'Sapporo'],
      ['{飛行機|ひこうき}', 'uçak'],
      ['キャンセル{待|ま}ち', 'iptal bekleme listesi'],
      ['{申|もう}し{訳|わけ}ありません', 'çok özür dilerim'],
      ['{延期|えんき}', 'erteleme'],
      ['{花火大会|はなびたいかい}', 'havai fişek festivali'],
    ],
    exercises: [
      {
        title: '22. 〜ということだ',
        items: [
          {
            q: '{先生|せんせい}：{試験|しけん}は70{点|てん}{以上|いじょう}が{合格|ごうかく}です。Aさんは75{点|てん}でした。{学生|がくせい}：じゃ、（　）ということですか。よかった…。',
            a: '{合格|ごうかく}',
          },
          {
            q: 'A：Bさん、{土曜日|どようび}の{食事会|しょくじかい}、{来|く}るよね。B：{土曜日|どようび}、ちょっと{忙|いそが}しくて…。A：えっ、（　）ってこと？',
            a: '{来|こ}られない',
          },
          {
            q: '{学生|がくせい}：{日本|にほん}での{大学進学|だいがくしんがく}はやめようと{思|おも}います。{先生|せんせい}：じゃあ、{卒業|そつぎょう}したら（　）ということですか。',
            a: '{国|くに}に{帰|かえ}る',
            note: 'Örnek. 就職する da olur.',
          },
        ],
      },
      {
        title: '23. 〜でしょうか',
        items: [
          {
            q: '{客|きゃく}：この{靴|くつ}の{修理|しゅうり}をお{願|ねが}いしたいんですが…。{店員|てんいん}：はい。{客|きゃく}：どのくらい{時間|じかん}がかかりますか→（　）。',
            hint: 'でしょうか ile kibar söyle.',
            a: 'どのくらい{時間|じかん}がかかるでしょうか',
          },
          {
            q: '{店員|てんいん}：はい、レストランさくらです。{客|きゃく}：すみません、そちらへ{行|い}きたいんですが、{駅|えき}からの{道|みち}を{教|おし}えていただけませんか→（　）。',
            hint: 'でしょうか ile kibar söyle.',
            a: '{教|おし}えていただけないでしょうか',
          },
        ],
      },
    ],
    quiz: [
      {
        q: '{今|いま}3{時|じ}で2{時間|じかん}かかるなら、5{時|じ}になる（　）ですね。',
        opts: ['ということ', 'わけ', 'はず', 'ため'],
        a: 0,
        why: 'Söyleneni teyit → ということですね.',
      },
      {
        q: '70{点|てん}{以上|いじょう}が{合格|ごうかく}。75{点|てん}なら、{合格|ごうかく}（　）。',
        opts: ['ということですね', 'はずがないですね', 'だけですね', 'わりにですね'],
        a: 0,
        why: 'Çıkarımı teyit → ということ.',
      },
      {
        q: 'えっ、{来|こ}られない（　）？',
        opts: ['ってこと', 'ってもの', 'ってはず', 'ってわけに'],
        a: 0,
        why: 'Konuşma dili: 〜ってこと？',
      },
      {
        q: '{駅|えき}からの{道|みち}を{教|おし}えてもらえない（　）。',
        opts: ['でしょうか', 'だろうか', 'ですか', 'かな'],
        a: 0,
        why: 'Kibar rica → 〜ないでしょうか.',
      },
      {
        q: '「〜でしょうか」は「〜ですか」より（　）。',
        opts: ['daha kibar', 'daha samimi', 'daha kaba', 'aynı'],
        a: 0,
        why: '丁寧な言い方.',
      },
      {
        q: '「{裾|すそ}が{長|なが}い」の{意味|いみ}は？',
        opts: ['paçası uzun', 'kolu uzun', 'saçı uzun', 'yolu uzun'],
        a: 0,
        why: '裾 = paça / etek ucu.',
      },
      {
        q: '「5{時|じ}{以降|いこう}」の{意味|いみ}は？',
        opts: ['saat 5’ten sonra', 'saat 5’ten önce', 'tam saat 5', '5 saat'],
        a: 0,
        why: '以降 = ~den itibaren, sonra.',
      },
      {
        q: '「{特別料金|とくべつりょうきん}」の{意味|いみ}は？',
        opts: ['ek (özel) ücret', 'indirimli fiyat', 'ücretsiz', 'normal ücret'],
        a: 0,
        why: '特別 = özel, 料金 = ücret.',
      },
    ],
  },
  {
    id: '2-5',
    title: '2課－5 · {福袋|ふくぶくろ}',
    sub: 'Alışveriş deneyimi · 〜はずだ · 〜向け · duyguyu anlatma · kuyruk kültürü',
    goals: [
      'Bir alışveriş deneyimini ve sonrasındaki duygularını anlatabilmek.',
      'Bilgiye dayanarak güçlü tahmin yürütmek: 〜はずだ.',
      'Bir şeyin kime yönelik olduğunu söylemek: 〜向け.',
      'Japonya’daki kuyruk (行列) kültürü hakkında okuyup fikir söyleyebilmek.',
    ],
    readings: [
      {
        title: '{使|つか}ってみよう · {福袋|ふくぶくろ}',
        intro: 'Bir yabancı öğrenci, yılbaşında ilk kez aldığı “şans torbası” (福袋) deneyimini anlatıyor.',
        lines: [
          {
            who: '',
            jp: '{日本|にほん}ではお{正月|しょうがつ}に「{福袋|ふくぶくろ}」が{売|う}られると{聞|き}いて、{私|わたし}は{楽|たの}しみにしていました。',
            tr: 'Japonya’da yılbaşında “fukubukuro” (şans torbası) satıldığını duymuştum ve heyecanla bekliyordum.',
          },
          {
            who: '',
            jp: '5,000{円|えん}の{福袋|ふくぶくろ}だったら、5,000{円|えん}{以上|いじょう}の{品物|しなもの}が{入|はい}っていて、とてもお{得|とく}です。',
            tr: '5.000 yenlik bir şans torbasında 5.000 yenden fazla değerde ürün olur; çok kârlıdır.',
          },
          {
            who: '',
            jp: '{今年|ことし}のお{正月|しょうがつ}、{私|わたし}は{以前|いぜん}、{雑誌|ざっし}で{見|み}たブランドの{服|ふく}の{福袋|ふくぶくろ}を{買|か}いに{行|い}きました。1{時間|じかん}{並|なら}んで、5,000{円|えん}の{福袋|ふくぶくろ}を{買|か}いました。',
            tr: 'Bu yılbaşında, daha önce bir dergide gördüğüm markanın kıyafet şans torbasını almaya gittim. Bir saat sırada bekleyip 5.000 yenlik bir torba aldım.',
          },
          {
            who: '',
            jp: '{中|なか}にきっといい{物|もの}が{入|はい}っている[[はずだ]]と{思|おも}って、{急|いそ}いで{家|いえ}へ{帰|かえ}りました。',
            tr: 'İçinde kesin güzel şeyler vardır diye düşünüp aceleyle eve döndüm.',
          },
          {
            who: '',
            jp: '{開|あ}けてみると、フリーサイズだと{書|か}いてあったのに、サイズが{全然|ぜんぜん}{合|あ}いませんでした。デザインも{高校生|こうこうせい}ぐらいの{人|ひと}[[向け]]で、{私|わたし}が{好|す}きなデザインじゃありませんでした。',
            tr: 'Açınca, “tek beden” yazmasına rağmen beden hiç uymadı. Tasarım da lise çağındakilere yönelikti; sevdiğim bir tasarım değildi.',
          },
          {
            who: '',
            jp: '{私|わたし}が{買|か}った{服|ふく}をルームメイトが{見|み}て、ほしいと{言|い}ったので、{全部|ぜんぶ}あげました。',
            tr: 'Aldığım kıyafetleri ev arkadaşım görüp istediğini söyleyince hepsini ona verdim.',
          },
          {
            who: '',
            jp: '{日本人|にほんじん}の{友達|ともだち}にこの{話|はなし}をしたら、{福袋|ふくぶくろ}を{買|か}ったあとで{他|ほか}の{人|ひと}と{中身|なかみ}を{交換|こうかん}する{人|ひと}たちもいると{言|い}っていました。{来年|らいねん}は{私|わたし}もやってみようと{思|おも}います。',
            tr: 'Bunu Japon arkadaşıma anlatınca, torbayı aldıktan sonra içindekileri başkalarıyla değiş tokuş edenler de olduğunu söyledi. Gelecek yıl ben de bunu denemeyi düşünüyorum.',
          },
        ],
        questions: [
          {
            q: '「5,000{円|えん}の{福袋|ふくぶくろ}はお{得|とく}だ」と{言|い}えるのはなぜですか。',
            a: 'Ödediğin 5.000 yenden daha değerli ürünler (5,000円以上の品物) çıktığı için — yani torbanın içi fiyatından pahalıdır.',
          },
          {
            q: '{筆者|ひっしゃ}が「いい{物|もの}が{入|はい}っているはずだ」と{思|おも}った{根拠|こんきょ}は{何|なん}ですか。',
            a: 'Torbanın, daha önce dergide görüp beğendiği bir markaya ait olması ve bir saat sıra bekleyecek kadar ilgi görmesi. はずだ = elindeki bilgiye dayanan beklenti; ama sonuç beklentiyi boşa çıkardı.',
          },
          {
            q: '「フリーサイズだと{書|か}いてあったのに」の「のに」から、{筆者|ひっしゃ}のどんな{気持|きも}ちがわかりますか。',
            a: 'Hayal kırıklığı ve şikâyet: “tek beden” yazınca herkese uyar diye güvenmişti; olan, beklentinin tam tersi oldu. のに = beklenenle sonucun çelişmesinden doğan memnuniyetsizlik.',
          },
          {
            q: '{福袋|ふくぶくろ}の{服|ふく}が{筆者|ひっしゃ}に{合|あ}わなかった{理由|りゆう}を2つ{書|か}いてください。',
            a: '① Beden hiç uymadı (tek beden olmasına rağmen). ② Tasarım lise çağındakilere yönelikti (高校生ぐらいの人向け), kendi zevkine uygun değildi.',
          },
          {
            q: '{筆者|ひっしゃ}は{来年|らいねん}、{何|なに}をしようと{思|おも}っていますか。それはなぜですか。',
            a: 'Torbayı aldıktan sonra içindekileri başkalarıyla değiş tokuş etmeyi (中身を交換する) deneyecek; çünkü bu yıl beğenmediği eşyaları bütünüyle elden çıkarmak zorunda kalmıştı ve Japon arkadaşı böyle yapanların olduğunu söyledi.',
          },
        ],
      },
      {
        title: '{知|し}って{楽|たの}しむ · {食|た}べたいものはあきらめない？',
        intro: 'Japonya’da popüler restoranların önündeki uzun kuyruklar (行列) ve insanların neden sıraya girdiği.',
        lines: [
          {
            who: '',
            jp: 'この{人|ひと}たちは{何|なに}をしていると{思|おも}いますか。{待|ま}ち{合|あ}わせ？タクシーを{待|ま}っている？これはラーメンを{食|た}べるために、{並|なら}んでいる{人|ひと}の{行列|ぎょうれつ}です。おいしいと{評判|ひょうばん}のラーメンが{食|た}べたくて、2{時間|じかん}も{並|なら}ぶことがあります。',
            tr: 'Sizce bu insanlar ne yapıyor? Biriyle mi buluşacaklar? Taksi mi bekliyorlar? Bu, ramen yemek için sıraya girmiş insanların kuyruğu. Lezzetiyle nam salmış ramenı yemek için iki saat bile sıra beklendiği olur.',
          },
          {
            who: '',
            jp: 'どうして{人|ひと}は{並|なら}ぶのだと{思|おも}いますか。「{行列|ぎょうれつ}が{長|なが}かったらその{店|みせ}は{人気|にんき}があるということだから、{並|なら}んでみたい」「{行列|ぎょうれつ}ができる{店|みせ}はテレビなどで{紹介|しょうかい}されていることが{多|おお}いので、{一度|いちど}はその{店|みせ}で{食|た}べてみたい」「{並|なら}ぶのが{楽|たの}しいから」など、いろいろな{答|こた}えがあります。',
            tr: 'Sizce insanlar neden sıraya giriyor? “Kuyruk uzunsa o dükkân popüler demektir, ben de sıraya girmek isterim”, “Kuyruk oluşan dükkânlar çoğu zaman televizyonda tanıtılmıştır, bir kez olsun orada yemek isterim”, “Sıra beklemek eğlenceli” gibi çeşitli cevaplar var.',
          },
          {
            who: '',
            jp: '{人|ひと}が{並|なら}んでいるのを{見|み}たとき、それを{見|み}た{人|ひと}は{何|なん}だろう、{何|なに}かいいことあるのかな、と{思|おも}います。そして、{自分|じぶん}もその{行列|ぎょうれつ}に{加|くわ}わると、{人|ひと}と{同|おな}じことをしているという{安心感|あんしんかん}につながることもあるそうです。',
            tr: 'İnsanların sıraya girdiğini gören kişi “Ne var acaba, güzel bir şey mi var?” diye düşünür. Kendisi de o kuyruğa katılınca, başkalarıyla aynı şeyi yapıyor olmanın verdiği bir güven duygusu da oluşabiliyormuş.',
          },
          {
            who: '',
            jp: 'このような{行動|こうどう}は{地域|ちいき}によっても{違|ちが}いが{見|み}られます。{行列|ぎょうれつ}に{加|くわ}わるのは{関西|かんさい}の{人|ひと}より、{関東|かんとう}の{人|ひと}のほうが{多|おお}いとも{言|い}われています。',
            tr: 'Bu davranışta bölgeye göre de farklar görülür. Kuyruğa katılanların Kansai’dekilerden çok Kanto’dakiler arasında daha fazla olduğu da söylenir.',
          },
          {
            who: '',
            jp: 'お{店|みせ}の{前|まえ}に{人|ひと}が{並|なら}ぶのは、{外国|がいこく}の{人|ひと}にも{強|つよ}い{印象|いんしょう}を{与|あた}えています。ある{留学生|りゅうがくせい}が{行列|ぎょうれつ}について{次|つぎ}のような{作文|さくぶん}を{書|か}きました。',
            tr: 'Dükkânların önünde insanların sıraya girmesi yabancılarda da güçlü bir izlenim bırakıyor. Bir yabancı öğrenci kuyruklar hakkında şöyle bir kompozisyon yazdı:',
          },
          {
            who: '',
            jp: '「ある{日|ひ}、{私|わたし}も{行列|ぎょうれつ}ができているレストランで30{分|ぷん}{以上|いじょう}{並|なら}んで{食|た}べてみました。{並|なら}んでいる{間|あいだ}におなかがすいたからか、{本当|ほんとう}に{味|あじ}がいいからか、わかりませんが、{思|おも}ったよりおいしいと{感|かん}じました。',
            tr: '“Bir gün ben de kuyruk oluşmuş bir restoranda 30 dakikadan fazla bekleyip yemek yedim. Beklerken acıktığım için mi, yoksa gerçekten lezzetli olduğu için mi bilmiyorum ama düşündüğümden lezzetli geldi.',
          },
          {
            who: '',
            jp: 'それからは、テレビに{出|で}た{店|みせ}や{行列|ぎょうれつ}ができている{店|みせ}に{行|い}って、{買|か}ったり{食|た}べたりするようになりました。{行列|ぎょうれつ}に{並|なら}んで{自分|じぶん}の{順番|じゅんばん}を{待|ま}つことに、おもしろさを{感|かん}じ、{日本|にほん}に{来|き}たばかりのころとは{違|ちが}って、{並|なら}ぶことに{拒否感|きょひかん}もなくなりました」',
            tr: 'O zamandan beri televizyona çıkmış ya da önünde kuyruk olan dükkânlara gidip alışveriş yapmaya, yemek yemeye başladım. Kuyrukta kendi sıramı beklemeyi ilginç buldum; Japonya’ya yeni geldiğim zamanların aksine sıra beklemeye karşı bir isteksizliğim de kalmadı.”',
          },
          {
            who: '',
            jp: 'このように、{人|ひと}はさまざまな{理由|りゆう}で{行列|ぎょうれつ}に{並|なら}ぶようですが、{人|ひと}が{並|なら}んでいる{店|みせ}は{本当|ほんとう}においしいのでしょうか。{自分|じぶん}の{舌|した}で{確|たし}かめるのが{一番|いちばん}よさそうです。',
            tr: 'Görüldüğü gibi insanlar çeşitli sebeplerle kuyruğa giriyor; peki önünde kuyruk olan dükkân gerçekten lezzetli mi? En iyisi kendi damak tadınla denemek gibi görünüyor.',
          },
        ],
        questions: [
          {
            q: '1. {人|ひと}は{行列|ぎょうれつ}を{見|み}たとき、どう{思|おも}いますか。',
            a: '“Ne var acaba, güzel bir şey mi var?” (何だろう、何かいいことあるのかな) diye merak eder. Metne göre kuyruğa katılınca da “herkesle aynı şeyi yapıyorum” güveni (安心感) doğabiliyor — merak + sürü psikolojisi.',
          },
          {
            q: '2. {作文|さくぶん}を{書|か}いた{留学生|りゅうがくせい}は、{行列|ぎょうれつ}に{並|なら}ぶことをどう{思|おも}っていますか。',
            a: 'Başta isteksizdi (拒否感), ama ilk denemesinden sonra kendi sırasını beklemeyi ilginç bulmaya başladı (おもしろさを感じ); artık TV’de çıkan ya da kuyruklu dükkânlara kendisi gidiyor. Lezzeti ise “açlıktan mı, gerçekten mi?” diye eleştirel biçimde sorguluyor.',
          },
          {
            q: '3. {皆|みな}さんはこのような{行列|ぎょうれつ}に{並|なら}んだことがありますか。それはどうしてですか。',
            a: 'Örnek: はい、あります。SNSで{話題|わだい}になったパン{屋|や}に40{分|ぷん}{並|なら}びました。{口|くち}コミの{評価|ひょうか}が{高|たか}かったので、{本当|ほんとう}にその{価値|かち}があるか{自分|じぶん}で{確|たし}かめたかったんです。{思|おも}ったより{並|なら}ぶ{時間|じかん}が{短|みじか}く{感|かん}じたのは、{前後|ぜんご}の{人|ひと}と{話|はな}せたからだと{思|おも}います。',
          },
          {
            q: '{筆者|ひっしゃ}は「{並|なら}んでいる{店|みせ}は{本当|ほんとう}においしいのか」という{問|と}いに、どう{答|こた}えていますか。',
            a: 'Kesin bir cevap vermiyor; kuyruğun lezzetin garantisi olmadığını ima ediyor ve “en iyisi kendi damağınla (自分の舌で) kontrol etmek” diyerek kararı okura bırakıyor.',
          },
          {
            q: '{関東|かんとう}と{関西|かんさい}では、{行列|ぎょうれつ}についてどんな{違|ちが}いがあると{言|い}われていますか。',
            a: 'Kuyruğa katılanların Kanto’da (Tokyo çevresi) Kansai’ye (Osaka çevresi) göre daha fazla olduğu söyleniyor — davranış bölgeye göre de değişiyor (地域によって).',
          },
        ],
      },
    ],
    grammar: [
      {
        title: '〜はずだ',
        form: 'V・イA {普通形|ふつうけい}／ナAな（・である）／Nの（・である）＋ はずだ',
        meaning:
          '<b>“~ olmalı, ~ olması gerekir”</b> — elindeki bir bilgiye ya da sebebe dayanarak bir şeyin öyle olduğundan emin olmak (理由があって〜だと強く思っている). <span class="text-ink-soft">N3 ★★</span>',
        note: 'Konuşanın kendi niyeti için kullanılmaz: 今日は勉強する<b>はず</b>です ✗ → 勉強する<b>つもり</b>です ✓. Beklenti boşa çıkınca: 〜はずだったのに (olması gerekiyordu ama…).',
        examples: [
          [
            'A：{山口|やまぐち}さんは{日曜日|にちようび}のパーティーに{来|く}るかな？B：{行|い}きたいって{言|い}っていたから、{来|く}る[[はずだ]]よ。',
            'A: Yamaguchi pazar günkü partiye gelir mi acaba? B: Gitmek istediğini söylemişti, gelir (gelmesi lazım).',
          ],
          [
            'A：{誰|だれ}かポスターに{絵|え}を{描|か}いてくれる{人|ひと}、{知|し}らない？B：リーさんはどう？{絵|え}の{勉強|べんきょう}をしていたから、{上手|じょうず}な[[はずだ]]よ。',
            'A: Afişe resim çizebilecek birini tanıyor musun? B: Lee nasıl? Resim eğitimi almıştı, iyi çiziyor olmalı.',
          ],
          [
            '{中|なか}にきっといい{物|もの}が{入|はい}っている[[はずだ]]と{思|おも}って、{急|いそ}いで{家|いえ}へ{帰|かえ}りました。',
            'İçinde kesin güzel şeyler vardır diye düşünüp aceleyle eve döndüm. (metinden)',
          ],
          ['{彼|かれ}はもう{家|いえ}に{帰|かえ}った[[はずです]]。', 'O çoktan eve dönmüş olmalı.'],
          ['この{店|みせ}は{安|やす}い[[はずです]]。', 'Bu dükkân ucuz olmalı.'],
        ],
      },
      {
        title: '〜{向|む}け',
        form: 'N ＋ {向|む}け（N＋{向|む}けだ／N＋{向|む}けに＋V／N＋{向|む}けの＋N）',
        meaning:
          '<b>“~ için (yapılmış), ~ ye yönelik”</b> — bir ürün, kitap ya da hizmetin belirli bir kişi/grup düşünülerek hazırlandığını söyler (〜のために、〜に合わせて作られている). <span class="text-ink-soft">N3 ★</span>',
        note: '〜<b>向け</b> = o gruba göre tasarlanmış (sıfat gibi). 〜<b>に向けて</b> = o hedefe doğru bir eylem: 留学生<b>に向けて</b>説明会を開く.',
        examples: [
          ['この{辞書|じしょ}は{小学生|しょうがくせい}[[向け]]です。', 'Bu sözlük ilkokul öğrencileri içindir.'],
          [
            'A：その{本|ほん}、おもしろい？B：うん。これは{留学生|りゅうがくせい}[[向け]]に{書|か}かれているから、{説明|せつめい}もわかりやすいし、{振|ふ}り{仮名|がな}もあるから、{読|よ}みやすいよ。',
            'A: O kitap ilginç mi? B: Evet. Yabancı öğrenciler için yazıldığından açıklamaları anlaşılır, furigana da var, okuması kolay.',
          ],
          [
            '{最近|さいきん}、{一人暮|ひとりぐ}らし[[向け]]の{家電|かでん}は{種類|しゅるい}が{多|おお}く、デザインもおしゃれになっている。',
            'Son zamanlarda tek yaşayanlara yönelik ev aletlerinin çeşidi çok, tasarımları da şıklaştı.',
          ],
          [
            'この{本|ほん}は{留学生|りゅうがくせい}[[向け]]に{書|か}かれている。',
            'Bu kitap yabancı öğrenciler için yazılmış.',
          ],
          [
            'デザインも{高校生|こうこうせい}ぐらいの{人|ひと}[[向け]]で…',
            'Tasarım da lise çağındakilere yönelikti… (metinden)',
          ],
        ],
      },
    ],
    boxes: [
      {
        title: '{経験|けいけん}したときの{気持|きも}ちを{伝|つた}える{表現|ひょうげん}',
        items: [
          ['{思|おも}ったより〜て、よかったです', 'düşündüğümden daha ~ çıktı, iyi oldu'],
          ['{例|れい}：{思|おも}ったより{安|やす}くて、よかったです。', 'Düşündüğümden ucuzdu, iyi oldu.'],
          ['〜わりに、〜', '~ e göre (beklenenden farklı)'],
          ['{例|れい}：この{店|みせ}は{安|やす}いわりに、おいしいです。', 'Bu dükkân ucuzluğuna göre lezzetli.'],
          ['{次|つぎ}も〜（よ）うと{思|おも}います', 'bir dahaki sefere de ~ yapmayı düşünüyorum'],
          ['{例|れい}：{次|つぎ}も{買|か}おうと{思|おも}います。', 'Bir dahaki sefere de almayı düşünüyorum.'],
          ['また〜つもりです', 'yine ~ yapmaya niyetliyim'],
          ['{例|れい}：また{来|く}るつもりです。', 'Yine gelmeye niyetliyim.'],
          [
            'やっぱり〜／できれば{今度|こんど}こそ〜ないようにしようと{思|おも}います',
            'sonuçta ~ / mümkünse bu sefer kesinlikle ~ yapmamaya dikkat edeceğim',
          ],
          [
            '{例|れい}：{今度|こんど}こそ{失敗|しっぱい}しないようにしようと{思|おも}います。',
            'Bu sefer kesinlikle hata yapmamaya dikkat edeceğim.',
          ],
          ['〜ので／〜ないように／〜たほうがいいです', 'çünkü ~ / ~ yapmamak için / ~ yapman daha iyi (tavsiye)'],
          ['{例|れい}：{忘|わす}れないように、メモしたほうがいいです。', 'Unutmamak için not alman daha iyi olur.'],
        ],
      },
      {
        title: '〜{向|む}けのことば',
        items: [
          ['{小学生|しょうがくせい}{向|む}け', 'ilkokul öğrencilerine yönelik'],
          ['{留学生|りゅうがくせい}{向|む}け', 'yabancı öğrencilere yönelik'],
          ['{一人暮|ひとりぐ}らし{向|む}け', 'tek yaşayanlara yönelik'],
          ['{子|こ}ども{向|む}け', 'çocuklara yönelik'],
          ['{外国人|がいこくじん}{向|む}け', 'yabancılara yönelik'],
          ['{初心者|しょしんしゃ}{向|む}け', 'yeni başlayanlara yönelik'],
          ['{高校生|こうこうせい}{向|む}け', 'lise öğrencilerine yönelik'],
        ],
      },
      {
        title: 'やってみよう ・ できる！',
        items: [
          [
            'クラスで{買|か}い{物|もの}エピソード{集|しゅう}を{作|つく}りましょう。',
            'Sınıfta alışveriş anılarından bir derleme hazırlayalım.',
          ],
          [
            '{友達|ともだち}と{一緒|いっしょ}に{買|か}い{物|もの}や{食事|しょくじ}に{行|い}って、{楽|たの}しい{時間|じかん}を{過|す}ごしましょう。',
            'Arkadaşlarınla alışverişe ya da yemeğe gidip güzel vakit geçir.',
          ],
          [
            '① {行|い}く{前|まえ}に、{店|みせ}やレストランのお{得|とく}{情報|じょうほう}を{探|さが}して、まとめましょう。',
            'Gitmeden önce dükkân/restoranın fırsat bilgilerini araştırıp toparla.',
          ],
          [
            '② {探|さが}した{店|みせ}へ{行|い}って、{聞|き}きたいことがあったら{店|みせ}の{人|ひと}に{聞|き}きましょう。',
            'Bulduğun yere git, sormak istediğin bir şey varsa çalışana sor.',
          ],
          [
            '③ {店|みせ}のサービスについてコメントを{書|か}いて、{他|ほか}の{人|ひと}に{紹介|しょうかい}しましょう。',
            'Hizmet hakkında yorum yazıp başkalarına tanıt.',
          ],
        ],
      },
    ],
    words: [
      ['お{正月|しょうがつ}', 'yılbaşı'],
      ['{福袋|ふくぶくろ}', 'şans torbası (sürpriz paket)'],
      ['{福|ふく}', 'şans, bereket'],
      ['{売|う}られる', 'satılmak'],
      ['{楽|たの}しみにする', 'heyecanla beklemek'],
      ['{品物|しなもの}', 'ürün, eşya'],
      ['お{得|とく}', 'kârlı, hesaplı'],
      ['{以前|いぜん}', 'önceden'],
      ['{雑誌|ざっし}', 'dergi'],
      ['ブランド', 'marka'],
      ['{並|なら}ぶ', 'sıraya girmek'],
      ['{急|いそ}いで', 'aceleyle'],
      ['フリーサイズ', 'tek beden'],
      ['（サイズが）{合|あ}う', '(beden) uymak'],
      ['{高校生|こうこうせい}', 'lise öğrencisi'],
      ['ルームメイト', 'ev arkadaşı'],
      ['{中身|なかみ}', 'içindekiler'],
      ['{交換|こうかん}する', 'değiş tokuş etmek'],
      ['{失敗|しっぱい}する', 'başarısız olmak, hata yapmak'],
      ['{振|ふ}り{仮名|がな}', 'furigana (kanji okunuşu)'],
      ['{家電|かでん}', 'ev elektroniği'],
      ['{一人暮|ひとりぐ}らし', 'tek başına yaşamak'],
      ['エピソード{集|しゅう}', 'anı/hikâye derlemesi'],
      ['{試着|しちゃく}する', 'kıyafet denemek'],
      ['{行列|ぎょうれつ}', 'kuyruk, sıra'],
      ['{待|ま}ち{合|あ}わせ', 'buluşma'],
      ['{評判|ひょうばん}', 'ün, şöhret'],
      ['{紹介|しょうかい}する', 'tanıtmak'],
      ['{加|くわ}わる', 'katılmak'],
      ['{安心感|あんしんかん}', 'güven duygusu'],
      ['{関東|かんとう}', 'Kanto bölgesi'],
      ['{関西|かんさい}', 'Kansai bölgesi'],
      ['{印象|いんしょう}', 'izlenim'],
      ['{与|あた}える', 'vermek (etki)'],
      ['{作文|さくぶん}', 'kompozisyon'],
      ['{順番|じゅんばん}', 'sıra (kişinin sırası)'],
      ['{拒否感|きょひかん}', 'isteksizlik, karşı koyma'],
      ['{舌|した}', 'dil (damak)'],
      ['{確|たし}かめる', 'emin olmak, kontrol etmek'],
      ['{経験|けいけん}', 'deneyim'],
    ],
    exercises: [
      {
        title: '24. 〜はずだ',
        items: [
          {
            q: 'A：リンさんはパーティーに{来|く}るかな。B：{絶対|ぜったい}{行|い}きたいって{言|い}っていたから、（　）はずだよ。',
            hint: 'Sadece “来る” deme; sebebi de düşün.',
            a: '{多少|たしょう}{遅|おく}れても{必|かなら}ず{顔|かお}を{出|だ}す',
            note: '“Biraz gecikse bile mutlaka uğrar.” 顔を出す = kısa da olsa gelmek. Daha basit cevap: 来る.',
          },
          {
            q: '〈ルームメイトと〉A：{明日|あした}、{何時|なんじ}に{家|いえ}を{出|で}ればいいかな。{東京駅|とうきょうえき}に11{時|じ}の{約束|やくそく}だよね。B：うん。9{時|じ}に{出|で}れば、（　）はずだよ。',
            hint: 'İki saatlik payı kullan.',
            a: '{電車|でんしゃ}が{少|すこ}し{遅|おく}れても、{余裕|よゆう}を{持|も}って{間|ま}に{合|あ}う',
            note: '“Tren biraz gecikse de rahat rahat yetişiriz.” 余裕を持って = pay bırakarak. Basit cevap: 間に合う.',
          },
          {
            q: '{明日|あした}は{試験|しけん}があるので、{今日|きょう}はうちで{勉強|べんきょう}する［はず・つもり］です。',
            hint: 'Doğru olanı seç ve nedenini söyle.',
            a: 'つもり',
            note: 'Konuşan kendi eylemini anlatıyor → niyet = つもり. はず konuşanın kendi eylemine kullanılmaz (※話している人の行動には使わない). Başkası için olursa doğru: 弟は今日うちで勉強する<b>はず</b>だ.',
          },
          {
            q: '〈{福袋|ふくぶくろ}を{開|あ}けて〉フリーサイズだから、{誰|だれ}にでも（　）のに、{全然|ぜんぜん}{合|あ}わなかった。',
            hint: 'Beklenti boşa çıktı: はずだった.',
            a: '{合|あ}うはずだった',
            note: '〜はずだったのに = “olması gerekiyordu ama…” (hayal kırıklığı).',
          },
        ],
      },
      {
        title: '25. 〜向け',
        items: [
          {
            q: 'この{辞書|じしょ}は（　）{向|む}けなので、わかりやすいことばで{説明|せつめい}してある。',
            hint: '“Kolay kelimelerle” ipucuna göre kitleyi belirle.',
            a: '{日本語|にほんご}を{学|まな}び{始|はじ}めたばかりの{外国人|がいこくじん}',
            note: '“Japonca öğrenmeye yeni başlamış yabancılar.” 小学生 de olur; ipucu kolay dil olduğu için hedef kitle dil seviyesi düşük olanlar.',
          },
          {
            q: '{大学|だいがく}の{周|まわ}りには{学生|がくせい}{向|む}けに、（　）{店|みせ}が{多|おお}いです。',
            hint: 'Öğrencinin ihtiyaçlarını düşün (bütçe, saat, porsiyon).',
            a: '{安|やす}くてボリュームがあり、{夜遅|よるおそ}くまで{営業|えいぎょう}している',
            note: '“Ucuz, doyurucu ve gece geç saate kadar açık.” 営業する = açık olmak (işletme).',
          },
          {
            q: '{留学生|りゅうがくせい}（　）{説明会|せつめいかい}を{開|ひら}きます。［{向|む}けの・に{向|む}けて］',
            hint: 'Fiil (開く) mı geliyor, isim mi?',
            a: 'に{向|む}けて',
            note: 'Hedefe yönelik eylem → に向けて. İsim niteleseydi: 留学生<b>向けの</b>説明会.',
          },
        ],
      },
      {
        title: '{気持|きも}ちを{伝|つた}える{表現|ひょうげん} · やってみよう',
        items: [
          {
            q: '{行列|ぎょうれつ}のできる{店|みせ}で30{分|ぷん}{並|なら}んで{食|た}べた。{感想|かんそう}を「{思|おも}ったより〜て」で{言|い}ってください。',
            a: '{思|おも}ったより{待|ま}ち{時間|じかん}が{短|みじか}く{感|かん}じて、{味|あじ}も{期待|きたい}{以上|いじょう}だったので、よかったです。',
          },
          {
            q: '{福袋|ふくぶくろ}で{失敗|しっぱい}した{人|ひと}として、「{今度|こんど}こそ〜ないようにしよう」で{決意|けつい}を{言|い}ってください。',
            a: '{今度|こんど}こそ、{中身|なかみ}が{見|み}えない{福袋|ふくぶくろ}を{雰囲気|ふんいき}だけで{買|か}わないようにしようと{思|おも}います。',
          },
          {
            q: '{福袋|ふくぶくろ}を{買|か}う{友達|ともだち}にアドバイスしてください。（〜ないように／〜たほうがいい）',
            a: 'サイズで{失敗|しっぱい}しないように、{中身|なかみ}が{公開|こうかい}されている{福袋|ふくぶくろ}を{選|えら}んだほうがいいよ。',
          },
          {
            q: '{買|か}い{物|もの}エピソード：{自分|じぶん}の{経験|けいけん}を3〜4{文|ぶん}で{書|か}いてください。',
            hint: 'Serbest — en az iki ifade kullan.',
            a: '{先月|せんげつ}、{口|くち}コミの{評価|ひょうか}が{高|たか}いネットショップで{靴|くつ}を{買|か}いました。{値段|ねだん}のわりに{作|つく}りがしっかりしていて、{思|おも}ったより{歩|ある}きやすくてよかったです。ただ、サイズが{少|すこ}し{大|おお}きかったので、{次|つぎ}は{試着|しちゃく}できる{店|みせ}で{買|か}おうと{思|おも}います。',
          },
        ],
      },
    ],
    quiz: [
      {
        q: '{行|い}きたいって{言|い}っていたから、{来|く}る（　）よ。',
        opts: ['はずだ', 'つもりだ', '{向|む}けだ', 'ことだ'],
        a: 0,
        why: 'Sebebe dayalı güçlü tahmin → はずだ.',
      },
      {
        q: '{絵|え}の{勉強|べんきょう}をしていたから、{上手|じょうず}（　）はずだ。',
        opts: ['な', 'の', 'だ', 'で'],
        a: 0,
        why: 'ナA + な + はず.',
      },
      {
        q: '{明日|あした}は{試験|しけん}だから、{今日|きょう}は{勉強|べんきょう}する（　）です。（{自分|じぶん}の{予定|よてい}）',
        opts: ['つもり', 'はず', 'わけ', '{向|む}け'],
        a: 0,
        why: 'Kendi niyetin → つもり; はず kendi eylemine kullanılmaz.',
      },
      {
        q: 'フリーサイズだから{合|あ}う（　）のに、{全然|ぜんぜん}{合|あ}わなかった。',
        opts: ['はずだった', 'つもりだった', 'ことだった', 'ようだった'],
        a: 0,
        why: 'Boşa çıkan beklenti → はずだったのに.',
      },
      {
        q: 'この{本|ほん}は{留学生|りゅうがくせい}（　）に{書|か}かれている。',
        opts: ['{向|む}け', 'はず', 'っぽく', 'らしく'],
        a: 0,
        why: 'Hedef kitle → N + 向けに.',
      },
      {
        q: '{一人暮|ひとりぐ}らし{向|む}け（　）{家電|かでん}',
        opts: ['の', 'に', 'な', 'を'],
        a: 0,
        why: 'İsim nitelerken 向けの.',
      },
      {
        q: '{留学生|りゅうがくせい}（　）{説明会|せつめいかい}を{開|ひら}く。（eylemin hedefi）',
        opts: ['に{向|む}けて', '{向|む}けの', 'はずの', 'にとって'],
        a: 0,
        why: 'Eylemin hedefi → に向けて.',
      },
      {
        q: '{福袋|ふくぶくろ}がお{得|とく}なのはなぜ？',
        opts: [
          '{値段|ねだん}{以上|いじょう}の{品物|しなもの}が{入|はい}っているから',
          '{中身|なかみ}が{見|み}えるから',
          '{誰|だれ}でもサイズが{合|あ}うから',
          '{交換|こうかん}できるから',
        ],
        a: 0,
        why: 'Metin: 5,000円以上の品物が入っていて、お得.',
      },
      {
        q: '{筆者|ひっしゃ}が{福袋|ふくぶくろ}の{服|ふく}をどうしたか？',
        opts: [
          'ルームメイトに{全部|ぜんぶ}あげた',
          '{店|みせ}に{返|かえ}した',
          '{友達|ともだち}と{交換|こうかん}した',
          '{自分|じぶん}で{着|き}た',
        ],
        a: 0,
        why: 'ほしいと言ったので、全部あげました. (Değiş tokuşu gelecek yıl deneyecek.)',
      },
      {
        q: '{留学生|りゅうがくせい}が「{思|おも}ったよりおいしい」と{感|かん}じた{理由|りゆう}について、{本人|ほんにん}はどう{言|い}っている？',
        opts: [
          'おなかがすいたからか{本当|ほんとう}においしいからか、わからない',
          'テレビで{見|み}たから',
          '{安|やす}かったから',
          '{友達|ともだち}と{一緒|いっしょ}だったから',
        ],
        a: 0,
        why: '〜からか、〜からか、わかりません: sebebinden emin değil.',
      },
      {
        q: '{行列|ぎょうれつ}に{加|くわ}わると、どんな{気持|きも}ちにつながると{言|い}われている？',
        opts: [
          '{人|ひと}と{同|おな}じことをしている{安心感|あんしんかん}',
          '{早|はや}く{食|た}べたい{焦|あせ}り',
          '{他|ほか}の{人|ひと}より{偉|えら}い{感|かん}じ',
          '{退屈|たいくつ}な{気持|きも}ち',
        ],
        a: 0,
        why: 'Metin: 人と同じことをしているという安心感.',
      },
      {
        q: '{行列|ぎょうれつ}に{加|くわ}わる{人|ひと}が{多|おお}いと{言|い}われているのはどこ？',
        opts: ['{関東|かんとう}', '{関西|かんさい}', '{北海道|ほっかいどう}', '{九州|きゅうしゅう}'],
        a: 0,
        why: '関西の人より、関東の人のほうが多い.',
      },
      {
        q: '{筆者|ひっしゃ}の{結論|けつろん}は？',
        opts: [
          '{自分|じぶん}の{舌|した}で{確|たし}かめるのが{一番|いちばん}だ',
          '{並|なら}ぶ{店|みせ}は{必|かなら}ずおいしい',
          '{並|なら}ばないほうがいい',
          'テレビの{情報|じょうほう}を{信|しん}じるべきだ',
        ],
        a: 0,
        why: '自分の舌で確かめるのが一番よさそうです.',
      },
      {
        q: '{思|おも}ったより{安|やす}（　）、よかったです。',
        opts: ['くて', 'いて', 'かって', 'さで'],
        a: 0,
        why: 'イA て形: 安い → 安くて.',
      },
      {
        q: '{今度|こんど}こそ{失敗|しっぱい}し（　）ようにしようと{思|おも}います。',
        opts: ['ない', 'なく', 'ず', 'なかった'],
        a: 0,
        why: '〜ないようにする = ~ yapmamaya dikkat etmek.',
      },
      {
        q: '「{拒否感|きょひかん}がなくなった」の{意味|いみ}は？',
        opts: ['isteksizlik kalmadı', 'heves kalmadı', 'para kalmadı', 'sabır kalmadı'],
        a: 0,
        why: '拒否感 = karşı koyma/isteksizlik duygusu.',
      },
    ],
  },
  {
    id: '3-1',
    title: '3課－1 · 〜はずがない · 〜なんて · 〜ほど · 〜でも',
    sub: 'İmkânsızlık, şaşkınlık, orantı ve örnek verme',
    goals: [
      '“Olamaz” demek: 〜はずがない.',
      'Şaşkınlık bildirmek: 〜なんて.',
      '“Ne kadar ~ o kadar ~”: 〜ば〜ほど.',
      'Yumuşak öneri için örnek vermek: 〜でも.',
    ],
    readings: [],
    grammar: [
      {
        title: '〜はずがない',
        form: '{普通形|ふつうけい}（ナAな・である／Nの・である）＋ はずがない',
        meaning:
          '<b>“~ olamaz, ~ olması imkânsız”</b> — 可能性がない. Konuşan “kesinlikle ~ olamaz / mümkün değil” diye düşündüğünde kullanır. <span class="text-ink-soft">N3 ★★</span>',
        note: 'Kibar hâli: 〜はずがありません／〜はずありません.',
        examples: [
          [
            '{中野|なかの}さんは{何回|なんかい}も{来|き}たことがあるから、この{場所|ばしょ}を{知|し}らない[[はずがない]]。',
            'Nakano buraya defalarca geldi, bu yeri bilmemesi imkânsız.',
          ],
          ['{今|いま}2{時|じ}50{分|ぷん}ですよ。{間|ま}に{合|あ}う[[はずがない]]よ。', 'Saat 2:50, yetişmen imkânsız.'],
        ],
      },
      {
        title: '〜なんて',
        form: '{普通形|ふつうけい}（ナA／N（だ））＋ なんて',
        meaning:
          '<b>“~ mı?! / ~ olması (ne şaşırtıcı)”</b> — beklemediğin bir şeyi duyup görüp şaşırdığında. Konuşma dili (会話言葉). <span class="text-ink-soft">N3 ★</span>',
        examples: [
          [
            '{初心者|しょしんしゃ}が1{人|ひとり}で{登山|とざん}だ[[なんて]]、{危険過|きけんす}ぎる。',
            'Acemi birinin tek başına dağa tırmanması mı? Çok tehlikeli.',
          ],
          ['まだ{食|た}べられるのに、{捨|す}てる[[なんて]]もったいない。', 'Daha yenebilecekken atmak mı? Yazık.'],
        ],
      },
      {
        title: '（〜ば）〜ほど',
        form: 'V {条件形|じょうけんけい}＋{辞書形|じしょけい}／イAければ＋イAい／ナAなら（ば）・であれば＋ナAな・である ＋ ほど',
        meaning:
          '<b>“ne kadar ~ o kadar ~”</b> — birinin değişmesiyle öbürü de değişir. Aynı kelime iki kez kullanılır. <span class="text-ink-soft">N3 ★★</span>',
        examples: [
          [
            '{朝|あさ}は{早|はや}ければ{早|はや}い[[ほど]]{空気|くうき}がきれいで、ジョギングが{楽|たの}しめます。',
            'Sabah ne kadar erken olursa hava o kadar temiz olur, koşu keyifli olur.',
          ],
          [
            '{練習|れんしゅう}すればする[[ほど]]{上手|じょうず}になります。',
            'Ne kadar çok çalışırsan o kadar iyi olursun.',
          ],
        ],
      },
      {
        title: '〜でも（{例|れい}）',
        form: 'N（＋{助詞|じょし}）＋ でも',
        meaning:
          '<b>“~ falan, mesela ~”</b> — örnek verirken, öneriyi yumuşatırken (例を出すときに使う). 1課-4’teki “~ bile” でも’den farklı.',
        examples: [
          [
            '{明日|あした}からでも{自分|じぶん}に{合|あ}った{朝活|あさかつ}を{始|はじ}めてみましょう。',
            'Mesela yarından itibaren sana uygun bir sabah aktivitesine başlayalım.',
          ],
          [
            'ちょっと{休|やす}みたいですね。あそこでコーヒー[[でも]]{飲|の}みませんか。',
            'Biraz dinlenmek istiyorum. Şurada bir kahve falan içmez miyiz?',
          ],
        ],
      },
    ],
    words: [
      ['{可能性|かのうせい}', 'olasılık'],
      ['{絶対|ぜったい}に', 'kesinlikle'],
      ['{無理|むり}', 'imkânsız'],
      ['{新宿駅|しんじゅくえき}', 'Shinjuku istasyonu'],
      ['{鍵|かぎ}', 'anahtar'],
      ['まじめ', 'ciddi, dürüst'],
      ['{予想|よそう}する', 'tahmin etmek'],
      ['{驚|おどろ}く', 'şaşırmak'],
      ['{初心者|しょしんしゃ}', 'acemi'],
      ['{登山|とざん}', 'dağ tırmanışı'],
      ['{危険|きけん}', 'tehlikeli'],
      ['{結婚|けっこん}する', 'evlenmek'],
      ['{新婚旅行|しんこんりょこう}', 'balayı'],
      ['{捨|す}てる', 'atmak'],
      ['もったいない', 'yazık (israf)'],
      ['{変化|へんか}する', 'değişmek'],
      ['{給料|きゅうりょう}', 'maaş'],
      ['{予約|よやく}', 'rezervasyon'],
      ['{朝活|あさかつ}', 'sabah aktivitesi'],
      ['{疲|つか}れる', 'yorulmak'],
    ],
    exercises: [
      {
        title: '26. 〜はずがない',
        items: [
          {
            q: '〈Bさんは{絶対|ぜったい}に{間|ま}に{合|あ}わないと{思|おも}っています〉A：{新宿駅|しんじゅくえき}から3{時|じ}の{電車|でんしゃ}に{乗|の}るつもりです。B：えっ？3{時|じ}の{電車|でんしゃ}？{今|いま}2{時|じ}50{分|ぷん}ですよ。（　）よ。',
            a: '{間|ま}に{合|あ}うはずがない',
          },
          {
            q: '〈Bさんは{絶対|ぜったい}にあると{思|おも}っています〉A：{部屋|へや}の{鍵|かぎ}は？どこにもないよ。B：え？{私|わたし}が{机|つくえ}の{上|うえ}に{置|お}いたから、（　）よ。',
            a: 'ないはずがない',
          },
          {
            q: 'アリさんはまじめな{人|ひと}だから、（　）はずありません。',
            a: 'うそをつく',
            note: 'Örnek. 約束を忘れる da olur.',
          },
        ],
      },
      {
        title: '27. 〜なんて',
        items: [
          {
            q: 'A：ロハンさんと{山田|やまだ}さんが{先月|せんげつ}{結婚|けっこん}したそうだよ。B：え〜！あの2{人|ふたり}が（　）なんて、{全然|ぜんぜん}{知|し}らなかった。',
            a: '{結婚|けっこん}した',
          },
          {
            q: 'A：{新婚旅行|しんこんりょこう}はアフリカだって。B：え〜！{新婚旅行|しんこんりょこう}が（　）なんて、いいなあ。',
            a: 'アフリカだ',
            note: 'N + だ + なんて da olur (N + なんて).',
          },
          { q: 'まだ{食|た}べられるのに、{捨|す}てるなんて（　）。', a: 'もったいない' },
        ],
      },
      {
        title: '28. （〜ば）〜ほど',
        items: [
          {
            q: '〈{練習|れんしゅう}すると、{上手|じょうず}になります。もっと{練習|れんしゅう}すると、もっと{上手|じょうず}になります。〉→（　）',
            a: '{練習|れんしゅう}すればするほど{上手|じょうず}になります。',
          },
          {
            q: '〈{給料|きゅうりょう}は{高|たか}いほうがいいです。もっと{高|たか}いと、もっといいです。〉→（　）',
            a: '{給料|きゅうりょう}は{高|たか}ければ{高|たか}いほどいいです。',
          },
          {
            q: '〈{電話|でんわ}で{飲|の}み{会|かい}の{予約|よやく}をしています〉{店員|てんいん}：コースは2,800{円|えん}と3,800{円|えん}、4,800{円|えん}ですが…。A：えーと、（　）ば（　）ほどいいんですが。',
            a: '{安|やす}けれ／{安|やす}い',
            note: 'Sonra: では、2800円ということですね.',
          },
        ],
      },
      {
        title: '29. 〜でも',
        items: [
          {
            q: 'A：{疲|つか}れました。ちょっと{休|やす}みたいですね。B：そうですね、あそこで（　）でも{飲|の}みませんか。',
            a: '{抹茶|まっちゃ}ラテ',
            note: 'Örnek. Yorgunluğa yeşil çay latte; コーヒー／お茶 da olur.',
          },
          {
            q: 'A：{週末|しゅうまつ}、どこか{遊|あそ}びに{行|い}かない？B：そうだね。（　）にでも{行|い}こうか。',
            a: '{星空|ほしぞら}を{見|み}に{山|やま}',
            note: 'Örnek: “yıldızları seyretmeye dağa falan mı gitsek?” 映画／海 da olur.',
          },
        ],
      },
    ],
    quiz: [
      {
        q: '{何回|なんかい}も{来|き}たから、この{場所|ばしょ}を{知|し}らない（　）。',
        opts: ['はずがない', 'はずだ', 'ことがある', 'わけだ'],
        a: 0,
        why: 'Bilmemesi imkânsız → 知らないはずがない.',
      },
      {
        q: '{今|いま}2{時|じ}50{分|ぷん}だから、3{時|じ}の{電車|でんしゃ}に{間|ま}に{合|あ}う（　）。',
        opts: ['はずがない', 'はずだ', 'ことだ', 'ようになっている'],
        a: 0,
        why: 'Yetişmesi imkânsız.',
      },
      {
        q: '{初心者|しょしんしゃ}が1{人|ひとり}で{登山|とざん}だ（　）、{危険過|きけんす}ぎる。',
        opts: ['なんて', 'こそ', 'とか', 'だけ'],
        a: 0,
        why: 'Şaşkınlık/eleştiri → なんて.',
      },
      {
        q: '「〜なんて」はどんなときに{使|つか}う？',
        opts: ['şaşırınca', 'rica ederken', 'izin isterken', 'özür dilerken'],
        a: 0,
        why: '予想していなかったことに驚いたとき.',
      },
      {
        q: '{練習|れんしゅう}すれば（　）ほど{上手|じょうず}になる。',
        opts: ['する', 'した', 'して', 'しない'],
        a: 0,
        why: 'V条件形 + 辞書形 + ほど.',
      },
      {
        q: '{朝|あさ}は{早|はや}ければ（　）ほど{空気|くうき}がきれいだ。',
        opts: ['{早|はや}い', '{早|はや}く', '{早|はや}かった', '{早|はや}さ'],
        a: 0,
        why: 'イAければ + イAい + ほど.',
      },
      {
        q: 'あそこでコーヒー（　）{飲|の}みませんか。',
        opts: ['でも', 'こそ', 'だけ', 'しか'],
        a: 0,
        why: 'Örnek verip yumuşatma → でも.',
      },
      {
        q: '「もったいない」の{意味|いみ}は？',
        opts: ['yazık (israf)', 'tehlikeli', 'imkânsız', 'utanç verici'],
        a: 0,
        why: 'Boşa gitmesine üzülmek.',
      },
    ],
  },
  {
    id: '3-2',
    title: '3課－2 · こんな〜 · 〜ふうに · 〜ことで',
    sub: 'Benzetme, yöntem ve sebep',
    goals: [
      'こんな／そんな／あんな／どんな + N ile benzetme yapmak.',
      'Yöntemi sormak / anlatmak: 〜ふうに.',
      'Yöntem / sebep ve sonucunu söylemek: 〜ことで.',
    ],
    readings: [
      {
        title: '{使|つか}ってみよう 2 · 1{週間|しゅうかん}の{過|す}ごし{方|かた}',
        intro:
          'パク (パ), アニル (ア) ve マルコ (マ) haftanın nasıl hızla geçtiğini konuşuyor; Marco kendi yöntemini anlatıyor (A09).',
        lines: [
          {
            who: 'パ',
            jp: 'ねえ、1{週間|しゅうかん}ってあっという{間|ま}に{過|す}ぎちゃうよね。{何|なに}かしようと{思|おも}っているだけで{終|お}わっちゃう。',
            tr: 'Baksana, bir hafta göz açıp kapayıncaya kadar geçiveriyor, değil mi? Bir şey yapmayı düşünürken bitiveriyor.',
          },
          {
            who: 'ア',
            jp: '{僕|ぼく}もそうだよ。ちゃんとしようと{思|おも}うんだけど、だらだら{過|す}ごしてしまうんだ。マルコさんはどう？',
            tr: 'Ben de öyleyim. Düzgün yapayım diyorum ama boş boş vakit geçiriyorum. Marco, sen nasılsın?',
          },
          {
            who: 'マ',
            jp: '{僕|ぼく}はね、{金曜日|きんようび}の{夕方|ゆうがた}、いつも{同|おな}じ{喫茶店|きっさてん}に{行|い}って、1{人|ひとり}でコーヒーを{飲|の}みながら、この1{週間|しゅうかん}、いつ、どこで、{何|なに}をしたかを{振|ふ}り{返|かえ}ることにしているんだ。これ、{結構|けっこう}いいよ。',
            tr: 'Ben mi? Cuma akşamüstleri hep aynı kafeye gidip tek başıma kahve içerken bu hafta ne zaman, nerede, ne yaptığımı gözden geçirmeyi alışkanlık edindim. Bu epey iyi geliyor.',
          },
          { who: 'パ', jp: 'へえ、[[そんな]]ことしてるんだ。', tr: 'Vay, öyle bir şey yapıyorsun demek.' },
          {
            who: 'マ',
            jp: 'うん。{前|まえ}の{週|しゅう}を{振|ふ}り{返|かえ}ると、{次|つぎ}の1{週間|しゅうかん}をどういう[[ふうに]]{過|す}ごしたらいいか{頭|あたま}に{浮|う}かんできてね。そしてそれを{手帳|てちょう}にメモしておくと、{役|やく}に{立|た}つんだ。',
            tr: 'Evet. Geçen haftaya dönüp bakınca, gelecek haftayı nasıl geçirmem gerektiği aklıma geliyor. Sonra onu ajandama not edersem çok işe yarıyor.',
          },
          { who: 'パ/ア', jp: 'へえ。', tr: 'Vay.' },
          {
            who: 'マ',
            jp: 'それに、1{週間|しゅうかん}を{振|ふ}り{返|かえ}る[[ことで]]{気持|きも}ちが{落|お}ち{着|つ}いて、「また、{次|つぎ}の1{週間|しゅうかん}{頑張|がんば}ろう」って{思|おも}うんだ。',
            tr: 'Üstelik haftayı gözden geçirerek içim rahatlıyor ve “Hadi, gelecek hafta da elimden geleni yapayım” diye düşünüyorum.',
          },
          { who: 'ア', jp: 'いいね。{僕|ぼく}もやってみようかな。', tr: 'Güzelmiş. Ben de denesem mi acaba.' },
        ],
        questions: [
          {
            q: 'パクさんとアニルさんの{悩|なや}みは{何|なん}ですか。',
            a: 'Hafta çok çabuk geçiyor; bir şey yapmayı düşünürken boş boş (だらだら) geçirip bitiriyorlar.',
          },
          {
            q: 'マルコさんは{毎週|まいしゅう}いつ、どこで、{何|なに}をしていますか。',
            a: 'Her cuma akşamüstü hep aynı kafede tek başına kahve içerken o haftayı (ne zaman, nerede, ne yaptığını) gözden geçiriyor.',
          },
          {
            q: '{振|ふ}り{返|かえ}ったあと、マルコさんは{何|なに}をしますか。',
            a: 'Gelecek haftayı nasıl geçireceğini aklına gelene göre ajandasına (手帳) not ediyor.',
          },
          {
            q: '{振|ふ}り{返|かえ}ることで、マルコさんの{気持|きも}ちはどうなりますか。',
            a: 'İçi rahatlıyor (気持ちが落ち着く) ve “gelecek hafta da çabalayayım” diye düşünüyor.',
          },
        ],
      },
    ],
    grammar: [
      {
        title: 'こんな〜／そんな〜／あんな〜／どんな〜',
        form: 'こんな ＋ N',
        meaning:
          '<b>“böyle / şöyle / öyle / nasıl bir N”</b> — 〜のような, みたいな. こんな: elindeki, yakındaki; そんな: karşıdakinin söylediği; あんな: ikinizin de bildiği uzaktaki ya da geçmişteki şey.',
        note: 'Nasıl seçilir? <b>こんな</b>: şu an elinde / önünde olan, kendi söylediğin şey (本を見せながら). <b>そんな</b>: karşındakinin az önce söylediği, senin görmediğin ya da bilmediğin şey (“アンジェラさん？そんな名前の人…”). <b>あんな</b>: ikinizin de bildiği, uzakta ya da geçmişte kalan şey (昨日の店). <b>どんな</b>: soru. Okumadaki “そんなことしてるんだ” da Marco’nun anlattığı şeye tepki olduğu için そんな.',
        examples: [
          [
            'A：これは『{風|かぜ}の{中|なか}のマリア』っていう{本|ほん}なんだけど、[[こんな]]おもしろい{本|ほん}、{今|いま}までに{読|よ}んだことがないよ。B：へえ。{私|わたし}も{読|よ}んでみたい。',
            'A: Bu “Rüzgârdaki Maria” diye bir kitap; şimdiye kadar bu kadar ilginç bir kitap hiç okumadım. B: Vay, ben de okumak isterim.',
          ],
          [
            'A：{昨日|きのう}の{店|みせ}の{料理|りょうり}、おいしかったね。B：そうだね。[[あんな]]おいしい{料理|りょうり}、なかなか{他|ほか}では{食|た}べられないよね。',
            'A: Dünkü dükkânın yemekleri lezzetliydi, değil mi? B: Evet. O kadar lezzetli yemek başka yerde pek yenmez.',
          ],
          [
            'A：この{間|あいだ}、パーティーに{来|き}ていたアンジェラさんって、{国|くに}ではプロの{歌手|かしゅ}なんだって。B：アンジェラさん？[[そんな]]{名前|なまえ}の{人|ひと}、いた？',
            'A: Geçen gün partiye gelen Angela, kendi ülkesinde profesyonel şarkıcıymış. B: Angela mı? Öyle isimli biri var mıydı ki?',
          ],
          [
            'うん。[[あんな]]{店|みせ}、もう{二度|にど}と{行|い}かない。',
            'Evet. Öyle bir dükkâna bir daha asla gitmem.',
          ],
        ],
      },
      {
        title: '〜ふうに',
        form: 'こんな／そんな／あんな／どんな／こういう／そういう／ああいう／どういう ＋ ふうに',
        meaning:
          '<b>“böyle / öyle / nasıl (bir şekilde)”</b> — 〜ように／〜みたいに 〜する. Yöntem ve tarz. <span class="text-ink-soft">N2 ★</span>',
        examples: [
          [
            'A：{先生|せんせい}、トマトの{皮|かわ}が{上手|じょうず}にむけないんです。B：じゃあ、わたしのやり{方|かた}をよく{見|み}てて。こんな[[ふうに]]すればいいんですよ。',
            'A: Hocam, domatesin kabuğunu güzelce soyamıyorum. B: O zaman benim yaptığıma iyi bak. Böyle yaparsan olur.',
          ],
          [
            'どういう[[ふうに]]{説明|せつめい}すれば、{子|こ}どもにもわかりやすいだろう。',
            'Nasıl açıklarsam çocuklar bile kolayca anlar acaba?',
          ],
          ['{私|わたし}たちもあんな[[ふうに]]{上手|じょうず}になりたいね。', 'Biz de onun gibi iyi olmak isteriz.'],
        ],
      },
      {
        title: '〜ことで',
        form: '{普通形|ふつうけい}（V／イA／ナAな）＋ ことで',
        meaning:
          '<b>“~ yaparak / ~ yüzünden”</b> — 〜て (yöntem / araç / sebep). Arkasından bir sonuç gelir (後ろには結果がくる).',
        examples: [
          [
            '{寝|ね}る{前|まえ}に{日記|にっき}を{書|か}く[[ことで]]、{毎日|まいにち}の{生活|せいかつ}を{見直|みなお}しています。',
            'Yatmadan önce günlük yazarak her günümü gözden geçiriyorum.',
          ],
          [
            '{私|わたし}が{遅刻|ちこく}した[[ことで]]、みんなの{出発|しゅっぱつ}が{遅|おく}れてしまった。',
            'Ben geç kaldığım için herkesin hareketi gecikti.',
          ],
        ],
      },
    ],
    words: [
      ['{芸能人|げいのうじん}', 'ünlü (şovmen)'],
      ['{僕|ぼく}', 'ben (erkek)'],
      ['{彼女|かのじょ}', 'kız arkadaş'],
      ['{残念|ざんねん}', 'yazık'],
      ['{二度|にど}と', 'bir daha (asla)'],
      ['{説明|せつめい}する', 'açıklamak'],
      ['{過|す}ごす', 'vakit geçirmek'],
      ['{散歩|さんぽ}', 'yürüyüş'],
      ['{先輩|せんぱい}', 'kıdemli'],
      ['{方法|ほうほう}', 'yöntem'],
      ['{手段|しゅだん}', 'araç'],
      ['{原因|げんいん}', 'sebep'],
      ['{結果|けっか}', 'sonuç'],
      ['{日記|にっき}', 'günlük'],
      ['{見直|みなお}す', 'gözden geçirmek'],
      ['{丈夫|じょうぶ}', 'sağlam'],
      ['{出発|しゅっぱつ}', 'hareket, yola çıkış'],
      ['{遅|おく}れる', 'gecikmek'],
      ['あっという{間|ま}', 'göz açıp kapayıncaya kadar'],
      ['だらだら', 'boş boş, tembelce'],
      ['ちゃんと', 'düzgünce, gerektiği gibi'],
      ['{喫茶店|きっさてん}', 'kafe, kahvehane'],
      ['{振|ふ}り{返|かえ}る', 'dönüp bakmak, gözden geçirmek'],
      ['{結構|けっこう}', 'epey, oldukça'],
      ['{浮|う}かぶ', '(aklına) gelmek, belirmek'],
      ['{手帳|てちょう}', 'ajanda, cep defteri'],
      ['{役|やく}に{立|た}つ', 'işe yaramak'],
      ['{落|お}ち{着|つ}く', 'sakinleşmek, rahatlamak'],
      ['{歌手|かしゅ}', 'şarkıcı'],
      ['{皮|かわ}', 'kabuk'],
      ['むく', 'soymak'],
    ],
    exercises: [
      {
        title: '30. こんな〜／そんな〜／あんな〜／どんな〜',
        items: [
          {
            q: '〈{芸能人|げいのうじん}の{写真|しゃしん}を{見|み}ながら〉A：あー、かわいい。{僕|ぼく}も［こんな・そんな・あんな］{彼女|かのじょ}がほしいな。B：それは…ちょっと{難|むずか}しいかも…。',
            hint: 'Doğru olanı seç.',
            a: 'こんな',
            note: 'Fotoğraf elinde → こんな.',
          },
          {
            q: 'A：{昨日|きのう}{行|い}ったお{店|みせ}、おいしくなくて{残念|ざんねん}だったね。B：うん。［こんな・そんな・あんな］{店|みせ}、もう{二度|にど}と{行|い}かない。',
            hint: 'Doğru olanı seç.',
            a: 'あんな',
            note: 'İkisinin de bildiği geçmişteki dükkân → あんな.',
          },
        ],
      },
      {
        title: '31. 〜ふうに',
        items: [
          {
            q: 'A：お{休|やす}みの{日|ひ}は（　）ふうに{過|す}ごしていますか。B：{家|いえ}で{映画|えいが}を{見|み}たり{本|ほん}を{読|よ}んだり、{家|いえ}の{近|ちか}くを{散歩|さんぽ}したりして{過|す}ごしています。',
            a: 'どんな',
            note: 'どういう da olur.',
          },
          {
            q: 'A：○○{先輩|せんぱい}、{日本語|にほんご}{上手|じょうず}だよね。B：そうだね。{私|わたし}たちも（　）ふうに{上手|じょうず}になりたいね。',
            a: 'あんな',
            note: 'Bahsi geçen kıdemli → あんな／ああいう.',
          },
        ],
      },
      {
        title: '32. 〜ことで',
        items: [
          {
            q: '{毎日|まいにち}、（　）ことで、{体|からだ}が{丈夫|じょうぶ}になります。',
            a: 'エレベーターをやめて{階段|かいだん}を{使|つか}う',
            note: 'Örnek: asansör yerine merdiven kullanarak. 運動する da olur.',
          },
          {
            q: '{私|わたし}が（　）ことで、みんなの{出発|しゅっぱつ}が{遅|おく}れてしまった。',
            a: 'パスポートを{家|いえ}に{忘|わす}れてきた',
            note: 'Örnek: pasaportu evde unutmam yüzünden herkes gecikti. 遅刻した da olur.',
          },
        ],
      },
    ],
    quiz: [
      {
        q: '（{本|ほん}を{見|み}せながら）（　）おもしろい{本|ほん}、{読|よ}んだことがないよ。',
        opts: ['こんな', 'そんな', 'あんな', 'どんな'],
        a: 0,
        why: 'Elindeki → こんな.',
      },
      {
        q: '（{昨日|きのう}の{店|みせ}のこと）（　）{店|みせ}、もう{二度|にど}と{行|い}かない。',
        opts: ['あんな', 'こんな', 'どんな', 'そう'],
        a: 0,
        why: 'İkisinin bildiği geçmiş → あんな.',
      },
      {
        q: 'どういう（　）{説明|せつめい}すれば、わかりやすいだろう。',
        opts: ['ふうに', 'ことで', 'ように', 'わりに'],
        a: 0,
        why: 'Yöntem sormak → どういうふうに.',
      },
      {
        q: 'お{休|やす}みの{日|ひ}は（　）ふうに{過|す}ごしていますか。',
        opts: ['どんな', 'なに', 'どう', 'どれ'],
        a: 0,
        why: 'どんな + ふうに.',
      },
      {
        q: '{日記|にっき}を{書|か}く（　）、{生活|せいかつ}を{見直|みなお}しています。',
        opts: ['ことで', 'ふうに', 'なんて', 'ほど'],
        a: 0,
        why: 'Yöntem → ことで.',
      },
      {
        q: '{私|わたし}が{遅刻|ちこく}した（　）、{出発|しゅっぱつ}が{遅|おく}れた。',
        opts: ['ことで', 'ことだし', 'ことがある', 'ことに'],
        a: 0,
        why: 'Sebep → ことで + sonuç.',
      },
      {
        q: '「{二度|にど}と{行|い}かない」の{意味|いみ}は？',
        opts: ['bir daha asla gitmem', 'iki kez gittim', 'tekrar gideceğim', 'iki kişi gitmez'],
        a: 0,
        why: '二度と + olumsuz = bir daha asla.',
      },
      {
        q: '1{週間|しゅうかん}って（　）に{過|す}ぎちゃうよね。',
        opts: ['あっという{間|ま}', 'だらだら', 'ちゃんと', '{結構|けっこう}'],
        a: 0,
        why: 'Çok hızlı geçmek → あっという間に.',
      },
      {
        q: '{金曜日|きんようび}に1{週間|しゅうかん}を（　）ことにしている。',
        opts: ['{振|ふ}り{返|かえ}る', '{浮|う}かぶ', '{落|お}ち{着|つ}く', 'むく'],
        a: 0,
        why: 'Geçmişe dönüp bakmak → 振り返る.',
      },
      {
        q: 'A：アンジェラさんってプロの{歌手|かしゅ}なんだって。B：（　）{名前|なまえ}の{人|ひと}、いた？',
        opts: ['そんな', 'こんな', 'あんな', 'どんな'],
        a: 0,
        why: 'Karşının söylediği, B’nin bilmediği şey → そんな.',
      },
    ],
  },
  {
    id: '3-3',
    title: '3課－3 · 〜なあ · 〜ことがある · 〜にとって',
    sub: 'Kendi kendine söylemek, “bazen”, bakış açısı',
    goals: [
      'Duygu ve isteği kendi kendine söylemek: 〜なあ.',
      '“Bazen ~ olur”: 〜ことがある.',
      'Birinin açısından değerlendirmek: 〜にとって.',
    ],
    readings: [],
    grammar: [
      {
        title: '〜なあ',
        form: '{文|ぶん}（{普通体|ふつうたい}）＋ なあ',
        meaning:
          '<b>“~ ya! / ~ (keşke)”</b> — tek başına duygunu ya da isteğini söylerken (一人で自分の気持ちや希望を話すときに使う).',
        note: 'Tahmin / merak için かなあ: 明日、雨が降る<b>かなあ</b> (yağar mı acaba).',
        examples: [
          [
            'おなかがすいた[[なあ]]。{朝|あさ}からまだ{何|なに}も{食|た}べていないんだ。',
            'Ne acıktım ya. Sabahtan beri hiçbir şey yemedim.',
          ],
          ['のどがかわいた[[なあ]]。{何|なに}か{飲|の}もう。', 'Ne susadım. Bir şey içeyim.'],
        ],
      },
      {
        title: '〜ことがある',
        form: 'V {辞書形|じしょけい}・ナイ{形|けい} ＋ ことがある',
        meaning:
          '<b>“bazen ~ olur”</b> — ~ときがある. Her zaman değil ama ara sıra. <span class="text-ink-soft">N3 ★★★</span>',
        note: '〜た<b>ことがある</b> = deneyim (yaptım). 〜る<b>ことがある</b> = bazen yaparım. Karıştırma!',
        examples: [
          [
            '{毎朝|まいあさ}7{時|じ}のニュースを{見|み}ていますが、たまに{寝坊|ねぼう}して{見|み}ない[[こともあります]]。',
            'Her sabah 7 haberlerini izlerim ama bazen uyuyakalıp izlemediğim de olur.',
          ],
          [
            '{普段|ふだん}は{自転車|じてんしゃ}だけど、たまにバスで{来|く}る[[ことがある]]。',
            'Genelde bisikletle gelirim ama bazen otobüsle geldiğim olur.',
          ],
        ],
      },
      {
        title: '〜にとって',
        form: 'N ＋ にとって',
        meaning:
          '<b>“~ için, ~ açısından”</b> — ~の立場から言うと. Arkasından 大切, 大変, 便利, 簡単, 難しい, いい, 悪い gibi bir değerlendirme gelir. <span class="text-ink-soft">N3 ★★★</span>',
        examples: [
          [
            '{通勤電車|つうきんでんしゃ}に{乗|の}っている{時間|じかん}は、{私|わたし}[[にとって]]{本|ほん}を{読|よ}むための{貴重|きちょう}な{時間|じかん}です。',
            'İşe giderken trende geçen süre benim için kitap okumak için değerli bir zaman.',
          ],
          [
            'この{時計|とけい}は{古|ふる}いですが、{私|わたし}[[にとって]]{大切|たいせつ}なものです。',
            'Bu saat eski ama benim için çok değerli.',
          ],
        ],
      },
    ],
    words: [
      ['のどがかわく', 'susamak'],
      ['ポスター', 'afiş'],
      ['{希望|きぼう}', 'istek, umut'],
      ['たまに', 'ara sıra'],
      ['{寝坊|ねぼう}する', 'uyuyakalmak'],
      ['{普段|ふだん}', 'genelde, normalde'],
      ['{自転車|じてんしゃ}', 'bisiklet'],
      ['たいてい', 'çoğunlukla'],
      ['{宿題|しゅくだい}', 'ödev'],
      ['お{寿司|すし}', 'suşi'],
      ['{立場|たちば}', 'konum, bakış açısı'],
      ['{通勤|つうきん}', 'işe gidip gelme'],
      ['{貴重|きちょう}', 'değerli, nadir'],
      ['{現代人|げんだいじん}', 'modern insan'],
      ['{時計|とけい}', 'saat'],
    ],
    exercises: [
      {
        title: '33. 〜なあ',
        items: [
          { q: 'のどが（　）なあ。{何|なに}か{飲|の}もう。', a: 'かわいた' },
          {
            q: '〈まだ{見|み}ていない{映画|えいが}のポスターを{見|み}ながら〉この{映画|えいが}、（　）なあ。',
            a: '{公開|こうかい}されたらすぐ{見|み}に{行|い}きたい',
            note: 'Örnek: “vizyona girer girmez gitmek istiyorum ya”. Kısaca 見たい.',
          },
          {
            q: '{明日|あした}、{雨|あめ}が{降|ふ}る［なあ・かなあ］。',
            hint: 'Doğru olanı seç.',
            a: 'かなあ',
            note: 'Henüz bilinmeyen tahmin / merak → かなあ.',
          },
        ],
      },
      {
        title: '34. 〜ことがある',
        items: [
          {
            q: 'A：いつもどうやって{学校|がっこう}に{来|き}てるの？B：{普段|ふだん}は{自転車|じてんしゃ}だけど、たまに（　）。',
            a: '{寝坊|ねぼう}して{駅|えき}から{走|はし}って{来|く}ることがある',
            note: 'Örnek: bazen uyuyakalıp istasyondan koşarak geliyorum. バスで来ることがある da olur.',
          },
          {
            q: 'A：いつもどこで{宿題|しゅくだい}している？B：たいてい（　）、（　）こともあるよ。',
            a: '{家|いえ}でするけど／{朝|あさ}の{電車|でんしゃ}の{中|なか}で{急|いそ}いでする',
            note: 'Örnek: genelde evde ama bazen sabah trende aceleyle yapıyorum. 図書館でする da olur.',
          },
          {
            q: 'お{寿司|すし}を［{食|た}べる・{食|た}べた］ことがあります。',
            hint: 'Bu dersin anlamıyla (bazen) seç.',
            a: '{食|た}べる',
            note: '食べることがある = bazen yerim. 食べたことがある = yemişliğim var (deneyim).',
          },
        ],
      },
      {
        title: '35. 〜にとって',
        items: [
          {
            q: 'この{時計|とけい}は{古|ふる}いですが、{私|わたし}にとって（　）。',
            a: '{祖父|そふ}からもらった{宝物|たからもの}です',
            note: 'Örnek: dedemden kalma bir hazine. 大切なものです da olur.',
          },
          {
            q: '{現代人|げんだいじん}にとって（　）はなくてはならないものです。',
            a: 'スマホの{充電器|じゅうでんき}',
            note: 'Örnek: telefon şarj aleti olmazsa olmaz! スマートフォン／インターネット da olur.',
          },
        ],
      },
    ],
    quiz: [
      {
        q: 'おなかがすいた（　）。（ひとりごと）',
        opts: ['なあ', 'よね', 'でしょうか', 'ということだ'],
        a: 0,
        why: 'Kendi kendine duygu → なあ.',
      },
      {
        q: '{明日|あした}、{雨|あめ}が{降|ふ}る（　）。（merak）',
        opts: ['かなあ', 'なあ', 'よね', 'はずだ'],
        a: 0,
        why: 'Bilinmeyen için かなあ.',
      },
      {
        q: 'たまに{寝坊|ねぼう}して{見|み}ない（　）あります。',
        opts: ['ことも', 'ものも', 'はずも', 'ほども'],
        a: 0,
        why: 'Bazen → ことがある／こともある.',
      },
      {
        q: '「{食|た}べることがある」の{意味|いみ}は？',
        opts: ['bazen yerim', 'yemişliğim var', 'yemeye karar verdim', 'yemem gerekiyor'],
        a: 0,
        why: 'Sözlük hâli + ことがある = bazen.',
      },
      {
        q: '「{食|た}べたことがある」の{意味|いみ}は？',
        opts: ['yemişliğim var', 'bazen yerim', 'yiyeceğim', 'yemedim'],
        a: 0,
        why: 'た + ことがある = deneyim.',
      },
      {
        q: 'この{時計|とけい}は{私|わたし}（　）{大切|たいせつ}なものです。',
        opts: ['にとって', 'によって', 'において', 'について'],
        a: 0,
        why: 'Benim açımdan → にとって.',
      },
      {
        q: '「にとって」の{後|うし}ろに{来|く}にくいのはどれ？',
        opts: ['{行|い}きます', '{大切|たいせつ}だ', '{難|むずか}しい', '{便利|べんり}だ'],
        a: 0,
        why: 'Arkasından değerlendirme gelir, eylem değil.',
      },
      {
        q: '「{貴重|きちょう}な{時間|じかん}」の{意味|いみ}は？',
        opts: ['değerli zaman', 'boş zaman', 'kısa zaman', 'zor zaman'],
        a: 0,
        why: '貴重 = değerli, nadir.',
      },
    ],
  },
  {
    id: '3-4',
    title: '3課－4 · 〜ことだし · 〜てくれない？ · 〜んじゃない？',
    sub: 'Arkadaş dilinde öneri, rica ve fikir',
    goals: [
      'Herkesin bildiği sebeple öneri yapmak: 〜ことだし.',
      'Arkadaştan rica etmek: 〜てくれない？／〜てくれる？',
      'Fikrini yumuşakça söylemek: 〜じゃない？／〜んじゃない？',
    ],
    readings: [],
    grammar: [
      {
        title: '〜ことだし',
        form: '{普通形|ふつうけい}（ナAな／Nの・である）＋ ことだし',
        meaning:
          '<b>“~ olduğuna göre (hadi ~ yapalım)”</b> — 〜だから〜するのがいいと思っている. Yapmak istediğin ya da karar verdiğin şeyin, herkesin bildiği bir sebebini (事情) söylerken. <span class="text-ink-soft">N3 ★</span>',
        examples: [
          [
            'A：Bさん、{昼|ひる}ご{飯|はん}どうする？B：そうだね。お{天気|てんき}もいい[[ことだし]]、お{弁当|べんとう}を{持|も}って{行|い}って{公園|こうえん}で{食|た}べない？',
            'A: B, öğle yemeği ne yapalım? B: Hava da güzel olduğuna göre, bento alıp parkta yemeyelim mi?',
          ],
          [
            '{日本|にほん}の{生活|せいかつ}にも{慣|な}れた[[ことだし]]、アルバイトを{始|はじ}めようかな。',
            'Japonya’daki hayata da alıştığıma göre, yarı zamanlı işe başlasam mı?',
          ],
        ],
      },
      {
        title: '〜くれない？／〜てくれる？',
        form: 'V テ{形|けい} ＋ くれない／くれる',
        meaning:
          '<b>“~ verir misin? / ~ yapar mısın?”</b> — 〜てもらえませんか’ın arkadaş dili (友達言葉). <span class="text-ink-soft">N4</span>',
        examples: [
          [
            '{筆箱|ふでばこ}、{忘|わす}れちゃったんだ。{悪|わる}いけど、ペン{貸|か}して[[くれない]]？',
            'Kalem kutumu unuttum. Kusura bakma, bir kalem verir misin?',
          ],
          ['メールアドレス、{教|おし}えて[[くれる]]？', 'E-posta adresini söyler misin?'],
        ],
      },
      {
        title: '〜じゃない？／〜んじゃない？',
        form: '{普通形|ふつうけい}（ナA・N（なん））＋ んじゃない？',
        meaning:
          '<b>“~ değil mi? / bence ~, sen ne dersin?”</b> — 私は〜と思うけど、どうですか？ Arkadaş dili. <span class="text-ink-soft">N3 ★</span>',
        note: 'N ve ナA’da: N<b>なん</b>じゃない？ ya da kısa hâli N<b>じゃない</b>？',
        examples: [
          [
            'A：あそこにいる{人|ひと}、{大川先生|おおかわせんせい}[[じゃない]]？',
            'A: Şuradaki kişi Ookawa hoca değil mi?',
          ],
          [
            '{顔色|かおいろ}が{悪|わる}いけど、{大丈夫|だいじょうぶ}？{早|はや}く{帰|かえ}ったほうがいい[[んじゃない]]？',
            'Rengin solgun, iyi misin? Erken eve gitsen iyi olmaz mı?',
          ],
        ],
      },
    ],
    words: [
      ['{昼|ひる}ご{飯|はん}', 'öğle yemeği'],
      ['お{弁当|べんとう}', 'bento (yemek kutusu)'],
      ['{事情|じじょう}', 'durum, sebep'],
      ['{慣|な}れる', 'alışmak'],
      ['{筆箱|ふでばこ}', 'kalem kutusu'],
      ['{悪|わる}いけど', 'kusura bakma ama'],
      ['{貸|か}す', 'ödünç vermek'],
      ['{消|け}しゴム', 'silgi'],
      ['メールアドレス', 'e-posta adresi'],
      ['{顔色|かおいろ}', 'yüz rengi'],
      ['{飲|の}み{会|かい}', 'içki buluşması'],
      ['{何杯目|なんばいめ}', 'kaçıncı bardak'],
      ['{飲|の}み{過|す}ぎ', 'fazla içmek'],
      ['{友達言葉|ともだちことば}', 'arkadaş dili'],
    ],
    exercises: [
      {
        title: '36. 〜ことだし',
        items: [
          {
            q: 'A：{今日|きょう}、これからどうする？B：そうだねえ。{天気|てんき}もいいことだし、（　）ない？',
            a: '{自転車|じてんしゃ}で{海|うみ}まで{行|い}ってみ',
            note: 'Örnek: “bisikletle denize kadar gitmeyi denemez miyiz?” 散歩に行か da olur.',
          },
          {
            q: '{日本|にほん}の{生活|せいかつ}にも（　）ことだし、アルバイトを{始|はじ}めようかな。',
            a: '{慣|な}れた',
          },
        ],
      },
      {
        title: '37. 〜くれない？／〜てくれる？',
        items: [
          {
            q: 'こんなとき、{何|なん}と{言|い}ったらいいですか。〈{消|け}しゴムを{忘|わす}れた〉→（　）',
            a: '{悪|わる}いけど、{消|け}しゴム{貸|か}してくれない？すぐ{返|かえ}すから。',
            note: '“Hemen geri veririm” eklemek ricayı yumuşatır.',
          },
          {
            q: 'こんなとき、{何|なん}と{言|い}ったらいいですか。〈メールアドレスを{知|し}りたい〉→（　）',
            a: '{今日|きょう}の{写真|しゃしん}{送|おく}りたいから、メールアドレス、{教|おし}えてくれる？',
            note: 'Sebebi önce söylemek doğal: “bugünkü fotoğrafları göndermek istiyorum”.',
          },
        ],
      },
      {
        title: '38. 〜じゃない？／〜んじゃない？',
        items: [
          {
            q: 'A：{顔色|かおいろ}が{悪|わる}いけど、{大丈夫|だいじょうぶ}？（　）ほうがいいんじゃない？B：そうだね。そうする。',
            a: '{今日|きょう}は{早退|そうたい}した',
            note: 'Örnek: bugün erken çıksan (早退) iyi olur. 早く帰った／休んだ da olur.',
          },
          {
            q: '〈{飲|の}み{会|かい}で〉A：えっ、{何杯目|なんばいめ}？ちょっと（　）じゃない？{大丈夫|だいじょうぶ}？B：{大丈夫|だいじょうぶ}、{大丈夫|だいじょうぶ}！',
            a: '{飲|の}み{過|す}ぎ',
          },
        ],
      },
    ],
    quiz: [
      {
        q: 'お{天気|てんき}もいい（　）、{公園|こうえん}で{食|た}べない？',
        opts: ['ことだし', 'ことで', 'ことがある', 'ということ'],
        a: 0,
        why: 'Bilinen sebep + öneri → ことだし.',
      },
      {
        q: '{生活|せいかつ}にも{慣|な}れた（　）、アルバイトを{始|はじ}めよう。',
        opts: ['ことだし', 'わりに', 'うちに', 'なんて'],
        a: 0,
        why: 'Sebep + karar → ことだし.',
      },
      {
        q: '{悪|わる}いけど、ペン{貸|か}して（　）？',
        opts: ['くれない', 'あげない', 'もらわない', 'ほしい'],
        a: 0,
        why: 'Arkadaştan rica → 〜てくれない？',
      },
      {
        q: '「〜てくれない？」の{丁寧|ていねい}な{言|い}い{方|かた}は？',
        opts: ['〜てもらえませんか', '〜てあげます', '〜てほしいです', '〜たいです'],
        a: 0,
        why: '友達言葉 → 〜てもらえませんか.',
      },
      {
        q: 'あそこにいる{人|ひと}、{大川先生|おおかわせんせい}（　）？',
        opts: ['じゃない', 'ではない', 'ないの', 'なくて'],
        a: 0,
        why: 'Sanırım … değil mi? → じゃない？',
      },
      {
        q: '{早|はや}く{帰|かえ}ったほうがいい（　）？',
        opts: ['んじゃない', 'じゃなくて', 'ではないです', 'なかった'],
        a: 0,
        why: 'Fikir: 〜んじゃない？',
      },
      {
        q: '「{顔色|かおいろ}が{悪|わる}い」の{意味|いみ}は？',
        opts: ['rengi solgun (hasta görünüyor)', 'kötü bir yüz', 'yüzü kirli', 'kızgın'],
        a: 0,
        why: '顔色 = yüzün rengi.',
      },
    ],
  },
]
