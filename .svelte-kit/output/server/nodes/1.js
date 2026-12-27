

export const index = 1;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/fallbacks/error.svelte.js')).default;
export const imports = ["_app/immutable/nodes/1.463a1f33.js","_app/immutable/chunks/scheduler.83f0f82b.js","_app/immutable/chunks/index.11c5d023.js","_app/immutable/chunks/stores.085e298a.js","_app/immutable/chunks/singletons.59896189.js","_app/immutable/chunks/index.bc25389e.js","_app/immutable/chunks/paths.a68a2499.js"];
export const stylesheets = [];
export const fonts = [];
