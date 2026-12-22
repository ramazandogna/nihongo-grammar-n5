<script setup lang="ts">
import { ref } from 'vue'
import { BaseButton } from 'rei-kit'
import { ClipboardCheck, Flame, Play, TriangleAlert } from 'lucide-vue-next'

import MasteryQuiz from './MasteryQuiz.vue'
import StudyHeader from './StudyHeader.vue'
import type { Question } from '@/engine/mastery'

/**
 * Last-hours N3 grammar pills: each block teaches 3 points, then its check
 * questions run in MasteryQuiz, the site's one test engine (shuffled
 * options, each question right twice, misses come back, saved and resumed,
 * filed in the history under n3acil:<block> / n3acil:all).
 */
type Pill = { g: string; m: string; ex: string; tip: string }
type Q = { q: string; opts: string[]; a: number; why: string }
type Block = { title: string; pills: Pill[]; quiz: Q[] }

const HOT: [string, string][] = [
  ['〜ように (amaç / 言う)', 'fiil gelir · 〜ないように · 早く来るように言った'],
  ['〜ような + isim', 'isim gelir · 夢のような話'],
  ['〜たばかり / 〜たところ', 'daha yeni oldu · ところ = az önce, tam şimdi'],
  ['〜はず / 〜わけ', 'はず = mantıkla öyle olmalı · わけではない = öyle değil aslında'],
  ['〜によって', 'arkada 違う/変わる varsa · edilgende yapan kişi'],
  ['〜ことになる / 〜ことにする', 'başkası karar verdi / ben karar verdim'],
  ['〜てしまう / 〜ちゃう', 'tamamen bitti · istemeden oldu (pişmanlık)'],
  ['〜ておく', 'önceden hazırlık: 予約しておく'],
  ['〜ば〜ほど', 'ne kadar …se o kadar: 練習すればするほど'],
  ['〜ないで / 〜なくて', 'ないで = yapmadan (eylem) · なくて = yapmadığı için (sebep/duygu)'],
  ['〜そうだ (görünüş vs duyum)', '降りそう = yağacak gibi · 降るそうだ = yağacakmış (duydum)'],
  ['なA + な / で / だが', 'isim önü な · bağla で · ama だが (なが ✗)'],
  ['Keigo eşleri', 'いらっしゃる/参る · 召し上がる/いただく · ご覧になる/拝見する · おっしゃる/申す'],
  ['〜させてください', 'izin ver de yapayım · させられる = zorla yaptırıldım'],
  ['Cümle sıralama (★)', 'önce ★ kutusunu değil, kalıp çiftini bul: 〜ば＋〜ほど, 名詞＋のような gibi; sonra ★ işaretle'],
]

const BLOCKS: Block[] = [
  {
    title: 'Sık karışanlar 1 · のは / ように / ような',
    pills: [
      { g: '～のは', m: 'Cümleyi isim yapar: “…mak / …dığı şey/kişi/neden”', ex: '昨日駅で会ったのは田中さんです。', tip: 'Kişi/yer/zaman/neden öne çıkarılıyorsa SADECE の (こと olmaz). 大変だ gibi yorumda のは/ことは ikisi de olur.' },
      { g: '～ように', m: '“…sın/…ebilsin diye” · 言う/頼む ile “…mesini (söyledi)”', ex: '子どもにも読めるように、ふりがなをつけた。', tip: 'Arkası FİİL → ように. 読める/わかる/ない gibi iradesiz fiille ために değil ように. 「早く来るように言った」.' },
      { g: '～ような + İSİM', m: '“…gibi olan (isim)” / ～ような気がする', ex: '子どものような笑い方', tip: 'Arkası İSİM → ような. (笑い方 isim!) Kural: fiil→ように, isim→ような.' },
    ],
    quiz: [
      { q: 'この写真を撮った（　）、私の父です。', opts: ['のは', 'ことは', 'ものは', 'ようは'], a: 0, why: 'Kişi çıkarılıyor → のは (こと kişi gösteremez).' },
      { q: '医者に、たばこをやめる（　）言われた。', opts: ['ために', 'ように', 'ような', 'のは'], a: 1, why: 'Söylenen içerik/dolaylı emir → ように.' },
      { q: '夢の（　）話を聞いた。', opts: ['ように', 'ような', 'ために', 'のに'], a: 1, why: 'Arkası isim (話) → ような.' },
    ],
  },
  {
    title: 'Sık karışanlar 2 · な-sıfat: な / で / なのに',
    pills: [
      { g: 'なA + な (isim・ので・のに・はず)', m: 'Bağlanınca “な” gelir', ex: '静かなので、勉強しやすい。', tip: 'Tuzak: 静かだので ✗. İsim/ので/のに/はず/ようだ önünde → な.' },
      { g: 'なA + で', m: '“… ve …” (sıralama) / “…olduğu için”', ex: 'この町は静かで、交通も便利です。', tip: 'İki cümleyi bağlıyorsan → で. 静かな、交通も ✗.' },
      { g: 'N / なA + なのに', m: '“…olduğu halde (beklenenin tersi)”', ex: '有名なのに、全然混んでいない。', tip: 'Tuzak: だから seçmek. Sonuç TERS ise なのに; isim de alır: 日曜日なのに働く.' },
    ],
    quiz: [
      { q: '彼女は親切（　）人です。', opts: ['だ', 'な', 'で', 'の'], a: 1, why: 'İsim önünde → な.' },
      { q: 'この部屋は（　）、明るい。', opts: ['きれいで', 'きれいな', 'きれいだ', 'きれいに'], a: 0, why: 'İki sıfatı bağlama (ve) → で.' },
      { q: '今日は日曜日（　）、会社に行かなければならない。', opts: ['だから', 'なので', 'なのに', 'で'], a: 2, why: 'Pazar ama çalışıyor → ters → なのに.' },
    ],
  },
  {
    title: 'Sık karışanlar 3 · だが / が / によって',
    pills: [
      { g: 'N / なA + だが', m: 'Yazı dili “ama, fakat”', ex: 'この町は静かだが、少し不便だ。', tip: 'Tuzak: 静かなが ✗. な fazla koyma: isim/なA + だが.' },
      { g: '～が (zıtlık)', m: '“…, ama …” / A は…が、B は…', ex: '兄は背が高いが、弟は低い。', tip: 'Tuzak: ので seçmek. İki taraf ZIT ise → が.' },
      { g: '～によって', m: '“…e göre (değişir)” · araç · neden · edilgende yapan', ex: '国によって習慣が違います。', tip: 'Arkada 違う/変わる/異なる varsa → によって (に対して değil).' },
    ],
    quiz: [
      { q: '値段は店（　）違います。', opts: ['に対して', 'によって', 'について', 'にとって'], a: 1, why: '違う → によって.' },
      { q: '彼は学生（　）、もう会社を経営している。', opts: ['なが', 'だが', 'なので', 'で'], a: 1, why: 'İsim + だが (なが ✗).' },
      { q: '日本語は話せる（　）、書くのは苦手だ。', opts: ['ので', 'が', 'から', 'ように'], a: 1, why: 'Zıtlık → が.' },
    ],
  },
  {
    title: 'Kesin çıkar · てしまう / ておく / ないで・なくて',
    pills: [
      { g: 'V-て しまう (ちゃう)', m: '“tamamen …dı” / “istemeden …dı, eyvah”', ex: '財布を忘れてしまった。', tip: 'Pişmanlık/bitirme. 食べちゃった = 食べてしまった.' },
      { g: 'V-て おく (とく)', m: '“önceden …ıp hazır et / öyle bırak”', ex: '旅行の前にホテルを予約しておく。', tip: 'Hazırlık sinyali: 前に, 〜まで. 窓を開けておく = açık bırak.' },
      { g: 'V-ないで / V-なくて', m: 'ないで: “…madan (yap)” · なくて: “…madığı için (duygu)”', ex: '朝ご飯を食べないで来た。/ 会えなくて残念だ。', tip: 'Arkada duygu (残念・困る・心配) → なくて. Eylem → ないで.' },
    ],
    quiz: [
      { q: '電車に傘を忘れて（　）。', opts: ['おいた', 'しまった', 'みた', 'あった'], a: 1, why: 'İstemeden, eyvah → てしまった.' },
      { q: 'お客さんが来る前に、部屋を掃除して（　）。', opts: ['しまう', 'おこう', 'いる', 'くる'], a: 1, why: 'Önceden hazırlık → ておく.' },
      { q: '試験に合格でき（　）、がっかりした。', opts: ['ないで', 'なくて', 'ずに', 'ないように'], a: 1, why: 'Arkada duygu → なくて.' },
    ],
  },
  {
    title: 'Kesin çıkar · そうだ / ば〜ほど / ことにする',
    pills: [
      { g: 'V-ます kökü + そうだ vs 普通形 + そうだ', m: '降りそう = “yağacak gibi (görüyorum)” · 降るそうだ = “yağacakmış (duydum)”', ex: '雨が降りそうだ。/ 明日は雨が降るそうだ。', tip: 'Kök + そう = gözlem. Tam fiil + そうだ = duyum (らしい gibi). いい→よさそう, ない→なさそう.' },
      { g: '〜ば 〜ほど', m: '“ne kadar …se o kadar …”', ex: '練習すればするほど上手になる。', tip: 'Aynı kelime iki kez: 高ければ高いほど. Sıralama sorusunda çift olarak ara.' },
      { g: 'V-る ことにする / ことにしている', m: 'kendi kararım / kendime kural edindim', ex: '毎朝走ることにしている。', tip: 'ことになっている = kural öyle (başkası koydu).' },
    ],
    quiz: [
      { q: 'このケーキ、おいし（　）ですね。', opts: ['そう', 'いそう', 'らしい', 'よう'], a: 0, why: 'い-sıfat: い düşer + そう → おいしそう.' },
      { q: '天気予報によると、明日は晴れる（　）。', opts: ['そうだ', 'ようにする', 'ことにする', 'ばかりだ'], a: 0, why: 'Duyum (haber) → 普通形 + そうだ.' },
      { q: '考えれば考える（　）わからなくなる。', opts: ['だけ', 'ほど', 'ばかり', 'まで'], a: 1, why: '〜ば〜ほど.' },
    ],
  },
  {
    title: '1 · Zaman ve an',
    pills: [
      { g: 'V-た + ところ', m: '“az önce …dı” (eylem yeni bitti)', ex: '今、帰ったところです。', tip: 'V-る ところ = tam yapmak üzere · V-ている ところ = tam yaparken.' },
      { g: 'V-た + とたん(に)', m: '“…r …maz (beklenmedik bir şey oldu)”', ex: '立ったとたん、倒れた。', tip: 'Sonuç kişinin iradesi DIŞINDA olur. Emir/istek gelmez.' },
      { g: 'V-ている / V-る + うちに', m: '“…iken (fırsat kaçmadan)” / “…derken farkına varmadan”', ex: '若いうちに留学したい。', tip: 'うちに = durum bitmeden. 前に ile karışır ama うちに “fırsat” vurgular.' },
    ],
    quiz: [
      { q: '家を出た（　）、雨が降り出した。', opts: ['とたん', 'うちに', 'ところに', 'あいだ'], a: 0, why: 'Çıkar çıkmaz, beklenmedik olay → とたん.' },
      { q: '温かい（　）食べてください。', opts: ['とたん', 'うちに', 'ところ', 'ばかり'], a: 1, why: 'Soğumadan, fırsat varken → うちに.' },
      { q: '今ちょうど駅に着いた（　）です。', opts: ['うち', 'とたん', 'ところ', 'ほど'], a: 2, why: 'V-た ところ = az önce oldu.' },
    ],
  },
  {
    title: '2 · ばかり ailesi',
    pills: [
      { g: 'V-た + ばかり', m: '“daha yeni …dı” (konuşanın hissi: çok yakın)', ex: '日本に来たばかりです。', tip: 'たところ = saniyeler önce, objektif. たばかり = günler/aylar da olabilir, öznel.' },
      { g: 'V-て + ばかりいる', m: '“hep / sürekli …yor” (eleştiri)', ex: '弟は寝てばかりいる。', tip: 'Negatif ton: sadece bunu yapıyor.' },
      { g: 'N / V + ばかりでなく', m: '“sadece … değil, … da”', ex: '英語ばかりでなく、中国語も話せる。', tip: '= だけでなく. Arkadan genelde も gelir.' },
    ],
    quiz: [
      { q: 'この靴は先週買った（　）なのに、もう壊れた。', opts: ['ところ', 'ばかり', 'うち', 'とたん'], a: 1, why: '“Daha yeni aldım ama” — öznel yakınlık + なのに → ばかり.' },
      { q: 'ゲームを（　）いないで、勉強しなさい。', opts: ['して', 'してばかり', 'するばかり', 'したばかり'], a: 1, why: 'Hep oyun oynama → てばかりいる.' },
      { q: '彼は歌（　）、ダンスも上手だ。', opts: ['ばかりか', 'ばかりに', 'ところか', 'うちに'], a: 0, why: 'ばかりか = sadece değil (ばかりでなく ile aynı).' },
    ],
  },
  {
    title: '3 · Olasılık ve kesinlik',
    pills: [
      { g: '〜はずだ / はずがない', m: '“…olması gerekir (mantıkla)” / “…olamaz”', ex: '鍵はかばんにあるはずだ。', tip: 'Gerekçeye dayalı tahmin. はずがない = imkânsız.' },
      { g: '〜わけだ', m: '“yani … demek ki / o yüzden”', ex: '10年住んでいたのか。日本語が上手なわけだ。', tip: 'Bir bilgiden sonuç/açıklama çıkarırsın: “ha, o yüzden”.' },
      { g: '〜わけではない', m: '“… demek değil / her zaman değil” (kısmi ret)', ex: '嫌いなわけではない。', tip: 'Tam ret DEĞİL, yumuşak: “öyle değil aslında”. わけにはいかない = (vicdanen) yapamam.' },
    ],
    quiz: [
      { q: '彼は8時に出たから、もう着いている（　）。', opts: ['わけではない', 'はずだ', 'ことだ', 'ものか'], a: 1, why: 'Mantıklı çıkarım → はずだ.' },
      { q: '肉を全然食べない（　）が、あまり好きじゃない。', opts: ['はずがない', 'わけではない', 'わけだ', 'ことはない'], a: 1, why: 'Kısmi ret: hiç yemiyor değilim → わけではない.' },
      { q: '明日は大事な会議だから、休む（　）。', opts: ['わけにはいかない', 'わけだ', 'はずだ', 'ことになる'], a: 0, why: 'Koşullar izin vermiyor → わけにはいかない.' },
    ],
  },
  {
    title: '4 · Görünüş: よう / らしい / っぽい',
    pills: [
      { g: '〜ようだ / みたいだ', m: '“…gibi görünüyor” (kendi gözlemin)', ex: '誰もいないようだ。', tip: 'みたい = konuşma dili. Benzetme de olur: 夢のようだ.' },
      { g: '〜らしい', m: '“duyduğuma göre …” / N らしい = “tam bir N’e yakışır”', ex: '明日は雪らしい。/ 男らしい人', tip: 'Bilgi dışarıdan gelir. N らしい = tipik özellik.' },
      { g: '〜っぽい / 〜がち', m: 'っぽい: “…ımsı, …a benzer” · がち: “…maya meyilli (kötü)”', ex: '忘れっぽい。/ 病気がち', tip: 'がち hep olumsuz eğilim: 遅れがち, 曇りがち.' },
    ],
    quiz: [
      { q: 'ニュースによると、台風が来る（　）。', opts: ['っぽい', 'らしい', 'がちだ', 'ようにする'], a: 1, why: 'Kaynak dışarıda (haber) → らしい.' },
      { q: '冬は風邪を引き（　）だ。', opts: ['がち', 'っぽい', 'らしい', 'よう'], a: 0, why: 'Olumsuz eğilim, V-ます kökü + がち.' },
      { q: 'まるで夢の（　）。', opts: ['らしい', 'ようだ', 'っぽい', 'がちだ'], a: 1, why: 'まるで + 〜のようだ = benzetme.' },
    ],
  },
  {
    title: '5 · Amaç ve değişim',
    pills: [
      { g: 'V-る / V-ない + ように', m: '“…sın diye / …mesin diye” (amaç, iradesiz fiil)', ex: '忘れないようにメモする。', tip: 'ために = iradeli fiil (行くために). ように = olası/iradesiz (わかる, できる, V-ない).' },
      { g: 'V-る ようになる', m: '“…r hale geldi” (yetenek/alışkanlık değişimi)', ex: '泳げるようになった。', tip: 'ようにする = bilinçli çaba göster: 毎日歩くようにしている.' },
      { g: 'V-る ことになる / ことにする', m: 'ことになる: başkası/koşullar karar verdi · ことにする: ben karar verdim', ex: '来月転勤することになった。', tip: 'İş/okul kararları genelde ことになった.' },
    ],
    quiz: [
      { q: '漢字が読める（　）、毎日練習している。', opts: ['ために', 'ように', 'ことに', 'ばかりに'], a: 1, why: '読める iradesiz/potansiyel → ように.' },
      { q: '健康のために、毎朝野菜を食べる（　）。', opts: ['ようになっている', 'ようにしている', 'ことになった', 'ばかりだ'], a: 1, why: 'Bilinçli alışkanlık → ようにしている.' },
      { q: '会社の都合で、大阪に引っ越す（　）。', opts: ['ことにした', 'ことになった', 'ようにした', 'わけだ'], a: 1, why: 'Karar başkasının (şirket) → ことになった.' },
    ],
  },
  {
    title: '6 · Koşul ve zıtlık',
    pills: [
      { g: '〜ても / 〜たとしても', m: '“…sa bile”', ex: '雨が降っても行く。', tip: 'たとえ〜ても kalıbı çok çıkar.' },
      { g: '〜のに', m: '“…dığı halde” (hayal kırıklığı/şaşkınlık)', ex: '約束したのに来なかった。', tip: 'Sonuç cümlesi emir/istek OLAMAZ (けど/が ile fark).' },
      { g: '〜さえ〜ば', m: '“sadece … olsa yeter”', ex: '時間さえあれば、できる。', tip: 'N さえ = bile: 名前さえ書けない.' },
    ],
    quiz: [
      { q: 'たとえ反対され（　）、留学するつもりだ。', opts: ['たら', 'ても', 'のに', 'ば'], a: 1, why: 'たとえ〜ても = …se bile.' },
      { q: 'せっかく作った（　）、誰も食べなかった。', opts: ['のに', 'ても', 'さえ', 'ように'], a: 0, why: 'Hayal kırıklığı → のに.' },
      { q: 'この薬を飲み（　）すれば、治りますよ。', opts: ['ても', 'さえ', 'こそ', 'だけ'], a: 1, why: 'V-ます kökü + さえ + すれば.' },
    ],
  },
  {
    title: '7 · Edilgen / ettirgen / keigo',
    pills: [
      { g: 'Edilgen 〜られる (迷惑の受身)', m: '“başıma … geldi” (zarar gördüm)', ex: '雨に降られた。/ 弟にケーキを食べられた。', tip: 'Zarar gören özne は, yapan に ile.' },
      { g: 'Ettirgen 〜させる / させてください', m: '“yaptırmak/izin vermek” · させてください = “izin verin de yapayım”', ex: '私に説明させてください。', tip: 'させられる = zorla yaptırıldım: 歌わされた.' },
      { g: 'Keigo: お〜になる / お〜する', m: 'お〜になる = onların eylemi (yüceltme) · お〜する = benim eylemim (alçakgönüllü)', ex: '先生がお帰りになる。/ 私がお持ちします。', tip: 'いらっしゃる/参る, おっしゃる/申す, ご覧になる/拝見する, 召し上がる/いただく.' },
    ],
    quiz: [
      { q: '電車の中で足を（　）、痛かった。', opts: ['踏んだ', '踏まれて', '踏ませて', '踏ませられ'], a: 1, why: 'Zarar gören ben → edilgen 踏まれる.' },
      { q: 'すみません、少し考え（　）ください。', opts: ['られて', 'させて', 'させられて', 'て'], a: 1, why: 'İzin isteği → させてください.' },
      { q: '先生、この資料はもう（　）か。', opts: ['拝見しました', 'ご覧になりました', 'お見しました', '見させました'], a: 1, why: 'Öğretmenin eylemi → yüceltme ご覧になる.' },
    ],
  },
  {
    title: '8 · Sık çıkan ifadeler',
    pills: [
      { g: '〜ことはない', m: '“…mana gerek yok”', ex: '心配することはない。', tip: '〜ないことはない = …mıyor değil (yapabilirim aslında).' },
      { g: '〜ものだ', m: '“genel doğru / öyledir” · V-た ものだ = “eskiden çok …rdık”', ex: '子供の頃よく遊んだものだ。', tip: 'Nostalji: たものだ. Tavsiye: 〜ものだ = öyle yapılır.' },
      { g: '〜に対して / 〜について / 〜によって', m: 'に対して: …a karşı/yönelik · について: hakkında · によって: …e göre/tarafından/sayesinde', ex: '国によって習慣が違う。', tip: 'Edilgende yapan kişi (yazar, mucit) によって: 漱石によって書かれた.' },
    ],
    quiz: [
      { q: 'まだ時間があるから、急ぐ（　）よ。', opts: ['ものだ', 'ことはない', 'わけだ', 'はずだ'], a: 1, why: 'Gerek yok → ことはない.' },
      { q: '学生のころは、よく徹夜した（　）。', opts: ['ことだ', 'ものだ', 'わけだ', 'ところだ'], a: 1, why: 'Nostalji → たものだ.' },
      { q: 'この寺は、有名な建築家（　）建てられた。', opts: ['について', 'に対して', 'によって', 'にとって'], a: 2, why: 'Edilgende yapan → によって.' },
    ],
  },
]

/** Question keys: `<block>-<question>`. */
const keyOf = (bi: number, qi: number) => `${bi}-${qi}`
const qOf = (k: string) => {
  const [bi, qi] = k.split('-').map(Number)
  return { b: BLOCKS[bi!]!, q: BLOCKS[bi!]!.quiz[qi!]! }
}
const ALL = BLOCKS.flatMap((b, bi) => b.quiz.map((_, qi) => keyOf(bi, qi)))
const build = (k: string): Question => {
  const { b, q } = qOf(k)
  return {
    kind: b.title.replace(/^★\s*/, ''),
    prompt: q.q,
    size: 'jp',
    options: q.opts,
    answer: q.a,
    explain: q.why,
    stat: { label: q.q, path: [b.title] },
  }
}
const label = (k: string) => qOf(k).q.q

const running = ref<{ key: string; title: string; pool: string[] } | null>(null)
function start(bi: number | null) {
  running.value =
    bi === null
      ? { key: 'n3acil:all', title: 'Tüm mini testler', pool: ALL }
      : { key: `n3acil:${bi}`, title: BLOCKS[bi]!.title, pool: BLOCKS[bi]!.quiz.map((_, qi) => keyOf(bi, qi)) }
  window.scrollTo({ top: 0 })
}
</script>

<template>
  <template v-if="running">
    <StudyHeader :title="running.title" sub="Her soruyu iki kez doğru bil." @back="running = null" />
    <MasteryQuiz :key="running.key" :pool="running.pool" :build="build" :storage-key="running.key" :label="label" />
  </template>
  <div v-else class="surface rounded-card border-primary border-2 p-3">
    <p class="text-ink-soft mt-2 text-sm">
      Her blok: 3 kalıp (ne anlam katar + tuzak) → mini test. Testler sitenin tüm testleriyle aynı: her soruyu iki kez
      doğru bil, yanlış geri gelir, kaldığın yerden devam eder.
    </p>
    <BaseButton block class="mt-3" @click="start(null)">
      <ClipboardCheck class="size-4" aria-hidden="true" />Tüm mini testleri çöz ({{ ALL.length }} soru)
    </BaseButton>
    <section class="mt-3">
      <h3 class="text-primary mb-1 flex items-center gap-1.5 font-bold"><Flame class="size-4 shrink-0" aria-hidden="true" />Kesin çıkar · 30 saniyelik hap listesi</h3>
      <ul class="grid gap-1 text-[15px] leading-snug">
        <li v-for="[g, m] in HOT" :key="g"><b class="font-jp">{{ g }}</b> → <span class="font-jp">{{ m }}</span></li>
      </ul>
    </section>
    <section v-for="(b, bi) in BLOCKS" :key="b.title" class="mt-4">
      <h3 class="text-primary mb-2 font-bold">{{ b.title }}</h3>
      <ul class="grid gap-2">
        <li v-for="p in b.pills" :key="p.g" class="bg-muted rounded-control p-2 text-[15px] leading-snug">
          <p class="font-jp font-bold">{{ p.g }}</p>
          <p>→ {{ p.m }}</p>
          <p class="font-jp">例: {{ p.ex }}</p>
          <p class="text-ink-soft flex items-start gap-1 text-sm"><TriangleAlert class="mt-0.5 size-3.5 shrink-0" aria-hidden="true" /><span>{{ p.tip }}</span></p>
        </li>
      </ul>
      <BaseButton variant="secondary" block class="mt-2" @click="start(bi)">
        <Play class="size-4" aria-hidden="true" />Mini test · {{ b.quiz.length }} soru
      </BaseButton>
    </section>
  </div>
</template>
