import * as universal from '../entries/pages/suster/_layout.js';

export const index = 5;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/suster/_layout.svelte.js')).default;
export { universal };
export const universal_id = "src/routes/suster/+layout.js";
export const imports = ["_app/immutable/nodes/5.3d16265d.js","_app/immutable/chunks/scheduler.58399093.js","_app/immutable/chunks/index.53af2136.js","_app/immutable/chunks/AppShell.d16a03bd.js","_app/immutable/chunks/Sidebar.2e7f1790.js","_app/immutable/chunks/each.6186f7ce.js","_app/immutable/chunks/stores.6bfe4ab2.js","_app/immutable/chunks/singletons.42a84e4f.js","_app/immutable/chunks/index.87639c41.js","_app/immutable/chunks/paths.a81d369a.js","_app/immutable/chunks/ChatPanel.cf5c728b.js","_app/immutable/chunks/toast.9573ca74.js","_app/immutable/chunks/layout.2e1f5827.js","_app/immutable/chunks/realtimeConnection.2c212399.js","_app/immutable/chunks/formatters.c9a4971b.js","_app/immutable/chunks/ConnectionStatus.772eb7df.js"];
export const stylesheets = ["_app/immutable/assets/AppShell.04069988.css","_app/immutable/assets/ChatPanel.e1cf91b9.css","_app/immutable/assets/ConnectionStatus.fafdb7e4.css"];
export const fonts = [];
