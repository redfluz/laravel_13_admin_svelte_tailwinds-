<script lang="ts">
    import { Link, router, usePage } from '@inertiajs/svelte';
    import { FileText, Pencil, Printer, Trash2, UserPlus } from '@lucide/svelte';
    import { confirmDialog } from '../../components/confirmDialog';
    import Flash from '../../components/flash.svelte';
    import Nav from '../../components/nav.svelte';

    let { users, status = null }: { users: Array<{ id: number; name: string; email: string; created_at: string }>; status?: string | null } = $props();
    const page = usePage();
    const navPage = () => (page.props as any).auth.nav.find((item: any) => item.route_path === '/users');
    const remove = async (id: number, name: string) => {
        if (await confirmDialog({ title: 'Do you want to remove this record?', text: name, confirmLabel: 'Delete' })) router.delete(`/users/${id}`);
    };
</script>

<svelte:head><title>Users</title></svelte:head>
<div class="min-h-screen bg-gray-50"><Nav /><main class="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
    <div class="mb-6 flex items-center justify-between"><h1 class="text-3xl font-bold text-gray-900">Users</h1><div class="flex items-center gap-3">
        {#if navPage()?.can_add}<a href="/users/export/pdf" class="inline-flex items-center gap-2 rounded-md border border-gray-300 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-widest text-gray-700 hover:bg-gray-50"><Printer size={16} />Print PDF</a><Link href="/users/create" class="inline-flex items-center gap-2 rounded-md bg-red-600 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-white hover:bg-red-700"><UserPlus size={16} />Add User</Link>{/if}
    </div></div>
    <Flash {status} error={(page.props as any).error} />
    <div class="overflow-hidden rounded-md bg-white shadow"><table class="min-w-full divide-y divide-gray-200"><thead class="bg-gray-50"><tr><th class="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Name</th><th class="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Email</th><th class="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Created At</th>{#if navPage()?.can_update || navPage()?.can_remove}<th class="px-6 py-3 text-right text-xs font-medium uppercase tracking-wider text-gray-500">Actions</th>{/if}</tr></thead>
        <tbody class="divide-y divide-gray-200 bg-white">{#each users as user (user.id)}<tr class="hover:bg-gray-50"><td class="whitespace-nowrap px-6 py-4 text-sm font-medium text-gray-900">{user.name}</td><td class="whitespace-nowrap px-6 py-4 text-sm text-gray-500">{user.email}</td><td class="whitespace-nowrap px-6 py-4 text-sm text-gray-500">{new Date(user.created_at).toLocaleDateString()}</td>{#if navPage()?.can_update || navPage()?.can_remove}<td class="whitespace-nowrap px-6 py-4 text-right text-sm font-medium"><div class="flex items-center justify-end gap-2">{#if navPage()?.can_update}<Link href={`/users/${user.id}/edit`} class="inline-flex items-center gap-1.5 rounded-md bg-indigo-600 px-3 py-1.5 text-xs font-semibold uppercase tracking-widest text-white hover:bg-indigo-700"><Pencil size={14} />Edit</Link>{/if}{#if navPage()?.can_remove}<button class="inline-flex items-center gap-1.5 rounded-md bg-red-600 px-3 py-1.5 text-xs font-semibold uppercase tracking-widest text-white hover:bg-red-700" onclick={() => remove(user.id, user.name)}><Trash2 size={14} />Delete</button>{/if}</div></td>{/if}</tr>{/each}</tbody>
    </table>{#if users.length === 0}<div class="px-6 py-12 text-center text-gray-500">No users found.</div>{/if}</div>
</main></div>
