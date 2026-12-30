// Two files, one for each mode. styles/main.css shows the right one.
export default function Logo({ alt = 'Yaa Creations. We Make IT Happen' }) {
  return (
    <>
      <img className="logo-light-mode" src="/logo.svg" alt={alt} width="165" height="48" />
      <img className="logo-dark-mode" src="/logo-light.webp" alt={alt} width="880" height="275" />
    </>
  );
}
