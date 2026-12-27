import * as universal from '../entries/pages/dokter/_layout.js';

export const index = 3;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/dokter/_layout.svelte.js')).default;
export { universal };
export const universal_id = "src/routes/dokter/+layout.js";
export const imports = ["_app/immutable/nodes/3.b6fcacc9.js","_app/immutable/chunks/scheduler.83f0f82b.js","_app/immutable/chunks/index.11c5d023.js","_app/immutable/chunks/AppShell.36cbf2c8.js","_app/immutable/chunks/Sidebar.d126d1f2.js","_app/immutable/chunks/each.cb64a28a.js","_app/immutable/chunks/stores.085e298a.js","_app/immutable/chunks/singletons.59896189.js","_app/immutable/chunks/index.bc25389e.js","_app/immutable/chunks/paths.a68a2499.js","_app/immutable/chunks/ChatPanel.c5c4bd05.js","_app/immutable/chunks/toast.c9b980c2.js","_app/immutable/chunks/layout.3a0392c3.js","_app/immutable/chunks/realtimeConnection.16dbba2d.js","_app/immutable/chunks/formatters.20efef7b.js","_app/immutable/chunks/ConnectionStatus.c8eeb089.js"];
export const stylesheets = ["_app/immutable/assets/AppShell.04069988.css","_app/immutable/assets/ChatPanel.e1cf91b9.css","_app/immutable/assets/ConnectionStatus.fafdb7e4.css"];
export const fonts = [];
