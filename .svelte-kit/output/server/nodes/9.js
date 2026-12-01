

export const index = 9;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/dokter/_page.svelte.js')).default;
export const imports = ["_app/immutable/nodes/9.c8b4c083.js","_app/immutable/chunks/scheduler.58399093.js","_app/immutable/chunks/each.6186f7ce.js","_app/immutable/chunks/index.53af2136.js","_app/immutable/chunks/navigation.88b2429e.js","_app/immutable/chunks/singletons.42a84e4f.js","_app/immutable/chunks/index.87639c41.js","_app/immutable/chunks/paths.a81d369a.js","_app/immutable/chunks/realtimeStore.86029615.js","_app/immutable/chunks/realtimeConnection.2c212399.js","_app/immutable/chunks/formatters.c9a4971b.js"];
export const stylesheets = ["_app/immutable/assets/DataTable.70755a72.css"];
export const fonts = [];
