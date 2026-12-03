import Image from 'next/image'

import { Window } from '@/components/april/Window'
import { getLocale } from '@/i18n/server'

const COPY = {
  zh: {
    profile: '個人檔案',
    rows: [
      ['暱稱', 'small R'],
      ['心情', '粉好 ^^'],
      ['狀態', '寫程式中，勿擾'],
    ],
    hot: '人氣',
    today: '今日人氣',
    total: '累積人氣',
    who: '誰來我家',
    visitors: [
      ['路人甲', '3 分鐘前'],
      ['水瓶座ㄉ女孩', '12 分鐘前'],
      ['阿姨', '今天早上 5:30'],
    ],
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
    ],
    hot: 'Popularity',
    today: 'Visits today',
    total: 'Visits in total',
    who: 'Who Came By',
    visitors: [
      ['passerby', '3 minutes ago'],
      ['aquarius_girl', '12 minutes ago'],
      ['auntie', 'this morning, 5:30'],
    ],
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
