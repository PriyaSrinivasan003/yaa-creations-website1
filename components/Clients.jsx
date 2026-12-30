// Client logos: each on a plate of its own colour.
// Add a client: put the logo in public/clients/ and add a row. `py` and `px` trim logos whose files have wide margins.
const CLIENTS = [
  { name: 'Sathyabama Institute of Science and Technology', short: 'Sathyabama', type: 'Education', src: '/clients/sathyabama.png', width: 800, height: 206, bg: '#821237' },
  { name: 'Aavin', short: 'Aavin', type: 'Dairy', src: '/clients/aavin.png', width: 447, height: 447, bg: '#fff', py: '2%', px: '20%' },
  { name: 'Polyhills FR-PVC Insulated Wires & Cables', short: 'Polyhills', type: 'Manufacturing', src: '/clients/polyhills.png', width: 458, height: 116, bg: '#cd0001' },
  { name: 'Bells n Rings Matrimony & Wedding Planners', short: 'Bells n Rings', type: 'Matrimony & events', src: '/clients/bells-n-rings.png', width: 300, height: 283, bg: '#fff', py: '4%', px: '18%' },
];

export default function Clients() {
  return (
    <section className="clients" aria-labelledby="clients-title">
      <div className="wrap">
        <header className="section-head">
          <p className="eyebrow">Trusted by</p>
          <h2 id="clients-title">Organisations that build with us.</h2>
        </header>
        <ul className="client-grid rule-grid">
          {CLIENTS.map((c) => (
            <li key={c.src} className="client">
                <div className="client-plate" style={{ '--tile': c.bg, '--py': c.py, '--px': c.px }}>
                  <img src={c.src} width={c.width} height={c.height} alt={c.name} loading="lazy" decoding="async" />
                </div>
                <p className="client-meta"><b>{c.short}</b><span>{c.type}</span></p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
