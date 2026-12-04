<script lang="ts">
    import { Link, router } from '@inertiajs/svelte';
    import { MessageCircle, Plus, Trash2 } from '@lucide/svelte';
    import * as MessageController from '../../actions/App/Http/Controllers/MessageController';
    import Flash from '../../components/flash.svelte';
    import Nav from '../../components/nav.svelte';
    interface User { id: number; name: string; email: string }
    interface RecentUser { user: User; unread_count: number; last_message: { message: string | null; attachment_type: string | null; created_at: string } | null }
    let { recent_users, all_users, status = null, error = null }: { recent_users: RecentUser[]; all_users: User[]; status?: string | null; error?: string | null } = $props();
    let showNewChat = $state(false);
    let selectedUserId = $state('');
    let deleteContactTarget = $state<User | null>(null);
    const startChat = () => { if (selectedUserId) router.visit(MessageController.show.url(Number(selectedUserId))); };
    const deleteConversation = () => {
        if (!deleteContactTarget) return;
        router.delete(MessageController.destroyConversation.url(deleteContactTarget.id));
        deleteContactTarget = null;
    };
    const lastMessage = (entry: RecentUser) => !entry.last_message ? 'No messages yet' : entry.last_message.attachment_type ? (entry.last_message.attachment_type === 'image' ? '📷 Image' : '📎 Attachment') : entry.last_message.message ?? '';
</script>

<svelte:head><title>Messages</title></svelte:head>
<div class="min-h-screen bg-gray-50"><Nav /><main class="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8"><Flash {status} {error} />
    <div class="overflow-hidden rounded-lg bg-white shadow" style="height: 70vh"><div class="flex h-full">
        <aside class="flex w-80 flex-col border-r border-gray-200"><div class="flex items-center justify-between border-b border-gray-200 px-4 py-3"><span class="font-semibold text-gray-900">Conversations</span><button class="inline-flex items-center gap-1 rounded bg-red-600 px-2 py-1 text-xs font-medium text-white hover:bg-red-700" onclick={() => showNewChat = true}><Plus size={14} />New</button></div>
            <div class="flex-1 overflow-y-auto">{#if recent_users.length === 0}<div class="p-4 text-center text-sm text-gray-500"><MessageCircle size={32} class="mx-auto mb-2 opacity-30" />No conversations yet.<br />Start one below.</div>{/if}
                {#each recent_users as entry (entry.user.id)}<div class="group/contact flex items-center gap-3 border-b border-gray-100 px-4 py-3 transition hover:bg-gray-50"><Link href={MessageController.show.url(entry.user.id)} class="flex min-w-0 flex-1 items-center gap-3"><div class="flex size-9 shrink-0 items-center justify-center rounded-full bg-red-100"><span class="text-sm font-semibold text-red-700">{entry.user.name.charAt(0).toUpperCase()}</span></div><div class="min-w-0 flex-1"><div class="flex items-center justify-between"><span class="truncate text-sm font-medium text-gray-900">{entry.user.name}</span>{#if entry.unread_count}<span class="ml-1 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-red-600 text-xs font-bold text-white">{entry.unread_count}</span>{/if}</div><p class="mt-0.5 truncate text-xs text-gray-400">{lastMessage(entry)}</p></div></Link><button class="shrink-0 rounded p-1 text-gray-300 opacity-0 transition hover:bg-red-50 hover:text-red-500 group-hover/contact:opacity-100" title="Delete conversation" onclick={() => deleteContactTarget = entry.user}><Trash2 size={14} /></button></div>{/each}
            </div>
        </aside>
        <section class="flex flex-1 flex-col items-center justify-center text-gray-400"><MessageCircle size={48} class="mb-3 opacity-30" /><h2 class="text-lg font-medium text-gray-500">Your messages</h2><p class="mt-1 text-sm">Select a conversation or start a new one.</p></section>
    </div></div>
</main>
{#if deleteContactTarget}<div class="fixed inset-0 z-50 flex items-center justify-center bg-black/40"><div class="mx-4 w-full max-w-sm rounded-lg bg-white p-6 shadow-xl"><h3 class="mb-1 text-base font-semibold text-gray-900">Remove conversation with {deleteContactTarget.name}?</h3><p class="mb-4 text-sm text-gray-500">This clears the entire thread from your view and removes them from your list.</p><div class="flex justify-end gap-2"><button class="rounded-md border border-gray-300 px-4 py-2 text-sm text-gray-600 hover:bg-gray-50" onclick={() => deleteContactTarget = null}>Cancel</button><button class="rounded-md bg-red-600 px-4 py-2 text-sm text-white hover:bg-red-700" onclick={deleteConversation}>Delete</button></div></div></div>{/if}
{#if showNewChat}<div class="fixed inset-0 z-50 flex items-center justify-center bg-black/40"><div class="mx-4 w-full max-w-sm rounded-lg bg-white p-6 shadow-xl"><h3 class="mb-4 text-lg font-semibold text-gray-900">New Message</h3><form onsubmit={(event) => { event.preventDefault(); startChat(); }}><label for="new-chat-user" class="mb-1 block text-sm font-medium text-gray-700">Select person</label><select id="new-chat-user" bind:value={selectedUserId} required class="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-500"><option value="" disabled>Choose a person…</option>{#each all_users as person (person.id)}<option value={person.id}>{person.name}</option>{/each}</select><div class="mt-4 flex justify-end gap-2"><button type="button" class="rounded-md border border-gray-300 px-4 py-2 text-sm text-gray-600 hover:bg-gray-50" onclick={() => showNewChat = false}>Cancel</button><button type="submit" class="rounded-md bg-red-600 px-4 py-2 text-sm text-white hover:bg-red-700">Start chat</button></div></form></div></div>{/if}
</div>
