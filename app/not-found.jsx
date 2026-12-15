import Link from 'next/link';

export const metadata = {
  title: 'Page not found | Yaa Creations',
  robots: { index: false },
};

export default function NotFound() {
  return (
    <main id="main" className="nf">
      <div className="nf-orbit" aria-hidden="true">
        <span className="nf-planet" />
        <span className="nf-ring" />
        <span className="nf-ring two" />
      </div>
      <div className="wrap nf-body">
        <p className="eyebrow">Error 404</p>
        <h1 className="mono nf-code" aria-label="404"><span>4</span><span>0</span><span>4</span></h1>
        <h2>This page took a wrong turn.</h2>
        <p>The link may be old, or the address mistyped. Everything we build is still one click away.</p>
        <div className="nf-links">
          <Link className="btn btn-solid" href="/">Back to home</Link>
          <Link className="btn btn-line" href="/products">Our products</Link>
          <Link className="btn btn-line" href="/contact">Contact us</Link>
        </div>
      </div>
    </main>
  );
}
