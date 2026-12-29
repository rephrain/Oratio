import { writable } from 'svelte/store';
import { browser } from '$app/environment';

const STORAGE_KEY = 'oratio-theme';

function getInitialTheme() {
	if (!browser) return 'light';
	try {
		const saved = localStorage.getItem(STORAGE_KEY);
		if (saved === 'dark' || saved === 'light') return saved;
		if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
			return 'dark';
		}
	} catch {
		// ignore storage errors
	}
	return 'light';
}

function applyTheme(value) {
	if (!browser) return;
	const root = document.documentElement;
	if (value === 'dark') {
		root.classList.add('dark');
		root.style.colorScheme = 'dark';
	} else {
		root.classList.remove('dark');
		root.style.colorScheme = 'light';
	}
	try {
		localStorage.setItem(STORAGE_KEY, value);
	} catch {
		// ignore storage errors
	}
}

export const theme = writable(getInitialTheme());

export function initTheme() {
	if (!browser) return;
	const current = getInitialTheme();
	theme.set(current);
	applyTheme(current);
}

export function toggleTheme() {
	theme.update((current) => {
		const next = current === 'dark' ? 'light' : 'dark';
		applyTheme(next);
		return next;
	});
}

export function setTheme(next) {
	const value = next === 'dark' ? 'dark' : 'light';
	theme.set(value);
	applyTheme(value);
}
