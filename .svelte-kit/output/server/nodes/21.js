

export const index = 21;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/login/_page.svelte.js')).default;
export const imports = ["_app/immutable/nodes/21.61c49318.js","_app/immutable/chunks/scheduler.83f0f82b.js","_app/immutable/chunks/index.11c5d023.js","_app/immutable/chunks/navigation.272357c9.js","_app/immutable/chunks/singletons.59896189.js","_app/immutable/chunks/index.bc25389e.js","_app/immutable/chunks/paths.a68a2499.js"];
export const stylesheets = ["_app/immutable/assets/21.a530ebe6.css"];
export const fonts = [];
