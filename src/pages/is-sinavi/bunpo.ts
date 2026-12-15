/**
 * The grammar & vocabulary test (15 Dec): the teacher's scope list, item by
 * item, each with its kanji, reading, Turkish and an example sentence. In the
 * example the item is marked [[…]] so tests can blank it out.
 */
export interface BItem {
  id: string
  sec: string
  /** Written form (notation allowed). */
  w: string
  /** Kana as on the teacher's list. */
  r: string
  tr: string
  ex: string
  exTr: string
  note?: string
}
export const SECTIONS: { id: string; title: string; sub: string }[] = [
  { id: '1', title: '1 · Okunuş', sub: 'Kanji → okunuş (A, B) ve katakana (C)' },
  { id: '2', title: '2 · Anlam', sub: 'Tanımı verilen kelime (A) ve eş anlam (B)' },
  { id: '3', title: '3 · Bağlamda kelime', sub: 'Cümleye uyan kelime' },
  { id: '4', title: '4 · Kelime / zarf', sub: 'ふやす, すすめる, 気軽に, 偶然…' },
  { id: '5', title: '5 · Çok anlamlı fiiller', sub: 'とる・まわる・よる・きれる' },
  { id: '6', title: '6 · Ekler', sub: '〜者・各〜' },
  { id: '7', title: '7 · Biçimler', sub: 'お持ち, 集まり, 〜の〜ないの…' },
  { id: '8', title: '8 · Gramer', sub: '途中・に沿って・を背にして・にかかわらず・場合・として' },
]

export const ITEMS: BItem[] = [
  // 1A
  { id: '1a1', sec: '1', w: '{斜|なな}め', r: 'ななめ', tr: 'çapraz, eğik', ex: '{道|みち}を[[{斜|なな}め]]に{渡|わた}らないでください。', exTr: 'Yolu çapraz geçmeyin.' },
  { id: '1a2', sec: '1', w: '{本人|ほんにん}', r: 'ほんにん', tr: 'kişinin kendisi', ex: '[[{本人|ほんにん}]]が{来|き}て{手続|てつづ}きをしてください。', exTr: 'İşlemi kişinin kendisi gelip yapsın.' },
  { id: '1a3', sec: '1', w: '{方針|ほうしん}', r: 'ほうしん', tr: 'politika, yön, ilke', ex: '{会社|かいしゃ}の[[{方針|ほうしん}]]が{変|か}わった。', exTr: 'Şirketin politikası değişti.' },
  { id: '1a4', sec: '1', w: '{芸術|げいじゅつ}', r: 'げいじゅつ', tr: 'sanat', ex: 'パリは[[{芸術|げいじゅつ}]]の{町|まち}だ。', exTr: 'Paris bir sanat şehri.' },
  { id: '1a5', sec: '1', w: '〜{号室|ごうしつ}', r: 'ごうしつ', tr: '… numaralı oda', ex: '{私|わたし}の{部屋|へや}は305[[{号室|ごうしつ}]]です。', exTr: 'Odam 305 numara.' },
  // 1B
  { id: '1b1', sec: '1', w: '{特徴|とくちょう}', r: 'とくちょう', tr: 'özellik, belirgin nitelik', ex: 'この{車|くるま}の[[{特徴|とくちょう}]]は{小|ちい}さいことだ。', exTr: 'Bu arabanın özelliği küçük olması.' },
  { id: '1b2', sec: '1', w: '{郵便物|ゆうびんぶつ}', r: 'ゆうびんぶつ', tr: 'posta (mektup, paket)', ex: '[[{郵便物|ゆうびんぶつ}]]がポストに{届|とど}いた。', exTr: 'Posta kutuya geldi.' },
  { id: '1b3', sec: '1', w: '{日当|ひあ}たり', r: 'ひあたり', tr: 'güneş alma', ex: 'この{部屋|へや}は[[{日当|ひあ}たり]]がいい。', exTr: 'Bu oda iyi güneş alıyor.' },
  { id: '1b4', sec: '1', w: '{正面|しょうめん}', r: 'しょうめん', tr: 'ön, tam karşı', ex: '{駅|えき}の[[{正面|しょうめん}]]に{銀行|ぎんこう}がある。', exTr: 'İstasyonun tam karşısında banka var.' },
  { id: '1b5', sec: '1', w: '{知識|ちしき}', r: 'ちしき', tr: 'bilgi (birikim)', ex: '{歴史|れきし}の[[{知識|ちしき}]]が{必要|ひつよう}だ。', exTr: 'Tarih bilgisi gerekli.' },
  { id: '1b6', sec: '1', w: '{灰色|はいいろ}', r: 'はいいろ', tr: 'gri', ex: '[[{灰色|はいいろ}]]のコートを{買|か}った。', exTr: 'Gri bir mont aldım.' },
  // 1C
  { id: '1c1', sec: '1', w: 'トレーニング', r: 'トレーニング', tr: 'antrenman', ex: '{毎朝|まいあさ}[[トレーニング]]をしている。', exTr: 'Her sabah antrenman yapıyorum.' },
  { id: '1c2', sec: '1', w: 'ロビー', r: 'ロビー', tr: 'lobi', ex: 'ホテルの[[ロビー]]で{待|ま}ち{合|あ}わせた。', exTr: 'Otelin lobisinde buluştuk.' },
  { id: '1c3', sec: '1', w: 'ソファ', r: 'ソファ', tr: 'kanepe', ex: '[[ソファ]]で{寝|ね}てしまった。', exTr: 'Kanepede uyuyakaldım.' },
  { id: '1c4', sec: '1', w: 'バレーボール', r: 'バレーボール', tr: 'voleybol', ex: '{体育|たいいく}の{授業|じゅぎょう}で[[バレーボール]]をした。', exTr: 'Beden dersinde voleybol oynadık.' },
  // 2A
  { id: '2a1', sec: '2', w: '{専門家|せんもんか}', r: 'せんもんか', tr: 'uzman', note: '＝あることにとてもくわしい人', ex: '[[{専門家|せんもんか}]]に{意見|いけん}を{聞|き}いた。', exTr: 'Uzmana görüşünü sordum.' },
  { id: '2a2', sec: '2', w: '{自宅|じたく}', r: 'じたく', tr: 'kendi evi', note: '＝じぶんのいえ', ex: '{今日|きょう}は[[{自宅|じたく}]]で{仕事|しごと}をします。', exTr: 'Bugün evden çalışacağım.' },
  { id: '2a3', sec: '2', w: '{仲間|なかま}', r: 'なかま', tr: 'arkadaş, ekip arkadaşı', note: '＝友達・いっしょに何かをする人', ex: 'サッカーの[[{仲間|なかま}]]と{飲|の}みに{行|い}った。', exTr: 'Futbol arkadaşlarımla içmeye gittim.' },
  { id: '2a4', sec: '2', w: '{性別|せいべつ}', r: 'せいべつ', tr: 'cinsiyet', note: '＝男性か女性か', ex: 'ここに[[{性別|せいべつ}]]を{書|か}いてください。', exTr: 'Buraya cinsiyetinizi yazın.' },
  { id: '2a5', sec: '2', w: '{昨夜|さくや}', r: 'さくや', tr: 'dün gece', note: '＝きのうのよる (ゆうべ da okunur)', ex: '[[{昨夜|さくや}]]は{雨|あめ}が{降|ふ}った。', exTr: 'Dün gece yağmur yağdı.' },
  { id: '2a6', sec: '2', w: '{年齢|ねんれい}', r: 'ねんれい', tr: 'yaş', note: '＝生まれてからの年', ex: '[[{年齢|ねんれい}]]に{関係|かんけい}なく{参加|さんか}できます。', exTr: 'Yaştan bağımsız katılabilirsiniz.' },
  // 2B
  { id: '2b1', sec: '2', w: '{持参|じさん}する', r: 'じさんする', tr: 'yanında getirmek/götürmek', note: '＝もっていく', ex: 'お{弁当|べんとう}を[[{持参|じさん}して]]ください。', exTr: 'Öğle yemeğinizi yanınızda getirin.' },
  { id: '2b2', sec: '2', w: '{指導|しどう}する', r: 'しどうする', tr: 'eğitmek, yol göstermek', note: '＝おしえる', ex: 'コーチが{選手|せんしゅ}を[[{指導|しどう}する]]。', exTr: 'Koç oyunculara eğitim veriyor.' },
  { id: '2b3', sec: '2', w: '{解説|かいせつ}する', r: 'かいせつする', tr: 'açıklamak, yorumlamak', note: '＝せつめいする', ex: '{先生|せんせい}がニュースを[[{解説|かいせつ}した]]。', exTr: 'Öğretmen haberi açıkladı.' },
  { id: '2b4', sec: '2', w: '{使用|しよう}する', r: 'しようする', tr: 'kullanmak', note: '＝つかう', ex: 'この{部屋|へや}は{会議|かいぎ}に[[{使用|しよう}する]]。', exTr: 'Bu oda toplantı için kullanılır.' },
  { id: '2b5', sec: '2', w: '{有無|うむ}', r: 'うむ', tr: 'olup olmadığı, var/yok', note: '＝あることとないこと', ex: 'アレルギーの[[{有無|うむ}]]を{教|おし}えてください。', exTr: 'Alerjiniz olup olmadığını söyleyin.' },
  { id: '2b6', sec: '2', w: '{絵画|かいが}', r: 'かいが', tr: 'resim, tablo', note: '＝え', ex: '{美術館|びじゅつかん}で[[{絵画|かいが}]]を{見|み}た。', exTr: 'Müzede tabloları gördüm.' },
  // 3A
  { id: '3a1', sec: '3', w: '{眺|なが}める', r: 'ながめる', tr: 'seyretmek, uzun uzun bakmak', ex: '{窓|まど}から{海|うみ}を[[{眺|なが}める]]。', exTr: 'Pencereden denizi seyretmek.' },
  { id: '3a2', sec: '3', w: '{取|と}り{替|か}える', r: 'とりかえる', tr: 'değiştirmek (yenisiyle)', ex: '{電池|でんち}を[[{取|と}り{替|か}えて]]ください。', exTr: 'Pili değiştirin.' },
  { id: '3a3', sec: '3', w: '{喜|よろこ}んで', r: 'よろこんで', tr: 'memnuniyetle', ex: 'はい、[[{喜|よろこ}んで]]お{手伝|てつだ}いします。', exTr: 'Evet, memnuniyetle yardım ederim.' },
  { id: '3a4', sec: '3', w: 'お{伺|うかが}いする', r: 'うかがい', tr: 'sormak / ziyaret etmek (謙譲語)', ex: 'ちょっとお[[{伺|うかが}い]]したいことがあるんですが。', exTr: 'Size bir şey sormak istiyordum.' },
  // 3B
  { id: '3b1', sec: '3', w: '{解決|かいけつ}する', r: 'かいけつする', tr: 'çözmek', ex: '{問題|もんだい}を[[{解決|かいけつ}して]]から{帰|かえ}ります。', exTr: 'Sorunu çözüp öyle döneceğim.' },
  { id: '3b2', sec: '3', w: '{在学|ざいがく}する', r: 'ざいがくする', tr: 'okulda kayıtlı olmak', ex: '{兄|あに}は{大学|だいがく}に[[{在学|ざいがく}している]]。', exTr: 'Ağabeyim üniversitede okuyor.' },
  { id: '3b3', sec: '3', w: '{鑑賞|かんしょう}する', r: 'かんしょうする', tr: '(sanat) izlemek, zevkle seyretmek', ex: '{映画|えいが}を[[{鑑賞|かんしょう}する]]のが{趣味|しゅみ}です。', exTr: 'Film izlemek hobim.' },
  { id: '3b4', sec: '3', w: '{工夫|くふう}する', r: 'くふうする', tr: 'yolunu bulmak, akıl etmek', ex: '{料理|りょうり}の{仕方|しかた}を[[{工夫|くふう}して]]、{時間|じかん}を{短|みじか}くした。', exTr: 'Pişirme yöntemini akıl ederek süreyi kısalttım.' },
  { id: '3b5', sec: '3', w: '{納得|なっとく}する', r: 'なっとくする', tr: 'ikna olmak, kabul etmek', ex: '{説明|せつめい}を{聞|き}いて[[{納得|なっとく}した]]。', exTr: 'Açıklamayı dinleyince ikna oldum.' },
  { id: '3b6', sec: '3', w: '{返事|へんじ}', r: 'へんじ', tr: 'cevap', ex: 'メールの[[{返事|へんじ}]]がまだ{来|こ}ない。', exTr: 'E-postanın cevabı hâlâ gelmedi.' },
  // 4
  { id: '4-1', sec: '4', w: '{増|ふ}やす', r: 'ふやす', tr: 'artırmak', ex: '{運動|うんどう}する{時間|じかん}を[[{増|ふ}やす]]。', exTr: 'Spor saatini artırmak.' },
  { id: '4-2b', sec: '4', w: '{損|そん}', r: 'そん', tr: 'zarar (↔ 得 kâr)', ex: '{今|いま}{買|か}うのは[[{損|そん}]]です。', exTr: 'Şimdi almak zarar.' },
  { id: '4-2', sec: '4', w: '{勧|すす}める・{進|すす}める', r: 'すすめる', tr: 'tavsiye etmek / ilerletmek', ex: '{友達|ともだち}に[[{勧|すす}めて]]もらった{本|ほん}を{読|よ}んだ。', exTr: 'Arkadaşımın tavsiye ettiği kitabı okudum.' },
  { id: '4-3', sec: '4', w: '{先|さき}', r: 'さき', tr: 'ilerisi, önce, uç', ex: 'お[[{先|さき}]]に{失礼|しつれい}します。', exTr: 'İzninizle önden çıkıyorum.' },
  { id: '4-4', sec: '4', w: '{身近|みぢか}', r: 'みぢか', tr: 'yakın, gündelik', ex: '[[{身近|みぢか}]]なところから{始|はじ}めよう。', exTr: 'Yakınımızdaki şeylerden başlayalım.' },
  { id: '4-6', sec: '4', w: '{気軽|きがる}に', r: 'きがるに', tr: 'çekinmeden, rahatça', ex: '{何|なん}でも[[{気軽|きがる}に]]{聞|き}いてください。', exTr: 'Ne olursa çekinmeden sorun.' },
  { id: '4-7', sec: '4', w: '{偶然|ぐうぜん}', r: 'ぐうぜん', tr: 'tesadüfen', ex: '{駅|えき}で[[{偶然|ぐうぜん}]]{先生|せんせい}に{会|あ}った。', exTr: 'İstasyonda tesadüfen öğretmenle karşılaştım.' },
  { id: '4-8', sec: '4', w: 'さらに', r: 'さらに', tr: 'daha da, ayrıca', ex: '{雨|あめ}が[[さらに]]{強|つよ}くなった。', exTr: 'Yağmur daha da şiddetlendi.' },
  { id: '4-9', sec: '4', w: 'ずっと', r: 'ずっと', tr: 'sürekli, çok daha', ex: '{朝|あさ}から[[ずっと]]{勉強|べんきょう}している。', exTr: 'Sabahtan beri durmadan çalışıyorum.' },
  { id: '4-10', sec: '4', w: '{例|たと}えば', r: 'たとえば', tr: 'örneğin', ex: '[[{例|たと}えば]]、{寿司|すし}やラーメンが{好|す}きです。', exTr: 'Örneğin suşi ve ramen severim.' },
  { id: '4-11', sec: '4', w: 'かまいません', r: 'かまいません', tr: 'sorun değil, olur', ex: 'ペンで{書|か}いても[[かまいません]]。', exTr: 'Kalemle yazsanız da olur.' },
  // 5
  { id: '5-1', sec: '5', w: 'とる', r: 'とる', tr: 'almak / (yaş) almak / (izin) almak / (fotoğraf) çekmek', ex: '{年|とし}を[[とる]]と、{体|からだ}が{弱|よわ}くなる。', exTr: 'Yaşlandıkça vücut zayıflar.', note: '休みをとる・写真をとる・連絡をとる・年をとる' },
  { id: '5-2', sec: '5', w: '{回|まわ}る', r: 'まわる', tr: 'dönmek / dolaşmak / (saat) geçmek', ex: 'もう12{時|じ}を[[{回|まわ}って]]いる。', exTr: 'Saat 12’yi geçti bile.', note: '町を見て回る・3時を回る・目が回る' },
  { id: '5-3', sec: '5', w: '{寄|よ}る・よる', r: 'よる', tr: 'uğramak / yaklaşmak / …e göre', ex: '{帰|かえ}りにスーパーに[[{寄|よ}る]]。', exTr: 'Dönüşte markete uğrayacağım.', note: '店に寄る・右に寄る・天気によって' },
  { id: '5-4', sec: '5', w: '{切|き}れる', r: 'きれる', tr: 'kesilmek / bitmek / süresi dolmak', ex: 'パスポートの{期限|きげん}が[[{切|き}れて]]いた。', exTr: 'Pasaportun süresi dolmuştu.', note: '電池が切れる・期限が切れる・電話が切れる・よく切れるナイフ' },
  // 6
  { id: '6-1', sec: '6', w: '〜{者|しゃ}', r: 'しゃ', tr: '…an kişi (参加者, 研究者, 若者)', ex: 'イベントの{参加|さんか}[[{者|しゃ}]]は100{人|にん}だった。', exTr: 'Etkinliğe katılan 100 kişiydi.' },
  { id: '6-2', sec: '6', w: '{各|かく}〜', r: 'かく', tr: 'her bir (各国, 各自, 各地)', ex: '[[{各|かく}]]{国|こく}の{代表|だいひょう}が{集|あつ}まった。', exTr: 'Her ülkenin temsilcisi toplandı.' },
  // 7
  { id: '7-1', sec: '7', w: 'お{持|も}ち', r: 'おもち', tr: '(saygı) sahip olmak / taşımak', ex: '{会員|かいいん}カードを[[お{持|も}ち]]ですか。', exTr: 'Üyelik kartınız var mı?', note: 'お＋Vます＋です／ください' },
  { id: '7-2', sec: '7', w: '{集|あつ}まり', r: 'あつまり', tr: 'toplantı, buluşma (集まる → isim)', ex: '{今夜|こんや}、{友達|ともだち}の[[{集|あつ}まり]]がある。', exTr: 'Bu akşam arkadaş buluşması var.' },
  { id: '7-3', sec: '7', w: '{借|か}りる', r: 'かりる', tr: 'ödünç almak', ex: '{図書館|としょかん}で{本|ほん}を[[{借|か}りる]]。', exTr: 'Kütüphaneden kitap almak.' },
  { id: '7-4', sec: '7', w: '{見|み}ない', r: 'みない', tr: 'bakmamak (ない biçimi)', ex: 'テストの{時|とき}は{教科書|きょうかしょ}を[[{見|み}ない]]でください。', exTr: 'Sınavda kitaba bakmayın.' },
  { id: '7-5', sec: '7', w: '{入|はい}ろうとする', r: 'はいろう', tr: 'girmek üzere olmak (Vよう＋とする)', ex: '{部屋|へや}に[[{入|はい}ろう]]としたとき、チャイムが{鳴|な}った。', exTr: 'Odaya girmek üzereyken zil çaldı.' },
  { id: '7-6', sec: '7', w: '{飲|の}むの{飲|の}まないの', r: 'のむのまない', tr: 'içecek mi içmeyecek mi (diye uzun uzun)', ex: '{薬|くすり}を[[{飲|の}むの{飲|の}まない]]のと、{子|こ}どもが{騒|さわ}いでいる。', exTr: 'Çocuk ilacı içerim içmem diye yaygara koparıyor.', note: 'Vるの Vないの = yapacak mı yapmayacak mı diye (tartışma)' },
  // 8
  { id: '8-1', sec: '8', w: '〜{途中|とちゅう}で', r: 'とちゅう', tr: '…yolda, …in ortasında', ex: '{学校|がっこう}へ{行|い}く[[{途中|とちゅう}]]で{雨|あめ}が{降|ふ}ってきた。', exTr: 'Okula giderken yolda yağmur başladı.', note: 'Vる／Nの＋途中で' },
  { id: '8-2', sec: '8', w: '〜に{沿|そ}って', r: 'そって', tr: '…boyunca / …e uygun olarak', ex: '{川|かわ}に[[{沿|そ}って]]{歩|ある}いた。', exTr: 'Nehir boyunca yürüdüm.', note: '川に沿って（boyunca）・計画に沿って（uygun olarak）' },
  { id: '8-3', sec: '8', w: '〜を{背|せ}にして', r: 'せにして', tr: '…i arkasına alarak', ex: '{山|やま}を[[{背|せ}にして]]{写真|しゃしん}を{撮|と}った。', exTr: 'Dağı arkamıza alarak fotoğraf çektik.' },
  { id: '8-4', sec: '8', w: '〜にかかわらず', r: 'にかかわらず', tr: '…den bağımsız olarak, …e bakmadan', ex: '{天気|てんき}[[にかかわらず]]、{試合|しあい}は{行|おこな}われる。', exTr: 'Hava ne olursa olsun maç yapılacak.', note: 'N／VるVない＋にかかわらず (年齢・経験・男女にかかわらず)' },
  { id: '8-5', sec: '8', w: '〜{場合|ばあい}', r: 'ばあい', tr: '…durumunda, …olursa', ex: '{雨|あめ}の[[{場合|ばあい}]]は{中止|ちゅうし}です。', exTr: 'Yağmur olursa iptal.', note: 'Nの／Vる／Vた＋場合（は）' },
  { id: '8-6', sec: '8', w: '〜として', r: 'として', tr: '…olarak', ex: '{留学生|りゅうがくせい}[[として]]{日本|にほん}に{来|き}た。', exTr: 'Japonya’ya öğrenci olarak geldim.', note: 'N＋として（は／も／の）' },
]
