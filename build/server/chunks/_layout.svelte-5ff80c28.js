import { c as create_ssr_component, v as validate_component } from './ssr-4a5a9ccc.js';
import { A as AppShell } from './AppShell-1261effa.js';
import { T as Toast } from './ChatPanel-2f12ebf0.js';
import './Sidebar-f8482c22.js';
import './stores-468b91fe.js';
import './layout-6ba2575c.js';
import './index2-bd557b7d.js';
import './ConnectionStatus-7fe602f5.js';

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
//# sourceMappingURL=_layout.svelte-5ff80c28.js.map
