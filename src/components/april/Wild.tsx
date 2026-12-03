const TOKENS = /[　-鿿＀-￯]|[^\s　-鿿＀-￯]+|\s+/g
const STYLES = 6

export function Wild({ text }: { text: string }) {
  const tokens = text.match(TOKENS) ?? []
  let n = 0
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {tokens.map((tok, i) =>
          /^\s+$/.test(tok) ? (
            ' '
          ) : (
            <span key={i} className={`april-c april-c${n++ % STYLES}`}>
              {tok}
            </span>
          )
        )}
      </span>
    </>
  )
}
