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

const index = 4;
let component_cache;
const component = async () => component_cache ??= (await import('./_layout.svelte-985996a6.js')).default;
const universal_id = "src/routes/kasir/+layout.js";
const imports = ["_app/immutable/nodes/4.33083c7e.js","_app/immutable/chunks/scheduler.83f0f82b.js","_app/immutable/chunks/index.11c5d023.js","_app/immutable/chunks/ChatPanel.c5c4bd05.js","_app/immutable/chunks/each.cb64a28a.js","_app/immutable/chunks/toast.c9b980c2.js","_app/immutable/chunks/index.bc25389e.js","_app/immutable/chunks/layout.3a0392c3.js","_app/immutable/chunks/realtimeConnection.16dbba2d.js","_app/immutable/chunks/Sidebar.d126d1f2.js","_app/immutable/chunks/stores.085e298a.js","_app/immutable/chunks/singletons.59896189.js","_app/immutable/chunks/paths.a68a2499.js","_app/immutable/chunks/formatters.20efef7b.js"];
const stylesheets = ["_app/immutable/assets/4.250f402a.css","_app/immutable/assets/ChatPanel.e1cf91b9.css"];
const fonts = [];

export { component, fonts, imports, index, stylesheets, _layout as universal, universal_id };
//# sourceMappingURL=4-65f639e2.js.map
