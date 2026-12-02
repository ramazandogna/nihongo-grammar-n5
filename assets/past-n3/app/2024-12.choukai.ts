import type { ExamSection, ScriptLine } from '@/pages/past-n3/types'

/**
 * JLPT N3, Aralık 2024 — 聴解. Script: 听力原文 (cevaplar onunla ve anahtarla aynı).
 * Ses dosyası yok (start yok). Kâğıttaki şıklar 問題1-5, 問題2-3 ve 問題2-6’da başka bir sınava ait
 * (script ile uyuşmuyor); bu üçünde şıklar scriptten yeniden kuruldu, doğru cevap anahtardaki sırada.
 */
const L = (who: string, jp: string, tr: string): ScriptLine => ({ who, jp, tr })

export const CHOUKAI: ExamSection[] = [
  {
    id: 'c1',
    part: '聴解',
    title: '問題1 · 課題理解',
    how: 'Soru önce okunur: KİM, ŞİMDİ / İLK ne yapacak? Konuşmada birçok iş geçer; şunları ele: zaten yapılmış (もう〜てもらった), başkası yapacak (確認しておくよ), sonra yapılacak (〜てから, あとで), gerek yok (これでいいです). “まず”, “すぐ”, “その前に” duyduğun iş genelde cevaptır.',
    groups: [
      {
        title: '1番 · {出張|しゅっちょう}レポート',
        script: [
          L('', '会社で{課長|かちょう}と男の人が話しています。男の人は出張レポートのどこを{直|なお}さなければなりませんか。', 'Şirkette müdür (kadın) ile bir adam konuşuyor. Adam iş seyahati raporunun neresini düzeltmeli?'),
          L('女', '{田中|たなか}さん。初めての出張、お{疲|つか}れ{様|さま}でした。この出張のレポート読みました。', 'Tanaka, ilk iş seyahatin, kolay gelsin. Raporunu okudum.'),
          L('男', 'はい。', 'Evet.'),
          L('女', '[[出張の{目的|もくてき}と{訪問|ほうもん}した会社で{誰|だれ}に会ったのかはこれでいいです]]。ただ、[[話し合いについては{最終的|さいしゅうてき}にどうなったのかがわかりにくいですね。そこを直してください]]。', 'Seyahatin amacı ve ziyaret ettiğin şirkette kiminle görüştüğün böyle iyi. Ama görüşmenin sonunda ne olduğu anlaşılmıyor. Orayı düzelt.'),
          L('男', 'はい、わかりました。', 'Peki, anladım.'),
          L('女', '次の訪問日は3ヶ月後になったんですね。', 'Bir sonraki ziyaret 3 ay sonraya kaldı, değil mi?'),
          L('男', 'はい。', 'Evet.'),
        ],
        items: [{ no: 1, q: '男の人は出張レポートのどこを直さなければなりませんか。', opts: ['しゅっちょうの もくてき', '会った人のじょうほう', '話し合いのけっか', 'つぎのほうもん日'], a: 2, why: '“話し合いについては最終的にどうなったのかがわかりにくい。そこを直して” → görüşmenin sonucu = 3.', whyNot: ['Amaç için “これでいいです” dedi; düzeltilmeyecek.', 'Kiminle görüştüğü de “これでいい” kısmında.', '', 'Sonraki ziyaret tarihi sadece teyit edildi; düzeltme istenmedi.'] }],
      },
      {
        title: '2番 · 本の{予約|よやく}',
        script: [
          L('', '{図書館|としょかん}で男の学生と{受付|うけつけ}の人が話しています。男の学生は本の予約をするためにこの後、何をしますか。', 'Kütüphanede erkek öğrenci ile danışma görevlisi konuşuyor. Öğrenci kitap ayırtmak için bundan sonra ne yapacak?'),
          L('男', 'すみません。借りたい本があるんですが、[[図書館のパソコンで調べたら{貸|か}し{出|だ}し{中|ちゅう}になっていて、予約っていうボタンがあるけど{押|お}せないんです]]。', 'Pardon, ödünç almak istediğim bir kitap var; kütüphane bilgisayarında baktım, ödünçte görünüyor, “rezervasyon” düğmesi var ama basılmıyor.'),
          L('女', 'あー、すみません。[[そちらのパソコンは今、問題があって使えなくなっています]]。あの、図書館の{利用|りよう}カードは持っていらっしゃいますか？', 'Ah, kusura bakmayın, o bilgisayar şu an arızalı, kullanılamıyor. Kütüphane kartınız var mı?'),
          L('男', '[[はい]]。', 'Evet.'),
          L('女', 'それでしたら[[こちらの{申込用紙|もうしこみようし}に書いて出していただければ予約できますよ]]。', 'O zaman şu başvuru formunu doldurup verirseniz ayırtabilirsiniz.'),
          L('男', 'あ、そうなんですか。わかりました。', 'Öyle mi, anladım.'),
          L('女', 'あ、ただ、借りていらっしゃる本の中に貸し出し{期限|きげん}を{過|す}ぎた本があると予約できませんが…。', 'Ama elinizdeki kitaplardan süresi geçmiş olan varsa rezervasyon yapılamıyor…'),
          L('男', '[[それは{大丈夫|だいじょうぶ}です]]。ありがとうございます。', 'O sorun değil. Teşekkürler.'),
        ],
        items: [{ no: 2, q: '男の学生は本の予約をするためにこの後、何をしますか。', opts: ['パソコンでもうしこむ', '利用カードを作る', 'もうしこみ用紙に書いて出す', 'かりている本をかえす'], a: 2, why: 'Bilgisayar arızalı; kartı zaten var → formu doldurup vermek = 3.', whyNot: ['Bilgisayar şu an kullanılamıyor.', 'Kartı zaten var (はい).', '', 'Süresi geçmiş kitabı yok (それは大丈夫です); iade gerekmiyor.'] }],
      },
      {
        title: '3番 · コンサートの準備',
        script: [
          L('', '大学の音楽クラブの{部屋|へや}で女の学生と男の学生が話しています。女の学生はこの後、何をしなければなりませんか。', 'Üniversite müzik kulübü odasında kız ve erkek öğrenci konuşuyor. Kız öğrenci bundan sonra ne yapmalı?'),
          L('女', '遅くなってごめん。明日のコンサートの準備、もう始まってるよね？みんなもう{会場|かいじょう}のほうに行ってる？', 'Geciktim, pardon. Yarınki konserin hazırlığı başladı, değil mi? Herkes salona mı gitti?'),
          L('男', 'あ、{伊藤|いとう}さん。みんな{体育館|たいいくかん}に{椅子|いす}を{並|なら}べに行ったよ。伊藤さんも行ってくれる？[[今、ちょうどプログラム{印刷|いんさつ}し終わったから持ってって。体育館の入口に受付用のテーブルがあるからその上に置いといて]]。', 'Ito! Herkes spor salonuna sandalye dizmeye gitti. Sen de gider misin? Programları şimdi bastım, götür. Salon girişinde kayıt masası var, üstüne koy.'),
          L('女', 'わかった。', 'Tamam.'),
          L('男', '[[その後、みんなと一緒に椅子、並べてくれる？]]', 'Sonra herkesle birlikte sandalye dizer misin?'),
          L('女', 'OK。{楽器|がっき}を運ぶのはその後？大きいのだけ今日のうちに運ぶんだよね？', 'Olur. Enstrümanları ondan sonra mı taşıyoruz? Büyükleri bugün taşıyacaktık, değil mi?'),
          L('男', 'あぁ、[[さっき体育館に行く人たちに最初に運んでもらった]]。[[僕は先生に明日のこと{相談|そうだん}しに行ってから]]体育館に向かうね。', 'Ha, onları salona gidenler en başta taşıdı. Ben öğretmene yarını danışıp sonra salona geçerim.'),
          L('女', 'わかった。', 'Tamam.'),
        ],
        items: [{ no: 3, q: '女の学生はこの後、何をしなければなりませんか。（ア 椅子を並べる　イ プログラムをテーブルに置く　ウ 楽器を運ぶ　エ 先生と相談する）', opts: ['アイ', 'アイウ', 'アエ', 'イウエ'], a: 0, why: 'Programları masaya koymak (イ) + sandalye dizmek (ア) → アイ = 1.', whyNot: ['', 'Enstrümanlar zaten taşındı (さっき運んでもらった); ウ yok.', 'Öğretmene danışacak olan erkek öğrenci; エ değil.', 'ウ ve エ ona düşmüyor, ア ise eksik.'] }],
      },
      {
        title: '4番 · 新入社員セミナー',
        script: [
          L('', '会社で女の人と男の人が話しています。女の人はこの後まず何をしますか。', 'Şirkette bir kadın ile bir adam konuşuyor. Kadın bundan sonra ilk ne yapacak?'),
          L('女', '{村上|むらかみ}さん。今年の{新入社員|しんにゅうしゃいん}のセミナー、来月ですが、1日目の{予定表|よていひょう}はこれでよろしいですか？', 'Murakami, bu yılki yeni çalışan semineri gelecek ay; 1. günün programı böyle olur mu?'),
          L('男', 'あぁ、はい。えっと、9時スタートで{社長|しゃちょう}の話。その後、昼までビジネスマナーの先生の{講義|こうぎ}、去年と同じだね。あー、毎年9時スタートで朝から準備で忙しいっていう{意見|いけん}が多くてね。', 'Evet. 9’da başlıyor, önce genel müdürün konuşması, sonra öğlene kadar iş adabı hocasının dersi, geçen yılki gibi. Ama her yıl 9’da başlayınca sabah hazırlık çok telaşlı oluyor diyen çok.'),
          L('女', 'そうなんですか。', 'Öyle mi?'),
          L('男', 'それで今年は30分遅くして9時半開始にしようという話になってたんだ。終わるのは12時じゃなくて12時半になるけど。', 'O yüzden bu yıl 30 dakika geciktirip 9 buçukta başlatmayı konuştuk. Bitiş 12 değil 12 buçuk olur.'),
          L('女', 'はい。', 'Evet.'),
          L('男', '[[会場は一応、午後1時まで取ってるから問題ないね]]。[[社長に去年より30分遅くなってもいいか、ご{都合|つごう}聞いてみて]]。いらっしゃるのは最初のところだけだから大丈夫だと思うけど。', 'Salon zaten öğleden sonra 1’e kadar ayrılmış, sorun yok. Genel müdüre geçen yıldan 30 dakika geç olsa uygun mu, sor. Sadece başta geleceği için sorun olmaz sanırım.'),
          L('女', 'わかりました。', 'Anladım.'),
          L('男', '[[先生とは今日会うことになってるから確認しておくよ]]。[[全部確認取れてから予定表、直してくれる？]]', 'Hocayla bugün görüşeceğim, ben teyit ederim. Hepsi teyit edilince programı düzeltir misin?'),
          L('女', 'はい。', 'Tamam.'),
        ],
        items: [{ no: 4, q: '女の人はこの後まず何をしますか。', opts: ['会場のよやく時間をかえる', 'しゃちょうに予定を聞く', '先生に会いに行く', 'よていひょうをなおす'], a: 1, why: '“社長に…ご都合聞いてみて” → önce genel müdüre uygunluğunu sormak = 2.', whyNot: ['Salon zaten 13:00’e kadar ayrılı; değiştirmeye gerek yok.', '', 'Hocayla görüşecek olan erkek (確認しておくよ).', 'Program her şey teyit edildikten SONRA düzeltilecek.'] }],
      },
      {
        title: '5番 · {健康診断|けんこうしんだん}',
        script: [
          L('', '健康診断で{医者|いしゃ}と男の人が話しています。男の人はこれから何を変えますか。', 'Sağlık kontrolünde doktor (kadın) ile bir adam konuşuyor. Adam bundan sonra neyi değiştirecek?'),
          L('女', '{検査結果|けんさけっか}は特に問題はなさそうですね。健康のことで何か気になることはありますか？', 'Tahlil sonuçlarında bir sorun görünmüyor. Sağlıkla ilgili sizi düşündüren bir şey var mı?'),
          L('男', '最近、夜、なかなか{眠|ねむ}れないことが多くて困ってるんです。ストレスは特にないんですけど…。', 'Son zamanlarda geceleri bir türlü uyuyamıyorum. Özel bir stresim de yok ama…'),
          L('女', '寝る{直前|ちょくぜん}まで{携帯|けいたい}を見たり、寝る時間が{不規則|ふきそく}だったりすると眠れなくなることがありますよ。', 'Yatmadan hemen önce telefona bakmak ya da düzensiz yatmak uykusuzluk yapabilir.'),
          L('男', '[[{布団|ふとん}に入る時間はいつも11時頃ですし、携帯は眠る前には見ないようにしています]]。', 'Hep 11 gibi yatıyorum, uyumadan önce telefona bakmamaya da dikkat ediyorum.'),
          L('女', 'そうですか。あとは食事してすぐ寝るのもよくないですよ。', 'Öyle mi. Bir de yer yemez yatmak da iyi değil.'),
          L('男', 'だいたい夜8時には食べ終わりますが…。', 'Genelde akşam 8’de yemeği bitiriyorum…'),
          L('女', '[[3時間{開|あ}いてるなら大丈夫ですね]]。[[夕食の内容はどうですか？もし、フライとか油をたくさん使ったものが多いならそういうのは昼食にして、夕食は軽いものにしてみてください]]。', '3 saat ara varsa sorun yok. Akşam yemeğinin içeriği nasıl? Kızartma gibi bol yağlı şeyler çoksa onları öğlene alın, akşam hafif şeyler yiyin.'),
          L('男', 'はぁ、好物なので確かにそういうものが多いですね。[[でもやってみます]]。', 'Sevdiğim için gerçekten öyle şeyler çok. Ama deneyeceğim.'),
          L('女', '{年齢|ねんれい}に合わせて、生活{習慣|しゅうかん}に気をつけてくださいね。', 'Yaşınıza göre yaşam alışkanlıklarınıza dikkat edin.'),
        ],
        items: [{ no: 5, q: '男の人はこれから何を変えますか。', opts: ['寝る時間', '寝る前に携帯を見る習慣', '夕食を食べる時間', '夕食の内容'], a: 3, why: 'Yatma saati düzenli, telefona bakmıyor, yemek saati uygun (3 saat ara). Değişecek tek şey: akşam yağlı yerine hafif yemek → yemeğin içeriği = 4. (Kâğıttaki şıklar bu scriptle uyuşmuyor; şıklar scriptten kuruldu.)', whyNot: ['Hep 11 gibi yatıyor; düzensiz değil.', 'Zaten uyumadan önce telefona bakmıyor.', '8’de bitiriyor, 3 saat ara var → doktor “大丈夫” dedi.', ''] }],
      },
      {
        title: '6番 · {島|しま}への{団体旅行|だんたいりょこう}',
        script: [
          L('', '{船|ふね}の中で旅行会社の人が団体旅行の客に話しています。団体旅行の客は船を降りてまず何をしますか。', 'Gemide tur şirketi görevlisi grup turu müşterilerine konuşuyor. Müşteriler gemiden inince ilk ne yapacak?'),
          L('女', '{皆|みな}さん、もうすぐ青の島に{到着|とうちゃく}します。ちょうどお昼になりました。[[昼ご飯はカニ料理を食べに行きます]]。今朝、島の{市場|いちば}に{届|とど}いたばかりの{新鮮|しんせん}なカニだそうです。', 'Herkes, birazdan Ao Adası’na varıyoruz. Tam öğle oldu. Öğle yemeğinde yengeç yemeğe gideceğiz. Bu sabah adanın pazarına gelmiş taze yengeçmiş.'),
          L('女', '[[島ではバスで{移動|いどう}しますので船を降りましたら{正面|しょうめん}に{停|と}まっているバスにお乗りください]]。', 'Adada otobüsle dolaşacağız; gemiden inince tam karşıda duran otobüse binin.'),
          L('女', '[[さっきお配りした{黄色|きいろ}い{名札|なふだ}は…はい、皆さん付けていらっしゃいますね]]。お帰りになる時まで付けたままでお願いします。', 'Az önce dağıttığım sarı isim kartları… evet, herkes takmış. Dönüşe kadar takılı kalsın lütfen.'),
        ],
        items: [{ no: 6, q: '団体旅行の客は船を降りてまず何をしますか。', opts: ['昼ご飯を食べる', '市場を見物する', 'バスに乗る', '名札をつける'], a: 2, why: '“船を降りましたら正面に停まっているバスにお乗りください” → ilk iş otobüse binmek = 3.', whyNot: ['Yengeç yemeğine otobüsle gidilecek; yemek sonra.', 'Pazar sadece yengeçlerin geldiği yer olarak anıldı; gezilmeyecek.', '', 'İsim kartlarını zaten takmışlar.'] }],
      },
    ],
  },
  {
    id: 'c2',
    part: '聴解',
    title: '問題2 · ポイント理解',
    how: 'Soru (neden? ne? ne istiyor?) önce sorulur, sonra şıkları OKUMA süresi verilir — mutlaka oku. Konuşmada şıkların çoğu geçer ama bir “でも / 実は / それより / 1番は” ile düzeltilir. Asıl cevap düzeltmeden sonra gelir.',
    groups: [
      {
        title: '1番 · {夫|おっと}が戻ってきた理由',
        script: [
          L('', '朝、家の{玄関|げんかん}で{妻|つま}と夫が話しています。夫はどうして家に戻ってきましたか。', 'Sabah evin girişinde karı koca konuşuyor. Koca neden eve geri döndü?'),
          L('女', 'あれ？どうしたの？忘れ物？書類？', 'Aa? Ne oldu? Bir şey mi unuttun? Belge mi?'),
          L('男', 'いやー、バス停で待ってたんだけど、なぜかバスがなかなか来なくて。[[今日は車で会社に行くよ。車の{鍵|かぎ}、取ってくれる？]]', 'Yok, durakta bekledim ama otobüs bir türlü gelmedi. Bugün arabayla gideceğim. Anahtarı verir misin?'),
          L('女', 'えー。私、今日、車使いたいんだけど…。会社まで送ってってあげるよ。', 'Ama ben bugün arabayı kullanacaktım… Seni şirkete bırakırım.'),
          L('男', '本当？悪いね。走って戻ってきたら、{喉|のど}{渇|かわ}いちゃった。ちょっと水飲んでくるから待ってて。', 'Gerçekten mi? Sağ ol. Koşarak dönünce susadım, su içip geliyorum, bekle.'),
          L('女', 'あ、机の上に{切手|きって}が{貼|は}ってあるハガキがあったけど、出さなくていいの？', 'Ha, masada pulu yapıştırılmış bir kartpostal vardı, göndermeyecek misin?'),
          L('男', 'あぁ、忘れてた。取ってくるよ。', 'Ah, unutmuşum. Alıp geliyorum.'),
        ],
        items: [{ no: 7, q: '夫はどうして家に戻ってきましたか。', opts: ['しょるいをわすれたから', '車で会社に行くことにしたから', 'のどがかわいたから', 'はがきをわすれたから'], a: 1, why: 'Otobüs gelmedi → “今日は車で会社に行くよ。車の鍵、取ってくれる？” Dönme sebebi arabayla gitmeye karar vermesi = 2.', whyNot: ['“書類？” diye soran eş; koca “いやー” diye reddetti.', '', 'Susaması koşarak döndükten SONRA oldu; dönüş sebebi değil.', 'Kartpostalı eşi hatırlattı; onun için dönmedi.'] }],
      },
      {
        title: '2番 · 犬を飼って',
        script: [
          L('', '女の人と男の人が話しています。男の人は犬を{飼|か}って何が最もよかったと言っていますか。', 'Bir kadın ile bir adam konuşuyor. Adam köpek sahiplenmenin en iyi yanının ne olduğunu söylüyor?'),
          L('女', '{木村|きむら}くん、犬を飼い始めたんだって？', 'Kimura, köpek almışsın?'),
          L('男', 'うん、すごくかわいくて…。すっかり家族のアイドルだよ。', 'Evet, çok tatlı… Tamamen ailenin gözdesi oldu.'),
          L('女', '毎日{散歩|さんぽ}に連れて行くの？', 'Her gün yürüyüşe çıkarıyor musun?'),
          L('男', 'うん。朝は僕、夕方は母の{係|かかり}なんだけど、いい運動になってるよ。母は他の犬の飼い主さんたちと{仲良|なかよ}くなったらしくて{知|し}り{合|あ}いが増えたって言ってる。', 'Evet. Sabah ben, akşam annem çıkarıyor; iyi egzersiz oluyor. Annem başka köpek sahipleriyle arkadaş olmuş, tanıdıkları arttı diyor.'),
          L('女', 'そうなんだ。', 'Öyle mi.'),
          L('男', '最初は朝早く起きるのが{辛|つら}かったんだけどね。おかげで寝る時間も早くなって{規則正|きそくただ}しい生活になったよ。[[それに家族で話す機会が多くなったんだ。それが1番だなって思ってる]]。散歩中にこんなことがあったとか、変な{姿勢|しせい}で寝ててかわいかったとか、楽しいよ。', 'İlk başta erken kalkmak zordu. Ama sayesinde erken yatıyorum, düzenli bir hayatım oldu. Bir de ailece konuşma fırsatı arttı. En iyisi bu bence. Yürüyüşte şu oldu, tuhaf pozisyonda uyurken çok tatlıydı falan, çok keyifli.'),
          L('女', 'そっか。今度会いに行きたいな。', 'Anladım. Bir ara görmeye gelmek isterim.'),
          L('男', 'うん、いいよ。', 'Olur.'),
        ],
        items: [{ no: 8, q: '男の人は犬を飼って何が最もよかったと言っていますか。', opts: ['犬のさんぽがいい運動になること', '知り合いがふえたこと', 'きそく正しい生活になったこと', 'かぞくの会話がふえたこと'], a: 3, why: '“家族で話す機会が多くなった。それが1番だ” → ailece konuşmanın artması = 4. Diğerleri de iyi yanlar ama “1番” değil.', whyNot: ['İyi egzersiz olduğunu söyledi ama “en iyisi” demedi.', 'Tanıdıkları artan annesi; ve en iyisi bu değil.', 'Düzenli hayat da bir artı, ama “1番” ondan sonra söylenen.', ''] }],
      },
      {
        title: '3番 · パン屋の取材',
        script: [
          L('', '{雑誌|ざっし}を作る会社で男の人と女の人が話しています。女の人は何のためにもう一度パン屋に行きますか。', 'Bir dergi şirketinde bir adam ile bir kadın konuşuyor. Kadın fırına neden tekrar gidecek?'),
          L('男', '{青木|あおき}さん、おかえり。来月、雑誌で取り上げる{桜町|さくらまち}の人気のパン屋、いろいろ話聞けた？', 'Aoki, hoş geldin. Gelecek ay dergide yer vereceğimiz Sakuramachi’deki popüler fırından bir şeyler öğrenebildin mi?'),
          L('女', 'あ、はい。でも今日の夕方、もう一度行かなくちゃならないんです。', 'Evet. Ama bu akşam tekrar gitmem gerekiyor.'),
          L('男', '何か聞くの忘れた？', 'Sormayı unuttuğun bir şey mi var?'),
          L('女', 'いえ、[[{奥|おく}さんが急な用事ができたそうでいらっしゃらなかったんです。店長さんが雑誌に写真が{載|の}るならできれば2人で{写|うつ}っている写真がいいっておっしゃるので]]。', 'Hayır, eşinin acil bir işi çıkmış, yoktu. Mağaza sahibi, dergide fotoğraf çıkacaksa mümkünse ikisinin birlikte olduğu bir fotoğraf olsun dedi.'),
          L('男', 'あぁ、あの店はご{夫婦|ふうふ}で20年以上一緒に{頑張|がんば}ってきた店だからね。', 'Ha, o dükkânı karı koca 20 yıldan fazla birlikte işletiyorlar zaten.'),
          L('女', 'そうみたいですね。新商品のパンを{試食|ししょく}させてもらったんですが、奥さんが考えたっておっしゃってました。', 'Öyle görünüyor. Yeni ekmeklerinden tattım, eşinin bulduğunu söyledi.'),
          L('男', 'あ、僕も{挨拶|あいさつ}しに夕方、一緒に行くよ。新商品のパンも買いたいし。', 'Ben de akşam selam vermeye seninle gelirim. Yeni ekmeklerden de almak istiyorum.'),
          L('女', 'わかりました。', 'Tamam.'),
        ],
        items: [{ no: 9, q: '女の人は何のためにもう一度パン屋に行きますか。', opts: ['店長に話を聞くため', '店長と奥さんの写真を撮るため', '新商品のパンを試食するため', '新商品のパンを買うため'], a: 1, why: 'Eşi yoktu; sahibi “ikimizin birlikte olduğu fotoğraf” istedi → ikisinin fotoğrafını çekmek = 2. (Kâğıttaki şıklar bu scriptle uyuşmuyor; şıklar scriptten kuruldu.)', whyNot: ['Konuşmalar yapıldı; “sormayı unuttun mu?” sorusuna “いえ” dedi.', '', 'Tadımı zaten bugün yaptı.', 'Ekmek almak isteyen erkek; kadının amacı değil.'] }],
      },
      {
        title: '4番 · 夏休みの読書',
        script: [
          L('', '高校で先生が話しています。先生は生徒に夏休みに何をしてほしいと言っていますか。', 'Lisede öğretmen konuşuyor. Öğretmen öğrencilerden yaz tatilinde ne yapmalarını istiyor?'),
          L('男', '明日から夏休みが始まります。皆さん、クラブ活動や旅行など計画を立てていると思いますが、[[計画に読書を{是非|ぜひ}加えてください。{普段|ふだん}は選ばないような{様々|さまざま}な内容の本にチャレンジしてください]]。', 'Yarından itibaren yaz tatili başlıyor. Kulüp faaliyeti, gezi gibi planlar yapmışsınızdır ama planınıza mutlaka kitap okumayı da ekleyin. Normalde seçmeyeceğiniz türden çeşitli içerikte kitaplara cesaret edin.'),
          L('男', '次の{学期|がっき}から{小論文|しょうろんぶん}などの長い文章を書く機会が増えますが、多くの文章の中で言葉の使い方や考え方を知ることはきっと役に立つはずです。', 'Gelecek dönemden itibaren kompozisyon gibi uzun yazılar yazma fırsatınız artacak; birçok metinde kelime kullanımını ve düşünme biçimlerini tanımak mutlaka işe yarar.'),
        ],
        items: [{ no: 10, q: '先生は生徒に夏休みに何をしてほしいと言っていますか。', opts: ['クラブ活動をがんばること', 'つぎのがっきの計画を立てること', 'いろいろな内容の本を読むこと', 'ながいぶんしょうを書くこと'], a: 2, why: '“様々な内容の本にチャレンジしてください” → çeşitli kitaplar okumak = 3.', whyNot: ['Kulüp faaliyeti öğrencilerin zaten yaptığı plan olarak anıldı.', 'Gelecek dönem için plan yapma istenmiyor.', '', 'Uzun yazı gelecek dönemde artacak; tatilde istenen okumak.'] }],
      },
      {
        title: '5番 · 会社説明会',
        script: [
          L('', '大学で女の学生と男の学生が話しています。男の学生は会社{説明会|せつめいかい}に参加してよかったことは何だと言っていますか。', 'Üniversitede kız ve erkek öğrenci konuşuyor. Erkek öğrenci şirket tanıtım toplantısına katılmanın iyi yanının ne olduğunu söylüyor?'),
          L('女', '昨日、会社説明会に行ってきたんでしょう？どうだった？私も今度行くんだけど…。', 'Dün şirket tanıtım toplantısına gittin, değil mi? Nasıldı? Ben de yakında gideceğim…'),
          L('男', '20ぐらいの会社が参加してて、学生もたくさん来てたよ。広い会場で会社ごとに場所が分かれてて{興味|きょうみ}のある会社のところに説明を聞きに行くんだ。', '20 kadar şirket katılmıştı, çok öğrenci de vardı. Büyük salonda her şirketin ayrı yeri var, ilgilendiğin şirketin yerine gidip anlatımı dinliyorsun.'),
          L('女', 'そうなんだ。働きたい会社、見つかった？', 'Öyle mi. Çalışmak istediğin şirketi buldun mu?'),
          L('男', '[[いやぁ、まだなんだけど]]、僕の場合、[[自分がどんな仕事がしたいのかイメージがはっきりしてなかったから、それが見えてきたのがよかったよ]]。{複数|ふくすう}の会社の話を{具体的|ぐたいてき}に聞けたから。', 'Yok, henüz değil. Ama ben ne iş yapmak istediğimi net bilmiyordum; bunun belirginleşmesi iyi oldu. Birkaç şirketi somut olarak dinleyebildim çünkü.'),
          L('女', 'そっか。会社説明会って具体的な{就職先|しゅうしょくさき}を選ぶって感じじゃないんだね。', 'Anladım. Yani tanıtım toplantısı somut olarak iş yeri seçmek gibi değil.'),
          L('男', 'うーん、でも[[一緒に行った友達は]]説明会の後に第一希望の会社の人と話せたって言ってたし、人によって違うんじゃない？', 'Hmm, ama birlikte gittiğim arkadaşım toplantıdan sonra ilk tercihi şirketin çalışanıyla konuşabildiğini söyledi; kişiye göre değişir bence.'),
          L('女', 'そっか。参加するといろんな情報が集められるし、役に立ちそうだね。', 'Anladım. Katılınca çok bilgi toplanıyor, işe yarayacak gibi.'),
        ],
        items: [{ no: 11, q: '男の学生は会社説明会に参加してよかったことは何だと言っていますか。', opts: ['はたらきたい会社が見つかったこと', '自分がしたい仕事が分かってきたこと', 'きぼうする会社の人と話せたこと', '友人とじょうほうをこうかんできたこと'], a: 1, why: '“自分がどんな仕事がしたいのか…それが見えてきたのがよかった” → ne iş istediğinin belirginleşmesi = 2.', whyNot: ['“まだなんだけど” — henüz bulmadı.', '', 'Tercih ettiği şirketin çalışanıyla konuşan, birlikte gittiği arkadaşı.', 'Arkadaşla bilgi alışverişinden söz edilmiyor.'] }],
      },
      {
        title: '6番 · ダンボールのテーブル',
        script: [
          L('', 'テレビで女の人があるテーブルを{紹介|しょうかい}しています。女の人はこのテーブルがお{年寄|としよ}りに人気がある理由は何だと言っていますか。', 'Televizyonda bir kadın bir masayı tanıtıyor. Kadın bu masanın yaşlılar arasında popüler olmasının sebebini ne olarak söylüyor?'),
          L('女', '今日は今人気のちょっと変わったテーブルをご紹介します。こちらダンボールで作った自分で{組|く}み{立|た}てるタイプのテーブルなんです。', 'Bugün şu an popüler olan biraz farklı bir masa tanıtıyoruz. Bu, kartondan yapılmış, kendiniz kurduğunuz türde bir masa.'),
          L('女', 'ダンボールは紙ですが、{丈夫|じょうぶ}なので{家具|かぐ}の{材料|ざいりょう}にもいいそうです。子供がぶつかっても{怪我|けが}をする心配は少ないです。', 'Karton kâğıttır ama sağlam olduğu için mobilya malzemesi olarak da iyiymiş. Çocuk çarpsa da yaralanma kaygısı az.'),
          L('女', '[[そしてこのテーブル、実はお年寄りに人気があるんです。2キロしかありませんから自分で{簡単|かんたん}に動かせるのがいいそうです]]。', 'Ve bu masa aslında yaşlılar arasında popüler. Sadece 2 kilo olduğu için kendileri kolayca taşıyabilmeleri hoşlarına gidiyormuş.'),
          L('女', 'また{値段|ねだん}がそれほど高くないことから買っていく学生さんが多いようです。', 'Ayrıca fiyatı pek yüksek olmadığı için alan öğrenci de çokmuş.'),
        ],
        items: [{ no: 12, q: '女の人はこのテーブルがお年寄りに人気がある理由は何だと言っていますか。', opts: ['丈夫でけがをしにくいこと', '自分で組み立てられること', '軽くて自分で簡単に動かせること', '値段がそれほど高くないこと'], a: 2, why: '“お年寄りに人気…2キロしかありませんから自分で簡単に動かせるのがいい” → hafif, kendileri taşıyabiliyor = 3. (Kâğıttaki şıklar bu scriptle uyuşmuyor; şıklar scriptten kuruldu.)', whyNot: ['Sağlamlık ve güvenlik genel özellik; çocuklar için söylendi.', 'Kendin kurma masanın türü; yaşlıların sevme sebebi olarak söylenmedi.', '', 'Ucuzluk öğrencilerin alma sebebi.'] }],
      },
    ],
  },
  {
    id: 'c3',
    part: '聴解',
    title: '問題3 · 概要理解',
    how: 'Kâğıtta hiçbir şey yazmaz; soru ve şıklar konuşmadan SONRA sesle okunur. Ayrıntıya takılma, “konuşmanın ana fikri ne?” diye dinle. Not al: konu + konuşanın vardığı sonuç. Ayrıntıdan bahseden şıklar (tek bir örnek) genelde tuzaktır.',
    groups: [
      {
        title: '1番',
        script: [
          L('', '日本語学校で女の{留学生|りゅうがくせい}と男の留学生が話しています。', 'Japonca okulunda bir kız ve bir erkek yabancı öğrenci konuşuyor.'),
          L('女', '来月で{佐藤|さとう}先生、学校を{辞|や}めちゃうんだよね。', 'Sato hoca gelecek ay okuldan ayrılıyor, değil mi?'),
          L('男', '{寂|さび}しくなるね。', 'Özleyeceğiz.'),
          L('女', 'うん。[[ねぇ、クラスのみんなで先生に何か{記念|きねん}になるものをあげたいね]]。', 'Evet. Baksana, sınıfça hocaya hatıra olacak bir şey verelim.'),
          L('男', 'あ、いいね。何か身に付けるものとか？', 'İyi fikir. Takılacak/giyilecek bir şey mi?'),
          L('女', '先生おしゃれだし、そういうの選ぶの難しくない？それより私たちで何か作ろうよ。あ、メッセージカードは？クラスのみんなにも書いてもらおうよ。', 'Hoca çok şık, öyle şey seçmek zor olmaz mı? Onun yerine kendimiz bir şey yapalım. Mesaj kartı nasıl? Sınıftaki herkes yazsın.'),
          L('男', 'じゃ、スポーツ大会の時に{撮|と}ったクラスの{集合写真|しゅうごうしゃしん}を真ん中に{貼|は}って、{周|まわ}りにメッセージを書いてもらう？', 'O zaman spor şenliğinde çektiğimiz sınıf fotoğrafını ortaya yapıştırıp çevresine mesaj mı yazdıralım?'),
          L('女', 'いいね。喜んでもらえるといいな。明日、休み時間にクラスのみんなに話してみよう。', 'Harika. Umarım sever. Yarın teneffüste sınıfa söyleyelim.'),
          L('', '2人は何について話していますか。', 'İkisi ne hakkında konuşuyor?'),
        ],
        items: [{ no: 13, q: '2人は何について話していますか。', opts: ['先生が学校を辞める理由', '先生に{贈|おく}る物', '先生からのメッセージ', '先生との思い出'], a: 1, why: 'Baştan sona: hocaya ne hediye verelim (takı mı, mesaj kartı mı) → hocaya verilecek hediye = 2.', whyNot: ['Ayrılacağı söylendi ama sebebi konuşulmadı.', '', 'Mesajları öğrenciler yazacak; hocadan gelen mesaj değil.', 'Fotoğraf bir anı ama konu hediyenin ne olacağı.'] }],
      },
      {
        title: '2番',
        script: [
          L('', 'ラジオでアナウンサーが女の人にインタビューしています。', 'Radyoda spiker bir kadınla röportaj yapıyor.'),
          L('男', '{高橋|たかはし}さんのグループは20年前から{緑山|みどりやま}に関わっていらっしゃるそうですね。', 'Takahashi, grubunuz 20 yıldır Midori Dağı ile ilgileniyormuş.'),
          L('女', 'はい。[[私たちは緑山の自然を{未来|みらい}に残したいと考えています]]。緑山の木は、ほとんどは自然のものなんですが、{商業目的|しょうぎょうもくてき}で木が切られて、その後、新しく{植|う}えられたところもあるんです。', 'Evet. Midori Dağı’nın doğasını geleceğe bırakmak istiyoruz. Dağdaki ağaçların çoğu doğal ama ticari amaçla kesilip sonra yeniden dikilen yerler de var.'),
          L('男', 'そうなんですか。', 'Öyle mi?'),
          L('女', '人の手で植えられた木は{世話|せわ}をしないと{細|ほそ}く、弱くなります。{根|ね}も強くないので大雨や強い風で{倒|たお}れたり、流されたりしてしまうこともあって、山全体にも{影響|えいきょう}が出てきます。[[そうならないように細い{枝|えだ}を落としたり、周りの草を取ったりして1本1本世話をし、木を育てています]]。', 'İnsan eliyle dikilen ağaçlara bakılmazsa ince ve zayıf olur. Kökleri de güçlü olmadığından yağmurda, rüzgârda devrilip sürüklenebilir; bu bütün dağı etkiler. Öyle olmasın diye ince dalları budayıp çevredeki otları temizleyerek tek tek bakıyor, ağaçları büyütüyoruz.'),
          L('', '女の人は何について話していますか。', 'Kadın ne hakkında konuşuyor?'),
        ],
        items: [{ no: 14, q: '女の人は何について話していますか。', opts: ['緑山の自然を守る活動', '緑山の木が減っている原因', '自然に育った木の特徴', '山に木を植える方法'], a: 0, why: 'Amaç: doğayı geleceğe bırakmak; yaptıkları: dikili ağaçlara tek tek bakmak → doğayı koruma faaliyeti = 1.', whyNot: ['', 'Ağaç azalması konu değil; dikilen ağaçların zayıflığı ve bakımı anlatılıyor.', 'Anlatılan doğal değil, insan eliyle dikilmiş ağaçların özelliği.', 'Dikim yöntemi değil, dikilmiş ağaçların bakımı anlatılıyor.'] }],
      },
      {
        title: '3番',
        script: [
          L('', 'ラジオで男の人が話しています。', 'Radyoda bir adam konuşuyor.'),
          L('男', '僕、わさびが好きでお{寿司|すし}や{刺身|さしみ}にたくさん付けて食べるのが好きなんですよ。わさびって食べると{鼻|はな}が痛くなったり、{涙|なみだ}が出たりして{苦手|にがて}な人もいるかもしれませんけど、[[{生魚|なまざかな}の{匂|にお}いを消してくれたり、食べ物が悪くなるのを{防|ふせ}いでくれたりするんですよね]]。', 'Ben vasabiyi severim, suşi ve sashimiye bolca koyarak yerim. Vasabi yiyince burun yanar, göz yaşarır; sevmeyen olabilir ama çiğ balığın kokusunu giderir, yiyeceğin bozulmasını önler.'),
          L('男', '最近、雑誌で読んだんですが、[[わさびを食べると{食欲|しょくよく}が出たり、{風邪|かぜ}を引きにくくなったりするなど健康にもいいらしい]]ということが研究によってわかってきたそうです。', 'Geçenlerde bir dergide okudum; araştırmalara göre vasabi iştah açıyor, soğuk algınlığını zorlaştırıyor, yani sağlığa da iyiymiş.'),
          L('', '男の人は何について話していますか。', 'Adam ne hakkında konuşuyor?'),
        ],
        items: [{ no: 15, q: '男の人は何について話していますか。', opts: ['わさびを好きになったわけ', 'わさびの{効果|こうか}', 'わさびが苦手な人が多い理由', 'わさびのおいしさの研究'], a: 1, why: 'Koku giderir, bozulmayı önler, iştah açar, soğuk algınlığına iyi → vasabinin etkileri = 2.', whyNot: ['Sevdiğini söylüyor ama neden sevmeye başladığını anlatmıyor.', '', 'Sevmeyenler tek cümlede geçiyor; “çok” olduğu söylenmiyor.', 'Araştırma lezzet hakkında değil, sağlığa etkisi hakkında.'] }],
      },
    ],
  },
  {
    id: 'c4',
    part: '聴解',
    title: '問題4 · 発話表現',
    how: 'Resimdeki kişi ne söyler? Durum + 3 seçenek sesle gelir. Kim kime konuşuyor (iş arkadaşı, yabancı, kıdemli) ve ne istiyor (ikram, uyarı, rica)? Kalıp ifadeleri bil: 召し上がりませんか, 〜なんですけど…, お借りできますか.',
    groups: [
      {
        script: [
          L('1番', 'おいしいお{菓子|かし}を買って来ました。会社の人にあげます。何と言いますか。1 お味はいかがですか？ 2 では、いただきますね。 3 1つ{召|め}し{上|あ}がりませんか？', 'Lezzetli tatlı aldın, iş arkadaşlarına ikram edeceksin. Ne dersin?'),
          L('2番', '{映画館|えいがかん}で自分の{席|せき}に他の人が{座|すわ}っています。何と言いますか。1 あの、隣{空|あ}いてますか？ 2 あの、ここ私の席なんですけど… 3 あの、どうぞ座ってください', 'Sinemada senin koltuğuna başkası oturmuş. Ne dersin?'),
          L('3番', '友達のネクタイにカレーがつきそうです。教えたいです。何と言いますか。1 あ、つけなくちゃ 2 あ、ついちゃうよ 3 あ、ついたら教えて', 'Arkadaşının kravatına köri bulaşmak üzere. Uyarmak istiyorsun. Ne dersin?'),
          L('4番', 'はさみが使いたいですが、持っていません。{先輩|せんぱい}に何と言いますか。1 あの、はさみをちょっとお借りできますか？ 2 はさみ、お返ししましょうか？ 3 すみません、はさみを使っていただきたいんですが…', 'Makas kullanmak istiyorsun ama yok. Kıdemlinize ne dersin?'),
        ],
        items: [
          { no: 16, q: '会社の人にお菓子をあげる。', opts: ['お味はいかがですか？', 'では、いただきますね。', '1つ召し上がりませんか？'], a: 2, why: 'İkram: 召し上がる (食べる’nın saygı biçimi) + 〜ませんか = bir tane almaz mısınız?', whyNot: ['“Tadı nasıl?” yedikten sonra sorulur; ikram cümlesi değil.', 'いただきます alan kişinin sözü; ikram eden değil.', ''] },
          { no: 17, q: '自分の席に他の人が座っている。', opts: ['あの、隣空いてますか？', 'あの、ここ私の席なんですけど…', 'あの、どうぞ座ってください'], a: 1, why: 'Kibar itiraz: “burası benim yerim ama…” — 〜んですけど… cümleyi yumuşatıp karşıdan kalkmasını ima eder.', whyNot: ['“Yanınız boş mu?” boş koltuk ararken sorulur.', '', '“Buyurun oturun” — tam tersi, yerini veriyorsun.'] },
          { no: 18, q: '友達のネクタイにカレーがつきそうだ。', opts: ['あ、つけなくちゃ', 'あ、ついちゃうよ', 'あ、ついたら教えて'], a: 1, why: 'Uyarı: つく (bulaşmak, geçişsiz) + 〜ちゃう (istenmeden olacak) + よ → “bulaşacak!”', whyNot: ['〜なくちゃ = yapmalıyım; “sürmem lazım” anlamına gelir.', '', '“Bulaşınca bana söyle” — uyaran sensin, tersi olur.'] },
          { no: 19, q: '先輩にはさみを借りたい。', opts: ['あの、はさみをちょっとお借りできますか？', 'はさみ、お返ししましょうか？', 'すみません、はさみを使っていただきたいんですが…'], a: 0, why: 'お借りできますか = (sizden) ödünç alabilir miyim? 借りる’nın alçakgönüllü (謙譲) biçimi.', whyNot: ['', '“Makası iade edeyim mi?” — zaten almışsın gibi.', '“Makası sizin kullanmanızı istiyorum” — eylemi karşıya yükler.'] },
        ],
      },
    ],
  },
  {
    id: 'c5',
    part: '聴解',
    title: '問題5 · 即時応答',
    how: 'Kısa bir cümle ve hemen 3 cevap. Hız önemli: cümle soru mu, rica mı, haber mi, öneri mi? Japonca tuzak: cümledeki kelimeyi tekrar eden cevap çoğu zaman yanlıştır (休んだら？ → 休むの？ ✗).',
    groups: [
      {
        script: [
          L('1番', '{足|あし}、痛そうだね。午後のテニスの練習、休んだら？', 'Ayağın ağrıyor gibi. Öğleden sonraki tenis antrenmanına gitmesene?'),
          L('2番', '町の{花火大会|はなびたいかい}、今年はやらないことになったそうだよ。', 'Kasabanın havai fişek gösterisi bu yıl yapılmayacakmış.'),
          L('3番', '{吉田|よしだ}さん。今回の旅行、楽しかったよ。吉田さんが{案内|あんない}してくれたおかげだよ。', 'Yoshida, bu gezi çok güzeldi. Senin rehberliğin sayesinde.'),
          L('4番', '来週の{食事会|しょくじかい}、参加できるかまだわからなくて、いつまでにお{返事|へんじ}すればいいですか？', 'Gelecek haftaki yemeğe katılıp katılamayacağımı henüz bilmiyorum, ne zamana kadar cevap vermeliyim?'),
          L('5番', '{曇|くも}ってきたね。雨が{降|ふ}らないうちに帰ろうか。', 'Hava bulutlandı. Yağmur yağmadan dönelim mi?'),
          L('6番', '{森|もり}さん。悪いけど、ドアの近くにあるダンボール{箱|ばこ}、{倉庫|そうこ}に運んどいてくれる？', 'Mori, kusura bakma ama kapının yanındaki karton kutuyu depoya taşıyıverir misin?'),
          L('7番', 'あの、こちらのお店、店の中の写真を{撮|と}っても{構|かま}いませんか？すごく{素敵|すてき}なので。', 'Pardon, dükkânın içinin fotoğrafını çekebilir miyim? Çok güzel de.'),
          L('8番', '今、{課長|かちょう}から電話があったんですが、{訪問先|ほうもんさき}から会社に戻らずに{帰宅|きたく}されるそうです。', 'Az önce müdür aradı; ziyaret ettiği yerden şirkete dönmeden eve gidecekmiş.'),
          L('9番', '{工事|こうじ}、遅れてるんだって？課長に{報告|ほうこく}したほうがいいんじゃない？', 'İnşaat gecikiyormuş? Müdüre bildirsen iyi olmaz mı?'),
        ],
        items: [
          { no: 20, q: '足、痛そうだね。午後のテニスの練習、休んだら？', opts: ['そうする。今日は帰るね', '今日は練習、ないんだね', 'テニス、今日は休むの？'], a: 0, why: '〜たら？ = öneri (yapsana). Öneriyi kabul: そうする。今日は帰るね.', whyNot: ['', 'Antrenman var; “yok” diye anlamak yanlış.', 'Öneriyi soruya çeviriyor; kelime tekrarı tuzağı.'] },
          { no: 21, q: '町の花火大会、今年はやらないことになったそうだよ。', opts: ['やらないかもしれないんだね', 'え？なんで？楽しみにしてたのに…', 'じゃ、見に行かなきゃね'], a: 1, why: 'Kötü haber → şaşkınlık ve hayal kırıklığı: neden? dört gözle bekliyordum…', whyNot: ['〜ことになった = kesinleşti; “belki” değil.', '', 'Gösteri yapılmayacak; “gitmeliyiz” çelişir.'] },
          { no: 22, q: '今回の旅行、楽しかったよ。吉田さんが案内してくれたおかげだよ。', opts: ['喜んでもらえてよかった', '一緒に行けなくてごめんね', '案内してくれてありがとう'], a: 0, why: 'Teşekküre rehberlik eden kişinin cevabı: memnun kalmana sevindim.', whyNot: ['', 'Yoshida geziye katıldı (rehberlik etti); “gelemedim” yanlış.', 'Teşekkür edilen Yoshida; aynı teşekkürü geri söylemek tuhaf (kelime tekrarı).'] },
          { no: 23, q: '来週の食事会、参加できるかまだわからなくて、いつまでにお返事すればいいですか？', opts: ['今週中なら大丈夫ですよ', '参加できそうでよかったです', 'はい。返事お待ちしていますね'], a: 0, why: '“Ne zamana kadar?” sorusu → süre bildirir: bu hafta içinde olur.', whyNot: ['', 'Katılıp katılamayacağı belli değil; “katılabilecek olman güzel” yanlış.', 'Soruya (ne zamana kadar) cevap vermiyor.'] },
          { no: 24, q: '曇ってきたね。雨が降らないうちに帰ろうか。', opts: ['え？もう降ってきた？', '雨が止んでから帰るの？', '降る前に帰ったほうがいいね'], a: 2, why: '〜ないうちに = ~ olmadan önce. Onay: yağmadan dönelim, iyi olur.', whyNot: ['Henüz yağmıyor, sadece bulutlandı.', '“Yağmur dinince mi?” — tersini anlamış.', ''] },
          { no: 25, q: 'ドアの近くにあるダンボール箱、倉庫に運んどいてくれる？', opts: ['倉庫にあるんですね。取ってきます', 'ありがとうございます。お願いします', 'あとでもいいですか？'], a: 2, why: 'Rica (〜といてくれる？) → cevap: sonra olur mu? (kabul ama erteleme).', whyNot: ['Kutu kapının yanında; depodan getirmek değil, depoya götürmek isteniyor.', 'Rica edilen kişi teşekkür edip “lütfen” demez; bu rica edenin sözü.', ''] },
          { no: 26, q: '店の中の写真を撮っても構いませんか？すごく素敵なので。', opts: ['あ、写真はご遠慮ください', '素敵な写真、ありがとうございます', '写真は撮ってないんですよ'], a: 0, why: 'İzin isteğine dükkânın kibar reddi: ご遠慮ください = lütfen yapmayın.', whyNot: ['', 'Henüz fotoğraf çekilmedi; teşekkür yersiz.', '“Fotoğraf çekmiyoruz” izin sorusuna cevap değil.'] },
          { no: 27, q: '課長から電話があったんですが、訪問先から会社に戻らずに帰宅されるそうです。', opts: ['一度会社に戻って来られるんですね', 'あ、そのまま家に帰られるんですね', 'え？家に寄って来られるんですか？'], a: 1, why: '戻らずに帰宅 = şirkete dönmeden doğrudan eve → そのまま家に帰られる (帰られる saygı biçimi).', whyNot: ['Tam tersi: şirkete dönmeyecek.', '', 'Eve uğrayıp gelmeyecek; doğrudan eve gidiyor.'] },
          { no: 28, q: '工事、遅れてるんだって？課長に報告したほうがいいんじゃない？', opts: ['遅れてるって課長が言ってたんですか？', 'じゃ、報告はしないことにします', 'そうですね。伝えておきます'], a: 2, why: '〜たほうがいいんじゃない？ = öneri. Kabul: haklısın, bildiririm.', whyNot: ['Haberi müdürün söylediğini sanıyor; konu bilgi kaynağı değil.', 'Öneriyi tersine çeviriyor.', ''] },
        ],
      },
    ],
  },
]
