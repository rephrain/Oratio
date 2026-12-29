
import root from '../root.svelte';
import { set_building } from '__sveltekit/environment';
import { set_assets } from '__sveltekit/paths';
import { set_private_env, set_public_env } from '../../../node_modules/@sveltejs/kit/src/runtime/shared-server.js';

export const options = {
	app_template_contains_nonce: false,
	csp: {"mode":"auto","directives":{"upgrade-insecure-requests":false,"block-all-mixed-content":false},"reportOnly":{"upgrade-insecure-requests":false,"block-all-mixed-content":false}},
	csrf_check_origin: true,
	track_server_fetches: false,
	embedded: false,
	env_public_prefix: 'PUBLIC_',
	env_private_prefix: '',
	hooks: null, // added lazily, via `get_hooks`
	preload_strategy: "modulepreload",
	root,
	service_worker: false,
	templates: {
		app: ({ head, body, assets, nonce, env }) => "<!doctype html>\n<html lang=\"id\">\n\n<head>\n\t<meta charset=\"utf-8\" />\n\t<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\" />\n\t<meta name=\"description\" content=\"Oratio Clinic – Sistem Rekam Medis Kedokteran Gigi\" />\n\t<link rel=\"preconnect\" href=\"https://fonts.googleapis.com\" />\n\t<link rel=\"preconnect\" href=\"https://fonts.gstatic.com\" crossorigin />\n\t<link href=\"https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap\"\n\t\trel=\"stylesheet\" />\n\t<link href=\"https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap\"\n\t\trel=\"stylesheet\" />\n\t<script src=\"https://cdn.tailwindcss.com?plugins=forms,container-queries\"></script>\n\t<script>\n\t\ttailwind.config = {\n\t\t\tdarkMode: \"class\",\n\t\t\ttheme: {\n\t\t\t\textend: {\n\t\t\t\t\tcolors: {\n\t\t\t\t\t\t\"primary\": \"var(--tw-primary)\",\n\t\t\t\t\t\t\"secondary\": \"var(--tw-secondary)\",\n\t\t\t\t\t\t\"accent\": \"var(--tw-accent)\",\n\t\t\t\t\t\t\"forest\": \"var(--tw-forest)\",\n\t\t\t\t\t\t\"background-light\": \"var(--tw-bg-light)\",\n\t\t\t\t\t\t\"background-dark\": \"var(--tw-bg-dark)\",\n\t\t\t\t\t},\n\t\t\t\t\tfontFamily: {\n\t\t\t\t\t\t\"display\": [\"Inter\", \"sans-serif\"]\n\t\t\t\t\t},\n\t\t\t\t\tborderRadius: {\n\t\t\t\t\t\t\"DEFAULT\": \"0.5rem\",\n\t\t\t\t\t\t\"lg\": \"1rem\",\n\t\t\t\t\t\t\"xl\": \"1.5rem\",\n\t\t\t\t\t\t\"2xl\": \"2rem\",\n\t\t\t\t\t\t\"full\": \"9999px\"\n\t\t\t\t\t},\n\t\t\t\t\tkeyframes: {\n\t\t\t\t\t\tfadeInUp: {\n\t\t\t\t\t\t\t'0%': { opacity: '0', transform: 'translateY(20px)' },\n\t\t\t\t\t\t\t'100%': { opacity: '1', transform: 'translateY(0)' },\n\t\t\t\t\t\t},\n\t\t\t\t\t\tfloat: {\n\t\t\t\t\t\t\t'0%, 100%': { transform: 'translate(0, 0)' },\n\t\t\t\t\t\t\t'50%': { transform: 'translate(-20px, 20px)' },\n\t\t\t\t\t\t},\n\t\t\t\t\t\tfloatReverse: {\n\t\t\t\t\t\t\t'0%, 100%': { transform: 'translate(0, 0)' },\n\t\t\t\t\t\t\t'50%': { transform: 'translate(20px, -20px)' },\n\t\t\t\t\t\t}\n\t\t\t\t\t},\n\t\t\t\t\tanimation: {\n\t\t\t\t\t\tfadeInUp: 'fadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',\n\t\t\t\t\t\tfloat: 'float 20s ease-in-out infinite',\n\t\t\t\t\t\tfloatReverse: 'floatReverse 25s ease-in-out infinite',\n\t\t\t\t\t}\n\t\t\t\t},\n\t\t\t},\n\t\t}\n\t</script>\n\t<style>\n\t\t:root {\n\t\t\t--tw-primary: #3b82f6;\n\t\t\t--tw-secondary: #E0E0E0;\n\t\t\t--tw-accent: #0ea5e9;\n\t\t\t--tw-forest: #064E3B;\n\t\t\t--tw-bg-light: #f8fafc;\n\t\t\t--tw-bg-dark: #0f172a;\n\t\t}\n\t</style>\n\t<script>\n\t\t(function () {\n\t\t\ttry {\n\t\t\t\tvar saved = localStorage.getItem('oratio-theme');\n\t\t\t\tvar isDark = saved === 'dark' || (!saved && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);\n\t\t\t\tif (isDark) {\n\t\t\t\t\tdocument.documentElement.classList.add('dark');\n\t\t\t\t\tdocument.documentElement.style.colorScheme = 'dark';\n\t\t\t\t}\n\t\t\t} catch (e) {}\n\t\t})();\n\t</script>\n\t<title>Oratio Clinic</title>\n\t" + head + "\n</head>\n\n<body data-sveltekit-preload-data=\"hover\">\n\t<div style=\"display: contents\">" + body + "</div>\n</body>\n\n</html>",
		error: ({ status, message }) => "<!doctype html>\n<html lang=\"en\">\n\t<head>\n\t\t<meta charset=\"utf-8\" />\n\t\t<title>" + message + "</title>\n\n\t\t<style>\n\t\t\tbody {\n\t\t\t\t--bg: white;\n\t\t\t\t--fg: #222;\n\t\t\t\t--divider: #ccc;\n\t\t\t\tbackground: var(--bg);\n\t\t\t\tcolor: var(--fg);\n\t\t\t\tfont-family:\n\t\t\t\t\tsystem-ui,\n\t\t\t\t\t-apple-system,\n\t\t\t\t\tBlinkMacSystemFont,\n\t\t\t\t\t'Segoe UI',\n\t\t\t\t\tRoboto,\n\t\t\t\t\tOxygen,\n\t\t\t\t\tUbuntu,\n\t\t\t\t\tCantarell,\n\t\t\t\t\t'Open Sans',\n\t\t\t\t\t'Helvetica Neue',\n\t\t\t\t\tsans-serif;\n\t\t\t\tdisplay: flex;\n\t\t\t\talign-items: center;\n\t\t\t\tjustify-content: center;\n\t\t\t\theight: 100vh;\n\t\t\t\tmargin: 0;\n\t\t\t}\n\n\t\t\t.error {\n\t\t\t\tdisplay: flex;\n\t\t\t\talign-items: center;\n\t\t\t\tmax-width: 32rem;\n\t\t\t\tmargin: 0 1rem;\n\t\t\t}\n\n\t\t\t.status {\n\t\t\t\tfont-weight: 200;\n\t\t\t\tfont-size: 3rem;\n\t\t\t\tline-height: 1;\n\t\t\t\tposition: relative;\n\t\t\t\ttop: -0.05rem;\n\t\t\t}\n\n\t\t\t.message {\n\t\t\t\tborder-left: 1px solid var(--divider);\n\t\t\t\tpadding: 0 0 0 1rem;\n\t\t\t\tmargin: 0 0 0 1rem;\n\t\t\t\tmin-height: 2.5rem;\n\t\t\t\tdisplay: flex;\n\t\t\t\talign-items: center;\n\t\t\t}\n\n\t\t\t.message h1 {\n\t\t\t\tfont-weight: 400;\n\t\t\t\tfont-size: 1em;\n\t\t\t\tmargin: 0;\n\t\t\t}\n\n\t\t\t@media (prefers-color-scheme: dark) {\n\t\t\t\tbody {\n\t\t\t\t\t--bg: #222;\n\t\t\t\t\t--fg: #ddd;\n\t\t\t\t\t--divider: #666;\n\t\t\t\t}\n\t\t\t}\n\t\t</style>\n\t</head>\n\t<body>\n\t\t<div class=\"error\">\n\t\t\t<span class=\"status\">" + status + "</span>\n\t\t\t<div class=\"message\">\n\t\t\t\t<h1>" + message + "</h1>\n\t\t\t</div>\n\t\t</div>\n\t</body>\n</html>\n"
	},
	version_hash: "1u2exek"
};

export function get_hooks() {
	return import("../../../src/hooks.server.js");
}

export { set_assets, set_building, set_private_env, set_public_env };
