import type { ExamSection } from '@/pages/past-n3/types'

/**
 * JLPT N3, Aralık 2025 — 聴解. Bu sınavın ses kaydı ve metni yok: sadece
 * kâğıtta basılı şıkları olan 問題1 ve 問題2 var, cevaplar resmî olmayan
 * cevap anahtarından. 問題3–5 (şıklar yalnızca seste) atlandı.
 */
export const CHOUKAI: ExamSection[] = [
  {
    id: 'c1',
    part: '聴解',
    title: '問題1 · 課題理解',
    how: 'Soru önce okunur: KİM, ŞİMDİ / İLK ne yapacak? Konuşmada birçok iş geçer; şunları ele: zaten yapılmış (もう〜てある), başkası yapacak (私の方で確認します), sonra yapılacak (〜たら, あとで), gerek yok (今日はいいです). “いま”, “まず”, “その前に” duyduğun iş genelde cevaptır. (Bu sınavın ses kaydı yok: şıkların anlamını ve tuzak türlerini çalış.)',
    groups: [
      {
        title: '1番 · 何時？',
        items: [{ no: 1, q: '（音声のみ）', opts: ['{今日|きょう}の{午前|ごぜん}10時', '今日の{午後|ごご}6時', 'あしたの午前10時', 'あさっての午後6時'], a: 0, why: 'Cevap (anahtar): bugün sabah 10. Saat sorularında konuşmada birkaç saat geçer; “その時間は都合が悪い / 〜なら大丈夫” ile elenen saatleri çiz, en son onaylananı seç.', whyNot: ['', 'Bugün akşam 6 — konuşmada uymayan (elenen) zaman.', 'Yarın sabah 10 — gün tuzağı: saat tutsa da gün farklı.', 'Öbür gün akşam 6 — elenen seçenek.'] }],
      },
      {
        title: '2番 · 店の仕事',
        items: [{ no: 2, q: '（音声のみ）', opts: ['しんしょうひんをチェックする', 'そうこをせいりする', 'たなをそうじする', 'はがきを{出|だ}しに{行|い}く'], a: 3, why: 'Cevap (anahtar): kartpostalları postalamaya gitmek. İş listesi sorusu: “先に / まず” denen iş ilk yapılır; diğerleri “後で” ya da başkasına bırakılır.', whyNot: ['新商品 (yeni ürün) kontrolü — ilk iş değil (sonraya ya da başkasına kalan iş).', '倉庫 (depo) düzenlemek — ilk yapılacak iş değil.', '棚 (raf) temizliği — ilk yapılacak iş değil.', ''] }],
      },
      {
        title: '3番 · 回る順番',
        items: [{ no: 3, q: '（音声のみ）　ア あおぞらきかい　イ ひかり書店　ウ みなとホテル', opts: ['ア → イ → ウ', 'ウ → イ → ア', 'イ → ウ → ア', 'イ → ア → ウ'], a: 2, why: 'Cevap (anahtar): ひかり書店 → みなとホテル → あおぞらきかい. Sıra sorularında “最初に / その後 / 最後に” kelimelerini not al; harita konumu değil, konuşmada söylenen sıra belirler.', whyNot: ['Haritadaki yazılış sırası; konuşmada söylenen sıra değil.', 'Otel ilk değil.', '', 'İkinci durak あおぞらきかい değil, otel.'] }],
      },
      {
        title: '4番 · キャンセル',
        items: [{ no: 4, q: '（音声のみ）', opts: ['ホテルにメールする', 'ホテルに{電話|でんわ}する', 'キャンセル{料|りょう}をふりこむ', 'みんなにれんらくする'], a: 1, why: 'Cevap (anahtar): otele telefon etmek. İptal gibi acil işlerde genelde “メールだと間に合わない、電話で” gibi bir düzeltme gelir; düzeltmeden sonraki yöntem cevaptır.', whyNot: ['E-posta — konuşmada yeterli/uygun bulunmayan yöntem.', '', '振り込む = havale etmek; iptal ücreti sonraki adım ya da gereksiz.', '連絡する = haber vermek; ilk iş değil (sonra ya da başkası).'] }],
      },
      {
        title: '5番 · 授業の準備',
        items: [{ no: 5, q: '（音声のみ）', opts: ['しりょうをメールで{先生|せんせい}に{送|おく}る', 'しりょうを　いんさつする', '{本|ほん}をとしょかんでかりる', '本を{持|も}ってくる'], a: 0, why: 'Cevap (anahtar): materyali (資料) e-postayla hocaya göndermek. 印刷 (baskı) ya da kitap işleri “gerek yok / başkası yapar” ile elenen tuzaklardır.', whyNot: ['', '印刷する = çıktı almak; yapılmayacak ya da sonraki iş.', '図書館で借りる = kütüphaneden ödünç almak; elenen iş.', '本を持ってくる = kitabı getirmek; elenen iş.'] }],
      },
      {
        title: '6番 · イベントの手伝い',
        items: [{ no: 6, q: '（音声のみ）', opts: ['せいふくにきがえる', 'ちらしをくばる', 'りんごのパイを{試食|ししょく}する', 'しょうひんを　はこにつめる'], a: 2, why: 'Cevap (anahtar): elmalı turtayı tadına bakmak (試食). “まず〜してみて” gibi ilk adım: ürünü tanımak için önce tadılır, sonra diğer işler.', whyNot: ['制服に着替える = üniformayı giymek; ilk yapılacak iş değil.', 'ちらしを配る = el ilanı dağıtmak; sonraki iş.', '', '商品を箱に詰める = ürünleri kutuya doldurmak; sonraki ya da başkasının işi.'] }],
      },
    ],
  },
  {
    id: 'c2',
    part: '聴解',
    title: '問題2 · ポイント理解',
    how: 'Soru (neden? ne? ne istiyor?) önce sorulur, sonra şıkları OKUMA süresi verilir — mutlaka oku. Konuşmada şıkların çoğu geçer ama bir “でも / 実は / それより / 本当は” ile düzeltilir. Asıl cevap düzeltmeden sonra gelir. (Bu sınavın ses kaydı yok.)',
    groups: [
      {
        title: '1番 · プレゼント',
        items: [{ no: 7, q: '（音声のみ）', opts: ['ふだん{使|つか}えるタオル', 'いい{子|こ}どもふく', '{大|おお}きくなっても{読|よ}めるえほん', 'かぞくがよろこぶ{食|た}べ{物|もの}'], a: 3, why: 'Cevap (anahtar): ailenin seveceği yiyecek. Hediye sorularında diğer seçenekler “もうたくさんある / すぐ使えなくなる” diye elenir.', whyNot: ['Günlük havlu — elenen hediye fikri.', 'İyi çocuk kıyafeti — elenen fikir (çocuk büyür, zaten var vb.).', 'Büyüyünce de okunur resimli kitap — elenen fikir.', ''] }],
      },
      {
        title: '2番 · 眠れない理由',
        items: [{ no: 8, q: '（音声のみ）', opts: ['へやが　あたたかすぎること', 'ねる{前|まえ}にパソコンを使っていること', 'へやが{明|あか}るいこと', 'まくらが{高|たか}すぎること'], a: 1, why: 'Cevap (anahtar): yatmadan önce bilgisayar kullanmak. Sebep sorularında konuşmacı birkaç olası sebebi reddeder (“それは大丈夫”), asıl sebep sonda gelir.', whyNot: ['Oda çok sıcak — konuşmada sebep olmadığı söylenen şey.', '', 'Oda aydınlık — elenen sebep.', 'Yastık çok yüksek — elenen sebep.'] }],
      },
      {
        title: '3番 · 何をしている会社？',
        items: [{ no: 9, q: '（音声のみ）', opts: ['けしょうひんを{作|つく}ること', '{魚|さかな}をそだてること', '{電気|でんき}を作ること', '{家|いえ}をあたためること'], a: 1, why: 'Cevap (anahtar): balık yetiştirmek. Diğer şıklar genelde “以前は / ほかの会社は” diye geçen ama şimdi yapılmayan işlerdir.', whyNot: ['Kozmetik üretmek — asıl iş değil.', '', 'Elektrik üretmek — asıl iş değil.', 'Evleri ısıtmak — asıl iş değil.'] }],
      },
      {
        title: '4番 · 天気',
        items: [{ no: 10, q: '（音声のみ）', opts: ['よく{晴|は}れてあたたかい', '{雨|あめ}がふって{寒|さむ}い', '雨がふるがあたたかい', 'よく晴れるが寒い'], a: 1, why: 'Cevap (anahtar): yağmurlu ve soğuk. Hava durumu sorularında iki bilgiyi (hava + sıcaklık) ayrı ayrı not al; şıklar bunların kombinasyonlarıdır.', whyNot: ['Hem güneş hem sıcak — iki bilgi de tutmuyor.', '', 'Yağmur doğru ama sıcaklık yanlış.', 'Soğuk doğru ama hava (güneşli) yanlış.'] }],
      },
      {
        title: '5番 · ばら',
        items: [{ no: 11, q: '（音声のみ）', opts: ['{色|いろ}やかたちが{好|す}きなばら', 'かおりが好きなばら', 'そだてるかんきょうに{合|あ}うばら', '{世話|せわ}に{時間|じかん}がかからないばら'], a: 2, why: 'Cevap (anahtar): yetiştirilecek ortama uyan gül. “一番大切なのは〜” denen kriter cevaptır; renk, koku gibi zevkler ikinci planda kalır.', whyNot: ['Renk/şekil zevki — konuşmacıya göre en önemli değil.', 'Koku zevki — en önemli değil.', '', 'Bakımı kolay — en önemli kriter değil.'] }],
      },
      {
        title: '6番 · いちごの値段',
        items: [{ no: 12, q: '（音声のみ）', opts: ['ねだんが{高|たか}いから', 'きおんが　ひくかったから', 'いちごがあまり{入|はい}っていないから', 'せんでんが{足|た}りなかったから'], a: 0, why: 'Cevap (anahtar): fiyatı yüksek olduğu için. Sebep sorusu: diğer sebepler konuşmada “〜と思ったけど、違った” diye reddedilir.', whyNot: ['', 'Hava sıcaklığının düşük olması — reddedilen sebep.', 'İçinde az çilek olması — reddedilen sebep.', 'Reklam yetersizliği — reddedilen sebep.'] }],
      },
    ],
  },
]
