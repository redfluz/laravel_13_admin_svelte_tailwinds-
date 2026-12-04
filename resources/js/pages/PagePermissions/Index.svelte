<script lang="ts">
    import { useForm } from '@inertiajs/svelte';
    import { untrack } from 'svelte';
    import { Save } from '@lucide/svelte';
    import Flash from '../../components/flash.svelte';
    import Nav from '../../components/nav.svelte';
    interface PageRow { page_id: number; page_name: string; can_read: boolean; can_add: boolean; can_update: boolean; can_remove: boolean }
    interface RoleGrid { role_id: number; role_name: string; pages: PageRow[] }
    type Action = 'can_read' | 'can_add' | 'can_update' | 'can_remove';
    let { grid, status = null, error = null }: { grid: RoleGrid[]; status?: string | null; error?: string | null } = $props();
    const actions: Action[] = ['can_read', 'can_add', 'can_update', 'can_remove'];
    const toPages = (rows: PageRow[]) => Object.fromEntries(rows.map((row) => [row.page_id, { can_read: row.can_read, can_add: row.can_add, can_update: row.can_update, can_remove: row.can_remove }]));
    const form: any = useForm(untrack(() => ({ role_id: grid[0]?.role_id ?? 0, pages: toPages(grid[0]?.pages ?? []) })));
    const currentRole = () => grid.find((role) => role.role_id === form.role_id);
    const selectRole = (role: RoleGrid) => { form.role_id = role.role_id; form.pages = toPages(role.pages); };
</script>

<svelte:head><title>Page Permissions</title></svelte:head>
<div class="min-h-screen bg-gray-50"><Nav /><main class="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
    <div class="mb-6 flex items-center justify-between"><div><h1 class="text-3xl font-bold text-gray-900">Page Permissions</h1><p class="mt-1 text-sm text-gray-500">Control which actions each role can perform on every page. Changes take effect on the next request.</p></div><button type="button" disabled={form.processing || grid.length === 0} class="inline-flex items-center gap-2 rounded-md bg-red-600 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-white hover:bg-red-700 disabled:opacity-25" onclick={() => form.put('/page-permissions')}><Save size={16} />{form.processing ? 'Saving…' : 'Save'}</button></div>
    <Flash {status} {error} />
    {#if grid.length === 0}<div class="rounded-md bg-white px-6 py-12 text-center shadow"><p class="text-gray-500">No roles yet. Add one on Roles first.</p></div>{:else}
        <div class="mb-4 flex flex-wrap gap-2">{#each grid as role (role.role_id)}<button type="button" class="rounded-full px-4 py-1.5 text-sm font-medium transition duration-150 ease-in-out" class:bg-red-600={form.role_id === role.role_id} class:text-white={form.role_id === role.role_id} class:border={form.role_id !== role.role_id} class:border-gray-300={form.role_id !== role.role_id} class:bg-white={form.role_id !== role.role_id} class:text-gray-700={form.role_id !== role.role_id} onclick={() => selectRole(role)}>{role.role_name}</button>{/each}</div>
        <div class="overflow-hidden rounded-md bg-white shadow"><table class="min-w-full divide-y divide-gray-200"><thead class="bg-gray-50"><tr><th class="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Page</th>{#each actions as action}<th class="px-4 py-3 text-center text-xs font-medium uppercase tracking-wider text-gray-500">{action.replace('can_', '')}</th>{/each}</tr></thead><tbody class="divide-y divide-gray-200 bg-white">
            {#each currentRole()?.pages ?? [] as row (row.page_id)}<tr class="hover:bg-gray-50"><td class="px-6 py-4 text-sm font-medium text-gray-900">{row.page_name}</td>{#each actions as action}<td class="px-4 py-4 text-center"><input type="checkbox" aria-label="{action} for {row.page_name}" bind:checked={form.pages[row.page_id][action]} class="size-4 cursor-pointer rounded border-gray-300 text-red-600 focus:ring-red-500" /></td>{/each}</tr>{/each}
        </tbody></table></div>
    {/if}
</main></div>
