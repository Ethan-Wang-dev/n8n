import type { BrowserContext } from '@playwright/test';

/** Fraction of the normal debounce time. 0 causes races between a change and its request. */
const DEBOUNCE_MULTIPLIER = 0.2;

const NO_MOTION_CSS = `*, *::before, *::after {
	transition-duration: 0s !important;
	transition-delay: 0s !important;
	animation-duration: 0s !important;
	animation-delay: 0s !important;
	scroll-behavior: auto !important;
}`;

/** Shortens debounces and removes CSS motion, so that a test does not wait for them. */
export async function shortenUiWaits(context: BrowserContext) {
	await context.addInitScript(
		({ multiplier, css }) => {
			// A constructed sheet is not subject to the CSP of the page.
			const sheet = new CSSStyleSheet();
			sheet.replaceSync(css);
			document.adoptedStyleSheets.push(sheet);
			// A sandboxed iframe has no storage.
			try {
				sessionStorage.setItem('N8N_DEBOUNCE_MULTIPLIER', String(multiplier));
			} catch {}
		},
		{ multiplier: DEBOUNCE_MULTIPLIER, css: NO_MOTION_CSS },
	);
}
