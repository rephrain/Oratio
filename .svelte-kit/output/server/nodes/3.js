import * as universal from '../entries/pages/dokter/_layout.js';

export const index = 3;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/dokter/_layout.svelte.js')).default;
export { universal };
export const universal_id = "src/routes/dokter/+layout.js";
<<<<<<< HEAD
export const imports = ["_app/immutable/nodes/3.5474401e.js","_app/immutable/chunks/scheduler.58399093.js","_app/immutable/chunks/index.53af2136.js","_app/immutable/chunks/AppShell.9892b86b.js","_app/immutable/chunks/Sidebar.2d3f1659.js","_app/immutable/chunks/each.6186f7ce.js","_app/immutable/chunks/stores.25574ede.js","_app/immutable/chunks/singletons.35e491a8.js","_app/immutable/chunks/index.87639c41.js","_app/immutable/chunks/paths.65acdc5e.js","_app/immutable/chunks/ChatPanel.c998a138.js","_app/immutable/chunks/toast.9573ca74.js","_app/immutable/chunks/layout.2e1f5827.js","_app/immutable/chunks/realtimeConnection.2c212399.js","_app/immutable/chunks/formatters.c9a4971b.js","_app/immutable/chunks/ConnectionStatus.772eb7df.js"];
=======
export const imports = ["_app/immutable/nodes/3.10d0e1ec.js","_app/immutable/chunks/scheduler.58399093.js","_app/immutable/chunks/index.53af2136.js","_app/immutable/chunks/AppShell.d768aed5.js","_app/immutable/chunks/Sidebar.202a2eea.js","_app/immutable/chunks/each.6186f7ce.js","_app/immutable/chunks/stores.28c3d9ce.js","_app/immutable/chunks/singletons.86f21b76.js","_app/immutable/chunks/index.87639c41.js","_app/immutable/chunks/paths.0bf8db75.js","_app/immutable/chunks/ChatPanel.cf5c728b.js","_app/immutable/chunks/toast.9573ca74.js","_app/immutable/chunks/layout.2e1f5827.js","_app/immutable/chunks/realtimeConnection.2c212399.js","_app/immutable/chunks/formatters.c9a4971b.js","_app/immutable/chunks/ConnectionStatus.772eb7df.js"];
>>>>>>> a993ea6 (Finish SATUSEHAT Integration)
export const stylesheets = ["_app/immutable/assets/AppShell.04069988.css","_app/immutable/assets/ChatPanel.e1cf91b9.css","_app/immutable/assets/ConnectionStatus.fafdb7e4.css"];
export const fonts = [];
