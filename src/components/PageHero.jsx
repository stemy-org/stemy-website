import Split from './Split'
import { SpeedLines, InkPhoto } from './Ink'
import { accentVars } from '../lib/ink'

/** Every inner page opens like a comic cover: issue tag, popping title, narration box, inked photo. */
export default function PageHero({ kicker, title, intro, image, accent, cx }) {
  const style = { ...(accent ? accentVars(accent) : {}), '--cx': cx || (image ? '72%' : '82%') }
  return (
    <section className={`cover ${image ? '' : 'cover--plain'}`} style={style}>
      <SpeedLines className="cover__lines" seed={title.length} spin />
      <div className="wrap cover__inner">
        <div>
          {kicker && <p className="tag" data-reveal>{kicker}</p>}
          <Split text={title} className="shout cover__title" />
          {intro && <p className="narr cover__intro" data-reveal>{intro}</p>}
        </div>
        {image && (
          <div className="cover__art" data-reveal>
            <InkPhoto src={image} duo />
            <span className="tag tag--green">STEMY · Louisville</span>
          </div>
        )}
      </div>
    </section>
  )
}
