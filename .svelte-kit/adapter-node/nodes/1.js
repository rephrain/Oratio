

export const index = 1;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/fallbacks/error.svelte.js')).default;
export const imports = ["_app/immutable/nodes/1.bc5e3a28.js","_app/immutable/chunks/scheduler.58399093.js","_app/immutable/chunks/index.53af2136.js","_app/immutable/chunks/stores.a7632ad7.js","_app/immutable/chunks/singletons.ff17bb66.js","_app/immutable/chunks/index.87639c41.js","_app/immutable/chunks/paths.668015fe.js"];
export const stylesheets = [];
export const fonts = [];
