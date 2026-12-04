import '../css/app.css';
import './echo';
import { createInertiaApp } from '@inertiajs/svelte';
import type { ResolvedComponent } from '@inertiajs/svelte';

const pages = import.meta.glob('./pages/**/*.svelte');

void createInertiaApp({
    resolve: async (name) =>
        (await pages[`./pages/${name}.svelte`]?.()) as ResolvedComponent,
    progress: {
        color: '#F53003',
    },
});

if (import.meta.env.DEV && typeof document !== 'undefined') {
    document.addEventListener('laravel:restarted', (event) => {
        event.preventDefault();
        window.location.reload();
    });
}
