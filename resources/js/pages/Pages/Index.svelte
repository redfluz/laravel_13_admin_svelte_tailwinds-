<script lang="ts">
    import { Link, router } from '@inertiajs/svelte';
    import { Pencil, Plus, Trash2 } from '@lucide/svelte';
    import { confirmDialog } from '../../components/confirmDialog';
    import Flash from '../../components/flash.svelte';
    import Nav from '../../components/nav.svelte';
    let { pages, status = null, error = null }: { pages: Array<{ id: number; name: string; route_path: string; icon: string; order: number }>; status?: string | null; error?: string | null } = $props();
    const remove = async (id: number, name: string) => {
        if (await confirmDialog({ title: 'Remove this page?', text: `${name} and all its role permissions will be deleted.`, confirmLabel: 'Remove' })) router.delete(`/pages/${id}`);
    };
</script>

<svelte:head><title>Pages</title></svelte:head>
<div class="min-h-screen bg-gray-50"><Nav /><main class="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
    <div class="mb-6 flex items-center justify-between"><div><h1 class="text-3xl font-bold text-gray-900">Pages</h1><p class="mt-1 text-sm text-gray-500">Every screen in the app. Add a page here, then set which roles can access it on Page Permissions.</p></div><Link href="/pages/create" class="inline-flex items-center gap-2 rounded-md bg-red-600 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-white hover:bg-red-700"><Plus size={16} />Add Page</Link></div>
    <Flash {status} {error} />
    <div class="overflow-hidden rounded-md bg-white shadow"><table class="min-w-full divide-y divide-gray-200"><thead class="bg-gray-50"><tr><th class="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Name</th><th class="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Path</th><th class="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Icon</th><th class="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Order</th><th class="px-6 py-3 text-right text-xs font-medium uppercase tracking-wider text-gray-500">Actions</th></tr></thead><tbody class="divide-y divide-gray-200 bg-white">
        {#each pages as item (item.id)}<tr class="hover:bg-gray-50"><td class="whitespace-nowrap px-6 py-4 text-sm font-medium text-gray-900">{item.name}</td><td class="whitespace-nowrap px-6 py-4 font-mono text-sm text-gray-500">{item.route_path}</td><td class="whitespace-nowrap px-6 py-4 font-mono text-sm text-gray-500">{item.icon}</td><td class="whitespace-nowrap px-6 py-4 text-sm text-gray-500">{item.order}</td><td class="whitespace-nowrap px-6 py-4 text-right text-sm font-medium"><div class="flex items-center justify-end gap-2"><Link href={`/pages/${item.id}/edit`} class="inline-flex items-center gap-1.5 rounded-md bg-indigo-600 px-3 py-1.5 text-xs font-semibold uppercase tracking-widest text-white hover:bg-indigo-700"><Pencil size={14} />Edit</Link><button type="button" class="inline-flex items-center gap-1.5 rounded-md bg-red-600 px-3 py-1.5 text-xs font-semibold uppercase tracking-widest text-white hover:bg-red-700" onclick={() => remove(item.id, item.name)}><Trash2 size={14} />Remove</button></div></td></tr>{/each}
    </tbody></table>{#if pages.length === 0}<div class="px-6 py-12 text-center text-gray-500">No pages yet.</div>{/if}</div>
</main></div>
