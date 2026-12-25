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

const index = 3;
let component_cache;
const component = async () => component_cache ??= (await import('./_layout.svelte-b0b5af3c.js')).default;
const universal_id = "src/routes/dokter/+layout.js";
<<<<<<<< HEAD:build/server/chunks/3-06661de3.js
const imports = ["_app/immutable/nodes/3.5474401e.js","_app/immutable/chunks/scheduler.58399093.js","_app/immutable/chunks/index.53af2136.js","_app/immutable/chunks/AppShell.9892b86b.js","_app/immutable/chunks/Sidebar.2d3f1659.js","_app/immutable/chunks/each.6186f7ce.js","_app/immutable/chunks/stores.25574ede.js","_app/immutable/chunks/singletons.35e491a8.js","_app/immutable/chunks/index.87639c41.js","_app/immutable/chunks/paths.65acdc5e.js","_app/immutable/chunks/ChatPanel.c998a138.js","_app/immutable/chunks/toast.9573ca74.js","_app/immutable/chunks/layout.2e1f5827.js","_app/immutable/chunks/realtimeConnection.2c212399.js","_app/immutable/chunks/formatters.c9a4971b.js","_app/immutable/chunks/ConnectionStatus.772eb7df.js"];
========
const imports = ["_app/immutable/nodes/3.10d0e1ec.js","_app/immutable/chunks/scheduler.58399093.js","_app/immutable/chunks/index.53af2136.js","_app/immutable/chunks/AppShell.d768aed5.js","_app/immutable/chunks/Sidebar.202a2eea.js","_app/immutable/chunks/each.6186f7ce.js","_app/immutable/chunks/stores.28c3d9ce.js","_app/immutable/chunks/singletons.86f21b76.js","_app/immutable/chunks/index.87639c41.js","_app/immutable/chunks/paths.0bf8db75.js","_app/immutable/chunks/ChatPanel.cf5c728b.js","_app/immutable/chunks/toast.9573ca74.js","_app/immutable/chunks/layout.2e1f5827.js","_app/immutable/chunks/realtimeConnection.2c212399.js","_app/immutable/chunks/formatters.c9a4971b.js","_app/immutable/chunks/ConnectionStatus.772eb7df.js"];
>>>>>>>> a993ea6 (Finish SATUSEHAT Integration):build/server/chunks/3-577242b2.js
const stylesheets = ["_app/immutable/assets/AppShell.04069988.css","_app/immutable/assets/ChatPanel.e1cf91b9.css","_app/immutable/assets/ConnectionStatus.fafdb7e4.css"];
const fonts = [];

export { component, fonts, imports, index, stylesheets, _layout as universal, universal_id };
<<<<<<<< HEAD:build/server/chunks/3-06661de3.js
//# sourceMappingURL=3-06661de3.js.map
========
//# sourceMappingURL=3-577242b2.js.map
>>>>>>>> a993ea6 (Finish SATUSEHAT Integration):build/server/chunks/3-577242b2.js
