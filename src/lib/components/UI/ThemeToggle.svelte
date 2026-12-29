<script>
	import { theme, toggleTheme } from '$lib/stores/theme.js';

	export let className = '';
	$: isDark = $theme === 'dark';
</script>

<button
	type="button"
	role="switch"
	aria-checked={isDark}
	class="theme-toggle {isDark ? 'is-dark' : ''} {className}"
	on:click={toggleTheme}
	title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
	aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
>
	<span class="theme-track-icon sun" aria-hidden="true">
		<span class="material-symbols-outlined">light_mode</span>
	</span>
	<span class="theme-track-icon moon" aria-hidden="true">
		<span class="material-symbols-outlined">dark_mode</span>
	</span>
	<span class="theme-thumb" aria-hidden="true">
		<span class="material-symbols-outlined theme-thumb-icon">
			{isDark ? 'dark_mode' : 'light_mode'}
		</span>
	</span>
</button>

<style>
	.theme-toggle {
		position: relative;
		display: inline-flex;
		align-items: center;
		width: 58px;
		height: 30px;
		padding: 3px;
		border-radius: 9999px;
		border: 1px solid #cbd5e1;
		background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%);
		cursor: pointer;
		flex-shrink: 0;
		transition: background 0.35s ease, border-color 0.35s ease, box-shadow 0.35s ease;
		box-shadow: inset 0 1px 2px rgba(15, 23, 42, 0.08);
	}

	.theme-toggle:hover {
		border-color: #94a3b8;
		box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.12), inset 0 1px 2px rgba(15, 23, 42, 0.08);
	}

	.theme-toggle:focus-visible {
		outline: none;
		box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.35);
	}

	.theme-toggle.is-dark {
		border-color: #334155;
		background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
		box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.45);
	}

	.theme-toggle.is-dark:hover {
		border-color: #475569;
		box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.2), inset 0 1px 3px rgba(0, 0, 0, 0.45);
	}

	.theme-track-icon {
		position: absolute;
		top: 50%;
		transform: translateY(-50%);
		display: flex;
		align-items: center;
		justify-content: center;
		pointer-events: none;
		transition: opacity 0.25s ease, transform 0.35s ease;
	}

	.theme-track-icon .material-symbols-outlined {
		font-size: 13px;
	}

	.theme-track-icon.sun {
		left: 8px;
		color: #f59e0b;
		opacity: 0.3;
	}

	.theme-track-icon.moon {
		right: 8px;
		color: #64748b;
		opacity: 0.7;
	}

	.theme-toggle.is-dark .theme-track-icon.sun {
		opacity: 0.55;
		color: #fbbf24;
	}

	.theme-toggle.is-dark .theme-track-icon.moon {
		opacity: 0.25;
	}

	.theme-thumb {
		position: relative;
		z-index: 1;
		width: 22px;
		height: 22px;
		border-radius: 9999px;
		background: #ffffff;
		display: flex;
		align-items: center;
		justify-content: center;
		box-shadow: 0 2px 6px rgba(15, 23, 42, 0.18), 0 1px 2px rgba(15, 23, 42, 0.12);
		transform: translateX(0) rotate(0deg);
		transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1), background-color 0.3s ease, box-shadow 0.3s ease;
	}

	.theme-toggle.is-dark .theme-thumb {
		transform: translateX(28px) rotate(360deg);
		background: linear-gradient(135deg, #6366f1 0%, #3b82f6 100%);
		box-shadow: 0 2px 8px rgba(99, 102, 241, 0.45);
	}

	.theme-thumb-icon {
		font-size: 14px;
		color: #f59e0b;
		transition: color 0.3s ease, transform 0.35s ease;
	}

	.theme-toggle.is-dark .theme-thumb-icon {
		color: #ffffff;
	}
</style>
