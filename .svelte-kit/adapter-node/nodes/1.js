

export const index = 1;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/fallbacks/error.svelte.js')).default;
export const imports = ["_app/immutable/nodes/1.3cbf76d8.js","_app/immutable/chunks/scheduler.83f0f82b.js","_app/immutable/chunks/index.11c5d023.js","_app/immutable/chunks/stores.7b36846b.js","_app/immutable/chunks/singletons.d6d92e45.js","_app/immutable/chunks/index.bc25389e.js","_app/immutable/chunks/paths.5e3dd59f.js"];
export const stylesheets = [];
export const fonts = [];
