import Cut from '../ui/Cut'
import Photo from '../ui/Photo'
import Ransom from '../ui/Ransom'
import Starburst from '../ui/Starburst'
import SectionWrap from '../shell/SectionWrap'
import { COPY } from '../content'

const D = (ms) => ({ '--d': `${ms}ms` })
const ABI_META = { n: 7, tone: 'cream', label: 'Abi' }
const AWA_META = { n: 8, tone: 'cream', label: 'Awa' }

function Fields({ list }) {
  if (!list || !list.length) return null
  return (
    <dl className="prof-fields a-rise" style={D(700)}>
      {list.map(([k, v]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  )
}

// ---- Bagian 4a: profil Abi ----
export function P07() {
  return (
    <SectionWrap page={ABI_META} className="surface-paper sheet sheet--prof">
      {() => (
        <div className="prof-inner prof-inner--abi">
          <Ransom word="abi" className="prof-name a-drop" />
          <div className="prof-art">
            <Starburst className="prof-burst prof-burst--red a-pop" color="#b3202c" n={13} style={D(240)} />
            <Starburst className="prof-burst prof-burst--grey a-pop" color="#c9bdb0" n={9} inner={42} style={D(380)} />
            <Cut name="man-question" className="prof-fig a-rise" style={D(300)} alt="Tokoh bersandar pada tanda tanya merah" />
            <Cut name="burst" className="prof-lines a-pop" style={D(560)} />
          </div>
          <p className="script prof-tag a-write" style={D(640)}>
            {COPY.profileAbi.tag}
          </p>
          <Fields list={COPY.profileFields.abi} />
        </div>
      )}
    </SectionWrap>
  )
}

// ---- Bagian 4b: profil Awa ----
export function P08() {
  return (
    <SectionWrap page={AWA_META} className="surface-paper sheet sheet--prof">
      {() => (
        <div className="prof-inner prof-inner--awa">
          <Ransom word="awa" className="prof-name a-drop" />
          <div className="prof-art">
            <Starburst className="prof-burst prof-burst--red a-pop" color="#b3202c" n={13} style={D(240)} />
            <Starburst className="prof-burst prof-burst--grey a-pop" color="#c9bdb0" n={9} inner={42} style={D(380)} />
            <Photo id="awa-06" shape="arch" className="prof-photo a-rise tilt-hover" style={D(300)} eager />
            <Cut name="burst" className="prof-lines a-pop" style={D(560)} />
          </div>
          <p className="script prof-tag a-write" style={D(640)}>
            {COPY.profileAwa.tag}
          </p>
          <Fields list={COPY.profileFields.awa} />
        </div>
      )}
    </SectionWrap>
  )
}

export function Ch04() {
  return (
    <div className="duo-grid">
      <P07 />
      <P08 />
    </div>
  )
}
