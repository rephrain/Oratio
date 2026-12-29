import { c as create_ssr_component, v as validate_component } from './ssr-4a5a9ccc.js';
import { A as AppShell } from './AppShell-462cb629.js';
import { T as Toast } from './ChatPanel-d7204a46.js';
import './Sidebar-1263b845.js';
import './stores-468b91fe.js';
import './layout-6ba2575c.js';
import './index2-bd557b7d.js';
import './ConnectionStatus-2b7aff38.js';
import './ThemeToggle-3f055d10.js';

const Layout = create_ssr_component(($$result, $$props, $$bindings, slots) => {
  let user;
  let { data } = $$props;
  if ($$props.data === void 0 && $$bindings.data && data !== void 0)
    $$bindings.data(data);
  user = data?.user;
  return `${validate_component(AppShell, "AppShell").$$render($$result, { user, role: "suster", title: "Suster" }, {}, {
    default: () => {
      return `${slots.default ? slots.default({}) : ``}`;
    }
  })} ${validate_component(Toast, "Toast").$$render($$result, {}, {}, {})}`;
});

export { Layout as default };
//# sourceMappingURL=_layout.svelte-f3015240.js.map
