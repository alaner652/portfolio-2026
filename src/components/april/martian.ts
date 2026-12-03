const WORDS: [RegExp, string][] = [
  [/這樣子?/g, '醬子'],
  [/那樣子?/g, '釀子'],
  [/什麼/g, '蝦米'],
  [/謝謝/g, '3Q'],
  [/可以/g, '口以'],
  [/不要/g, '表'],
  [/厲害/g, 'ㄅㄧㄤˋ'],
  [/喜歡/g, '洗翻'],
  [/我是/g, '偶素'],
  [/我/g, '偶'],
  [/你/g, 'ㄋ'],
  [/們/g, 'ㄇ'],
  [/的/g, 'ㄉ'],
  [/很/g, '粉'],
  [/嗎/g, 'ㄇ'],
  [/啊/g, 'ㄚ'],
  [/[喔哦]/g, 'ㄛ'],
  [/吧/g, 'ㄅ'],
  [/了(?=[，。！？、；\s]|$)/g, 'ㄌ'],
]
const TAILS = ['ㄛ～', '～^^', '。ㄏㄏ', '。', '！！', '。', '～', '。']

export function martian(text: string) {
  let out = text
  for (const [from, to] of WORDS) out = out.replace(from, to)
  let n = text.length
  return out.replace(/。/g, () => TAILS[n++ % TAILS.length])
}
