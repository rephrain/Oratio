

export const index = 12;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/dokter/history/_page.svelte.js')).default;
export const imports = ["_app/immutable/nodes/12.6c405f85.js","_app/immutable/chunks/scheduler.83f0f82b.js","_app/immutable/chunks/index.11c5d023.js","_app/immutable/chunks/globals.7f7f1b26.js","_app/immutable/chunks/each.cb64a28a.js","_app/immutable/chunks/formatters.20efef7b.js","_app/immutable/chunks/RichSelect.1cc3a00d.js","_app/immutable/chunks/SatusehatBadge.4942e695.js","_app/immutable/chunks/constants.98ce1473.js"];
export const stylesheets = ["_app/immutable/assets/RichSelect.e94105dc.css"];
export const fonts = [];
