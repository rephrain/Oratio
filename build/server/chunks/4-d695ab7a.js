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
const component = async () => component_cache ??= (await import('./_layout.svelte-de2fa442.js')).default;
const universal_id = "src/routes/kasir/+layout.js";
<<<<<<<< HEAD:build/server/chunks/4-d695ab7a.js
const imports = ["_app/immutable/nodes/4.7115eb19.js","_app/immutable/chunks/scheduler.58399093.js","_app/immutable/chunks/index.53af2136.js","_app/immutable/chunks/ChatPanel.c998a138.js","_app/immutable/chunks/each.6186f7ce.js","_app/immutable/chunks/toast.9573ca74.js","_app/immutable/chunks/index.87639c41.js","_app/immutable/chunks/layout.2e1f5827.js","_app/immutable/chunks/realtimeConnection.2c212399.js","_app/immutable/chunks/Sidebar.2d3f1659.js","_app/immutable/chunks/stores.25574ede.js","_app/immutable/chunks/singletons.35e491a8.js","_app/immutable/chunks/paths.65acdc5e.js","_app/immutable/chunks/formatters.c9a4971b.js"];
========
const imports = ["_app/immutable/nodes/4.1cace956.js","_app/immutable/chunks/scheduler.58399093.js","_app/immutable/chunks/index.53af2136.js","_app/immutable/chunks/ChatPanel.cf5c728b.js","_app/immutable/chunks/each.6186f7ce.js","_app/immutable/chunks/toast.9573ca74.js","_app/immutable/chunks/index.87639c41.js","_app/immutable/chunks/layout.2e1f5827.js","_app/immutable/chunks/realtimeConnection.2c212399.js","_app/immutable/chunks/Sidebar.202a2eea.js","_app/immutable/chunks/stores.28c3d9ce.js","_app/immutable/chunks/singletons.86f21b76.js","_app/immutable/chunks/paths.0bf8db75.js","_app/immutable/chunks/formatters.c9a4971b.js"];
>>>>>>>> a993ea6 (Finish SATUSEHAT Integration):build/server/chunks/4-ad52b136.js
const stylesheets = ["_app/immutable/assets/4.250f402a.css","_app/immutable/assets/ChatPanel.e1cf91b9.css"];
const fonts = [];

export { component, fonts, imports, index, stylesheets, _layout as universal, universal_id };
<<<<<<<< HEAD:build/server/chunks/4-d695ab7a.js
//# sourceMappingURL=4-d695ab7a.js.map
========
//# sourceMappingURL=4-ad52b136.js.map
>>>>>>>> a993ea6 (Finish SATUSEHAT Integration):build/server/chunks/4-ad52b136.js
