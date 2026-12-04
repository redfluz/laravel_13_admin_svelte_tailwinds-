<script lang="ts">
    import { Link, useForm } from '@inertiajs/svelte';
    import { untrack } from 'svelte';
    import { Save, X } from '@lucide/svelte';
    import Fields from '../../components/fields.svelte';
    import Nav from '../../components/nav.svelte';
    let { page }: { page: { id: number; name: string; route_path: string; icon: string; order: number } } = $props();
    const form: any = useForm(untrack(() => ({ name: page.name, route_path: page.route_path, icon: page.icon, order: page.order })));
    const fields = [
        { key: 'name', label: 'Name' },
        { key: 'route_path', label: 'Route path' },
        { key: 'icon', label: 'Icon (Lucide icon name)' },
        { key: 'order', label: 'Order', type: 'number', width: '8rem' },
    ];
</script>

<svelte:head><title>Edit {page.name}</title></svelte:head>
<div class="min-h-screen bg-gray-50"><Nav /><main class="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
    <div class="mb-6"><h1 class="text-3xl font-bold text-gray-900">Edit {page.name}</h1><Link href="/pages" class="mt-2 inline-block text-indigo-600 hover:text-indigo-900">Back to Pages</Link></div>
    <div class="overflow-hidden rounded-md bg-white p-6 shadow"><form onsubmit={(event) => { event.preventDefault(); form.put(`/pages/${page.id}`); }}><Fields {form} {fields} /><div class="flex items-center justify-end gap-4"><Link href="/pages" class="inline-flex items-center gap-2 rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"><X size={16} />Cancel</Link><button type="submit" disabled={form.processing} class="inline-flex items-center gap-2 rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 disabled:opacity-50"><Save size={16} />{form.processing ? 'Saving…' : 'Save Page'}</button></div></form></div>
</main></div>
