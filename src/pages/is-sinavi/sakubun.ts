/**
 * The essay (作文・意見文) and the speech, as two more small apps:
 * a template that fits any topic, the model essay sentence by sentence with
 * its Turkish, and the speech lines for “what comes next” drills.
 */
import { speech } from '@/pages/chukyu1/data.json'
import { toNotation } from '@/pages/chukyu1/lib'

export interface Part {
  step: number
  name: string
  nameTr: string
  /** The pattern to write. */
  jp: string
  tr: string
  /** About how many characters this part should take. */
  chars: number
}
/** Six steps; filled in, they come to about 400 characters. */
export const TEMPLATE: Part[] = [
  { step: 1, name: '{自分|じぶん}の{意見|いけん}', nameTr: 'Görüşün', jp: '{私|わたし}は[[〜より〜のほうがいい]]と{思|おも}います。', tr: 'Bence …’dansa … daha iyi.', chars: 30 },
  { step: 2, name: '{理由|りゆう}', nameTr: 'Sebep', jp: '[[なぜならば]]、〜し、〜[[からです]]。', tr: 'Çünkü hem … hem de … .', chars: 60 },
  { step: 3, name: '{例|れい}', nameTr: 'Örnek', jp: '[[たとえば]]、{私|わたし}は〜。[[{実際|じっさい}に]]、〜ことができました。', tr: 'Örneğin ben … . Gerçekten de … yapabildim.', chars: 110 },
  { step: 4, name: '{反対|はんたい}の{意見|いけん}', nameTr: 'Karşı görüşün iyi yanı', jp: '[[{確|たし}かに]]、〜は〜です。それに、〜。', tr: 'Elbette … . Üstelik … .', chars: 70 },
  { step: 5, name: '{反論|はんろん}', nameTr: 'Yine de senin görüşün', jp: '[[しかし]]、〜ば、〜なくなります。', tr: 'Ama … olursa … sorunu ortadan kalkar.', chars: 90 },
  { step: 6, name: 'まとめ', nameTr: 'Sonuç', jp: '[[ですから]]、{私|わたし}は〜のほうがいいと{思|おも}います。', tr: 'Bu yüzden bence … daha iyi.', chars: 40 },
]

export const TIPS = [
  'Konuyu seç → önce Türkçe 6 satırlık plan yap (2 dk) → sonra her adımı yaz.',
  '400 karakter ≈ her adım 2–3 cümle. Örnek kısmı en uzun olsun (kendi hayatından).',
  'です／ます ile yaz, bir kez seçince karıştırma.',
  'Bilmediğin kanjiyi hiragana yaz; hata riskini azaltır.',
  'Bitince karakterleri kabaca say: kâğıtta satır × kare.',
]

/** The model essay, a sentence at a time. */
export const MODEL: { jp: string; tr: string; step: number }[] = [
  { step: 1, jp: '{私|わたし}は{留学|りゅうがく}したほうがいいと{思|おも}います。', tr: 'Bence yurt dışında okumak daha iyi.' },
  { step: 2, jp: 'なぜならば、その{国|くに}の{言葉|ことば}がもっと{上手|じょうず}になるし、{自分|じぶん}の{生活|せいかつ}を{自分|じぶん}でつくれるからです。', tr: 'Çünkü hem o ülkenin dili gelişir hem de kendi hayatını kendin kurabilirsin.' },
  { step: 3, jp: 'たとえば、{私|わたし}はトルコから{日本|にほん}に{来|き}ました。', tr: 'Örneğin ben Türkiye’den Japonya’ya geldim.' },
  { step: 3, jp: '{日本|にほん}では{毎日|まいにち}{日本語|にほんご}を{使|つか}わなければなりません。', tr: 'Japonya’da her gün Japonca kullanmak zorundayım.' },
  { step: 3, jp: '{学校|がっこう}でもアルバイトでも、{日本人|にほんじん}と{話|はな}すチャンスがたくさんあります。', tr: 'Okulda da işte de Japonlarla konuşma fırsatı çok.' },
  { step: 3, jp: '{実際|じっさい}に、{日本|にほん}に{来|き}てから、{私|わたし}の{日本語|にほんご}は{前|まえ}よりずっと{上手|じょうず}になりました。', tr: 'Gerçekten de Japonya’ya geldikten sonra Japoncam eskisinden çok daha iyi oldu.' },
  { step: 3, jp: 'また、いろいろな{国|くに}の{人|ひと}と{友達|ともだち}になって、たくさんの{文化|ぶんか}を{知|し}ることができました。', tr: 'Ayrıca birçok ülkeden insanla arkadaş olup pek çok kültür tanıyabildim.' },
  { step: 4, jp: '{確|たし}かに、{留学|りゅうがく}は{寂|さび}しくて、ホームシックになることもあります。', tr: 'Elbette yurt dışında okumak yalnız hissettirir, sıla hasreti çekildiği de olur.' },
  { step: 4, jp: 'それに、{日本|にほん}の{生活|せいかつ}はお{金|かね}がかかりますし、{公的書類|こうてきしょるい}をつくるのも{面倒|めんどう}です。', tr: 'Üstelik Japonya’da yaşamak pahalı, resmî evrak hazırlamak da zahmetli.' },
  { step: 5, jp: 'しかし、{友達|ともだち}を{作|つく}れば、{寂|さび}しくなくなります。', tr: 'Ama arkadaş edinirsen yalnızlık geçer.' },
  { step: 5, jp: '{困|こま}ったときは、{日本|にほん}の{友達|ともだち}や{学校|がっこう}の{先生|せんせい}が{助|たす}けてくれます。', tr: 'Zor durumda kalınca Japon arkadaşların ve okuldaki öğretmenler yardım eder.' },
  { step: 5, jp: 'お{金|かね}の{問題|もんだい}も、アルバイトをしたり、{安|やす}いスーパーを{探|さが}したりすれば、{解決|かいけつ}できます。', tr: 'Para sorunu da yarı zamanlı çalışıp ucuz market bularak çözülebilir.' },
  { step: 5, jp: '{留学|りゅうがく}しなければ、このような{大切|たいせつ}な{経験|けいけん}はできないと{思|おも}います。', tr: 'Yurt dışında okumazsan böyle değerli deneyimler yaşayamazsın diye düşünüyorum.' },
  { step: 6, jp: 'ですから、{私|わたし}は{留学|りゅうがく}したほうがいいと{思|おも}います。', tr: 'Bu yüzden bence yurt dışında okumak daha iyi.' },
]

/** One worked outline for a likely topic, so the template is seen on a new theme. */
export const OUTLINE = {
  theme: '{都会|とかい}と{田舎|いなか}、どちらに{住|す}みたいか',
  themeTr: 'Şehirde mi kırsalda mı yaşamak istersin?',
  lines: [
    { jp: '{私|わたし}は{田舎|いなか}より{都会|とかい}のほうがいいと{思|おも}います。', tr: 'Bence kırsaldansa şehir daha iyi.' },
    { jp: 'なぜならば、{交通|こうつう}が{便利|べんり}だし、{仕事|しごと}がたくさんあるからです。', tr: 'Çünkü ulaşım rahat ve iş çok.' },
    { jp: 'たとえば、{私|わたし}は{東京|とうきょう}に{住|す}んでいます。{電車|でんしゃ}ですぐ{学校|がっこう}やアルバイトに{行|い}けます。', tr: 'Örneğin ben Tokyo’da yaşıyorum. Trenle okula ve işe hemen gidebiliyorum.' },
    { jp: '{確|たし}かに、{都会|とかい}は{人|ひと}が{多|おお}くて、{家賃|やちん}も{高|たか}いです。', tr: 'Elbette şehir kalabalık ve kiralar yüksek.' },
    { jp: 'しかし、{安|やす}いアパートを{探|さが}せば、お{金|かね}の{問題|もんだい}は{小|ちい}さくなります。', tr: 'Ama ucuz daire ararsan para sorunu küçülür.' },
    { jp: 'ですから、{私|わたし}は{都会|とかい}に{住|す}みたいと{思|おも}います。', tr: 'Bu yüzden şehirde yaşamak istiyorum.' },
  ],
}
export const THEMES = [
  { jp: '{都会|とかい}と{田舎|いなか}、どちらに{住|す}みたいか', tr: 'Şehir mi kırsal mı?' },
  { jp: 'アルバイトは{学生|がくせい}にとっていいか', tr: 'Öğrenciye yarı zamanlı iş iyi mi?' },
  { jp: 'スマホは{子|こ}どもに{必要|ひつよう}か', tr: 'Çocuğa akıllı telefon gerekli mi?' },
  { jp: '{一人暮|ひとりぐ}らしと{家族|かぞく}と{住|す}むこと、どちらがいいか', tr: 'Yalnız mı, ailece mi yaşamak?' },
]

/* ── Speech ── */
export interface SpeechLine {
  n: number
  section: string
  jp: string
  tr: string
}
export const SPEECH: SpeechLine[] = (speech.lines as { n: number; section: string; jp: string; tr: string }[]).map((l) => ({
  n: l.n,
  section: l.section,
  jp: toNotation(l.jp),
  tr: l.tr,
}))
export const SECTION_TR: Record<string, string> = {
  intro: 'Giriş',
  routine: 'Günüm',
  keep: 'Sürdürmek istediğim',
  change: 'Değiştirmek istediğim',
  closing: 'Kapanış',
  end: 'Kapanış',
}
