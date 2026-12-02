import type { ExamSection, ScriptLine } from '@/pages/past-n3/types'

/** JLPT N3, Temmuz 2021 — 聴解. Scripts from the published transcript; no start times (not measured). */
const L = (who: string, jp: string, tr: string): ScriptLine => ({ who, jp, tr })

export const CHOUKAI: ExamSection[] = [
  {
    id: 'c1',
    part: '聴解',
    title: '問題1 · 課題理解',
    how: 'Soru önce gelir: KİM, ne yapacak? İşlerin hangisi zaten yapıldı, hangisi başkasına verildi, hangisi değişti? Son kararı (“そうしてみる”, “わかりました”) yakala.',
    groups: [
      {
        title: '1番 · ドアの開け方',
        script: [
          L('', '会社で男の人と女の人が話しています。女の人はどうやってドアを開けますか。', 'Şirkette bir adam ve bir kadın konuşuyor. Kadın kapıyı nasıl açacak?'),
          L('男', '{佐藤|さとう}さん、今日からお仕事をお願いすることになりました。よろしくお願いします。', 'Satō, bugünden itibaren bizimle çalışacaksınız. Memnun oldum.'),
          L('女', 'よろしくお願いします。', 'Ben de memnun oldum.'),
          L('男', 'まず、部屋の入り方を説明します。部屋の出入り口には安全のために鍵がかけてあり、関係者以外は入れないようになってます。', 'Önce odaya nasıl girileceğini anlatayım. Güvenlik için kapı kilitli; ilgisi olmayanlar giremez.'),
          L('女', 'はい。', 'Evet.'),
          L('男', '私たち社員は{暗証番号|あんしょうばんごう}を押すか人さし指で機械に触れてドアを開くんですが、[[佐藤さんはアルバイトですので、こちらのカードをお使いください]]。このカードを機械に入れるとピンと音が鳴ってドアが開きますので。', 'Biz çalışanlar şifre girerek ya da işaret parmağımızla cihaza dokunarak açıyoruz; ama siz yarı zamanlı olduğunuz için bu kartı kullanın. Kartı cihaza sokunca “bip” sesi gelir, kapı açılır.'),
          L('女', 'はい。', 'Tamam.'),
        ],
        items: [{ no: 1, q: '女の人はどうやってドアを開けますか。', opts: ['社員に開けてもらう', 'あんしょうばんごうを押す', '人さし指できかいにふれる', 'カードをきかいに入れる'], a: 3, why: 'Şifre ve parmak izi sadece kadrolu çalışanlar (社員) için; Satō yarı zamanlı (アルバイト) → kartı cihaza sokacak.', whyNot: ['Başka bir çalışana açtırmaktan söz edilmiyor; kendi kartı var.', 'Şifre çalışanlara özel; Satō yarı zamanlı.', 'Parmakla dokunmak da çalışanlara özel.', ''] }],
      },
      {
        title: '2番 · 焼きそばの材料',
        script: [
          L('', '女の子とお父さんが台所で話しています。女の子は何を買いますか。', 'Bir kız ve babası mutfakta konuşuyor. Kız ne alacak?'),
          L('女', '今日のお昼、焼きそば？やった！', 'Bugün öğlen yakisoba mı? Yaşasın!'),
          L('男', 'うん。材料は全部あるかなと。{豚肉|ぶたにく}、そば、{人参|にんじん}、あっ、キャベツがない。', 'Evet. Malzemeler tam mı bakayım: domuz eti, erişte, havuç… ah, lahana yok.'),
          L('女', '買ってこようか。[[これからノートを買いに行くところだから]]。', 'Ben alayım mı? Zaten defter almaya çıkıyordum.'),
          L('男', 'じゃ、頼もうかな。ああ、ちょっとまって、[[ここに{白菜|はくさい}があるから、キャベツは買わなくてもいいよ]]。そうだ。買い物に行くんだったら、ついでに、[[たまごを頼んでもいいかな]]。', 'O zaman rica edeyim. Ah, bekle, burada Çin lahanası var, lahana almana gerek yok. Hah, alışverişe gidiyorsan yumurta da alır mısın?'),
          L('女', 'うん、わかった。', 'Tamam.'),
        ],
        items: [{ no: 2, q: '女の子は何を買いますか。', opts: ['キャベツとぶた肉', 'キャベツとたまご', 'ノートと白菜', 'ノートとたまご'], a: 3, why: 'Kendi işi: defter (ノートを買いに行く). Lahana yerine evdeki Çin lahanası kullanılacak (買わなくてもいい). Babanın son ricası: yumurta → defter + yumurta.', whyNot: ['Lahana gerekmedi; domuz eti zaten var.', 'Lahana alınmayacak (evde 白菜 var).', 'Çin lahanası evde zaten var; alınmayacak.', ''] }],
      },
      {
        title: '3番 · 本だなの手伝い',
        script: [
          L('', '女の学生と男の学生が話しています。男の学生は何を手伝いますか。', 'Bir kız öğrenci ve bir erkek öğrenci konuşuyor. Erkek öğrenci neye yardım edecek?'),
          L('女', '今度の日曜日新しい本棚を買いに行こうと思ってて、ちょっと手伝ってほしいんだけど。', 'Bu pazar yeni bir kitaplık almaya gideceğim, biraz yardım eder misin?'),
          L('男', 'うん、いいよ。', 'Olur.'),
          L('女', '悪いんだけど、[[本棚を車に乗せて、うちまで送ってもらえない？]]もう買うものは決まってるから、店であれこれ選ぶ必要はないんだけど。', 'Kusura bakma ama kitaplığı arabana koyup eve kadar götürebilir misin? Ne alacağım belli, mağazada seçmeye gerek yok.'),
          L('男', 'でも、本棚は車に乗る？', 'Ama kitaplık arabaya sığar mı?'),
          L('女', '自分で組み立てるタイプだから、乗ると思うんだ。', 'Kendin kurduğun türden, sığar bence.'),
          L('男', 'それならいいよ。組み立てるのも手伝おうか。', 'O zaman tamam. Kurmaya da yardım edeyim mi?'),
          L('女', 'ありがとう、[[それは大丈夫]]。そんなに難しくないみたいだから。組み立てたあとペンキを塗ったりして、自分だけの本棚を作りたいんだ。', 'Teşekkürler, ona gerek yok. Pek zor değilmiş. Kurduktan sonra boyayıp kendime özel bir kitaplık yapmak istiyorum.'),
          L('男', 'そうか。', 'Anladım.'),
          L('女', 'じゃ、日曜日、よろしくね。', 'O zaman pazar günü görüşürüz.'),
        ],
        items: [{ no: 3, q: '男の学生は何を手伝いますか。', opts: ['本だなを運ぶ', '本だなをえらぶ', '本だなをくみたてる', '本だなにペンキをぬる'], a: 0, why: 'Kızın ricası: kitaplığı arabaya koyup eve götürmek = taşımak (運ぶ). Seçmek gerekmiyor, kurmayı ve boyamayı kendisi yapacak.', whyNot: ['', 'Ne alacağı belli; mağazada seçmeye gerek yok.', 'Adam kurmayı teklif etti ama kız “gerek yok” dedi.', 'Boyamayı kız kendi yapmak istiyor.'] }],
      },
      {
        title: '4番 · 健康診断',
        script: [
          L('', '学校の健康診断で看護師が話しています。健康診断を受ける人はこのあと、まず何をしますか。', 'Okuldaki sağlık taramasında hemşire konuşuyor. Taramaya girenler bundan sonra ilk ne yapacak?'),
          L('女', 'このグループの人は集まりましたね。みなさん、健康調査のアンケートを書いて持ってきましたか。はい、では身長と体重を測ります。[[その前に{靴下|くつした}は脱いでおいてください]]。次に{血圧|けつあつ}を測って内科の{診察|しんさつ}に進みますが、そこで医師に健康調査のアンケートを出してください。アンケートはそれまで自分で持っていてください。', 'Bu grup toplandı. Herkes sağlık anketini doldurup getirdi mi? Peki, şimdi boy ve kilo ölçeceğiz. Ondan önce çoraplarınızı çıkarın. Sonra tansiyon ölçülüp dahiliye muayenesine geçilecek; anketi orada doktora verin. O zamana kadar anket sizde kalsın.'),
        ],
        items: [{ no: 4, q: '健康診断を受ける人はこのあと、まず何をしますか。（絵：1 身長・体重を測る　2 靴下を脱ぐ　3 血圧を測る　4 医師にアンケートを出す）', opts: ['身長と体重を測る', '靴下を脱ぐ', '血圧を測る', '医師にアンケートを出す'], a: 1, why: 'Sıra: çorabı çıkar (その前に) → boy/kilo → tansiyon → doktora anket. “その前に” boy-kiloyu ikinci sıraya iter; ilk iş çorabı çıkarmak.', whyNot: ['Boy-kilo ölçümünden “önce” çorap çıkarılacak; bu ikinci adım.', '', 'Tansiyon üçüncü adım.', 'Anket en sonda doktora verilecek.'] }],
      },
      {
        title: '5番 · 部長の頼み',
        script: [
          L('', '会社で女の部長と男の人が話しています。男の人はこのあと、まず何をしますか。', 'Şirkette kadın müdür ve bir adam konuşuyor. Adam bundan sonra ilk ne yapacak?'),
          L('女', 'おはよう。今忙しい？ちょっと手伝ってほしいことがあるんだけど。', 'Günaydın. Şu an meşgul müsün? Yardım etmeni istediğim bir şey var.'),
          L('男', 'はい、部長。', 'Buyrun müdürüm.'),
          L('女', '急で悪いけど、[[午後の会議のこの資料、三ページ目の表をグラフに変えてくれない？]]資料は{本田|ほんだ}さんに作ってもらってたんだけど、今お客さんから電話があって、本田さん、お客さんのところに行かなくちゃ行けなくなったんだって。', 'Aceleye getirdim ama öğleden sonraki toplantının bu belgesinde üçüncü sayfadaki tabloyu grafiğe çevirir misin? Belgeyi Honda hazırlıyordu ama müşteriden telefon geldi, müşteriye gitmesi gerekti.'),
          L('男', 'あのう、部長、実は{森|もり}課長に出張の報告を午前中に出すように言われているんですが。', 'Şey müdürüm, aslında Mori şef iş seyahati raporunu öğleden önce vermemi istemişti.'),
          L('女', 'そう？じゃ、森課長にはわたしから事情を説明しておくから、[[こっちのほうを先にいい？]]', 'Öyle mi? O zaman Mori şefe durumu ben açıklarım; önce bunu yapar mısın?'),
          L('男', '分かりました。', 'Anlaşıldı.'),
          L('女', 'ありがとう。', 'Teşekkürler.'),
        ],
        items: [{ no: 5, q: '男の人はこのあと、まず何をしますか。', opts: ['資料を作りなおす', 'お客さんのところに行く', '出張のほうこくをだす', 'もり課長にれんらくする'], a: 0, why: 'Müdür “önce bunu yap” (こっちのほうを先に) diyor: belgedeki tabloyu grafiğe çevirmek = belgeyi yeniden düzenlemek. Rapor sonra.', whyNot: ['', 'Müşteriye giden Honda; adam değil.', 'Rapor ertelendi; önce belge.', 'Mori şefe müdür kendisi açıklayacak.'] }],
      },
      {
        title: '6番 · 卒業証明の書類',
        script: [
          L('', '電話で男の人と大学の係の人が話しています。男の人は大学卒業証明の書類をもらうために、このあと、何を送りますか。', 'Telefonda bir adam ve üniversite görevlisi konuşuyor. Adam mezuniyet belgesini almak için bundan sonra ne gönderecek?'),
          L('男', 'はい、もしもし、{木村|きむら}です。', 'Alo, Kimura.'),
          L('女', 'さくら大学学生課のはやしと申します。先日、{卒業証明|そつぎょうしょうめい}の書類のお申し込みを郵送でいただきましたが、その申し込み書類について、ご連絡いたしました。', 'Sakura Üniversitesi Öğrenci İşleri’nden Hayashi. Geçen gün mezuniyet belgesi başvurunuzu postayla aldık; onunla ilgili arıyorum.'),
          L('男', 'はい。', 'Evet.'),
          L('女', 'あのう、実は足りないものがありまして。', 'Şey, aslında eksik bir şey var.'),
          L('男', '申し込み料の200円分の{切手|きって}と{返信|へんしん}用の切手も送りましたけど。', 'Başvuru ücreti 200 yenlik pulu ve cevap pulunu da göndermiştim.'),
          L('女', '[[いいえ、料金は大丈夫です]]。最近、やり方がかわりまして、以前はこちらで返信用の{封筒|ふうとう}を用意してたんですが、[[現在はそちらでご自宅の住所を書いた封筒をその他の書類と一緒に送っていただくことになっております]]。', 'Hayır, ücret tamam. Son zamanlarda usul değişti: eskiden cevap zarfını biz hazırlıyorduk, şimdi sizin ev adresinizi yazdığınız zarfı diğer belgelerle birlikte göndermeniz gerekiyor.'),
          L('男', 'あ、そうですか。はい、分かりました。', 'Ah, öyle mi. Anladım.'),
          L('女', '[[申し込みの用紙と{免許証|めんきょしょう}のコピーは確認できてますので、それだけもう一度送っていただけますか]]。', 'Başvuru formunu ve ehliyet fotokopisini aldık; sadece onu (zarfı) tekrar gönderir misiniz?'),
          L('男', 'はい、すぐ送ります。', 'Hemen gönderiyorum.'),
        ],
        items: [{ no: 6, q: '男の人は大学卒業証明の書類をもらうために、このあと、何を送りますか。', opts: ['200円分の切手', '自分の住所を書いたふうとう', 'もうしこみの用紙', 'めんきょしょうのコピー'], a: 1, why: 'Eksik olan: kendi adresini yazdığı cevap zarfı. Ücret tamam; form ve ehliyet kopyası alınmış → “それだけ” = zarf.', whyNot: ['Pul (ücret) “大丈夫” — sorun yok.', '', 'Başvuru formu alınmış (確認できてます).', 'Ehliyet kopyası da alınmış.'] }],
      },
    ],
  },
  {
    id: 'c2',
    part: '聴解',
    title: '問題2 · ポイント理解',
    how: 'Önce soruyu dinle, sonra şıkları oku. Konuşmada şıkların çoğu geçer; “でも / 最初は / 特に / 一番” gibi kelimelerden sonra gelen bilgi cevaptır.',
    groups: [
      {
        title: '1番 · 子供の誕生日',
        script: [
          L('', 'うちで男の人と女の人が話しています。子供の誕生日の日に何をすることにしましたか。', 'Evde bir adam ve bir kadın konuşuyor. Çocuğun doğum gününde ne yapmaya karar verdiler?'),
          L('男', '来月たくやの誕生日だね。', 'Gelecek ay Takuya’nın doğum günü.'),
          L('女', '今年で7歳になるね。誕生日どうする？去年は食事にいったけど。', 'Bu yıl 7 yaşına giriyor. Doğum günü için ne yapalım? Geçen yıl yemeğe gitmiştik.'),
          L('男', 'うん、あの子喜んでたね。今年は本がほしいって言ってたよ。', 'Evet, çok sevinmişti. Bu yıl kitap istediğini söylemişti.'),
          L('女', 'うん、誕生日ちょうど日曜日よ。みんなで一緒にどこかでかけましょうよ。あっ、あの子、動物が好きでしょう。[[どうぶつえんがいいんじゃない？]]', 'Doğum günü tam pazara denk geliyor; hep birlikte bir yere gidelim. Ah, hayvanları seviyor ya; hayvanat bahçesi iyi olmaz mı?'),
          L('男', 'そうだね。そうしよう。あっ、でもサッカーの試合を見に行くっていうのは？サッカーずいぶん上手になってきたからね。', 'Olur, öyle yapalım. Ama futbol maçına gitsek? Futbolda epey iyileşti.'),
          L('女', '私、サッカーよく分からないから。', 'Ben futboldan pek anlamam.'),
          L('男', '[[そうだね。家族で楽しめるのがいいね]]。', 'Haklısın. Ailece eğlenebileceğimiz bir şey iyi olur.'),
        ],
        items: [{ no: 7, q: '子供の誕生日の日に何をすることにしましたか。', opts: ['食事に行く', '本を買いに行く', 'どうぶつえんに行く', 'サッカーを見に行く'], a: 2, why: 'Hayvanat bahçesi önerildi, baba “öyle yapalım” dedi; futbol önerisi “ailece eğlenelim” ile geri çekildi → hayvanat bahçesi.', whyNot: ['Yemeğe geçen yıl gidildi.', 'Kitap çocuğun isteği olarak söylendi ama o gün yapılacak plan değil.', '', 'Anne futboldan anlamıyor; baba “ailece eğlenelim” diyerek vazgeçti.'] }],
      },
      {
        title: '2番 · 遅れた理由',
        script: [
          L('', '男の人と女の人が話しています。男の人はどうして遅れましたか。', 'Bir adam ve bir kadın konuşuyor. Adam neden geç kaldı?'),
          L('男', '遅くなって、ごめん。', 'Geç kaldım, kusura bakma.'),
          L('女', 'おそい。映画もう始まったよ。また、{寝坊|ねぼう}？', 'Geç kaldın! Film başladı bile. Yine mi uyuyakaldın?'),
          L('男', '違うよ。[[急行電車に乗ったら、次の駅まで行っちゃって]]。今日はせっかく早く起きたのに。', 'Hayır. Ekspres trene binmişim, bir sonraki istasyona kadar gitti. Bugün de erkenden kalkmıştım halbuki.'),
          L('女', 'もう、あんなに約束したのに、遅れないでって。本当は映画見たくなかったんでしょう。', 'Of, geç kalma diye o kadar söz vermiştin. Aslında filmi izlemek istemiyordun değil mi?'),
          L('男', 'そんなことないよ。ごめん、本当にごめん。', 'Öyle değil. Özür dilerim, gerçekten.'),
          L('女', 'もう、やくそく忘れてるかと思ったよ。', 'Sözünü unuttun sandım.'),
        ],
        items: [{ no: 8, q: '男の人はどうして遅れましたか。', opts: ['起きるのが遅かったから', '乗る電車をまちがえたから', '本当は映画が見たくなかったから', 'やくそくを忘れたから'], a: 1, why: 'Ekspres trene binince istasyonu geçti → yanlış trene bindi. 寝坊 sorusuna “違うよ” dedi.', whyNot: ['Uyuyakalmadı; “erken kalkmıştım” diyor.', '', 'Kadının suçlaması; adam “öyle değil” diyor.', 'Sözü unutmak da kadının tahmini; sebep tren.'] }],
      },
      {
        title: '3番 · 散歩を始めた理由',
        script: [
          L('', '道で男の人と女の人が話しています。女の人が散歩を始めた理由はなんですか。', 'Yolda bir adam ve bir kadın konuşuyor. Kadın yürüyüşe neden başladı?'),
          L('男', 'あっ、本田さん、おはようございます。散歩ですか。', 'Ah, Honda, günaydın. Yürüyüşte misiniz?'),
          L('女', 'ええ、{鈴木|すずき}さんもですか。', 'Evet, siz de mi Suzuki?'),
          L('男', 'はい。引っ越してきた時に、街のことを知りたくて始めました。本田さんは健康のためですか。', 'Evet. Taşındığımda şehri tanımak için başladım. Siz sağlık için mi?'),
          L('女', 'ああ、健康のためではないんですけど。ええと、[[好きな歌手がこの町に住んでるってうわさを聞いて、会えるかもって期待して歩き始めたんです]]。', 'Sağlık için değil aslında. Şey, sevdiğim bir şarkıcının bu mahallede oturduğu söylentisini duydum; belki karşılaşırım diye umarak yürümeye başladım.'),
          L('男', 'ああ、そうですか。それで、会えました？', 'Öyle mi? Karşılaşabildiniz mi?'),
          L('女', 'いえいえ、もう{諦|あきら}めました。でも、散歩するようになってから、{姿勢|しせい}もよくなったし、花や木を近くで見られて{季節|きせつ}を感じるようになりました。', 'Yok, artık vazgeçtim. Ama yürümeye başladığımdan beri duruşum düzeldi, çiçekleri ağaçları yakından görüp mevsimi hisseder oldum.'),
          L('男', 'そうですか。確かに、このあたりは緑が多くて、一年中花や木がきれいですよね。', 'Doğru, bu civar yemyeşil; yıl boyu çiçekler ağaçlar güzel.'),
        ],
        items: [{ no: 9, q: '女の人が散歩を始めた理由はなんですか。', opts: ['町のことを知りたかったから', '好きな歌手に会いたかったから', 'しせいをよくしたかったから', 'きせつをかんじたかったから'], a: 1, why: 'Başlama sebebi: sevdiği şarkıcının mahallede oturduğu söylentisi → karşılaşma umudu. Duruş ve mevsim, başladıktan SONRA gelen faydalar.', whyNot: ['Şehri tanımak adamın sebebi.', '', 'Duruş yürüdükten sonra düzeldi; sebep değil sonuç.', 'Mevsimi hissetmek de sonradan gelen fayda.'] }],
      },
      {
        title: '4番 · 町の変化',
        script: [
          L('', '女の人がインタビューに答えています。女の人はこの町の変化についてどう思っていますか。', 'Bir kadın röportaja cevap veriyor. Kadın bu mahalledeki değişim hakkında ne düşünüyor?'),
          L('女', 'このあたり、私が子供のころは小さなお店しかなくて、人も少なかったんですよ。でも、五年ほど前から、おしゃれな店が増えてね、若い人がたくさん来るようになりました。その分、昔からの店はどんどんなくなってしまって……。さびしがる年寄りもいますけど、[[私はいいと思うんですよ。町に元気が出てきましたしね]]。でも、私はおしゃれな店なんかぜんぜん使わないんですけどね。', 'Ben çocukken burada sadece küçük dükkânlar vardı, insan da azdı. Ama beş yıl kadar önce şık dükkânlar çoğaldı, çok genç gelir oldu. Buna karşılık eski dükkânlar birer birer kapandı… Üzülen yaşlılar da var ama ben iyi buluyorum; mahalleye canlılık geldi. Gerçi ben o şık dükkânlara hiç gitmem.'),
        ],
        items: [{ no: 10, q: '女の人はこの町のへんかについてどう思っていますか。', opts: ['おしゃれな店がふえて便利だ', 'わかい人がたくさん来るのでいやだ', '古い店がなくなってさびしい', 'まちに元気が出てきてよい'], a: 3, why: '“私はいいと思う。町に元気が出てきた” → canlılık geldiği için iyi. しね ile sebep veriyor.', whyNot: ['Şık dükkânları hiç kullanmıyor; “kullanışlı” demiyor.', 'Gençlerin gelmesinden şikâyet etmiyor.', 'Üzülen başka yaşlılar; kendisi değil.', ''] }],
      },
      {
        title: '5番 · ペットの鳥',
        script: [
          L('', '男の人と女の人が話しています。女の人がペットに鳥を選んだ理由はなんですか。', 'Bir adam ve bir kadın konuşuyor. Kadın evcil hayvan olarak neden kuşu seçti?'),
          L('男', '{伊藤|いとう}さん、鳥を飼ってるんだってね。犬が好きだって聞いたことはあったけど。', 'Itō, kuş besliyormuşsun. Köpekleri sevdiğini duymuştum.'),
          L('女', 'うん、私、出張が多いから、犬や猫は難しくて。[[二三日るすにしても大丈夫なペットが良かったんだ]]。毎日散歩につれて行くのも大変だしね。', 'Evet, sık iş seyahatine çıkıyorum, köpek ya da kedi zor. İki üç gün evde olmasam da sorun olmayan bir hayvan istedim. Her gün yürüyüşe çıkarmak da zor.'),
          L('男', 'そう？鳥なら、{餌|えさ}と水を入れておけば大丈夫だよね。散歩もいらないし。', 'Öyle mi? Kuşa yem ve su koyarsan tamam; yürüyüş de gerekmez.'),
          L('女', 'そうなんだ。よく知ってるね。', 'Aynen. İyi biliyorsun.'),
          L('男', '僕も鳥を飼いたくて、色がきれいだよね。その鳥は手に乗ったりするの？', 'Ben de kuş beslemek istiyorum, renkleri güzel. Senin kuş eline konuyor mu?'),
          L('女', '手に乗ったりはしないんだけど、最近はコミュニケーションが取れるような気がする。朝、可愛い声であいさつみたいなのしてくれるようになったんだ。', 'Eline konmuyor ama son zamanlarda iletişim kurabiliyormuşuz gibi. Sabahları tatlı sesiyle selam gibi bir şey veriyor.'),
          L('男', 'へえ、いいね。', 'Vay, güzel.'),
        ],
        items: [{ no: 11, q: '女の人がペットに鳥を選んだ理由はなんですか。', opts: ['世話が楽だから', '色がきれいだから', '手に乗るから', 'かわいい声でなくから'], a: 0, why: 'Sık seyahat → birkaç gün yalnız kalabilen, yürüyüş istemeyen hayvan: yem ve su yeter = bakımı kolay (世話が楽).', whyNot: ['', 'Renk güzelliği adamın yorumu.', 'Kuş eline konmuyor.', 'Tatlı ses sonradan fark edilen bir şey; seçme sebebi değil.'] }],
      },
      {
        title: '6番 · マラソン大会',
        script: [
          L('', 'ラジオで市長がマラソン大会について話しています。市長はこの大会について一番知ってもらいたいことは何だと言っていますか。', 'Radyoda belediye başkanı maraton hakkında konuşuyor. Başkan bu yarış hakkında en çok neyin bilinmesini istiyor?'),
          L('女', '来月{南|みなみ}市ではマラソン大会が開かれます。この大会は子供から大人まで参加でき、楽しく走ることができます。また、たくさんの外国の方も参加しています。外国の方は観光で訪問し大会に出る方もいますが、この町に住み、生活している方がほとんどです。[[この大会は言葉や文化の壁を超え、市民のみなさんが交流する機会にもなっていて、特にこの点をみなさんに伝えたいと思います]]。これからも、南市の方、国内、海外の観光客など多くの方に興味を持っていただきたいです。', 'Gelecek ay Minami şehrinde maraton yapılacak. Çocuktan büyüğe herkes katılabilir, keyifle koşabilir. Ayrıca çok sayıda yabancı da katılıyor; turist olarak gelenler de var ama çoğu bu şehirde yaşıyor. Bu yarış dil ve kültür engelini aşıp vatandaşların kaynaştığı bir fırsat da oluyor; özellikle bu noktayı anlatmak istiyorum. Bundan sonra da şehir halkı, yerli ve yabancı turistler gibi pek çok kişinin ilgi göstermesini isterim.'),
        ],
        items: [{ no: 12, q: '市長は今回の大会について一番知ってもらいたいことは何だと言っていますか。', opts: ['子供も参加できて楽しめる', '参加する外国人がふえている', 'しみんが交流する機会になっている', '観光によいえいきょうをあたえている'], a: 2, why: '“特にこの点をみなさんに伝えたい” = özellikle bunu anlatmak istiyorum → hemen önceki: vatandaşların kaynaşma fırsatı.', whyNot: ['Çocukların katılımı söylendi ama “özellikle” vurgulanan değil.', 'Yabancıların “arttığı” söylenmiyor; çok olduğu söyleniyor.', '', 'Turizme etkiden söz edilmiyor; yabancıların çoğu zaten şehirde yaşıyor.'] }],
      },
    ],
  },
  {
    id: 'c3',
    part: '聴解',
    title: '問題3 · 概要理解',
    how: 'Kâğıtta yazı yok; soru ve şıklar sonda sesle gelir. Konuşmanın ANA konusunu dinle. Tek bir ayrıntıyı anlatan şıklar tuzaktır.',
    groups: [
      {
        title: '1番 · 映画の感想',
        script: [
          L('', '男の人と女の人が映画について話しています。', 'Bir adam ve bir kadın film hakkında konuşuyor.'),
          L('男', '田中さん、昨日見に行った映画はどうだった？', 'Tanaka, dün gittiğin film nasıldı?'),
          L('女', '一緒に行った友達は感動して涙が止まらないって言ってたけど、[[私はそれほどじゃなかったんだ]]。', 'Birlikte gittiğim arkadaşım çok etkilenip gözyaşlarını tutamadığını söyledi ama ben o kadar değildim.'),
          L('男', '僕の友達もあの映画を見るなら、ハンカチが必要だって言ってたけど。', 'Benim arkadaşım da o filme gideceksen mendil lazım demişti.'),
          L('女', 'たぶん、[[人の話をたくさん聞いて、期待が大きくなりすぎてたんだと思う]]。', 'Herhalde başkalarından çok şey dinleyip beklentim fazla büyümüştü.'),
          L('男', 'そうか。そういうこともあるよね。', 'Anlıyorum, olur öyle.'),
          L('女', '何も聞かないで、見に行きたかったな。', 'Hiçbir şey duymadan gitmek isterdim.'),
          L('', '女の人は映画はどうだったと言っていますか。1 とても感動した　2 まったく感動しなかった　3 思っていたより感動した　4 思っていたほど感動しなかった', 'Kadın film için ne diyor?'),
        ],
        items: [{ no: 13, q: '女の人は映画はどうだったと言っていますか。', opts: ['とても感動した', 'まったく感動しなかった', '思っていたより感動した', '思っていたほど感動しなかった'], a: 3, why: 'それほどじゃなかった = o kadar değildi + beklentim çok büyümüştü → beklediği kadar etkilenmedi (〜ほど〜ない).', whyNot: ['Çok etkilenen arkadaşıydı.', '“Hiç” demiyor; それほど = o kadar değil (biraz etkilenmiş olabilir).', 'Tam tersi: beklentisinin altında kaldı.', ''] }],
      },
      {
        title: '2番 · 留守番電話',
        script: [
          L('', '留守番電話のメッセージを聞いています。', 'Telesekreterdeki mesajı dinliyorsunuz.'),
          L('女', 'もしもし、田中です。明けましておめでとうございます。そちらにお引越しされてもう一ヶ月になりますね。新しいお宅はいかがですか。[[ところで、来月、山田さんが日本に帰ってくるんで、うちで歓迎会をするんですが、よろしければ、いらっしゃいませんか]]。また明日にでもお電話いたします。', 'Alo, ben Tanaka. Yeni yılınız kutlu olsun. Oraya taşınalı bir ay oldu değil mi; yeni ev nasıl? Bu arada, gelecek ay Yamada Japonya’ya dönüyor, bizim evde hoş geldin partisi yapacağız; uygunsanız gelmez misiniz? Yarın tekrar ararım.'),
          L('', '主な用事は何でしたか。1 お正月のあいさつ　2 引っ越しのあいさつ　3 新しいうちに行く約束　4 歓迎会へのお誘い', 'Asıl amaç neydi?'),
        ],
        items: [{ no: 14, q: '主な用事は何でしたか。', opts: ['お正月のあいさつ', '引っ越しのあいさつ', '新しいうちに行く約束', '歓迎会へのお誘い'], a: 3, why: 'ところで (bu arada) ile asıl konuya geçiyor: hoş geldin partisine davet. Öncesi selamlaşma.', whyNot: ['Yeni yıl kutlaması sadece giriş selamı.', 'Taşınmayı soruyor; taşınma selamı vermiyor, asıl konu değil.', 'Partisi kendi evinde; karşı tarafın yeni evine gitme sözü yok.', ''] }],
      },
      {
        title: '3番 · チョコレート',
        script: [
          L('', 'ラジオでアナウンサーが話しています。', 'Radyoda bir spiker konuşuyor.'),
          L('女', 'チョコレートにはいろいろな種類がありますが、実はチョコレートは長い間飲み物として愛されていました。原料の味に{砂糖|さとう}で甘い味をつけた食べるチョコレートが作られたのは19世紀で、日本では1879年ごろだそうです。初めは、日本にない色や味だったため、人気が出るまでに時間がかかったそうです。', 'Çikolatanın pek çok çeşidi var ama aslında uzun süre içecek olarak sevildi. Hammaddenin tadına şekerle tatlılık verilen yenen çikolata 19. yüzyılda yapıldı; Japonya’da 1879 civarı. Başta Japonya’da olmayan bir renk ve tat olduğu için sevilmesi zaman almış.'),
          L('', 'アナウンサーはチョコレートの何について話していますか。1 チョコレートの歴史　2 チョコレートの原料　3 チョコレートの種類　4 チョコレートの人気', 'Spiker çikolatanın neyinden bahsediyor?'),
        ],
        items: [{ no: 15, q: 'アナウンサーはチョコレートの何について話していますか。', opts: ['チョコレートの歴史', 'チョコレートの原料', 'チョコレートの種類', 'チョコレートの人気'], a: 0, why: 'Önce içecekti → 19. yy’da yenen çikolata → Japonya’ya 1879 → sevilmesi zaman aldı: hepsi zaman sırasıyla anlatılan tarih.', whyNot: ['', 'Hammadde sadece geçerken anılıyor.', 'Çeşitler giriş cümlesinde geçiyor; konu değil.', 'Popülerlik tarihin son ayrıntısı; ana konu değil.'] }],
      },
    ],
  },
  {
    id: 'c4',
    part: '聴解',
    title: '問題4 · 発話表現',
    how: 'Resimdeki (→) kişi ne der? Kim kime: öğretmene mi, arkadaşa mı, müdüre mi? Selam (ご無沙汰), uyarı (〜てるよ), alçakgönüllü kabul (ご一緒させてください) farkını yakala.',
    groups: [
      {
        script: [
          L('1番', 'お世話になっていた先生に久しぶりに会いました。何と言いますか。1 ご苦労様です。 2 お待ち遠様です。 3 ご無沙汰しております。', 'Uzun zamandır görmediğin, sana çok emeği geçmiş öğretmenle karşılaştın.'),
          L('2番', '友達のジャケットのボタンがありません。何と言いますか。1 あれ、ボタン取れてるよ。 2 あれ、ボタン落ちそうだよ。 3 あれ、ボタン取らないと。', 'Arkadaşının ceketinin düğmesi yok.'),
          L('3番', 'ここで写真を撮ってはいけません。友達に注意します。何と言いますか。1 撮るなって書いてあるよ。 2 撮りなさいって言ってるよ。 3 撮らなきゃいけないんだって。', 'Burada fotoğraf çekmek yasak; arkadaşını uyarıyorsun.'),
          L('4番', '部長から明日ゴルフに行こうと誘われました。一緒に行きます。部長に何と言いますか。1 ぜひ、いらっしゃってください。 2 また誘っていただけますか？ 3 ご一緒させてください。', 'Müdürün seni yarın golfe davet etti; gideceksin.'),
        ],
        items: [
          { no: 16, q: '久しぶりに先生に会った。', opts: ['ご苦労様です。', 'お待ち遠様です。', 'ご無沙汰しております。'], a: 2, why: 'ご無沙汰しております = uzun zamandır görüşemedik (kibar selam). Uzun aradan sonra büyüklere söylenen kalıp.', whyNot: ['ご苦労様です = kolay gelsin (çalışana); öğretmene, üstüne söylemek kaba olur.', 'お待ち遠様です = beklettim (beklettiğin birine); burada bekletme yok.', ''] },
          { no: 17, q: '友達のジャケットのボタンがない。', opts: ['あれ、ボタン取れてるよ。', 'あれ、ボタン落ちそうだよ。', 'あれ、ボタン取らないと。'], a: 0, why: '取れる = (kendiliğinden) kopmak, çıkmak; 取れてる = kopmuş durumda. Düğme zaten yok → uyarı + よ.', whyNot: ['', '落ちそう = düşecek gibi (henüz duruyor); düğme zaten yok.', '取らないと = koparman lazım; anlamsız.'] },
          { no: 18, q: '写真を撮ってはいけないと友達に注意する。', opts: ['撮るなって書いてあるよ。', '撮りなさいって言ってるよ。', '撮らなきゃいけないんだって。'], a: 0, why: 'Vる + な = yasak emri (撮るな = çekme). 〜って書いてある = ~ diye yazıyor. Tabeladaki yasağı arkadaşa aktarıyor.', whyNot: ['', '撮りなさい = çek (emir); tam ters.', '撮らなきゃいけない = çekmek zorundasın; ters.'] },
          { no: 19, q: '部長のゴルフの誘いを受ける。', opts: ['ぜひ、いらっしゃってください。', 'また誘っていただけますか？', 'ご一緒させてください。'], a: 2, why: 'ご一緒させてください = size eşlik etmeme izin verin (alçakgönüllü kabul). 〜させてください = ~ meme izin verin.', whyNot: ['いらっしゃってください = buyurun gelin; davet eden müdür, sen değil.', 'また誘っていただけますか = yine davet eder misiniz — bu kez reddederken söylenir; gidiyorsun.', ''] },
        ],
      },
    ],
  },
  {
    id: 'c5',
    part: '聴解',
    title: '問題5 · 即時応答',
    how: 'Kısa cümle → 3 cevap, hızlı karar. Cümlenin türü: rica mı, teşekkür mü, haber mi? Cümledeki kelimeyi aynen tekrar eden cevap genelde yanlış.',
    groups: [
      {
        script: [
          L('1番', 'いろいろお世話になりました。', 'Her şey için çok teşekkürler (bana çok emeğiniz geçti).'),
          L('2番', '今度、出張で、海外に行くんだって、いいな。', 'Bu sefer iş seyahatiyle yurt dışına gidiyormuşsun, ne güzel.'),
          L('3番', '{佐藤|さとう}君のおかげで会議の準備早めに終わったよ。', 'Satō sayesinde toplantı hazırlığı erken bitti.'),
          L('4番', '鈴木さん、ピザが届きましたよ。冷めないうちに、食べませんか？', 'Suzuki, pizza geldi. Soğumadan yemez misiniz?'),
          L('5番', 'すごい雨だね。やみそうにないね。', 'Müthiş yağmur. Dinecek gibi değil.'),
          L('6番', '肉ばかり食べてないで、すこしは野菜も食べなさい。', 'Hep et yeme, biraz da sebze ye.'),
          L('7番', 'リーさん、リーさんにこの書類、コピーだけじゃなくて、ホチキスでとめるのも頼んだよね？', 'Lee, bu belgeleri sadece kopyalamanı değil, zımbalamanı da istemiştim, değil mi?'),
          L('8番', '新しい商品のアイディアは消費者から{募集|ぼしゅう}したほうがいいのではないでしょうか。', 'Yeni ürün fikirlerini tüketicilerden toplasak daha iyi olmaz mı?'),
          L('9番', '電話でお願いした資料、取りに来たんですけど。', 'Telefonda rica ettiğim belgeleri almaya geldim.'),
        ],
        items: [
          { no: 20, q: 'いろいろお世話になりました。', opts: ['お願いします。', 'こちらこそ。', '大丈夫です'], a: 1, why: 'Teşekküre/vedalaşmaya karşılık: こちらこそ = asıl ben teşekkür ederim.', whyNot: ['お願いします = rica ederim (bir şey isterken); teşekküre cevap değil.', '', '大丈夫です = sorun yok; teşekküre uygun karşılık değil.'] },
          { no: 21, q: '出張で海外に行くんだって、いいな。', opts: ['本当忙しい出張だったよ', 'じゃ、お土産買ってきてね', '遊びじゃなくて仕事だから。'], a: 2, why: 'Karşıdaki kıskanıyor (いいな); cevap: tatil değil, iş için → 遊びじゃなくて仕事だから.', whyNot: ['だった geçmiş; seyahat henüz yapılmadı (行くんだって).', 'Hediye istemek gidecek kişinin değil, kalanın sözü; roller ters.', ''] },
          { no: 22, q: '佐藤君のおかげで会議の準備早めに終わったよ。', opts: ['また手伝うからいつでも言って。', '手伝ってくれてありがとう。', '何からはじめればいい？'], a: 0, why: 'Teşekküre Satō’nun cevabı: yine yardım ederim, ne zaman istersen söyle.', whyNot: ['', 'Yardım eden Satō; teşekkür etmesi ters.', 'Hazırlık zaten bitti; nereden başlayalım anlamsız.'] },
          { no: 23, q: 'ピザが届きましたよ。冷めないうちに食べませんか？', opts: ['あとで食べるっていうことですか？', 'じゃ、暖かいうちに、ありがとうございます。', '冷めちゃったんですか？'], a: 1, why: 'Davet kabul: じゃ、暖かいうちに (sıcakken) + teşekkür. 冷めないうちに = 暖かいうちに.', whyNot: ['“Soğumadan” = şimdi; “sonra mı” yanlış anlama.', '', 'Pizza henüz soğumadı; “soğumadan” deniyor.'] },
          { no: 24, q: 'すごい雨だね。やみそうにないね。', opts: ['雨、やんでよかったです。', 'ずっと、ふりそうですね。', '傘はいらないでしょうね。'], a: 1, why: 'やみそうにない = dinecek gibi değil → onay: ずっと降りそうですね = hep yağacak gibi.', whyNot: ['Yağmur dinmedi; yağıyor.', '', 'Şiddetli yağmurda şemsiye gerekir.'] },
          { no: 25, q: '肉ばかり食べてないで、すこしは野菜も食べなさい。', opts: ['野菜は食べなくてもいいってこと？', '肉だけじゃなくて野菜も食べてるよ', '肉だけ食べなくちゃいけないの？'], a: 1, why: 'Sitem: hep et yiyorsun. Savunma: sadece et değil, sebze de yiyorum.', whyNot: ['Tam tersi: sebze ye deniyor.', '', 'Sadece et yemesi istenmiyor; tersini anlamış.'] },
          { no: 26, q: 'コピーだけじゃなくて、ホチキスでとめるのも頼んだよね？', opts: ['あ、うっかりしてました。すぐやります', 'ホチキスはしなくていいんですか？', 'コピーだけだったんですね'], a: 0, why: 'Hatırlatma/sitem: zımbalamayı da istemiştim. Cevap: ah, dalgınlık ettim, hemen yaparım.', whyNot: ['', 'Zımbalama isteniyor; “gerek yok mu” ters.', '“Sadece kopya” değil, zımba da istenmişti.'] },
          { no: 27, q: '新しい商品のアイディアは消費者から募集したほうがいいのではないでしょうか。', opts: ['そうですね。募集する方向で行きましょう。', 'じゃ、募集をやめるってことですか。', '消費者からは募集しないですね。'], a: 0, why: '〜のではないでしょうか = ~ olmaz mı (öneri). Kabul: そうですね、募集する方向で行きましょう = toplama yönünde ilerleyelim.', whyNot: ['', 'Öneri toplamak yönünde; “vazgeçmek” ters.', 'Tüketicilerden toplamak öneriliyor; ters.'] },
          { no: 28, q: '電話でお願いした資料、取りに来たんですけど。', opts: ['じゃ、すぐ作ってきて', 'そこにあるんで、持ってって', '机の上に置いといて。'], a: 1, why: 'Belgeyi almaya gelen kişiye: orada duruyor, al götür (持ってって = 持っていって).', whyNot: ['Belgeyi hazırlayan karşı taraf; gelen kişiye “yap getir” denmez.', '', 'Masaya bırak — kişi belgeyi götürmeye geldi, bırakmaya değil.'] },
        ],
      },
    ],
  },
]
