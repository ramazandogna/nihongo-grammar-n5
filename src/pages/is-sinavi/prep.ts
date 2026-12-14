/**
 * The three business-Japanese exams, each as its own short study app:
 * role-play (A/B/C), the written vocabulary test, the keigo quiz.
 * Every Japanese line is in the site notation ({漢字|よみ}) and carries its
 * Turkish. Role-play keeps only the lines that earn the points.
 */

/* ── Role-play ────────────────────────────────────────────────────────── */

export interface Step {
  /** What the teacher says first (empty: you open). */
  cue?: string
  cueTr?: string
  /** What you say. */
  say: string
  tr: string
  /** Why / what it is for, in a few words. */
  tip?: string
}
export interface RpSet {
  id: 'A' | 'B' | 'C'
  title: string
  lesson: string
  /** Who is who. */
  roles: string
  situation: string
  card?: { jp: string; tr: string }[]
  steps: Step[]
}

export const RP: RpSet[] = [
  {
    id: 'A',
    title: 'Partiye davet (先輩)',
    lesson: '1課',
    roles: 'Sen: 後輩 (genç çalışan) · Öğretmen: 先輩 (kıdemli)',
    situation:
      'Kıdemli çalışanı yeni çalışan karşılama partisine davet et: duyuruyu gördü mü, tarih, ücretsiz (福利厚生費), gelmesini rica et, kaydı sen yap.',
    steps: [
      {
        say: '{先輩|せんぱい}、{新入社員歓迎会|しんにゅうしゃいんかんげいかい}のお{知|し}らせを[[ご{覧|らん}になりましたか]]。',
        tr: 'Yeni çalışan karşılama partisinin duyurusunu gördünüz mü?',
        tip: '見ましたか → ご覧になりましたか (saygı)',
      },
      {
        cue: 'ううん。まだ。いつあるの？',
        cueTr: 'Hayır, henüz değil. Ne zaman?',
        say: '5{月|がつ}10{日|とおか}の{金曜日|きんようび}の18{時|じ}からだそうです。',
        tr: '10 Mayıs Cuma saat 18’den itibarenmiş.',
        tip: '〜そうです = duyduğunu aktarmak',
      },
      {
        cue: 'へえ。5{月|がつ}かぁ。',
        cueTr: 'Hmm, Mayıs demek.',
        say: '[[よろしければ]]ご{一緒|いっしょ}に[[いかがですか]]。',
        tr: 'Uygunsanız birlikte gelmez misiniz?',
        tip: 'Davet: よければ→よろしければ, どう→いかが',
      },
      {
        cue: 'どうしようかなぁ。',
        cueTr: 'Ne yapsam acaba…',
        say: '{参加費|さんかひ}が{無料|むりょう}なんですよ。{福利厚生費|ふくりこうせいひ}を{使|つか}うみたいです。',
        tr: 'Katılım ücretsiz. Yan haklar bütçesinden (福利厚生費) karşılanıyormuş.',
      },
      {
        cue: 'そうなんだ。',
        cueTr: 'Öyle mi.',
        say: 'あの、{福利厚生費|ふくりこうせいひ}って{何|なん}ですか。',
        tr: 'Şey, 福利厚生費 ne demek?',
        tip: 'Bilmediğin kelimeyi sormak: 〜って何ですか',
      },
      {
        cue: '{社員|しゃいん}が{働|はたら}きやすい{環境|かんきょう}を{整|ととの}えるために、{会社|かいしゃ}が{払|はら}う{給料|きゅうりょう}{以外|いがい}のサービスだよ。',
        cueTr: 'Çalışanlar rahat çalışsın diye şirketin ödediği, maaş dışındaki hizmetler.',
        say: 'ああ、{無料|むりょう}で{飲|の}めるコーヒーとかですか。',
        tr: 'Ha, bedava içilen kahve gibi şeyler mi?',
        tip: 'Anladığını örnekle göster',
      },
      {
        cue: 'そうそう。',
        cueTr: 'Evet evet.',
        say: '{先輩|せんぱい}も[[いらっしゃいませんか]]。ぜひ{来|き}て[[いただきたい]]です。',
        tr: 'Siz de gelmez misiniz? Mutlaka gelmenizi isterim.',
        tip: '来ませんか → いらっしゃいませんか / 来てもらいたい → 来ていただきたい',
      },
      {
        cue: 'じゃあ、{私|わたし}も{参加|さんか}しようかな。',
        cueTr: 'Peki, ben de katılayım o zaman.',
        say: 'ありがとうございます。よろしければ、{一緒|いっしょ}に{申|もう}し{込|こ}んでおきますが…。',
        tr: 'Teşekkürler. İsterseniz sizi de kaydedeyim…',
        tip: 'Yardım teklifi: 〜ておきますが…',
      },
    ],
  },
  {
    id: 'B',
    title: 'Restoran seçmek (部長)',
    lesson: '2課',
    roles: 'Sen: 外国人社員 (B) · Öğretmen: 部長 (A)',
    situation:
      'Müdür, ülkenden gelecek önemli müşteri için restoran soruyor. Gereken bilgileri sor (gün, kişi sayısı, yiyemedikleri, istek, kaldıkları yer), uygun yer öner, rezervasyonu üstlen.',
    card: [
      {
        jp: 'あなたは{外国人社員|がいこくじんしゃいん}です。{部長|ぶちょう}の{質問|しつもん}に{答|こた}えてください。また、{必要|ひつよう}なことを{確認|かくにん}してください。',
        tr: 'Sen yabancı çalışansın. Müdürün sorularına cevap ver ve gereken şeyleri teyit et.',
      },
      {
        jp: '（{部長|ぶちょう}のカード）{今度|こんど}{大切|たいせつ}なお{客様|きゃくさま}が{部下|ぶか}の{国|くに}から{来|き}ます。おすすめのレストランを{質問|しつもん}して、{予約|よやく}するように{指示|しじ}をしてください。',
        tr: '(Müdürün kartı) Yakında astının ülkesinden önemli bir müşteri gelecek. Restoran önerisi sor ve rezervasyon yapmasını söyle.',
      },
    ],
    steps: [
      {
        cue: '{今度|こんど}、{君|きみ}の{国|くに}からお{客様|きゃくさま}が{来|く}るんだけど、いいレストランはないかな。',
        cueTr: 'Yakında senin ülkenden müşteri gelecek, iyi bir restoran var mı?',
        say: 'そうですね…。お{食事|しょくじ}の{日|ひ}は[[お{決|き}まりでしょうか]]。',
        tr: 'Hmm… Yemeğin günü belli mi acaba?',
        tip: '決まっていますか → お決まりでしょうか',
      },
      {
        cue: '{来週|らいしゅう}の{金曜日|きんようび}だよ。',
        cueTr: 'Gelecek cuma.',
        say: '{何名|なんめい}ぐらい[[ご{参加|さんか}になりますか]]。',
        tr: 'Kaç kişi kadar katılacaklar?',
        tip: '何人 → 何名 / 参加しますか → ご参加になりますか',
      },
      {
        cue: '4{人|にん}ぐらいかな。',
        cueTr: '4 kişi kadar.',
        say: '{宗教上|しゅうきょうじょう}の{理由|りゆう}やアレルギーなどで[[{召|め}し{上|あ}がれない]]ものは[[ございますか]]。',
        tr: 'Dini sebepler ya da alerji yüzünden yiyemedikleri bir şey var mı?',
        tip: '食べられない → 召し上がれない / ある → ござる',
      },
      {
        cue: 'ちょっとわからないな。{確認|かくにん}してもらえる？',
        cueTr: 'Bilmiyorum. Teyit edebilir misin?',
        say: '[[{承知|しょうち}しました]]。{何|なに}か[[ご{希望|きぼう}]]はございますか。',
        tr: 'Anlaşıldı. Bir isteğiniz var mı?',
        tip: 'わかりました → 承知しました',
      },
      {
        cue: '{日本|にほん}に{来|き}たんだから、{楽|たの}しめるようなものがいいな。',
        cueTr: 'Japonya’ya geldiklerine göre, keyif alacakları bir şey olsun.',
        say: 'ちなみに、[[{先方|せんぽう}]]の{宿泊先|しゅくはくさき}は[[どちら]]ですか。',
        tr: 'Bu arada, karşı tarafın kaldığı yer neresi?',
        tip: '相手 → 先方 / どこ → どちら',
      },
      {
        cue: '{品川|しながわ}のホテルだよ。',
        cueTr: 'Shinagawa’daki otel.',
        say: 'では、{新宿|しんじゅく}の{焼肉屋|やきにくや}[[などはいかがでしょうか]]。',
        tr: 'O hâlde Shinjuku’daki bir yakiniku restoranı nasıl olur?',
        tip: 'Öneri: 〜などはいかがでしょうか (Türk müşteri: トルコ料理の店など)',
      },
      {
        cue: 'いいね。じゃあ、{予約|よやく}しておいて。',
        cueTr: 'Güzel. Rezervasyonu yap o zaman.',
        say: 'では、{召|め}し{上|あ}がれないものを{確認|かくにん}してから、[[{予約|よやく}いたします]]。',
        tr: 'O hâlde yiyemedikleri şeyleri teyit ettikten sonra rezervasyon yapacağım.',
        tip: 'Kendi eylemin: する → いたす',
      },
      {
        cue: '{予約|よやく}がとれたら、{報告|ほうこく}よろしくね。',
        cueTr: 'Rezervasyon olunca bana haber ver.',
        say: '[[{承知|しょうち}しました]]。',
        tr: 'Anlaşıldı.',
      },
    ],
  },
  {
    id: 'C',
    title: 'Danışmak (先輩)',
    lesson: '4課',
    roles: 'Sen: 後輩・イム (A) · Öğretmen: 先輩・鈴木 (B)',
    situation:
      'İşi nasıl yapacağını bilmiyorsun. Kıdemliye danış: ne istendiğini anlat, neyi bilmediğini söyle, dikkat edilecek şeyi sor, kontrol rica et, teşekkür et.',
    card: [
      {
        jp: 'あなたは{仕事|しごと}のやり{方|かた}で{困|こま}っていることがあります。{先輩|せんぱい}に{相談|そうだん}してください。',
        tr: 'İşin nasıl yapılacağı konusunda sıkıntın var. Kıdemli çalışana danış.',
      },
    ],
    steps: [
      {
        say: '{鈴木|すずき}さん、あのう、ちょっと[[ご{相談|そうだん}したいことがあるんですが]]。',
        tr: 'Suzuki-san, şey, size danışmak istediğim bir şey var.',
        tip: 'Konuyu açmak',
      },
      {
        cue: 'うん、{何|なに}？',
        cueTr: 'Evet, ne oldu?',
        say: '{実|じつ}は、{部長|ぶちょう}にABC{社|しゃ}に{資料|しりょう}とサンプルを[[{送|おく}るように{言|い}われたんですが]]、よくわからないんです。',
        tr: 'Aslında müdür ABC şirketine belge ve numune göndermemi söyledi ama tam anlamadım.',
        tip: '〜ように言われた = bana …mamı söylediler',
      },
      {
        cue: 'そうなんだ。',
        cueTr: 'Öyle mi.',
        say: 'それで、{先輩|せんぱい}に[[{教|おし}えていただきたいと{思|おも}いまして]]。',
        tr: 'O yüzden size sormak (öğrenmek) istedim.',
        tip: '教えてもらいたい → 教えていただきたい',
      },
      {
        cue: '{何|なに}がわからないの。',
        cueTr: 'Neyi bilmiyorsun?',
        say: '{資料|しりょう}とサンプルが[[どこにあるかわからなくて]]。',
        tr: 'Belgelerle numunelerin nerede olduğunu bilmiyorum.',
      },
      {
        cue: '3{階|がい}の{倉庫|そうこ}の{一番右|いちばんみぎ}の{棚|たな}にあるよ。',
        cueTr: '3. kattaki deponun en sağdaki rafında.',
        say: '3{階|がい}の{倉庫|そうこ}ですね。{送|おく}る{場合|ばあい}に[[{気|き}をつけることはありますか]]。',
        tr: '3. kattaki depo, tamam. Gönderirken dikkat etmem gereken bir şey var mı?',
        tip: 'Tekrar et (teyit) + soru',
      },
      {
        cue: '{荷物|にもつ}に{必|かなら}ず{送|おく}り{状|じょう}を{付|つ}けてね。',
        cueTr: 'Pakete mutlaka ön yazı (送り状) ekle.',
        say: '{送|おく}り{状|じょう}…ですか。',
        tr: 'Ön yazı… mı?',
        tip: 'Bilmediğini belli et → öğretmen açıklar',
      },
      {
        cue: 'これがテンプレート。これをもとに{作|つく}ったら。',
        cueTr: 'Bu şablon. Buna bakarak hazırla.',
        say: 'ありがとうございます。{作|つく}ったら、[[チェックしていただけますか]]。',
        tr: 'Teşekkürler. Hazırlayınca kontrol edebilir misiniz?',
        tip: 'Rica: 〜ていただけますか',
      },
      {
        cue: 'いいよ。{送|おく}る{三日前|みっかまえ}にはもってきてね。',
        cueTr: 'Olur. Göndermeden üç gün önce getir.',
        say: '[[{承知|しょうち}いたしました]]。お{忙|いそが}しいところ、ありがとうございました。',
        tr: 'Anlaşıldı. Yoğunluğunuza rağmen teşekkür ederim.',
        tip: 'Kapanış',
      },
    ],
  },
]

/** The exam's pass criteria, with furigana and Turkish. */
export const CRITERIA: { jp: string; tr: string }[] = [
  {
    jp: '{上司|じょうし}の{希望|きぼう}を{聞|き}いて、{適切|てきせつ}な{情報|じょうほう}を{紹介|しょうかい}することができた。',
    tr: 'Amirin isteğini dinleyip ona uygun bilgiyi sunabildin.',
  },
  {
    jp: '{上司|じょうし}からレストランの{予約|よやく}に{必要|ひつよう}な{情報|じょうほう}を{聞|き}き{出|だ}すことができた。',
    tr: 'Rezervasyon için gereken bilgileri amire sorarak öğrenebildin. (聞き出す = sorup bilgiyi almak)',
  },
  {
    jp: '{聞|き}き{出|だ}した{情報|じょうほう}の{中|なか}から{適切|てきせつ}なお{店|みせ}を{紹介|しょうかい}することができた。',
    tr: 'Öğrendiğin bilgilere uygun bir restoran önerebildin.',
  },
  {
    jp: '{敬語|けいご}を{使|つか}って{話|はな}すことができた。',
    tr: 'Keigo kullanarak konuşabildin.',
  },
]
export const CRITERIA_NOTE =
  'Ölçütler B setine göre yazılmış ama A ve C için de aynı mantık: konuşmanın amacını yerine getir (davet et / bilgi sor / danış) ve keigo kullan. Kusursuz olmak zorunda değil; işaretli kalıpları doğru söylemen yeter.'

/* ── Written test (記述) ──────────────────────────────────────────────── */

export interface Blank {
  id: string
  sheet: string
  /** The sentence with the blank as （　）. */
  q: string
  /** What goes in, as written on the paper. */
  answer: string
  /** With kanji/furigana, for the filled sentence. */
  show: string
  accepted?: string[]
  tr: string
  box: string[]
  note?: string
}
const BOX_A = ['あつかい', 'ふれる', 'ちょくせつ', 'ていしゅつ', 'しょうらい']
const BOX_B = ['宿泊先', '先方', '輸入品', '送り状', '人事部']
const BOX_C = ['かける', 'もうける', 'おみえになる', 'めしあがる', '承知いたしました']
const BOX_D = ['ていじ', 'しんぼく', 'かんじ', 'ささやかな', 'さんかひ']
export const SHEETS: { id: string; title: string; box: string[] }[] = [
  { id: 'A', title: 'Kâğıt A', box: BOX_A },
  { id: 'B', title: 'Kâğıt B', box: BOX_B },
  { id: 'C', title: 'Kâğıt C', box: BOX_C },
  { id: 'D', title: 'Kâğıt D', box: BOX_D },
]
export const BLANKS: Blank[] = [
  { id: 'A1', sheet: 'A', box: BOX_A, q: '{赤|あか}ちゃんの{肌|はだ}に（　）{服|ふく}はやわらかいものがよい。', answer: 'ふれる', show: '{触|ふ}れる', accepted: ['触れる'], tr: 'Bebeğin cildine değen giysiler yumuşak olmalı.' },
  { id: 'A2', sheet: 'A', box: BOX_A, q: '{来週|らいしゅう}の{月曜日|げつようび}までに{資料|しりょう}を（　）しなければならない。', answer: 'ていしゅつ', show: '{提出|ていしゅつ}', accepted: ['提出'], tr: 'Belgeleri gelecek pazartesiye kadar teslim etmek gerekiyor.' },
  { id: 'A3', sheet: 'A', box: BOX_A, q: '（　）は{自分|じぶん}の{会社|かいしゃ}を{経営|けいえい}したいと{思|おも}っています。', answer: 'しょうらい', show: '{将来|しょうらい}', accepted: ['将来'], tr: 'İleride kendi şirketimi işletmek istiyorum.' },
  { id: 'A4', sheet: 'A', box: BOX_A, q: 'このイベントに{興味|きょうみ}がある{人|ひと}は、（　）{問|と}い{合|あ}わせ{先|さき}に{申|もう}し{込|こ}んでください。', answer: 'ちょくせつ', show: '{直接|ちょくせつ}', accepted: ['直接'], tr: 'Bu etkinlikle ilgilenenler doğrudan iletişim adresine başvursun.' },
  { id: 'A5', sheet: 'A', box: BOX_A, q: 'これは{危険物|きけんぶつ}なので、（　）には{注意|ちゅうい}してください。', answer: 'あつかい', show: '{扱|あつか}い', accepted: ['扱い', 'とりあつかい', '取り扱い'], tr: 'Bu tehlikeli madde, kullanırken (elleçlerken) dikkat edin.' },
  { id: 'B1', sheet: 'B', box: BOX_B, q: 'この{件|けん}のスケジュールについては、まず（　）に{確認|かくにん}します。', answer: '先方', show: '{先方|せんぽう}', accepted: ['せんぽう'], tr: 'Bu işin takvimini önce karşı tarafa (firmaya) soracağım.' },
  { id: 'B2', sheet: 'B', box: BOX_B, q: '{来週|らいしゅう}の{出張|しゅっちょう}の（　）は、{駅前|えきまえ}のホテルを{予約|よやく}しておきました。', answer: '宿泊先', show: '{宿泊先|しゅくはくさき}', accepted: ['しゅくはくさき'], tr: 'Gelecek haftaki iş seyahati için konaklama yeri olarak istasyon önündeki oteli ayırttım.' },
  { id: 'B3', sheet: 'B', box: BOX_B, q: '{会社|かいしゃ}での{人間関係|にんげんかんけい}や{働|はたら}き{方|かた}について{問題|もんだい}があるときは（　）に{相談|そうだん}してください。', answer: '人事部', show: '{人事部|じんじぶ}', accepted: ['じんじぶ'], tr: 'İş yerindeki ilişkiler ya da çalışma düzeniyle ilgili sorun olursa İnsan Kaynaklarına danışın.' },
  { id: 'B4', sheet: 'B', box: BOX_B, q: 'このお{店|みせ}では、ワインやチーズなどヨーロッパからの（　）を{売|う}っています。', answer: '輸入品', show: '{輸入品|ゆにゅうひん}', accepted: ['ゆにゅうひん'], tr: 'Bu dükkân Avrupa’dan ithal şarap, peynir gibi ürünler satıyor.' },
  { id: 'B5', sheet: 'B', box: BOX_B, q: '{取引先|とりひきさき}に{書類|しょるい}を{送|おく}るときには、{必|かなら}ず（　）を{添|そ}えるようにしてください。', answer: '送り状', show: '{送|おく}り{状|じょう}', accepted: ['おくりじょう'], tr: 'İş ortağına belge gönderirken mutlaka ön yazı (送り状) ekleyin.' },
  { id: 'C1', sheet: 'C', box: BOX_C, q: 'A：これ、コピーお{願|ねが}い。　B：（　）。', answer: '承知いたしました', show: '{承知|しょうち}いたしました', accepted: ['しょうちいたしました'], tr: 'A: Bunun fotokopisini çeker misin? B: Anlaşıldı efendim.' },
  { id: 'C2', sheet: 'C', box: BOX_C, q: 'アレルギーで（　）{食|た}べ{物|もの}はありますか。', answer: 'めしあがれない', show: '{召|め}し{上|あ}がれない', accepted: ['召し上がれない'], tr: 'Alerji yüzünden yiyemediğiniz bir yiyecek var mı?', note: 'Kutudaki めしあがる → olumsuz yeterlilik: めしあがれない' },
  { id: 'C3', sheet: 'C', box: BOX_C, q: '{両社|りょうしゃ}の{親睦|しんぼく}を{深|ふか}めるために、{席|せき}を（　）。', answer: 'もうける', show: '{設|もう}ける', accepted: ['設ける', 'もうけます', '設けます'], tr: 'İki şirket kaynaşsın diye bir buluşma (yemek) ayarlamak.' },
  { id: 'C4', sheet: 'C', box: BOX_C, q: '{鈴木部長|すずきぶちょう}は{何時|なんじ}ごろ（　）か。', answer: 'おみえになります', show: 'お{見|み}えになります', accepted: ['お見えになります'], tr: 'Müdür Suzuki saat kaç gibi teşrif ederler?', note: 'おみえになる → か’dan önce ます: おみえになります' },
  { id: 'C5', sheet: 'C', box: BOX_C, q: 'このプロジェクトは{我|わ}が{社|しゃ}の{社運|しゃうん}を（　）プロジェクトだ。', answer: 'かけた', show: '{懸|か}けた', accepted: ['懸けた', '賭けた'], tr: 'Bu proje, şirketimizin kaderini ortaya koyduğu bir proje.', note: 'かける → isim önünde geçmiş: かけた' },
  { id: 'D1', sheet: 'D', box: BOX_D, q: '{新入社員|しんにゅうしゃいん}との（　）を{深|ふか}める。', answer: 'しんぼく', show: '{親睦|しんぼく}', accepted: ['親睦'], tr: 'Yeni çalışanlarla kaynaşmayı artırmak.' },
  { id: 'D2', sheet: 'D', box: BOX_D, q: 'この{飲|の}み{会|かい}は（　）が{無料|むりょう}です。', answer: 'さんかひ', show: '{参加費|さんかひ}', accepted: ['参加費'], tr: 'Bu içkili toplantının katılım ücreti yok.' },
  { id: 'D3', sheet: 'D', box: BOX_D, q: '{誕生日|たんじょうび}には（　）{贈|おく}り{物|もの}をします。', answer: 'ささやかな', show: 'ささやかな', tr: 'Doğum günlerinde küçük (mütevazı) bir hediye veririm.' },
  { id: 'D4', sheet: 'D', box: BOX_D, q: '{毎日|まいにち}（　）に{帰|かえ}れるように、{仕事|しごと}をしています。', answer: 'ていじ', show: '{定時|ていじ}', accepted: ['定時'], tr: 'Her gün mesai bitiminde çıkabilmek için çalışıyorum.' },
  { id: 'D5', sheet: 'D', box: BOX_D, q: '{飲|の}み{会|かい}の（　）に{選|えら}ばれました。', answer: 'かんじ', show: '{幹事|かんじ}', accepted: ['幹事'], tr: 'İçkili toplantının organizatörü (幹事) seçildim.' },
]

/** The definition question on sheet B. */
export const DEFINITION = {
  q: '「{福利厚生費|ふくりこうせいひ}」は、どれですか。',
  tr: '“福利厚生費” hangisidir?',
  options: [
    { jp: '{社員|しゃいん}の{給料|きゅうりょう}やボーナスのこと。', tr: 'Çalışanın maaşı ve primi.' },
    {
      jp: '{社員|しゃいん}の{生活|せいかつ}や{健康|けんこう}をサポートし、{働|はたら}きやすい{環境|かんきょう}を{整|ととの}えるために{会社|かいしゃ}が{支払|しはら}う{費用|ひよう}のこと。',
      tr: 'Çalışanın yaşamını ve sağlığını destekleyip rahat çalışma ortamı için şirketin ödediği masraf. ✓',
    },
    { jp: '{新|あたら}しい{商品|しょうひん}の{開発|かいはつ}のために{会社|かいしゃ}が{使|つか}う{費用|ひよう}のこと。', tr: 'Yeni ürün geliştirme masrafı.' },
    { jp: '{会社|かいしゃ}が{国|くに}や{市|し}などに{納|おさ}める{税金|ぜいきん}のこと。', tr: 'Şirketin devlete ödediği vergi.' },
  ],
  answer: 1,
}

/* ── Keigo ────────────────────────────────────────────────────────────── */

export interface Verb {
  plain: string
  tr: string
  sonkei: string[]
  kenjo: string[]
}
export const VERBS: Verb[] = [
  { plain: '{来|く}る', tr: 'gelmek', sonkei: ['いらっしゃる', 'おいでになる', 'お{見|み}えになる'], kenjo: ['{伺|うかが}う', '{参|まい}る'] },
  { plain: '{行|い}く', tr: 'gitmek', sonkei: ['いらっしゃる', 'おいでになる'], kenjo: ['{参|まい}る', '{伺|うかが}う'] },
  { plain: 'いる', tr: 'olmak, bulunmak', sonkei: ['いらっしゃる'], kenjo: ['おる'] },
  { plain: '{言|い}う', tr: 'söylemek', sonkei: ['おっしゃる'], kenjo: ['{申|もう}す', '{申|もう}し{上|あ}げる'] },
  { plain: '{見|み}る', tr: 'bakmak, görmek', sonkei: ['ご{覧|らん}になる'], kenjo: ['{拝見|はいけん}する'] },
  { plain: '{食|た}べる・{飲|の}む', tr: 'yemek, içmek', sonkei: ['{召|め}し{上|あ}がる'], kenjo: ['いただく'] },
  { plain: 'する', tr: 'yapmak', sonkei: ['なさる'], kenjo: ['いたす'] },
  { plain: 'あげる', tr: 'vermek (ben → o)', sonkei: [], kenjo: ['{差|さ}し{上|あ}げる'] },
  { plain: 'くれる', tr: 'vermek (o → bana)', sonkei: ['くださる'], kenjo: [] },
  { plain: '{聞|き}く', tr: 'sormak, duymak', sonkei: ['お{聞|き}きになる'], kenjo: ['{伺|うかが}う'] },
  { plain: '{会|あ}う', tr: 'buluşmak', sonkei: ['お{会|あ}いになる'], kenjo: ['お{目|め}にかかる'] },
  { plain: '{知|し}っている', tr: 'bilmek', sonkei: ['ご{存|ぞん}じだ'], kenjo: ['{存|ぞん}じております'] },
]

export interface Pair {
  plain: string
  polite: string
  tr: string
  ex?: string
  exTr?: string
}
/** 丁寧語 and the formal words. */
export const POLITE: Pair[] = [
  { plain: 'ある', polite: 'ございます', tr: 'var', ex: 'お{手洗|てあら}いはあちらにございます。', exTr: 'Tuvalet şu tarafta.' },
  { plain: 'する', polite: 'いたします', tr: 'yaparım', ex: '{準備|じゅんび}をいたします。', exTr: 'Hazırlığı yapıyorum.' },
  { plain: 'いる', polite: 'おります', tr: 'bulunurum', ex: '{私|わたし}は{東京|とうきょう}におります。', exTr: 'Tokyo’dayım.' },
  { plain: '〜ている', polite: '〜ております', tr: '…yorum', ex: '{日本語|にほんご}を{勉強|べんきょう}しております。', exTr: 'Japonca çalışıyorum.' },
  { plain: 'ここ', polite: 'こちら', tr: 'burası', ex: 'こちらへどうぞ。', exTr: 'Buyurun, bu taraftan.' },
  { plain: 'そこ', polite: 'そちら', tr: 'orası', ex: 'そちらをご{覧|らん}ください。', exTr: 'Oraya bakınız.' },
  { plain: 'あそこ', polite: 'あちら', tr: 'şurası', ex: '{受付|うけつけ}はあちらでございます。', exTr: 'Danışma şu tarafta.' },
  { plain: 'どこ', polite: 'どちら', tr: 'nere', ex: 'どちらからいらっしゃいましたか。', exTr: 'Nereden geldiniz?' },
  { plain: 'だれ', polite: 'どなた・どちら{様|さま}', tr: 'kim', ex: 'どちら{様|さま}でしょうか。', exTr: 'Kim olduğunuzu öğrenebilir miyim?' },
  { plain: 'どう', polite: 'いかが', tr: 'nasıl', ex: 'コーヒーはいかがですか。', exTr: 'Kahve alır mısınız?' },
  { plain: 'さっき', polite: '{先|さき}ほど', tr: 'az önce', ex: '{先|さき}ほど、{連絡|れんらく}がありました。', exTr: 'Az önce haber geldi.' },
  { plain: 'ちょっと', polite: '{少々|しょうしょう}', tr: 'biraz', ex: '{少々|しょうしょう}お{待|ま}ちください。', exTr: 'Biraz bekler misiniz?' },
  { plain: 'いいですか', polite: 'よろしいでしょうか', tr: 'uygun mu', ex: '{今|いま}、お{時間|じかん}よろしいでしょうか。', exTr: 'Şimdi vaktiniz var mı?' },
  { plain: 'ごめんなさい', polite: '{申|もう}し{訳|わけ}ございません', tr: 'özür dilerim', ex: '{遅|おく}れてしまい、{申|もう}し{訳|わけ}ございません。', exTr: 'Geciktiğim için özür dilerim.' },
  { plain: 'わかりました', polite: '{承知|しょうち}しました・かしこまりました', tr: 'anlaşıldı' },
  { plain: '{何人|なんにん}', polite: '{何名|なんめい}（{様|さま}）', tr: 'kaç kişi' },
  { plain: '{相手|あいて}（の{会社|かいしゃ}）', polite: '{先方|せんぽう}', tr: 'karşı taraf' },
  { plain: 'よければ', polite: 'よろしければ', tr: 'uygunsa' },
]

export const RULES: { name: string; pattern: string; tr: string; ex: string[] }[] = [
  {
    name: '{尊敬語|そんけいご} · karşı tarafın eylemi',
    pattern: 'お＋Vます＋になる ／ ご＋{漢語|かんご}＋になる',
    tr: 'Üstün yaptığını yüceltir. Japonca fiil → お, Çince kökenli isim → ご.',
    ex: ['ご{覧|らん}になりましたか。', '{勉強会|べんきょうかい}にご{参加|さんか}になりますか。'],
  },
  {
    name: '{尊敬語|そんけいご} · kısa biçim',
    pattern: 'お＋Vます＋です（か／でしょうか）',
    tr: '“…mı yapıyorsunuz?” sorusunun kısa saygılı hâli.',
    ex: ['お{決|き}まりでしょうか。', 'もうお{帰|かえ}りですか。'],
  },
  {
    name: '{謙譲語|けんじょうご} · kendi eylemin',
    pattern: 'お＋Vます＋する ／ ご＋{漢語|かんご}＋する',
    tr: 'Kendini alçaltarak karşıyı yüceltir. Sadece SENİN yaptığın iş için.',
    ex: ['お{荷物|にもつ}をお{持|も}ちします。', '{明日|あした}ご{連絡|れんらく}します。'],
  },
  {
    name: 'Rica (依頼)',
    pattern: '〜てもらえませんか → 〜ていただけませんか ／ 〜てもらいたい → 〜ていただきたい',
    tr: 'Birinden bir şey isterken.',
    ex: ['{来|き}ていただけませんか。', 'チェックしていただけますか。'],
  },
  {
    name: 'Davet (勧誘)',
    pattern: 'よければ → よろしければ ／ どうですか → いかがですか ／ 一緒に → ご一緒に',
    tr: 'Birini bir yere çağırırken. Olumsuz soru: いらっしゃいませんか.',
    ex: ['よろしければご{一緒|いっしょ}にいかがですか。'],
  },
]
export const RULE_TRAP =
  'En sık hata: kendi eylemine 尊敬語, karşının eylemine 謙譲語 koymak. 先輩 gelecekse → いらっしゃる (asla 参る/伺う). Sen gideceksen → 参る/伺う.'

export interface Convert {
  id: string
  q: string
  qTr: string
  answer: string
  /** Typed forms also right (without punctuation). */
  accepted: string[]
  wrong: { jp: string; why: string }[]
}
export const CONVERT: Convert[] = [
  {
    id: 'k1', q: '{昼|ひる}ご{飯|はん}はもう{食|た}べましたか。', qTr: 'Öğle yemeğini yediniz mi?',
    answer: '{昼|ひる}ご{飯|はん}はもう{召|め}し{上|あ}がりましたか。', accepted: ['昼ご飯はもう召し上がりましたか', 'ひるごはんはもうめしあがりましたか'],
    wrong: [{ jp: '{昼|ひる}ご{飯|はん}はもういただきましたか。', why: 'いただく kendi yemen için (謙譲語)' }, { jp: '{昼|ひる}ご{飯|はん}はもうご{参加|さんか}になりましたか。', why: 'Anlam yanlış: katılmak' }],
  },
  {
    id: 'k2', q: '{勉強会|べんきょうかい}に{参加|さんか}しますか。', qTr: 'Çalışma toplantısına katılacak mısınız?',
    answer: '{勉強会|べんきょうかい}にご{参加|さんか}になりますか。', accepted: ['勉強会にご参加になりますか', '勉強会に参加されますか', '勉強会にご参加ですか'],
    wrong: [{ jp: '{勉強会|べんきょうかい}にご{参加|さんか}しますか。', why: 'ご〜する kendi eylemin için (謙譲語)' }, { jp: '{勉強会|べんきょうかい}に{参加|さんか}いたしますか。', why: 'いたす kendin için' }],
  },
  {
    id: 'k3', q: 'よければ{一緒|いっしょ}にどうですか。', qTr: 'Uygunsanız birlikte nasıl olur?',
    answer: 'よろしければご{一緒|いっしょ}にいかがですか。', accepted: ['よろしければご一緒にいかがですか'],
    wrong: [{ jp: 'よろしければご{一緒|いっしょ}にどうですか。', why: 'どう → いかが olmalı' }, { jp: 'よければご{一緒|いっしょ}に{参|まい}りませんか。', why: '参る kendin için; よければ → よろしければ' }],
  },
  {
    id: 'k4', q: '{都合|つごう}がよければ、{行|い}きませんか。', qTr: 'Uygunsanız gitmez misiniz?',
    answer: 'ご{都合|つごう}がよろしければ、いらっしゃいませんか。', accepted: ['ご都合がよろしければいらっしゃいませんか'],
    wrong: [{ jp: 'ご{都合|つごう}がよろしければ、いらっしゃいますか。', why: 'Davet = olumsuz soru (〜ませんか)' }, { jp: 'ご{都合|つごう}がよろしければ、{参|まい}りませんか。', why: '参る kendi gidişin için' }],
  },
  {
    id: 'k5', q: '{先輩|せんぱい}も{来|き}ませんか。', qTr: 'Siz de gelmez misiniz?',
    answer: '{先輩|せんぱい}もいらっしゃいませんか。', accepted: ['先輩もいらっしゃいませんか', '先輩もおいでになりませんか'],
    wrong: [{ jp: '{先輩|せんぱい}も{伺|うかが}いませんか。', why: '伺う kendin için (謙譲語)' }, { jp: '{先輩|せんぱい}も{参|まい}りませんか。', why: '参る kendin için' }],
  },
  {
    id: 'k6', q: '{先輩|せんぱい}に{来|き}てもらいたいです。', qTr: 'Gelmenizi istiyorum.',
    answer: '{先輩|せんぱい}に{来|き}ていただきたいです。', accepted: ['先輩に来ていただきたいです', '先輩にいらしていただきたいです'],
    wrong: [{ jp: '{先輩|せんぱい}に{来|き}てくださりたいです。', why: 'くださる + たい olmaz' }, { jp: '{先輩|せんぱい}に{来|き}ていただけたいです。', why: 'いただきたい olmalı' }],
  },
  {
    id: 'k7', q: '{先輩|せんぱい}、{来|き}てもらえませんか。', qTr: 'Gelebilir misiniz?',
    answer: '{先輩|せんぱい}、{来|き}ていただけませんか。', accepted: ['先輩来ていただけませんか', '先輩いらしていただけませんか'],
    wrong: [{ jp: '{先輩|せんぱい}、{来|き}ていただきませんか。', why: 'Rica: いただけませんか (yeterlilik)' }, { jp: '{先輩|せんぱい}、{参|まい}っていただけませんか。', why: '参る kendin için' }],
  },
  {
    id: 'k8', q: '{接待|せったい}の{日|ひ}は{決|き}まっていますか。', qTr: 'Ağırlama günü belli mi?',
    answer: '{接待|せったい}の{日|ひ}はお{決|き}まりでしょうか。', accepted: ['接待の日はお決まりでしょうか', '接待の日はお決まりですか'],
    wrong: [{ jp: '{接待|せったい}の{日|ひ}はお{決|き}めしましたか。', why: 'お〜する kendin için' }, { jp: '{接待|せったい}の{日|ひ}は{決|き}まっておりますか。', why: 'おる karşı taraf için kullanılmaz' }],
  },
  {
    id: 'k9', q: '{何人|なんにん}ぐらい{参加|さんか}しますか。', qTr: 'Kaç kişi katılacak?',
    answer: '{何名|なんめい}ぐらいご{参加|さんか}になりますか。', accepted: ['何名ぐらいご参加になりますか', '何名様ぐらいご参加でしょうか'],
    wrong: [{ jp: '{何名|なんめい}ぐらいご{参加|さんか}いたしますか。', why: 'いたす kendin için' }, { jp: '{何人|なんにん}ぐらいご{参加|さんか}しますか。', why: '何人 → 何名; ご〜する kendin için' }],
  },
  {
    id: 'k10', q: '{食|た}べられないものはありますか。', qTr: 'Yiyemediğiniz şey var mı?',
    answer: '{召|め}し{上|あ}がれないものはございますか。', accepted: ['召し上がれないものはございますか', 'めしあがれないものはございますか'],
    wrong: [{ jp: 'いただけないものはございますか。', why: 'いただく kendin için' }, { jp: '{召|め}し{上|あ}がれないものはおりますか。', why: 'Eşya için ある → ございます' }],
  },
  {
    id: 'k11', q: '{何|なに}か{希望|きぼう}はありますか。', qTr: 'Bir isteğiniz var mı?',
    answer: '{何|なに}かご{希望|きぼう}はございますか。', accepted: ['何かご希望はございますか'],
    wrong: [{ jp: '{何|なに}かお{希望|きぼう}はございますか。', why: '希望 Çince kökenli → ご' }, { jp: '{何|なに}かご{希望|きぼう}はいらっしゃいますか。', why: 'いらっしゃる insan için' }],
  },
  {
    id: 'k12', q: '{相手|あいて}が{泊|と}まる{場所|ばしょ}はどこですか。', qTr: 'Karşı tarafın kaldığı yer neresi?',
    answer: '{先方|せんぽう}の{宿泊先|しゅくはくさき}はどちらですか。', accepted: ['先方の宿泊先はどちらですか', '先方の宿泊先はどちらでしょうか'],
    wrong: [{ jp: '{先方|せんぽう}の{宿泊先|しゅくはくさき}はどこですか。', why: 'どこ → どちら' }, { jp: '{相手|あいて}の{宿泊先|しゅくはくさき}はどちらですか。', why: '相手 → 先方' }],
  },
  {
    id: 'k13', q: '{新宿|しんじゅく}の{焼肉屋|やきにくや}なんかどうですか。', qTr: 'Shinjuku’daki yakiniku nasıl?',
    answer: '{新宿|しんじゅく}の{焼肉屋|やきにくや}などはいかがでしょうか。', accepted: ['新宿の焼肉屋などはいかがでしょうか', '新宿の焼肉屋などはいかがですか'],
    wrong: [{ jp: '{新宿|しんじゅく}の{焼肉屋|やきにくや}なんかどうでしょうか。', why: 'なんか → など, どう → いかが' }, { jp: '{新宿|しんじゅく}の{焼肉屋|やきにくや}などはいかがでございますか。', why: 'いかがでしょうか yeterli; でございますか garip' }],
  },
  {
    id: 'k14', q: 'じゃあ、{新宿|しんじゅく}の{焼肉屋|やきにくや}を{予約|よやく}しますね。', qTr: 'O zaman rezervasyonu yapıyorum.',
    answer: 'では、{新宿|しんじゅく}の{焼肉屋|やきにくや}を{予約|よやく}いたします。', accepted: ['では新宿の焼肉屋を予約いたします', 'では新宿の焼肉屋をご予約いたします'],
    wrong: [{ jp: 'では、{新宿|しんじゅく}の{焼肉屋|やきにくや}をご{予約|よやく}になります。', why: 'ご〜になる karşı taraf için' }, { jp: 'では、{新宿|しんじゅく}の{焼肉屋|やきにくや}を{予約|よやく}なさいます。', why: 'なさる karşı taraf için' }],
  },
  {
    id: 'k15', q: 'わかりました。', qTr: 'Anladım.',
    answer: '{承知|しょうち}しました。', accepted: ['承知しました', '承知いたしました', 'かしこまりました', 'しょうちしました', 'しょうちいたしました'],
    wrong: [{ jp: '{承知|しょうち}になりました。', why: 'Böyle bir kalıp yok' }, { jp: 'お{分|わ}かりになりました。', why: 'Bu karşının anlaması (尊敬語)' }],
  },
]

/** Plain text of a notation string (readings dropped), for typed answers. */
export const kanjiOf = (s: string) => s.replace(/\{([^|}]+)\|[^}]+\}/g, '$1').replace(/\[\[|\]\]/g, '')
/** Kana reading of a notation string. */
export const kanaOf = (s: string) => s.replace(/\{[^|}]+\|([^}]+)\}/g, '$1').replace(/\[\[|\]\]/g, '')

/**
 * The short version of each role-play: only the lines the pass criteria need,
 * each as short as it can be. Enough to pass; the long one is for extra points.
 */
export const EASY: Record<'A' | 'B' | 'C', Step[]> = {
  A: [
    { say: '{先輩|せんぱい}、{歓迎会|かんげいかい}のお{知|し}らせ、[[ご{覧|らん}になりましたか]]。', tr: 'Karşılama partisi duyurusunu gördünüz mü?' },
    { cue: 'いつ？', cueTr: 'Ne zaman?', say: '5{月|がつ}10{日|とおか}の18{時|じ}からです。', tr: '10 Mayıs saat 18’de.' },
    { say: '[[よろしければご{一緒|いっしょ}にいかがですか]]。', tr: 'Uygunsanız birlikte gelmez misiniz?' },
    { cue: 'どうしようかな。', cueTr: 'Bilemedim…', say: '{無料|むりょう}です。{福利厚生費|ふくりこうせいひ}って{何|なん}ですか。', tr: 'Ücretsiz. 福利厚生費 ne demek?', tip: 'Öğretmen açıklar, sen “そうなんですね” de' },
    { say: '[[ぜひ{来|き}ていただきたいです]]。', tr: 'Mutlaka gelmenizi isterim.' },
    { cue: '{参加|さんか}しようかな。', cueTr: 'Katılayım o zaman.', say: 'ありがとうございます。{申|もう}し{込|こ}んでおきます。', tr: 'Teşekkürler. Kaydınızı yaparım.' },
  ],
  B: [
    { cue: 'いいレストランはないかな。', cueTr: 'İyi bir restoran var mı?', say: '{日|ひ}は[[お{決|き}まりでしょうか]]。', tr: 'Günü belli mi?' },
    { say: '[[{何名|なんめい}ですか]]。', tr: 'Kaç kişi?' },
    { say: '[[{召|め}し{上|あ}がれないもの]]はございますか。', tr: 'Yiyemedikleri bir şey var mı?' },
    { say: '{宿泊先|しゅくはくさき}は[[どちら]]ですか。', tr: 'Nerede kalıyorlar?' },
    { say: '{焼肉|やきにく}は[[いかがでしょうか]]。', tr: 'Yakiniku nasıl olur?' },
    { cue: '{予約|よやく}して。', cueTr: 'Rezervasyon yap.', say: '[[{承知|しょうち}しました]]。{予約|よやく}いたします。', tr: 'Anlaşıldı, rezervasyon yapacağım.' },
  ],
  C: [
    { say: '[[ご{相談|そうだん}したいことがあるんですが]]。', tr: 'Danışmak istediğim bir şey var.' },
    { cue: '{何|なに}？', cueTr: 'Ne oldu?', say: '{部長|ぶちょう}に{資料|しりょう}を[[{送|おく}るように{言|い}われたんですが]]、どこにあるかわかりません。', tr: 'Müdür belge göndermemi söyledi ama nerede olduğunu bilmiyorum.' },
    { cue: '3{階|がい}の{倉庫|そうこ}だよ。', cueTr: '3. kattaki depoda.', say: '[[{気|き}をつけることはありますか]]。', tr: 'Dikkat etmem gereken bir şey var mı?' },
    { cue: '{送|おく}り{状|じょう}を{付|つ}けてね。', cueTr: 'Ön yazı ekle.', say: '{作|つく}ったら、[[チェックしていただけますか]]。', tr: 'Hazırlayınca kontrol edebilir misiniz?' },
    { cue: 'いいよ。', cueTr: 'Olur.', say: '[[{承知|しょうち}いたしました]]。ありがとうございました。', tr: 'Anlaşıldı, teşekkürler.' },
  ],
}
