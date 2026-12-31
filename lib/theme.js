// Light and dark mode. Light is the default; dark only when the visitor picks it.
// The switch is in components/ThemeToggle.jsx, the colours are at the top of styles/main.css.

/** Matches --page in main.css. Colours the browser's own bars on phones. */
export const BROWSER_BAR = { light: '#ffffff', dark: '#0b0728' };

/** Runs in <head> before anything is painted, so a page never flashes in the wrong mode. */
export const themeScript = `(function(d){var t;try{t=localStorage.getItem("theme")}catch(e){}if(t!=="dark")t="light";d.documentElement.setAttribute("data-theme",t);var m=d.createElement("meta");m.name="theme-color";m.content=t==="dark"?"${BROWSER_BAR.dark}":"${BROWSER_BAR.light}";d.head.appendChild(m)})(document)`;
