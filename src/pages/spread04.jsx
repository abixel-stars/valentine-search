import Cut from '../ui/Cut'
import Photo from '../ui/Photo'
import Ransom from '../ui/Ransom'
import Starburst from '../ui/Starburst'
import { COPY } from '../content'

const D = (ms) => ({ '--d': `${ms}ms` })

function Fields({ list }) {
  if (!list || !list.length) return null
  return (
    <dl className="prof-fields a-rise" style={D(1400)}>
      {list.map(([k, v]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  )
}

// ---- Halaman 7: profil Abi (belum ada foto Abi: tokoh tanda tanya yang bersandar) ----
export function P07() {
  return (
    <div className="pg pg-prof pg-prof--abi">
      <Ransom word="abi" className="prof-name a-drop" />
      <div className="prof-art">
        <Starburst className="prof-burst prof-burst--red a-pop" color="#b3202c" n={13} style={D(400)} />
        <Starburst className="prof-burst prof-burst--grey a-pop" color="#c9bdb0" n={9} inner={42} style={D(650)} />
        <Cut name="man-question" className="prof-fig a-rise" style={D(500)} alt="Tokoh bersandar pada tanda tanya merah" />
        <Cut name="burst" className="prof-lines a-pop" style={D(1100)} />
      </div>
      <p className="script prof-tag a-write" style={D(1300)}>
        {COPY.profileAbi.tag}
      </p>
      <Fields list={COPY.profileFields.abi} />
    </div>
  )
}

// ---- Halaman 8: profil Awa, foto dalam bingkai lengkung stiker ----
export function P08() {
  return (
    <div className="pg pg-prof pg-prof--awa">
      <Ransom word="awa" className="prof-name a-drop" />
      <div className="prof-art">
        <Starburst className="prof-burst prof-burst--red a-pop" color="#b3202c" n={13} style={D(400)} />
        <Starburst className="prof-burst prof-burst--grey a-pop" color="#c9bdb0" n={9} inner={42} style={D(650)} />
        <Photo id="awa-06" shape="arch" className="prof-photo a-rise tilt-hover" style={D(500)} eager />
        <Cut name="burst" className="prof-lines a-pop" style={D(1100)} />
      </div>
      <p className="script prof-tag a-write" style={D(1300)}>
        {COPY.profileAwa.tag}
      </p>
      <Fields list={COPY.profileFields.awa} />
    </div>
  )
}
