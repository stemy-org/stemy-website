import { Fragment } from 'react'

/** Wraps each word so it can rise out of a mask (used with data-split). */
export default function Split({ text, as: Tag = 'h1', className = '' }) {
  // The space goes between the words: inside an inline-block .w it would collapse to nothing.
  return (
    <Tag className={className} data-split aria-label={text}>
      {text.split(' ').map((word, i) => (
        <Fragment key={i}>
          {i > 0 && ' '}
          <span className="w" aria-hidden="true"><span>{word}</span></span>
        </Fragment>
      ))}
    </Tag>
  )
}
