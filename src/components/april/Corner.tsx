import Image from 'next/image'

import { Window } from '@/components/april/Window'
import { SITE_CONFIG } from '@/constants'
import { getLocale } from '@/i18n/server'

const COPY = {
  zh: {
    profile: '個人檔案',
    rows: [
      ['暱稱', 'small R'],
      ['心情', '粉好 ^^'],
      ['狀態', '寫程式中，勿擾'],
      ['興趣', '修東西、騎車、熬夜'],
      ['座右銘', '只要查得到答案，就做得出來'],
    ],
    hot: '人氣',
    today: '今日人氣',
    total: '累積人氣',
    who: '誰來我家',
    visitors: [
      ['路人甲', '3 分鐘前'],
      ['水瓶座ㄉ女孩', '12 分鐘前'],
      ['阿姨', '今天早上 5:30'],
      ['隔壁班ㄉ', '昨天'],
      ['匿名', '很久以前'],
    ],
    music: '背景音樂',
    playing: '♪ 現正播放：bgm01.mid ♪ 請開喇叭 ♪',
    friends: '好友連結',
    album: '相簿：生活照',
    cards: [
      ['lotus', '早安', '平安喜樂'],
      ['sunrise', '認同請分享', '人生就像日出'],
      ['kitten', '今天也要加油ㄛ', '喵'],
      ['sunflower', '向日葵', '永遠向著陽光'],
      ['fireworks', '慶祝本站開張', '歡迎舊雨新知'],
      ['rose-yellow', '送給ㄋ', '收到請回覆'],
    ],
  },
  en: {
    profile: 'My Profile',
    rows: [
      ['Nickname', 'small R'],
      ['Mood', 'great ^^'],
      ['Status', 'coding, do not disturb'],
      ['Hobbies', 'fixing things, riding, staying up'],
      ['Motto', 'if the answer can be found, it can be built'],
    ],
    hot: 'Popularity',
    today: 'Visits today',
    total: 'Visits in total',
    who: 'Who Came By',
    visitors: [
      ['passerby', '3 minutes ago'],
      ['aquarius_girl', '12 minutes ago'],
      ['auntie', 'this morning, 5:30'],
      ['classmate', 'yesterday'],
      ['anonymous', 'a long time ago'],
    ],
    music: 'Background Music',
    playing: '♪ Now playing: bgm01.mid ♪ turn your speakers on ♪',
    friends: 'Friend Links',
    album: 'Album: Daily Life',
    cards: [
      ['lotus', 'Good Morning', 'peace and joy'],
      ['sunrise', 'Share If You Agree', 'life is like a sunrise'],
      ['kitten', 'Do Your Best Today', 'meow'],
      ['sunflower', 'Sunflower', 'always facing the sun'],
      ['fireworks', 'Grand Opening', 'welcome, old friends and new'],
      ['rose-yellow', 'For You', 'please reply when received'],
    ],
  },
}
const LINKS: [string, string | undefined][] = [
  ['GitHub', SITE_CONFIG.github],
  ['Instagram', SITE_CONFIG.instagram],
  ['Threads', SITE_CONFIG.threads],
  ['Discord', SITE_CONFIG.discord],
]

export function Corner() {
  const c = COPY[getLocale()]
  return (
    <section className="wrap grid grid-cols-1 gap-5 py-10 md:grid-cols-3" data-plain="">
      <Window title={c.profile}>
        <table className="web-table">
          <tbody>
            {c.rows.map(([k, v]) => (
              <tr key={k}>
                <th scope="row">{k}</th>
                <td>{v}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Window>
      <div className="grid min-w-0 grid-cols-1 gap-5">
        <Window title={c.hot}>
          <p>
            {c.today}：<b className="april-digits">0000087</b>
          </p>
          <p className="mt-2">
            {c.total}：
            <b className="april-digits" data-april-total="">
              0001337
            </b>
          </p>
        </Window>
        <Window title={c.music}>
          <div className="overflow-hidden">
            <div className="marquee flex w-max whitespace-nowrap">
              <span className="pr-8">{c.playing}</span>
              <span className="pr-8">{c.playing}</span>
            </div>
          </div>
          <div className="mt-2 flex gap-1" aria-hidden="true">
            {['▶', '❚❚', '■', '◀◀', '▶▶'].map((b) => (
              <span key={b} className="web-key">
                {b}
              </span>
            ))}
          </div>
        </Window>
      </div>
      <div className="grid min-w-0 grid-cols-1 gap-5">
        <Window title={c.who}>
          <ul>
            {c.visitors.map(([who, when]) => (
              <li key={who} className="flex justify-between gap-3">
                <span>★ {who}</span>
                <span>{when}</span>
              </li>
            ))}
          </ul>
        </Window>
        <Window title={c.friends}>
          <ul>
            {LINKS.map(([label, href]) =>
              href ? (
                <li key={label}>
                  ☞{' '}
                  <a href={href} target="_blank" rel="noopener noreferrer">
                    {label}
                  </a>
                </li>
              ) : null
            )}
          </ul>
        </Window>
      </div>
      <div className="flex items-end justify-around gap-2 md:col-span-3" aria-hidden="true">
        {(['cut-kitten', 'cut-lotus', 'cut-rose-yellow', 'cut-sunflower'] as const).map(
          (img, i) => (
            <Image
              key={img}
              src={`/april/${img}.png`}
              alt=""
              width={240}
              height={240}
              className={`april-cut april-bob w-[22%] max-w-44 ${i % 2 ? '[animation-delay:.6s]' : ''}`}
            />
          )
        )}
      </div>
      <Window title={c.album} className="md:col-span-3">
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-3">
          {c.cards.map(([img, big, small]) => (
            <li key={img} className="april-card">
              <Image
                src={`/april/${img}.jpg`}
                alt=""
                width={500}
                height={375}
                className="size-full object-cover"
              />
              <strong>{big}</strong>
              <em>{small}</em>
            </li>
          ))}
        </ul>
      </Window>
    </section>
  )
}
