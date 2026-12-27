const load = async ({ fetch }) => {
  const res = await fetch("/api/auth/me");
  if (res.ok) {
    const data = await res.json();
    return { user: data.user };
  }
  return { user: null };
};

var _layout = /*#__PURE__*/Object.freeze({
  __proto__: null,
  load: load
});

const index = 5;
let component_cache;
const component = async () => component_cache ??= (await import('./_layout.svelte-5ff80c28.js')).default;
const universal_id = "src/routes/suster/+layout.js";
const imports = ["_app/immutable/nodes/5.18748870.js","_app/immutable/chunks/scheduler.83f0f82b.js","_app/immutable/chunks/index.11c5d023.js","_app/immutable/chunks/AppShell.08cf1e76.js","_app/immutable/chunks/Sidebar.9a304f8f.js","_app/immutable/chunks/each.cb64a28a.js","_app/immutable/chunks/stores.6efa438e.js","_app/immutable/chunks/singletons.9975d634.js","_app/immutable/chunks/index.bc25389e.js","_app/immutable/chunks/paths.9416daec.js","_app/immutable/chunks/ChatPanel.c5c4bd05.js","_app/immutable/chunks/toast.c9b980c2.js","_app/immutable/chunks/layout.3a0392c3.js","_app/immutable/chunks/realtimeConnection.16dbba2d.js","_app/immutable/chunks/formatters.20efef7b.js","_app/immutable/chunks/ConnectionStatus.c8eeb089.js"];
const stylesheets = ["_app/immutable/assets/AppShell.04069988.css","_app/immutable/assets/ChatPanel.e1cf91b9.css","_app/immutable/assets/ConnectionStatus.fafdb7e4.css"];
const fonts = [];

export { component, fonts, imports, index, stylesheets, _layout as universal, universal_id };
//# sourceMappingURL=5-a6093c41.js.map
