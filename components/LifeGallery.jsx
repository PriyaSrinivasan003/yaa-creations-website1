// Life at Yaa: the editorial header. The photos live in LifeFolder, below.
export default function LifeGallery() {
  return (
    <header className="lf-top">
      <div className="lf-cell lf-kicker">
        <p className="eyebrow">Life at Yaa</p>
        <p className="mono">Since 2019</p>
      </div>
      <h1 className="lf-title">Work hard. <span className="accent">Celebrate harder.</span></h1>
      <div className="lf-cell lf-side">
        <p>Festivals, launches, outings and the small wins in between, from our office in Rasipuram.</p>
        <a className="btn btn-solid btn-small" href="#folder">See every moment</a>
      </div>
    </header>
  );
}
