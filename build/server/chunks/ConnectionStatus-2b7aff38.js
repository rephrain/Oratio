import { c as create_ssr_component, a as subscribe, g as add_attribute, f as escape } from './ssr-4a5a9ccc.js';
import { d as connectionStatus } from './ChatPanel-d7204a46.js';

const css = {
  code: ".rt-status-container.svelte-bnza4s.svelte-bnza4s{display:flex;align-items:center;padding:4px 12px;background:rgba(255, 255, 255, 0.6);backdrop-filter:blur(8px);border-radius:100px;border:1px solid rgba(226, 232, 240, 0.8);cursor:help;transition:all 0.3s ease}.rt-status-container.svelte-bnza4s.svelte-bnza4s:hover{background:#fff;box-shadow:0 4px 12px rgba(0, 0, 0, 0.05)}.rt-indicator.svelte-bnza4s.svelte-bnza4s{display:flex;align-items:center;gap:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.05em}.rt-indicator.svelte-bnza4s .material-symbols-outlined.svelte-bnza4s{font-size:16px}.rt-label.svelte-bnza4s.svelte-bnza4s{display:none}@media(min-width: 768px){.rt-label.svelte-bnza4s.svelte-bnza4s{display:block}}.rt-pulse.svelte-bnza4s.svelte-bnza4s{animation:svelte-bnza4s-rtPulse 2s infinite cubic-bezier(0.4, 0, 0.6, 1)}@keyframes svelte-bnza4s-rtPulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:0.5;transform:scale(0.9)}}html.dark .rt-status-container.svelte-bnza4s.svelte-bnza4s{background:rgba(15, 23, 42, 0.78);border-color:rgba(51, 65, 85, 0.85);box-shadow:0 2px 8px rgba(0, 0, 0, 0.25)}html.dark .rt-status-container.svelte-bnza4s.svelte-bnza4s:hover{background:#1e293b;border-color:#475569;box-shadow:0 4px 12px rgba(0, 0, 0, 0.35)}",
  map: null
};
const ConnectionStatus = create_ssr_component(($$result, $$props, $$bindings, slots) => {
  let config;
  let $connectionStatus, $$unsubscribe_connectionStatus;
  $$unsubscribe_connectionStatus = subscribe(connectionStatus, (value) => $connectionStatus = value);
  const STATUS_CONFIG = {
    connecting: {
      icon: "sync",
      label: "Connecting...",
      class: "text-amber-500",
      pulse: true
    },
    connected: {
      icon: "check_circle",
      label: "Real-time Linked",
      class: "text-emerald-500",
      pulse: false
    },
    disconnected: {
      icon: "cloud_off",
      label: "Offline",
      class: "text-slate-400",
      pulse: false
    },
    error: {
      icon: "error",
      label: "Connection Error",
      class: "text-rose-500",
      pulse: true
    }
  };
  $$result.css.add(css);
  config = STATUS_CONFIG[$connectionStatus] || STATUS_CONFIG.disconnected;
  $$unsubscribe_connectionStatus();
  return `<div class="rt-status-container svelte-bnza4s"${add_attribute("title", config.label, 0)}><div class="${"rt-indicator " + escape(config.class, true) + " svelte-bnza4s"}"><span class="${"material-symbols-outlined " + escape(config.pulse ? "rt-pulse" : "", true) + " svelte-bnza4s"}">${escape(config.icon)}</span> <span class="rt-label svelte-bnza4s">${escape(config.label)}</span></div> </div>`;
});

export { ConnectionStatus as C };
//# sourceMappingURL=ConnectionStatus-2b7aff38.js.map
