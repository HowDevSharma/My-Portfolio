export type Theme = "light" | "dark";

export const THEME_KEY = "dev-sharma-theme";

/**
 * Runs before paint in <head>. Sets document.documentElement.dataset.theme so the
 * first frame already uses the stored (or system) theme — no flash.
 */
export const themeScript = `try{var t=localStorage.getItem('${THEME_KEY}');if(t!=='light'&&t!=='dark')t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';document.documentElement.dataset.theme=t}catch(e){}`;
