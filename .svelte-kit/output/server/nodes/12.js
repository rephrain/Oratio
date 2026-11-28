

export const index = 12;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/dokter/patient/_patientId_/_page.svelte.js')).default;
export const imports = ["_app/immutable/nodes/12.2f097ded.js","_app/immutable/chunks/scheduler.58399093.js","_app/immutable/chunks/index.53af2136.js","_app/immutable/chunks/stores.a7632ad7.js","_app/immutable/chunks/singletons.ff17bb66.js","_app/immutable/chunks/index.87639c41.js","_app/immutable/chunks/paths.668015fe.js","_app/immutable/chunks/DataTable.1981236b.js","_app/immutable/chunks/each.6186f7ce.js","_app/immutable/chunks/formatters.c9a4971b.js"];
export const stylesheets = ["_app/immutable/assets/DataTable.70755a72.css"];
export const fonts = [];
