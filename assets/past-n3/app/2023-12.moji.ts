import type { ExamSection } from '@/pages/past-n3/types'

/** JLPT N3, Aralık 2023 — 言語知識（文字・語彙）. */
export const MOJI: ExamSection[] = [
  {
    id: 'm1',
    part: '文字・語彙',
    title: '問題1 · 漢字読み',
    how: 'Altı çizili kanjinin okunuşunu seç. Tuzaklar hep aynı: uzun/kısa ses (しゅ ↔ しゅう), ゛ (かん ↔ がん), っ ve benzer okunuşlu başka bir kelime. Önce kelimeyi parçalarına ayır, her kanjinin bildiğin okunuşunu birleştir.',
    groups: [
      {
        items: [
          { no: 1, q: 'すみません、[汚して]しまいました。', opts: ['こわして', 'おこして', 'よごして', 'のこして'], a: 2, why: '汚す よごす = kirletmek. “〜てしまいました” = istemeden kirlettim, özür dilerim. Örnek: 服を汚した (kıyafetimi kirlettim). 汚 kanjisi 汚い きたない (kirli) kelimesinde de geçer. Tuzak şıklar hep 〜こす/〜ごす ile biten benzer sesli fiiller.', whyNot: ['こわす (壊す) = kırmak/bozmak; okunuş 汚 kanjisine ait değil, “kırdım” olsaydı 壊して yazılırdı.', 'おこす (起こす) = uyandırmak/kaldırmak; 起 kanjisinin okunuşu, 汚 ile ilgisi yok.', '', 'のこす (残す) = geride bırakmak/artırmak; 残 kanjisinin okunuşu, 汚 değil.'] },
          { no: 2, q: '{体育館|たいいくかん}に[選手]が入ってきました。', opts: ['ぜんしゅ', 'せんしゅう', 'せんしゅ', 'ぜんしゅう'], a: 2, why: '選手 せんしゅ = sporcu/oyuncu. 選 せん (選ぶ seçmek) + 手 しゅ (kişi: 歌手 かしゅ, 運転手). Spor salonuna giren kişiler → sporcular. しゅ kısa okunur; uzun しゅう ve ゛ (ぜ) tuzaktır.', whyNot: ['ぜんしゅ: 選 hiçbir zaman ぜん diye okunmaz (゛ tuzağı); böyle bir kelime yok.', 'せんしゅう = 先週 (geçen hafta); しゅ uzatılmış, salona “geçen hafta” girmez.', '', 'ぜんしゅう = 全集 (bütün eserler, külliyat); hem ゛ hem uzun ses tuzağı.'] },
          { no: 3, q: '{次|つぎ}は[月末]に来てください。', opts: ['げつもつ', 'げつまつ', 'がつまつ', 'がつもつ'], a: 1, why: '月末 げつまつ = ay sonu. 月 birleşik kelimede げつ (月曜日 げつようび, 毎月 まいつき hariç), 末 まつ (週末 しゅうまつ, 年末 ねんまつ). “Ay sonunda gelin” cümlesine uyuyor.', whyNot: ['げつもつ: 末 もつ diye okunmaz (もつ 物/持つ ile karışık bir tuzak).', '', 'がつまつ: がつ okunuşu sadece ay adlarında (一月 いちがつ) kullanılır, 月末’te değil.', 'がつもつ: hem 月 hem 末 yanlış okunmuş; böyle bir kelime yok.'] },
          { no: 4, q: '{箱|はこ}の[裏]をよく見てください。', opts: ['うら', 'おく', 'ふた', 'よこ'], a: 0, why: '裏 うら = arka yüz/arka taraf (表 おもて ön yüzün zıttı). Kutunun arkasına bakın: üretim tarihi vs. genelde oraya yazılır. Örnek: 紙の裏に名前を書く.', whyNot: ['', 'おく (奥) = iç/derin kısım (dolabın içi gibi); 裏 kanjisinin okunuşu değil.', 'ふた (蓋) = kapak; kutuyla anlamca yakın ama 裏 kanjisi ふた okunmaz.', 'よこ (横) = yan; 裏 değil, 横 kanjisinin okunuşu.'] },
          { no: 5, q: 'この町の[産業]について話を聞いた。', opts: ['じょうぎょう', 'ざんぎょう', 'しょうぎょう', 'さんぎょう'], a: 3, why: '産業 さんぎょう = sanayi/endüstri. 産 さん (生産 üretim, お土産) + 業 ぎょう (工業, 農業). “Bu kasabanın sanayisi hakkında konuşma dinledim” anlamlı. ゛ ve しょう/じょう tuzaktır.', whyNot: ['じょうぎょう: böyle bir kelime yok; 産 じょう okunmaz.', 'ざんぎょう = 残業 (fazla mesai); さ yerine ゛’li ざ tuzağı.', 'しょうぎょう = 商業 (ticaret); farklı kanji, anlamca yakın tuzak.', ''] },
          { no: 6, q: 'あしたの[朝刊]は休みです。', opts: ['ちょうがん', 'ちょうかん', 'ちゅうかん', 'ちゅうがん'], a: 1, why: '朝刊 ちょうかん = sabah gazetesi (夕刊 ゆうかん akşam gazetesi). 朝 ちょう (朝食 ちょうしょく), 刊 かん (週刊誌 haftalık dergi). Japonya’da bayram günlerinde gazete çıkmaz → “yarın sabah gazetesi yok”.', whyNot: ['ちょうがん: 刊 her zaman かん, ゛’li がん okunmaz.', '', 'ちゅうかん = 中間 (orta/ara); ちょう→ちゅう ses tuzağı.', 'ちゅうがん: hem ちゅう hem がん yanlış; böyle bir kelime yok.'] },
          { no: 7, q: 'その話を聞いて、{中村|なかむら}さんは[断った]そうです。', opts: ['こわがった', 'あやまった', 'うたがった', 'ことわった'], a: 3, why: '断る ことわる = reddetmek, geri çevirmek. “O konuşmayı dinleyince Nakamura reddetmiş” (〜そうです = duyduğuma göre). Örnek: 誘いを断る (daveti reddetmek).', whyNot: ['こわがる (怖がる) = korkmak; farklı kanji, sesçe ko- ile başlayan tuzak.', 'あやまる (謝る) = özür dilemek; 断 kanjisinin okunuşu değil.', 'うたがう (疑う) = şüphelenmek; farklı kanji.', ''] },
          { no: 8, q: 'あしたは、2時に[広場]に集まってください。', opts: ['ひろば', 'ひろじょう', 'こうば', 'こうじょう'], a: 0, why: '広場 ひろば = meydan, açık alan. Kun okunuşlu birleşik: 広い ひろい + 場 ば. Örnek: 駅前の広場 (istasyon önü meydanı). Toplanma yeri olarak tam uyar.', whyNot: ['', 'ひろじょう: 場 kun okunuşla ば olur; ひろ (kun) + じょう (on) karışımı yok.', 'こうば = 工場 (atölye/fabrika); 広 こう okunsa da “広場” böyle okunmaz.', 'こうじょう = 工場 (fabrika); farklı kelime.'] },
        ],
      },
    ],
  },
  {
    id: 'm2',
    part: '文字・語彙',
    title: '問題2 · 表記',
    how: 'Hiragana yazılan kelimenin doğru kanjisini seç. Şıklar aynı okunan ya da birbirine benzeyen kanjilerdir: anlamdan git. Kelimenin ne demek olduğunu bul, sonra o anlamı taşıyan kanjiyi seç.',
    groups: [
      {
        items: [
          { no: 9, q: '{次|つぎ}の駅で[おりましょう]。', opts: ['停りましょう', '乗りましょう', '降りましょう', '移りましょう'], a: 2, why: 'おりる (araçtan inmek) = 降りる. “Bir sonraki istasyonda inelim.” 降 aynı zamanda 雨が降る (yağmur yağmak) kanjisidir: yukarıdan aşağı inme fikri.', whyNot: ['停 kanjisi おりる okunmaz; 停まる とまる (durmak) için kullanılır, 停りましょう diye bir yazım yok.', '乗る のる = binmek; anlam tam tersi ve okunuşu のりましょう olurdu.', '', '移る うつる = taşınmak/geçmek; okunuşu うつりましょう olurdu.'] },
          { no: 10, q: 'いつも7時には[きたく]している。', opts: ['着宅', '帰室', '帰宅', '着室'], a: 2, why: '帰宅 きたく = eve dönmek: 帰 き (dönmek, 帰国 きこく) + 宅 たく (ev, 自宅 じたく). “Her zaman 7’de eve dönmüş oluyorum.” Örnek: 帰宅時間 (eve dönüş saati).', whyNot: ['着宅: 着 ちゃく (varmak) + 宅; böyle bir kelime yok, okunuşu da きたく olmaz.', '帰室: 室 しつ (oda) okunur; böyle yerleşik bir kelime yok.', '', '着室: hem 着 hem 室 yanlış; uydurma birleşim.'] },
          { no: 11, q: '野菜を[こまかく]切ってください。', opts: ['角かく', '平かく', '丸かく', '細かく'], a: 3, why: '細かい こまかい = ufak, ince ince. 細かく切る = küçük küçük doğramak. 細 kanjisi 細い ほそい (ince) kelimesinde de geçer; okunuş değişir ama “ince/küçük” anlamı ortak.', whyNot: ['角 = köşe (かど/かく); 角かく diye bir kelime yok.', '平 = düz (たいら/ひら); “düz kesmek” anlamına gelmez, 平かく yok.', '丸 = yuvarlak (まる); 丸かく yok, yuvarlak demek için 丸く olurdu.', ''] },
          { no: 12, q: '[ほうりつ]を{守|まも}ってください。', opts: ['法律', '法則', '規則', '規律'], a: 0, why: 'ほうりつ = 法律 (kanun, yasa). 法律を守る = kanunlara uymak. 律 りつ “kural, düzen”. Ses ほう+りつ tam olarak sadece bu kanjilerle yazılır.', whyNot: ['', '法則 ほうそく = (doğa/bilim) yasası, kural; okunuşu ほうそく, ほうりつ değil.', '規則 きそく = kural/yönetmelik; okunuş きそく, anlam yakın ama ses uymuyor.', '規律 きりつ = disiplin, düzen; okunuşu きりつ.'] },
          { no: 13, q: '{袋|ふくろ}の中は[から]でした。', opts: ['無', '空', '欠', '穴'], a: 1, why: '空 から = boş (からっぽ). 空 aynı kanji: そら (gökyüzü), くう (空港). 袋の中は空でした = poşetin içi boştu. Örnek: 空の箱 (boş kutu).', whyNot: ['無 = yok (む/ない); から okunmaz, “boş” sıfatı olarak kullanılmaz.', '', '欠 = eksik (欠ける かける); から okunuşu yok.', '穴 あな = delik; “poşetin içi delikti” anlamsız ve okunuş あな.'] },
          { no: 14, q: '今日の[かいひ]は3,000円です。', opts: ['会賃', '会費', '回費', '回賃'], a: 1, why: '会費 かいひ = üyelik/katılım ücreti (toplantı, parti, kulüp). 会 かい (toplantı) + 費 ひ (masraf: 交通費, 食費). “Bugünkü katılım ücreti 3000 yen.”', whyNot: ['会賃: 賃 ちん okunur (家賃 やちん, 運賃 うんちん); böyle bir kelime yok.', '', '回費: 回 = sefer/kez; “kez masrafı” diye bir kelime yok.', '回賃: hem 回 hem 賃 yanlış; uydurma.'] },
        ],
      },
    ],
  },
  {
    id: 'm3',
    part: '文字・語彙',
    title: '問題3 · 文脈規定',
    how: 'Boşluğa anlamca uyan kelimeyi seç. Önce cümlenin tamamını oku; boşluğun önü ve arkası (hangi partikel, hangi fiil) çoğu şıkkı eler. Kalıp öbekleri (手を振る, 舌でなめる) ezberlemek çok kazandırır.',
    groups: [
      {
        items: [
          { no: 15, q: 'クイズの答えが分からないので、何か（　）が{欲|ほ}しい。', opts: ['ヒント', 'マナー', 'アドレス', 'チェック'], a: 0, why: 'Cevabı bilmiyorum → bir ipucu (ヒント, İng. hint) istiyorum. ヒントをください = ipucu verir misin. 何か + ヒント doğal bir birleşim.', whyNot: ['', 'マナー = görgü kuralları (manners); bilmece cevabıyla ilgisi yok.', 'アドレス = (e-posta) adres; cevabı bulmaya yardım etmez.', 'チェック = kontrol; “bir kontrol istiyorum” bilmediğin cevap için anlamsız.'] },
          { no: 16, q: '100年後の世界がどうなっているか、（　）してみてください。', opts: ['{承知|しょうち}', '{納得|なっとく}', '{希望|きぼう}', '{想像|そうぞう}'], a: 3, why: '想像する = hayal etmek, tahmin ederek zihinde canlandırmak. 100 yıl sonraki dünyayı görmedik → ancak hayal edebiliriz. Örnek: 想像もできない (hayal bile edilemez).', whyNot: ['承知 しょうち = bilmek/kabul etmek (承知しました = anlaşıldı); geleceği “kabul etmek” anlamsız.', '納得 なっとく = ikna olmak, mantıklı bulmak; açıklama sonrası kullanılır, “nasıl olacağını ikna ol” olmaz.', '希望 きぼう = umut/istek; 〜か、希望してみて kalıbı kurulmaz.', ''] },
          { no: 17, q: '{今朝|けさ}学校に行くとき、母がベランダから手を（　）見送ってくれた。', opts: ['{指|さ}して', '{扱|あつか}って', '{振|ふ}って', '{押|お}して'], a: 2, why: '手を振る = el sallamak (vedalaşırken). 母がベランダから手を振って見送ってくれた = annem balkondan el sallayarak uğurladı. 首を振る (başını sallamak) da aynı fiil.', whyNot: ['指す さす = işaret etmek; 手を指す “eli işaret etmek” olur, uğurlama değil.', '扱う あつかう = kullanmak, muamele etmek; el ile uğurlama anlamı yok.', '', '押す おす = itmek, basmak; 手を押す “eli itmek”, uğurlamaya uymaz.'] },
          { no: 18, q: '{田中|たなか}さんの{部屋|へや}は、本や服が（　）{整理|せいり}されていて、きれいですね。', opts: ['はっきり', 'なるべく', 'そっと', 'きちんと'], a: 3, why: 'きちんと = düzgünce, derli toplu, olması gerektiği gibi. 整理されている (toplanmış) + きれい ile birlikte tam uyar. Örnek: きちんと片付ける.', whyNot: ['はっきり = açıkça, net (はっきり言う/見える); düzen için kullanılmaz.', 'なるべく = mümkün olduğunca; istek/çaba bildirir, mevcut durumu (整理されている) anlatmaz.', 'そっと = usulca, sessizce; düzenlilik anlamı yok.', ''] },
          { no: 19, q: '寒さで、手の指の（　）がなくなってしまった。', opts: ['{感動|かんどう}', '{感覚|かんかく}', '{感激|かんげき}', '{感心|かんしん}'], a: 1, why: '感覚 かんかく = duyu, his (fiziksel). Soğuktan parmaklarda his kalmadı = 指の感覚がなくなった. 感 + 覚 (覚える, uyanık olmak).', whyNot: ['感動 かんどう = duygulanma (filmden etkilenmek gibi); parmakta olmaz.', '', '感激 かんげき = coşku, derin minnet; fiziksel his değil.', '感心 かんしん = takdir etmek, hayran olmak; parmaklarla ilgisi yok.'] },
          { no: 20, q: '{虫歯|むしば}を{防|ふせ}ぐためには、{食後|しょくご}に歯を{磨|みが}くことが最も（　）だと思う。', opts: ['{自動的|じどうてき}', '{効果的|こうかてき}', '{人工的|じんこうてき}', '{消極的|しょうきょくてき}'], a: 1, why: '効果的 こうかてき = etkili. Çürüğü önlemek için yemekten sonra fırçalamak en etkili yöntem. 効果 = etki (薬の効果). 〜的 sıfat yapar.', whyNot: ['自動的 じどうてき = otomatik; diş fırçalamak otomatik bir iş değil.', '', '人工的 じんこうてき = yapay, insan yapımı; yöntemin etkinliğini anlatmaz.', '消極的 しょうきょくてき = pasif, çekingen; olumsuz anlam, “en … olduğunu düşünüyorum” ile uymaz.'] },
          { no: 21, q: '{林|はやし}さんと{森|もり}さんは、（　）顔は知っているが、話したことはないそうだ。', opts: ['たまに', 'ついでに', 'おたがいに', 'おもに'], a: 2, why: 'おたがいに (お互いに) = karşılıklı, birbirlerinin. İkisi birbirinin yüzünü tanıyor ama hiç konuşmamışlar. İki kişi + “yüzü biliyor” → karşılıklılık şart.', whyNot: ['たまに = ara sıra; “ara sıra yüzü biliyor” anlamsız, bilmek süreklidir.', 'ついでに = fırsat bulmuşken, bu arada; bir işin yanında başka iş yapmak için kullanılır.', '', 'おもに (主に) = çoğunlukla, başlıca; “çoğunlukla yüzünü biliyor” anlamsız.'] },
          { no: 22, q: '前の人の{発表|はっぴょう}が終わったので、次は私が発表する（　）だ。', opts: ['{線|せん}', '{運|うん}', '{段|だん}', '{番|ばん}'], a: 3, why: '番 ばん = sıra (sıralı işlerde kişinin sırası). 次は私が発表する番だ = sıradaki sunum sırası bende. Örnek: あなたの番です (sıra sende).', whyNot: ['線 せん = çizgi, hat; “sunum yapma çizgisi” anlamsız.', '運 うん = şans/kader; “sunum yapma şansım” 運 ile böyle kurulmaz.', '段 だん = basamak/aşama; “sıra” anlamında kullanılmaz (段階 aşama).', ''] },
          { no: 23, q: 'この{飛行機|ひこうき}に{載|の}せることができる{荷物|にもつ}は、一人20キロ{以内|いない}に（　）されている。', opts: ['{制限|せいげん}', '{禁止|きんし}', '{検査|けんさ}', '{解決|かいけつ}'], a: 0, why: '制限 せいげん = sınırlama. 20キロ以内に制限されている = 20 kg içinde sınırlandırılmış. 以内 (içinde) bir üst sınır verir → 制限. Örnek: 年齢制限 (yaş sınırı).', whyNot: ['', '禁止 きんし = yasak; tamamen yasaklar, “20 kg içinde yasak” mantıksız.', '検査 けんさ = muayene/kontrol; “20 kg içinde kontrol ediliyor” anlam kurmaz.', '解決 かいけつ = çözmek (sorun); bagajla ilgisi yok.'] },
          { no: 24, q: '{砂糖|さとう}か{塩|しお}か分からなかったので、{舌|した}で（　）みた。', opts: ['かじって', 'なめて', 'かんで', 'まぜて'], a: 1, why: 'なめる = yalamak. Şeker mi tuz mu anlamak için dille tatmak = 舌でなめてみた. 舌 (dil) ile yapılan eylem tam olarak budur.', whyNot: ['かじる = kemirmek, ısırarak koparmak (りんごをかじる); dişle yapılır, toza uymaz.', '', 'かむ = çiğnemek/ısırmak; dişle yapılır, 舌で ile uymaz.', 'まぜる = karıştırmak; dille karıştırma anlamsız.'] },
          { no: 25, q: '少し{熱|ねつ}があって、体も（　）ので、今日は仕事を休もうと思う。', opts: ['だるい', 'まぶしい', 'ぬるい', 'にがい'], a: 0, why: 'だるい = halsiz, yorgun ve ağır hissetmek (hastalıkta). Biraz ateş + vücut halsiz → bugün işe gitmeyeyim. Örnek: 体がだるい.', whyNot: ['', 'まぶしい = göz kamaştırıcı (ışık); vücut için kullanılmaz.', 'ぬるい = ılık (su, çay); insan bedeni için kullanılmaz.', 'にがい (苦い) = acı (tat); vücut durumu değil.'] },
        ],
      },
    ],
  },
  {
    id: 'm4',
    part: '文字・語彙',
    title: '問題4 · 言い換え類義',
    how: 'Altı çizili kelimeye anlamca en yakın şıkkı seç. Kelimeyi bilmiyorsan, kanjilerinin anlamından tahmin et (避 kaçınmak + 難 felaket = tahliye). Şıkkı cümleye koyup aynı anlam kalıyor mu kontrol et.',
    groups: [
      {
        items: [
          { no: 26, q: '{皆|みな}さん、[{避難|ひなん}して]ください。', opts: ['ならんで', '入って', 'にげて', '急いで'], a: 2, why: '避難する ひなん = tehlikeden kaçıp güvenli yere sığınmak (deprem, yangın). En yakın anlam にげる (逃げる kaçmak). Örnek: 地震の時は高い所に避難する.', whyNot: ['ならぶ = sıraya girmek; 避難 kaçmak demek, sıraya girmek değil.', '入る = girmek; nereye girildiği belli değil, kaçma anlamı yok.', '', '急ぐ = acele etmek; acele etmek kaçmanın bir parçası olabilir ama 避難 ile eş anlamlı değil.'] },
          { no: 27, q: '何かいい[{案|あん}]はありませんか。', opts: ['ルール', 'アイデア', 'メニュー', 'サービス'], a: 1, why: '案 あん = fikir, öneri, plan. 何かいい案はありませんか = iyi bir fikriniz var mı? ≈ アイデア. Örnek: 提案 (teklif).', whyNot: ['ルール = kural; “iyi bir kural” 案 ile eş anlamlı değil.', '', 'メニュー = menü; restoran listesi, fikir değil.', 'サービス = hizmet/ikram; 案 anlamı yok.'] },
          { no: 28, q: '私が何を言っても、{彼|かれ}はずっと[だまっていた]。', opts: ['話さなかった', '笑わなかった', '動かなかった', '怒らなかった'], a: 0, why: '黙る だまる = susmak, ses çıkarmamak. だまっていた = hep sustu ≈ 話さなかった (konuşmadı). Ne söylesem de konuşmadı.', whyNot: ['', '笑わない = gülmemek; susmak gülmemek demek değil.', '動かない = hareket etmemek; susmakla ilgisi yok.', '怒らない = kızmamak; 黙る söz söylememektir, duygu değil.'] },
          { no: 29, q: 'このやり方が[ベストだ]。', opts: ['最もよい', '最もよくない', '最も{難|むずか}しい', '最も難しくない'], a: 0, why: 'ベスト (best) = en iyi = 最もよい. このやり方がベストだ = bu yöntem en iyisi. 最も = en (superlatif).', whyNot: ['', '最もよくない = en kötü; ベスト’nın zıttı.', '最も難しい = en zor; ベスト zorlukla ilgili değil.', '最も難しくない = en kolay; “en iyi” ile aynı şey değil.'] },
          { no: 30, q: 'お店の人が[{配達|はいたつ}して]くれた。', opts: ['組み立てて', '手伝って', '貸して', '届けて'], a: 3, why: '配達する はいたつ = (ürünü) adrese teslim etmek, dağıtmak ≈ 届ける (ulaştırmak). Örnek: 新聞配達 (gazete dağıtımı), ピザの配達.', whyNot: ['組み立てる = monte etmek, kurmak; teslimattan sonra yapılabilir ama 配達 değil.', '手伝う = yardım etmek; teslim etme anlamı yok.', '貸す = ödünç vermek; 配達 satın alınanı getirmektir.', ''] },
        ],
      },
    ],
  },
  {
    id: 'm5',
    part: '文字・語彙',
    title: '問題5 · 用法',
    how: 'Kelimenin doğru kullanıldığı cümleyi seç. Her şıkta kelimenin yerine bildiğin bir eş anlamlıyı koy: anlamlı olan tek cümle doğrudur. Diğer şıklar başka bir kelimenin işini yaptırıyor.',
    groups: [
      {
        items: [
          {
            no: 31,
            q: '[{診察|しんさつ}]',
            opts: [
              '{警察|けいさつ}は事件があった場所を{注意深|ちゅういぶか}く診察した。',
              '中学時代に星の動きを診察して{記録|きろく}をつけていた。',
              '{担任|たんにん}の先生は生徒から{相談|そうだん}を受け、{丁寧|ていねい}に診察した。',
              '母は医者で、毎日たくさんの{患者|かんじゃ}を診察している。',
            ],
            a: 3,
            why: '診察 しんさつ = doktorun hastayı muayene etmesi. 診 (muayene, 診る みる) + 察 (incelemek). Sadece doktor–hasta ilişkisinde kullanılır: 患者を診察する.', whyNot: ['Polis olay yerini 調べる/捜査する (soruşturur); 診察 sadece doktora özgüdür.', 'Yıldızların hareketi 観察する (gözlemlenir); 診察 değil.', 'Öğretmen öğrencinin 相談に乗る (danışmanlık yapar); muayene etmez.', ''],
          },
          {
            no: 32,
            q: '[行き先]',
            opts: [
              '{教師|きょうし}になるという行き先のために、毎日{頑張|がんば}っている。',
              '{実験|じっけん}の行き先が、思っていたことと{違|ちが}ってびっくりした。',
              '次の旅行の行き先を、{今夜|こんや}家族で話し合うつもりだ。',
              'この映画は見たことがあるので、{内容|ないよう}の行き先は知っている。',
            ],
            a: 2,
            why: '行き先 いきさき = gidilecek yer, varış noktası. 旅行の行き先を話し合う = gezinin nereye olacağını konuşmak. Örnek: 行き先を決める.', whyNot: ['Gelecekteki meslek hedefi 目標 (もくひょう) olur; 行き先 fiziksel bir yerdir.', 'Deneyin sonucu 結果 (けっか) olur; 行き先 kullanılmaz.', '', 'Filmin sonu/içeriğin nasıl biteceği 結末 (けつまつ) olur; 行き先 değil.'],
          },
          {
            no: 33,
            q: '[{取|と}り{消|け}す]',
            opts: [
              '{床|ゆか}に落ちている大きなごみを取り消してから、{掃除機|そうじき}を使った。',
              'サッカーの後、シャワーを{浴|あ}びて{汗|あせ}を取り消した。',
              'このパンはかびが{生|は}えているので、もう取り消したほうがいい。',
              '{都合|つごう}が悪くなったので、レストランの{予約|よやく}を取り消した。',
            ],
            a: 3,
            why: '取り消す = iptal etmek, geri almak (rezervasyon, karar, söz). 予約を取り消す = rezervasyonu iptal etmek ≈ キャンセルする.', whyNot: ['Yerdeki çöp 拾う (toplanır) ya da 片付ける; 取り消す soyut şeyler içindir.', 'Ter 流す (yıkanır) ya da 拭く (silinir); 取り消す olmaz.', 'Küflü ekmek 捨てる (atılır); 取り消す kullanılmaz.', ''],
          },
          {
            no: 34,
            q: '[{共通|きょうつう}]',
            opts: [
              '父は休みの日も、いつもと共通の時間に{寝|ね}ることが多い。',
              '{娘|むすめ}と{息子|むすこ}は、共通の{趣味|しゅみ}を持っていて、とても{仲|なか}がいい。',
              '私と姉は、{周|まわ}りの人から共通の顔だとよく言われる。',
              'あしたも今日と共通の{気温|きおん}で、{暖|あたた}かいそうだ。',
            ],
            a: 1,
            why: '共通 きょうつう = ortak, birden fazla kişi/şeyde bulunan. 共通の趣味 = ortak hobi. Örnek: 共通点 (ortak nokta), 共通語.', whyNot: ['“Her zamanki ile aynı saat” → いつもと同じ時間; 共通 iki ayrı şeyde ortaklık içindir, kıyas değil.', '', '“Benzer yüz” → 似ている顔 ya da 同じ顔; 共通の顔 denmez.', '“Bugünle aynı sıcaklık” → 今日と同じ気温; 共通 kullanılmaz.'],
          },
          {
            no: 35,
            q: '[{詰|つ}める]',
            opts: [
              '旅行に持っていく物をスーツケースに詰めておきます。',
              '味が{薄|うす}かったので、スープに塩とこしょうを詰めました。',
              'お{客|きゃく}さんのコップに水を詰めてください。',
              '{時々|ときどき}{窓|まど}を開けて、{部屋|へや}の中に{新鮮|しんせん}な{空気|くうき}を詰めた。',
            ],
            a: 0,
            why: '詰める つめる = bir kabın içine sıkıca doldurmak/yerleştirmek. スーツケースに詰める = valize doldurmak. Örnek: 箱に詰める, お弁当を詰める.', whyNot: ['', 'Çorbaya tuz 入れる (konur); 詰める katı şeyleri sıkıştırmak içindir.', 'Bardağa su 注ぐ/入れる; sıvı 詰める ile olmaz.', 'Odaya temiz hava 入れる/入れ替える; hava 詰める olmaz.'],
          },
        ],
      },
    ],
  },
]
