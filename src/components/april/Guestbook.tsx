import { getLocale } from '@/i18n/server'

const POSTS = {
  zh: {
    title: '留言板',
    note: '留言請注意網路禮儀，版主每天都會來看ㄛ～',
    rows: [
      ['路人甲', '偶做專機來按讚'],
      ['水瓶座ㄉ女孩', '安安～路過幫推，版主粉ㄅㄧㄤˋ'],
      ['阿姨', '早安，平安喜樂，認同請分享'],
      ['隔壁班ㄉ', '借分享 3Q～記得回訪偶ㄉ網誌ㄛ ^^'],
      ['匿名', '這個網頁素用蝦米做ㄉ？口以教偶ㄇ Orz'],
    ],
  },
  en: {
    title: 'Guestbook',
    note: 'Please be polite. The webmaster reads every message.',
    rows: [
      ['passerby', 'i took a private jet here just to press like'],
      ['aquarius_girl', 'hiii just passing by, webmaster is so cool'],
      ['auntie', 'good morning, peace and joy, share if you agree'],
      ['classmate', 'sharing this thx, pls visit my blog too ^^'],
      ['anonymous', 'what did u make this page with?? teach me Orz'],
    ],
  },
}

export function Guestbook() {
  const c = POSTS[getLocale()]
  return (
    <section className="wrap pb-16" data-plain="">
      <h2 className="text-h2 font-black">{c.title}</h2>
      <table className="april-guestbook mt-6 w-full">
        <tbody>
          {c.rows.map(([who, text], i) => (
            <tr key={who}>
              <th scope="row">
                {i + 1}F {who}
              </th>
              <td>{text}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-3 text-sm">{c.note}</p>
    </section>
  )
}
