

export const index = 1;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/fallbacks/error.svelte.js')).default;
export const imports = ["_app/immutable/nodes/1.5d7c69f3.js","_app/immutable/chunks/scheduler.58399093.js","_app/immutable/chunks/index.53af2136.js","_app/immutable/chunks/stores.25574ede.js","_app/immutable/chunks/singletons.35e491a8.js","_app/immutable/chunks/index.87639c41.js","_app/immutable/chunks/paths.65acdc5e.js"];
export const stylesheets = [];
export const fonts = [];
