import * as universal from '../entries/pages/admin/_layout.js';

export const index = 2;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/admin/_layout.svelte.js')).default;
export { universal };
export const universal_id = "src/routes/admin/+layout.js";
export const imports = ["_app/immutable/nodes/2.102bfd49.js","_app/immutable/chunks/scheduler.83f0f82b.js","_app/immutable/chunks/index.11c5d023.js","_app/immutable/chunks/ChatPanel.c05ac099.js","_app/immutable/chunks/each.cb64a28a.js","_app/immutable/chunks/toast.c9b980c2.js","_app/immutable/chunks/index.bc25389e.js","_app/immutable/chunks/layout.3a0392c3.js","_app/immutable/chunks/realtimeConnection.16dbba2d.js","_app/immutable/chunks/stores.7b36846b.js","_app/immutable/chunks/singletons.d6d92e45.js","_app/immutable/chunks/paths.5e3dd59f.js","_app/immutable/chunks/constants.98ce1473.js","_app/immutable/chunks/ConnectionStatus.9199199c.js","_app/immutable/chunks/ThemeToggle.84a15195.js","_app/immutable/chunks/theme.891f9ec2.js"];
export const stylesheets = ["_app/immutable/assets/2.5c5ced20.css","_app/immutable/assets/ChatPanel.f817bd9c.css","_app/immutable/assets/ConnectionStatus.d0ba47a7.css","_app/immutable/assets/ThemeToggle.620715d7.css"];
export const fonts = [];
