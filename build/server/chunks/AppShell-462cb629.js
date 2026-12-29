import { c as create_ssr_component, a as subscribe, f as escape, v as validate_component, g as add_attribute } from './ssr-4a5a9ccc.js';
import { S as Sidebar } from './Sidebar-1263b845.js';
import { b as isSidebarOpen, c as isSidebarHidden, i as isMobileSidebarOpen, h as headerTitle, d as isPatientProfileOpen, a as isProfileModalOpen } from './layout-6ba2575c.js';
import { C as ChatPanel, N as NotificationPanel, c as chatView, a as isChatOpen, i as isNotificationOpen, u as unreadNotificationCount, b as unreadCount, P as ProfileModal } from './ChatPanel-d7204a46.js';
import { C as ConnectionStatus } from './ConnectionStatus-2b7aff38.js';
import { T as ThemeToggle } from './ThemeToggle-3f055d10.js';
import { p as page } from './stores-468b91fe.js';

const css = {
  code: ".chat-unread-indicator.svelte-a8zrpm{position:absolute;top:0;right:0;background:#ef4444;color:white;font-size:0.6rem;font-weight:700;min-width:18px;height:18px;border-radius:9px;display:flex;align-items:center;justify-content:center;padding:0 4px;border:2px solid white;line-height:1;animation:svelte-a8zrpm-badgePop 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)}@keyframes svelte-a8zrpm-badgePop{from{transform:scale(0)}to{transform:scale(1)}}.notif-unread-indicator.svelte-a8zrpm{position:absolute;top:0;right:0;background:linear-gradient(135deg, #6366f1, #4f46e5);color:white;font-size:0.6rem;font-weight:700;min-width:18px;height:18px;border-radius:9px;display:flex;align-items:center;justify-content:center;padding:0 4px;border:2px solid white;line-height:1;animation:svelte-a8zrpm-badgePop 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)}",
  map: null
};
const Header = create_ssr_component(($$result, $$props, $$bindings, slots) => {
  let $isSidebarHidden, $$unsubscribe_isSidebarHidden;
  let $$unsubscribe_isMobileSidebarOpen;
  let $headerTitle, $$unsubscribe_headerTitle;
  let $$unsubscribe_isPatientProfileOpen;
  let $$unsubscribe_chatView;
  let $$unsubscribe_isChatOpen;
  let $$unsubscribe_isNotificationOpen;
  let $unreadNotificationCount, $$unsubscribe_unreadNotificationCount;
  let $unreadCount, $$unsubscribe_unreadCount;
  let $$unsubscribe_isProfileModalOpen;
  $$unsubscribe_isSidebarHidden = subscribe(isSidebarHidden, (value) => $isSidebarHidden = value);
  $$unsubscribe_isMobileSidebarOpen = subscribe(isMobileSidebarOpen, (value) => value);
  $$unsubscribe_headerTitle = subscribe(headerTitle, (value) => $headerTitle = value);
  $$unsubscribe_isPatientProfileOpen = subscribe(isPatientProfileOpen, (value) => value);
  $$unsubscribe_chatView = subscribe(chatView, (value) => value);
  $$unsubscribe_isChatOpen = subscribe(isChatOpen, (value) => value);
  $$unsubscribe_isNotificationOpen = subscribe(isNotificationOpen, (value) => value);
  $$unsubscribe_unreadNotificationCount = subscribe(unreadNotificationCount, (value) => $unreadNotificationCount = value);
  $$unsubscribe_unreadCount = subscribe(unreadCount, (value) => $unreadCount = value);
  $$unsubscribe_isProfileModalOpen = subscribe(isProfileModalOpen, (value) => value);
  let { user = null } = $$props;
  if ($$props.user === void 0 && $$bindings.user && user !== void 0)
    $$bindings.user(user);
  $$result.css.add(css);
  $$unsubscribe_isSidebarHidden();
  $$unsubscribe_isMobileSidebarOpen();
  $$unsubscribe_headerTitle();
  $$unsubscribe_isPatientProfileOpen();
  $$unsubscribe_chatView();
  $$unsubscribe_isChatOpen();
  $$unsubscribe_isNotificationOpen();
  $$unsubscribe_unreadNotificationCount();
  $$unsubscribe_unreadCount();
  $$unsubscribe_isProfileModalOpen();
  return `<header class="top-header transition-all duration-300"><div class="flex items-center gap-3 flex-1 min-w-0 max-w-2xl">${!$isSidebarHidden ? `<button type="button" class="lg:hidden p-2 -ml-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors shrink-0" aria-label="Toggle navigation menu" data-svelte-h="svelte-piiw63"><span class="material-symbols-outlined">menu</span></button>` : ``} ${$headerTitle ? `<button class="text-left focus:outline-none hover:opacity-80 transition-opacity group cursor-pointer flex items-center gap-2 min-w-0"><h1 class="text-base sm:text-lg font-bold text-slate-800 group-hover:text-primary transition-colors m-0 leading-none truncate">${escape($headerTitle)}</h1> <span class="material-symbols-outlined text-slate-400 group-hover:text-primary transition-colors text-sm shrink-0" data-svelte-h="svelte-1o6l75j">info</span></button>` : ``}</div> <div class="flex items-center gap-2 sm:gap-4 lg:gap-6 shrink-0">${validate_component(ConnectionStatus, "ConnectionStatus").$$render($$result, {}, {}, {})} <div class="flex items-center gap-1 sm:gap-3 lg:gap-4">${user?.role === "admin" ? `<button class="p-2 text-slate-500 hover:bg-slate-100 rounded-full transition-colors focus:outline-none relative" title="Broadcast Message" data-svelte-h="svelte-72rb8h"><span class="material-symbols-outlined text-primary">campaign</span></button>` : ``} <button class="p-2 text-slate-500 hover:bg-slate-100 rounded-full relative transition-colors focus:outline-none" id="notification-toggle-btn"><span class="material-symbols-outlined" data-svelte-h="svelte-x17v1r">notifications</span> ${$unreadNotificationCount > 0 ? `<span class="notif-unread-indicator svelte-a8zrpm">${escape($unreadNotificationCount > 99 ? "99+" : $unreadNotificationCount)}</span>` : ``}</button> <button class="p-2 text-slate-500 hover:bg-slate-100 rounded-full transition-colors focus:outline-none relative" id="chat-toggle-btn"><span class="material-symbols-outlined" data-svelte-h="svelte-18wxmtw">chat_bubble</span> ${$unreadCount > 0 ? `<span class="chat-unread-indicator svelte-a8zrpm">${escape($unreadCount > 99 ? "99+" : $unreadCount)}</span>` : ``}</button></div> ${validate_component(ThemeToggle, "ThemeToggle").$$render($$result, {}, {}, {})} <div class="h-8 w-px bg-slate-200"></div> <div class="relative"><button class="flex items-center gap-3 focus:outline-none hover:opacity-80 transition-opacity"><div class="text-right hidden sm:block"><p class="text-sm font-semibold text-slate-900 leading-none">${escape(user?.name || "User")}</p> <p class="text-xs text-slate-500 mt-1 capitalize">${escape(user?.role || "user")}</p></div> <div class="size-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 font-bold uppercase overflow-hidden border border-slate-100">${user?.profile_image_url ? `<img${add_attribute("src", user.profile_image_url, 0)}${add_attribute("alt", user?.name, 0)} class="w-full h-full object-cover">` : `${escape(user?.name?.[0] || "U")}`}</div> <span class="${"material-symbols-outlined text-slate-400 text-sm " + escape("", true) + " transition-transform"}">expand_more</span></button> ${``}</div></div></header> ${validate_component(ProfileModal, "ProfileModal").$$render($$result, { user }, {}, {})}`;
});
const AppShell = create_ssr_component(($$result, $$props, $$bindings, slots) => {
  let $page, $$unsubscribe_page;
  let $isSidebarOpen, $$unsubscribe_isSidebarOpen;
  let $isSidebarHidden, $$unsubscribe_isSidebarHidden;
  let $isMobileSidebarOpen, $$unsubscribe_isMobileSidebarOpen;
  $$unsubscribe_page = subscribe(page, (value) => $page = value);
  $$unsubscribe_isSidebarOpen = subscribe(isSidebarOpen, (value) => $isSidebarOpen = value);
  $$unsubscribe_isSidebarHidden = subscribe(isSidebarHidden, (value) => $isSidebarHidden = value);
  $$unsubscribe_isMobileSidebarOpen = subscribe(isMobileSidebarOpen, (value) => $isMobileSidebarOpen = value);
  let { user } = $$props;
  let { role } = $$props;
  let { title = "" } = $$props;
  if ($$props.user === void 0 && $$bindings.user && user !== void 0)
    $$bindings.user(user);
  if ($$props.role === void 0 && $$bindings.role && role !== void 0)
    $$bindings.role(role);
  if ($$props.title === void 0 && $$bindings.title && title !== void 0)
    $$bindings.title(title);
  {
    if ($page.url.pathname) {
      isMobileSidebarOpen.set(false);
    }
  }
  $$unsubscribe_page();
  $$unsubscribe_isSidebarOpen();
  $$unsubscribe_isSidebarHidden();
  $$unsubscribe_isMobileSidebarOpen();
  return `<div class="${[
    "app-shell role-" + escape(role, true),
    (!$isSidebarOpen ? "sidebar-collapsed" : "") + " " + ($isSidebarHidden ? "sidebar-hidden" : "")
  ].join(" ").trim()}">${$isMobileSidebarOpen && !$isSidebarHidden ? `<button type="button" class="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-[55] lg:hidden cursor-default" aria-label="Close navigation menu"></button>` : ``} ${validate_component(Sidebar, "Sidebar").$$render($$result, { role, user }, {}, {})} ${validate_component(Header, "Header").$$render($$result, { title, user }, {}, {})} <div class="main-content"><div class="page-content">${slots.default ? slots.default({}) : ``}</div></div></div> ${validate_component(ChatPanel, "ChatPanel").$$render($$result, { user }, {}, {})} ${validate_component(NotificationPanel, "NotificationPanel").$$render($$result, { user, isAdmin: role === "admin" }, {}, {})}`;
});

export { AppShell as A };
//# sourceMappingURL=AppShell-462cb629.js.map
