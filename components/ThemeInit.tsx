import Script from "next/script";

/** Runs while HTML is parsed so a saved choice applies before the page is painted. */
export function ThemeInit() {
  return (
    // App Router allows beforeInteractive in root layouts; this component is used only there.
    // eslint-disable-next-line @next/next/no-before-interactive-script-outside-document
    <Script
      id="theme-init"
      strategy="beforeInteractive"
      dangerouslySetInnerHTML={{
        __html: `try{var theme=localStorage.getItem('ss-theme');if(theme==='light'||theme==='dark')document.documentElement.dataset.theme=theme}catch(e){}`,
      }}
    />
  );
}
