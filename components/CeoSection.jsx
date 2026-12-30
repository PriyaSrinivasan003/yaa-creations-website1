// "Meet the CEO" on the About page: a portrait, his story, three milestones and the belief that guides the company.
const FACTS = [['2011', 'First software job'], ['2019', 'Yaa Creations begins'], ['25+', 'People on the team']];

export default function CeoSection() {
  return (
    <section className="section ceo" aria-labelledby="ceo-title">
      <div className="wrap ceo-grid">
        <figure className="ceo-photo" data-rv="">
          <img src="/eswaran.jpg" alt="Eswaran Arumugam, Co-Founder and CEO" width="400" height="500" loading="lazy" decoding="async" />
        </figure>
        <div data-rv="" style={{ '--d': '100ms' }}>
          <p className="eyebrow">Meet the CEO</p>
          <h2 id="ceo-title">Eswaran Arumugam</h2>
          <p className="ceo-role">Co-Founder and CEO, Yaa Creations</p>
          <p className="ceo-text">Eswaran comes from Pallipatti, a village in Namakkal district. He studied at a government school, went on to complete a B.Sc and MCA, and joined a Chennai software startup in 2011 on a salary of Rs 3,500. Over nine years he grew from Junior Software Developer to Technical Lead.</p>
          <p className="ceo-text">He started Yaa Creations with Rs 1 lakh from his brother and two laptops. Lockdowns, debt and an unpaid client nearly ended it. His family stood by him, new projects arrived, and the team grew year after year.</p>
          <ul className="ceo-facts" aria-label="Milestones">
            {FACTS.map(([big, small]) => <li key={big}><b>{big}</b><span>{small}</span></li>)}
          </ul>
          <blockquote>
            <p>World-class software does not have to come from a big city or a big company.</p>
            <footer>His belief</footer>
          </blockquote>
        </div>
      </div>
    </section>
  );
}
