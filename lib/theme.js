// Light and dark mode. A visitor's own choice wins, otherwise the site follows the device.
// The switch is in components/ThemeToggle.jsx, the colours are at the top of styles/main.css.

/** Matches --page in main.css. Colours the browser's own bars on phones. */
export const BROWSER_BAR = { light: '#ffffff', dark: '#0b0728' };

/** Runs in <head> before anything is painted, so a page never flashes in the wrong mode. */
export const themeScript = `(function(d){var t;try{t=localStorage.getItem("theme")}catch(e){}if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";d.documentElement.setAttribute("data-theme",t);var m=d.createElement("meta");m.name="theme-color";m.content=t==="dark"?"${BROWSER_BAR.dark}":"${BROWSER_BAR.light}";d.head.appendChild(m)})(document)`;
