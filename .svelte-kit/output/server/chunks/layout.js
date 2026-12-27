import { w as writable } from "./index2.js";
const isSidebarOpen = writable(true);
const isMobileSidebarOpen = writable(false);
const isSidebarHidden = writable(false);
const headerTitle = writable(null);
const isPatientProfileOpen = writable(false);
const isProfileModalOpen = writable(false);
export {
  isProfileModalOpen as a,
  isSidebarHidden as b,
  isPatientProfileOpen as c,
  isSidebarOpen as d,
  headerTitle as h,
  isMobileSidebarOpen as i
};
