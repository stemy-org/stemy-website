/** Wraps each word so it can rise out of a mask (used with data-split). */
export default function Split({ text, as: Tag = 'h1', className = '' }) {
  return (
    <Tag className={className} data-split aria-label={text}>
      {text.split(' ').map((word, i) => (
        <span className="w" aria-hidden="true" key={i}>
          <span>{word}</span>{' '}
        </span>
      ))}
    </Tag>
  )
}
