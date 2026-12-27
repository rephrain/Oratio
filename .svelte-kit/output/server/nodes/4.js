import * as universal from '../entries/pages/kasir/_layout.js';

export const index = 4;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/kasir/_layout.svelte.js')).default;
export { universal };
export const universal_id = "src/routes/kasir/+layout.js";
export const imports = ["_app/immutable/nodes/4.79d55e35.js","_app/immutable/chunks/scheduler.83f0f82b.js","_app/immutable/chunks/index.11c5d023.js","_app/immutable/chunks/ChatPanel.c5c4bd05.js","_app/immutable/chunks/each.cb64a28a.js","_app/immutable/chunks/toast.c9b980c2.js","_app/immutable/chunks/index.bc25389e.js","_app/immutable/chunks/layout.3a0392c3.js","_app/immutable/chunks/realtimeConnection.16dbba2d.js","_app/immutable/chunks/Sidebar.9a304f8f.js","_app/immutable/chunks/stores.6efa438e.js","_app/immutable/chunks/singletons.9975d634.js","_app/immutable/chunks/paths.9416daec.js","_app/immutable/chunks/formatters.20efef7b.js"];
export const stylesheets = ["_app/immutable/assets/4.250f402a.css","_app/immutable/assets/ChatPanel.e1cf91b9.css"];
export const fonts = [];
