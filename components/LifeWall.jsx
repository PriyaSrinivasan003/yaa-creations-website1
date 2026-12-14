// A tilted wall of photos in four columns that drift in opposite directions, with small corner captions.
// Pure CSS motion; stands still for reduced motion.
const COLS = [
  [['teamlunch', '50% 55%'], ['bday-2', '50% 35%'], ['pongal', '50% 50%'], ['movie', '50% 60%']],
  [['team', '50% 45%'], ['lamp', '50% 38%'], ['medverse', '50% 55%'], ['bday-4', '50% 50%']],
  [['anniversary', '50% 50%'], ['cake', '50% 18%'], ['outing', '50% 50%'], ['bday-1', '50% 35%']],
  [['mensday', '50% 50%'], ['bday-3', '50% 45%'], ['bday-5', '50% 35%'], ['team', '30% 45%']],
];

export default function LifeWall() {
  return (
    <section className="lw" aria-labelledby="lw-title">
      <header className="lw-head">
        <p className="eyebrow">Curated moments</p>
        <h2 id="lw-title">The people behind the product.</h2>
      </header>
      <div className="lw-frame" aria-hidden="true">
        <span className="lw-cap lw-tl">Life at Yaa</span>
        <span className="lw-cap lw-tc">Since 2019</span>
        <span className="lw-cap lw-bl">Rasipuram, Tamil Nadu</span>
        <span className="lw-cap lw-bc">Building with people</span>
        <span className="lw-cap lw-br">Yaa Creations™</span>
        <div className="lw-tilt">
          {COLS.map((col, c) => (
            <div key={c} className={`lw-col ${c % 2 ? 'down' : 'up'}`} style={{ '--t': `${34 + c * 6}s` }}>
              <div className="lw-track">
                {[...col, ...col].map(([name, pos], i) => (
                  <figure key={i} className="lw-tile">
                    <img src={`/life/${name}.jpg`} alt="" loading="lazy" style={{ objectPosition: pos }} />
                  </figure>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
