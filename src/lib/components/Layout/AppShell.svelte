<script>
	import Sidebar from './Sidebar.svelte';
	import Header from './Header.svelte';
	import { isSidebarOpen, isSidebarHidden, isMobileSidebarOpen } from '$lib/stores/layout.js';
	import { connect } from '$lib/stores/realtimeConnection.js';
	import ChatPanel from '../Chat/ChatPanel.svelte';
	import NotificationPanel from '../Notifications/NotificationPanel.svelte';
	import { onMount } from 'svelte';
	import { page } from '$app/stores';

	export let user;
	export let role;
	export let title = '';

	$: if ($page.url.pathname) {
		isMobileSidebarOpen.set(false);
	}

	onMount(() => {
		connect();
	});
</script>

<div class="app-shell role-{role}" 
	class:sidebar-collapsed={!$isSidebarOpen} 
	class:sidebar-hidden={$isSidebarHidden}>
	{#if $isMobileSidebarOpen && !$isSidebarHidden}
		<button
			type="button"
			class="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-[55] lg:hidden cursor-default"
			aria-label="Close navigation menu"
			on:click={() => ($isMobileSidebarOpen = false)}
		></button>
	{/if}
	<Sidebar {role} {user} />
	<Header {title} {user} />
	<div class="main-content">
		<div class="page-content">
			<slot />
		</div>
	</div>
</div>

<ChatPanel {user} />
<NotificationPanel {user} isAdmin={role === 'admin'} />
