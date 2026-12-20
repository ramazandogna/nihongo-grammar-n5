/**
 * Personal source signature — Ramazan Doğan.
 * Portable: copy this file into any project, then
 *   - HTML:    inject `signatureComment()` into the built index.html (see vite.config.ts → onFinished)
 *   - Console: call `printSignature()` once on the client (see main.ts)
 */
const MONOGRAM = `
        .*FV$$MM$$VF*.
     .I$NMVFI*::*IFVMN$I.
    VNMF.            .FMNF
  *NNI  .:.....::.      INN*
 *NM.   *INNN$**FNN$F    .MN*
.NN.      MNNV   FNNN*    .NN
INF       MNN$  .$NN$.     VNI
VNI       MNNMF$NNV.       INV
INV       MNN$.VNNNF       VNI
.NN.      MNN$  :MNNM*    .NN
 *NM.   *IMNNMI:  VNNNV* .MN*
  *NNI   .    .        .INN*
    FNMF.            .IMNF
     .I$NMVFI*::*IFVMN$I.
        .*FV$$MM$$VF*.`

export const signature = {
  name: 'Ramazan Doğan',
  email: 'doganrmzn40@gmail.com',
  portfolio: 'https://ramazandogna.com',
}

const INFO = [
  'R A M A Z A N   D O Ğ A N',
  '──────────────────────────────────────────',
  'Designed & engineered by hand.',
  '',
  `  Mail       ${signature.email}`,
  `  Portfolio  ramazandogna.com`,
  '',
  '  2027 · Built with care, shipped with intent.',
]

/** The block for the top of index.html. */
export function signatureComment(): string {
  const body = ['', ...INFO, '', MONOGRAM.replace(/^\n/, '')].join('\n').split('\n').map((l) => (l ? `  ${l}` : '')).join('\n')
  return `<!--\n${body}\n\n-->`
}

/** A styled greeting for anyone who opens the developer console. */
export function printSignature(): void {
  const gold = 'color:#DA9E37;font-family:ui-monospace,Menlo,monospace;font-size:10px;line-height:1.1'
  const title = 'color:#F4EEE3;font:600 14px/1.6 ui-sans-serif,system-ui;letter-spacing:.25em'
  const text = 'color:#A9BCBF;font:12px/1.6 ui-sans-serif,system-ui'
  const link = 'color:#DA9E37;font:600 12px/1.6 ui-sans-serif,system-ui'
  console.log('%cRAMAZAN DOĞAN', title)
  console.log('%cKaynak koda bakacak kadar meraklıysan, konuşalım.', text)
  console.log(`%cMail       %c${signature.email}`, text, link)
  console.log(`%cPortfolio  %c${signature.portfolio}`, text, link)
  console.log(`%c${MONOGRAM}`, gold)
}
