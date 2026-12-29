import { c as create_ssr_component, a as subscribe, g as add_attribute, f as escape } from './ssr-4a5a9ccc.js';
import { w as writable } from './index2-bd557b7d.js';

function getInitialTheme() {
  return "light";
}
const theme = writable(getInitialTheme());
const css = {
  code: ".theme-toggle.svelte-le10r6.svelte-le10r6{position:relative;display:inline-flex;align-items:center;width:58px;height:30px;padding:3px;border-radius:9999px;border:1px solid #cbd5e1;background:linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%);cursor:pointer;flex-shrink:0;transition:background 0.35s ease, border-color 0.35s ease, box-shadow 0.35s ease;box-shadow:inset 0 1px 2px rgba(15, 23, 42, 0.08)}.theme-toggle.svelte-le10r6.svelte-le10r6:hover{border-color:#94a3b8;box-shadow:0 0 0 3px rgba(59, 130, 246, 0.12), inset 0 1px 2px rgba(15, 23, 42, 0.08)}.theme-toggle.svelte-le10r6.svelte-le10r6:focus-visible{outline:none;box-shadow:0 0 0 3px rgba(59, 130, 246, 0.35)}.theme-toggle.is-dark.svelte-le10r6.svelte-le10r6{border-color:#334155;background:linear-gradient(135deg, #0f172a 0%, #1e293b 100%);box-shadow:inset 0 1px 3px rgba(0, 0, 0, 0.45)}.theme-toggle.is-dark.svelte-le10r6.svelte-le10r6:hover{border-color:#475569;box-shadow:0 0 0 3px rgba(99, 102, 241, 0.2), inset 0 1px 3px rgba(0, 0, 0, 0.45)}.theme-track-icon.svelte-le10r6.svelte-le10r6{position:absolute;top:50%;transform:translateY(-50%);display:flex;align-items:center;justify-content:center;pointer-events:none;transition:opacity 0.25s ease, transform 0.35s ease}.theme-track-icon.svelte-le10r6 .material-symbols-outlined.svelte-le10r6{font-size:13px}.theme-track-icon.sun.svelte-le10r6.svelte-le10r6{left:8px;color:#f59e0b;opacity:0.3}.theme-track-icon.moon.svelte-le10r6.svelte-le10r6{right:8px;color:#64748b;opacity:0.7}.theme-toggle.is-dark.svelte-le10r6 .theme-track-icon.sun.svelte-le10r6{opacity:0.55;color:#fbbf24}.theme-toggle.is-dark.svelte-le10r6 .theme-track-icon.moon.svelte-le10r6{opacity:0.25}.theme-thumb.svelte-le10r6.svelte-le10r6{position:relative;z-index:1;width:22px;height:22px;border-radius:9999px;background:#ffffff;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 6px rgba(15, 23, 42, 0.18), 0 1px 2px rgba(15, 23, 42, 0.12);transform:translateX(0) rotate(0deg);transition:transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1), background-color 0.3s ease, box-shadow 0.3s ease}.theme-toggle.is-dark.svelte-le10r6 .theme-thumb.svelte-le10r6{transform:translateX(28px) rotate(360deg);background:linear-gradient(135deg, #6366f1 0%, #3b82f6 100%);box-shadow:0 2px 8px rgba(99, 102, 241, 0.45)}.theme-thumb-icon.svelte-le10r6.svelte-le10r6{font-size:14px;color:#f59e0b;transition:color 0.3s ease, transform 0.35s ease}.theme-toggle.is-dark.svelte-le10r6 .theme-thumb-icon.svelte-le10r6{color:#ffffff}",
  map: null
};
const ThemeToggle = create_ssr_component(($$result, $$props, $$bindings, slots) => {
  let isDark;
  let $theme, $$unsubscribe_theme;
  $$unsubscribe_theme = subscribe(theme, (value) => $theme = value);
  let { className = "" } = $$props;
  if ($$props.className === void 0 && $$bindings.className && className !== void 0)
    $$bindings.className(className);
  $$result.css.add(css);
  isDark = $theme === "dark";
  $$unsubscribe_theme();
  return `<button type="button" role="switch"${add_attribute("aria-checked", isDark, 0)} class="${"theme-toggle " + escape(isDark ? "is-dark" : "", true) + " " + escape(className, true) + " svelte-le10r6"}"${add_attribute("title", isDark ? "Switch to Light Mode" : "Switch to Dark Mode", 0)}${add_attribute("aria-label", isDark ? "Switch to Light Mode" : "Switch to Dark Mode", 0)}><span class="theme-track-icon sun svelte-le10r6" aria-hidden="true" data-svelte-h="svelte-bfa3z0"><span class="material-symbols-outlined svelte-le10r6">light_mode</span></span> <span class="theme-track-icon moon svelte-le10r6" aria-hidden="true" data-svelte-h="svelte-kbxel3"><span class="material-symbols-outlined svelte-le10r6">dark_mode</span></span> <span class="theme-thumb svelte-le10r6" aria-hidden="true"><span class="material-symbols-outlined theme-thumb-icon svelte-le10r6">${escape(isDark ? "dark_mode" : "light_mode")}</span></span> </button>`;
});

export { ThemeToggle as T };
//# sourceMappingURL=ThemeToggle-3f055d10.js.map
