<script lang="ts">
    import { Link, router, usePage } from '@inertiajs/svelte';
    import { ArrowLeft, FileText, Paperclip, Reply, Send, Smile, Trash2, X } from '@lucide/svelte';
    import { onDestroy, onMount, tick, untrack } from 'svelte';
    import * as MessageController from '../../actions/App/Http/Controllers/MessageController';
    import type { AuthUser, SharedProps } from '../../components/auth';
    import Nav from '../../components/nav.svelte';
    import 'emoji-picker-element';

    interface User { id: number; name: string; email: string }
    interface Message {
        id: number; sender_id: number; receiver_id: number; parent_id: number | null; message: string | null;
        attachment: string | null; attachment_type: 'image' | 'document' | null; original_name: string | null;
        is_read: boolean; created_at: string; sender: User | null; parent: (Message & { sender: User | null }) | null;
    }
    interface RecentUser { user: User; unread_count: number; last_message: Message | null }
    let { contact, messages: initialMessages, recent_users, all_users }: { contact: User; messages: Message[]; recent_users: RecentUser[]; all_users: User[] } = $props();
    const page = usePage<SharedProps>();
    let messages = $state<Message[]>(untrack(() => initialMessages));
    let text = $state('');
    let attachment = $state<File | null>(null);
    let replyTo = $state<Message | null>(null);
    let sending = $state(false);
    let showEmojiPicker = $state(false);
    let showNewChat = $state(false);
    let selectedUserId = $state('');
    let deleteTarget = $state<Message | null>(null);
    let deleteContactTarget = $state<User | null>(null);
    let fileInput: HTMLInputElement;
    let messageArea: HTMLDivElement;
    let pickerContainer = $state<HTMLDivElement>();
    let channel: any;
    let echo: any;

    const csrfToken = () => (document.querySelector('meta[name="csrf-token"]') as HTMLMetaElement | null)?.content ?? '';
    const appendMessage = (message: Message) => { if (!messages.some((item) => item.id === message.id)) messages.push(message); };
    const formatTime = (date: string) => new Date(date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const groupedMessages = () => {
        const groups: Array<{ date: string; items: Message[] }> = [];
        for (const item of messages) {
            const date = new Date(item.created_at).toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' });
            const last = groups[groups.length - 1];
            if (last?.date === date) last.items.push(item);
            else groups.push({ date, items: [item] });
        }
        return groups;
    };
    const send = async () => {
        if ((!text.trim() && !attachment) || sending) return;
        sending = true;
        const body = new FormData();
        if (text.trim()) body.append('message', text.trim());
        if (attachment) body.append('attachment', attachment);
        if (replyTo) body.append('parent_id', String(replyTo.id));
        try {
            const response = await fetch(MessageController.send.url(contact.id), { method: 'POST', headers: { 'X-CSRF-TOKEN': csrfToken(), Accept: 'application/json' }, body });
            if (response.ok) {
                const result = await response.json();
                appendMessage(result.message as Message);
                text = '';
                attachment = null;
                replyTo = null;
                if (fileInput) fileInput.value = '';
                await tick();
                messageArea?.scrollTo({ top: messageArea.scrollHeight, behavior: 'smooth' });
            }
        } finally { sending = false; }
    };
    const removeMessage = async (mode: 'me' | 'everyone') => {
        if (!deleteTarget) return;
        await fetch(MessageController.destroy.url(deleteTarget.id), { method: 'DELETE', headers: { 'X-CSRF-TOKEN': csrfToken(), 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ mode }) });
        messages = messages.filter((item) => item.id !== deleteTarget?.id);
        deleteTarget = null;
    };
    const deleteConversation = () => {
        if (!deleteContactTarget) return;
        router.delete(MessageController.destroyConversation.url(deleteContactTarget.id));
        deleteContactTarget = null;
    };
    const startChat = () => { if (selectedUserId) router.visit(MessageController.show.url(Number(selectedUserId))); };
    const appendEmoji = (event: Event) => {
        const emoji = (event as CustomEvent<{ unicode?: string }>).detail?.unicode;
        if (emoji) text += emoji;
    };
    const closePicker = (event: MouseEvent) => {
        if (pickerContainer && !pickerContainer.contains(event.target as Node)) showEmojiPicker = false;
    };
    onMount(() => {
        echo = (window as any).Echo;
        const authUser = page.props.auth.user as AuthUser | null;
        if (echo && authUser?.id) {
            channel = echo.private(`chat.${authUser.id}`);
            channel.listen('.SessionRevoked', () => { echo.disconnect(); window.location.assign('/login'); });
            channel.listen('.MessageSent', (event: { message: Message }) => {
                const item = event.message;
                if ((item.sender_id === contact.id && item.receiver_id === authUser.id) || (item.sender_id === authUser.id && item.receiver_id === contact.id)) appendMessage(item);
            });
            channel.listen('.MessageDeleted', (event: { message_id: number }) => { messages = messages.filter((item) => item.id !== event.message_id); });
        }
        return () => { if (authUser?.id) echo?.leave(`chat.${authUser.id}`); };
    });
    $effect(() => {
        const pickerOpen = showEmojiPicker;
        if (pickerOpen) {
            tick().then(() => {
                pickerContainer?.querySelector('emoji-picker')?.addEventListener('emoji-click', appendEmoji);
                document.addEventListener('mousedown', closePicker);
            });
        } else {
            pickerContainer?.querySelector('emoji-picker')?.removeEventListener('emoji-click', appendEmoji);
            document.removeEventListener('mousedown', closePicker);
        }
    });
    $effect(() => {
        const scrollToLatest = messages.length > 0;
        tick().then(() => messageArea?.scrollTo({ top: scrollToLatest ? messageArea.scrollHeight : 0, behavior: 'smooth' }));
    });
    onDestroy(() => {
        document.removeEventListener('mousedown', closePicker);
        const authUser = page.props.auth.user;
        if (authUser?.id) echo?.leave(`chat.${authUser.id}`);
    });
</script>

<svelte:head><title>Chat — {contact.name}</title></svelte:head>
<div class="min-h-screen bg-gray-50"><Nav /><main class="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
    <div class="overflow-hidden rounded-lg bg-white shadow" style="height: 70vh"><div class="flex h-full">
        <aside class="flex w-80 shrink-0 flex-col border-r border-gray-200"><div class="flex items-center justify-between border-b border-gray-200 px-4 py-3"><span class="font-semibold text-gray-900">Conversations</span><button class="rounded bg-red-600 px-2 py-1 text-xs font-medium text-white hover:bg-red-700" onclick={() => showNewChat = true}>+ New</button></div><div class="flex-1 overflow-y-auto">
            {#each recent_users as entry (entry.user.id)}<Link href={MessageController.show.url(entry.user.id)} class={`flex items-center gap-3 border-b border-gray-100 px-4 py-3 ${entry.user.id === contact.id ? 'bg-red-50' : 'hover:bg-gray-50'}`}><span class="flex size-9 shrink-0 items-center justify-center rounded-full bg-red-100 text-sm font-semibold text-red-700">{entry.user.name.charAt(0).toUpperCase()}</span><span class="min-w-0 flex-1"><span class="flex items-center justify-between"><span class="truncate text-sm font-medium text-gray-900">{entry.user.name}</span>{#if entry.unread_count}<span class="ml-1 inline-flex size-5 items-center justify-center rounded-full bg-red-600 text-xs font-bold text-white">{entry.unread_count}</span>{/if}</span><span class="mt-0.5 block truncate text-xs text-gray-400">{entry.last_message?.message ?? (entry.last_message?.attachment_type ? '📎 Attachment' : '—')}</span></span></Link>{/each}
        </div></aside>
        <section class="flex min-w-0 flex-1 flex-col">
            <header class="flex items-center justify-between border-b border-gray-200 bg-white px-4 py-3"><div class="flex items-center gap-3"><Link href={MessageController.index.url()} class="text-gray-400 hover:text-gray-600" title="Back"><ArrowLeft size={18} /></Link><span class="flex size-8 items-center justify-center rounded-full bg-red-100 text-sm font-semibold text-red-700">{contact.name.charAt(0).toUpperCase()}</span><div><p class="text-sm font-semibold text-gray-900">{contact.name}</p><p class="text-xs text-gray-400">{contact.email}</p></div></div><button class="flex items-center gap-1 text-xs text-gray-400 hover:text-red-600" onclick={() => deleteContactTarget = contact}><Trash2 size={14} />Delete conversation</button></header>
            <div bind:this={messageArea} class="flex-1 overflow-y-auto px-4 py-4">{#if messages.length === 0}<div class="flex h-full items-center justify-center text-sm text-gray-400">No messages yet. Say hello!</div>{/if}
                {#each groupedMessages() as group (group.date)}<div><div class="my-4 flex items-center gap-2"><div class="h-px flex-1 bg-gray-100"></div><span class="shrink-0 text-xs text-gray-400">{group.date}</span><div class="h-px flex-1 bg-gray-100"></div></div>
                    {#each group.items as item (item.id)}{@const own = item.sender_id === page.props.auth.user?.id}<div class="group mb-2 flex items-end gap-2" class:flex-row-reverse={own}><div class="mb-1 flex size-7 shrink-0 items-center justify-center self-end rounded-full bg-gray-100 text-xs font-medium text-gray-600">{(own ? page.props.auth.user?.name : contact.name)?.charAt(0).toUpperCase()}</div><div class="max-w-[75%] rounded-2xl px-4 py-2" class:bg-red-600={own} class:text-white={own} class:bg-gray-100={!own} class:text-gray-900={!own}>
                        {#if item.parent}<p class="mb-1 border-l-2 pl-2 text-xs opacity-70">{item.parent.sender?.name ?? 'Reply'}: {item.parent.message ?? '📎 Attachment'}</p>{/if}{#if item.message}<p class="whitespace-pre-wrap break-words text-sm">{item.message}</p>{/if}
                        {#if item.attachment && item.attachment_type === 'image'}<a href={`/storage/${item.attachment}`} target="_blank" rel="noreferrer"><img src={`/storage/${item.attachment}`} alt={item.original_name ?? 'image'} class="mt-1 max-w-[200px] rounded-lg" /></a>{/if}
                        {#if item.attachment && item.attachment_type === 'document'}<a href={`/storage/${item.attachment}`} target="_blank" rel="noreferrer" class="mt-1 flex items-center gap-2 text-xs underline"><FileText size={14} />{item.original_name ?? 'Download file'}</a>{/if}<span class="mt-1 block text-[10px] opacity-70">{formatTime(item.created_at)}</span>
                    </div><div class="flex self-center gap-1 opacity-0 transition group-hover:opacity-100"><button class="rounded p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600" title="Reply" onclick={() => replyTo = item}><Reply size={14} /></button><button class="rounded p-1 text-gray-400 hover:bg-gray-100 hover:text-red-600" title="Delete" onclick={() => deleteTarget = item}><Trash2 size={14} /></button></div></div>{/each}
                </div>{/each}
            </div>
            {#if replyTo}<div class="flex items-center gap-2 border-t border-red-100 bg-red-50 px-4 py-2 text-sm"><Reply size={14} class="shrink-0 text-red-400" /><div class="min-w-0 flex-1"><span class="font-medium text-red-700">{replyTo.sender?.name ?? 'You'}</span><p class="truncate text-gray-500">{replyTo.message ?? '📎 Attachment'}</p></div><button class="text-gray-400" onclick={() => replyTo = null}><X size={14} /></button></div>{/if}
            {#if attachment}<div class="flex items-center gap-2 border-t border-gray-200 bg-gray-50 px-4 py-2 text-sm text-gray-600"><Paperclip size={14} /><span class="flex-1 truncate">{attachment.name}</span><button class="text-gray-400" onclick={() => attachment = null}><X size={14} /></button></div>{/if}
            <form class="relative flex items-center gap-2 border-t border-gray-200 bg-white px-4 py-3" onsubmit={(event) => { event.preventDefault(); void send(); }}>
                {#if showEmojiPicker}<div bind:this={pickerContainer} class="absolute bottom-28 z-20 overflow-hidden rounded-lg shadow-lg"><emoji-picker></emoji-picker></div>{/if}<button type="button" class="text-gray-400 hover:text-yellow-500" title="Emoji" onclick={() => showEmojiPicker = !showEmojiPicker}><Smile size={18} /></button>
                <label class="cursor-pointer text-gray-400 hover:text-gray-600" title="Attach file"><Paperclip size={18} /><input bind:this={fileInput} type="file" class="hidden" accept="image/*,.pdf,.doc,.docx,.xls,.xlsx,.zip" onchange={(event) => attachment = event.currentTarget.files?.[0] ?? null} /></label>
                <input bind:value={text} type="text" placeholder="Message {contact.name}…" class="flex-1 rounded-full border border-gray-300 px-4 py-2 text-sm focus:border-transparent focus:outline-none focus:ring-2 focus:ring-red-500" /><button type="submit" disabled={sending || (!text.trim() && !attachment)} class="rounded-full bg-red-600 p-2 text-white hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-40" title="Send"><Send size={16} /></button>
            </form>
        </section>
    </div></div>
</main>
{#if deleteTarget}<div class="fixed inset-0 z-50 flex items-center justify-center bg-black/40"><div class="mx-4 w-full max-w-sm rounded-lg bg-white p-6 shadow-xl"><h3 class="mb-1 text-base font-semibold text-gray-900">Delete message</h3><p class="mb-4 text-sm text-gray-500">Choose how to remove this message.</p><div class="flex flex-col gap-2"><button class="w-full rounded-md border border-gray-300 px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50" onclick={() => removeMessage('me')}><strong>Delete for me</strong><span class="block text-xs text-gray-400">Only removes it from your view.</span></button>{#if deleteTarget.sender_id === page.props.auth.user?.id}<button class="w-full rounded-md bg-red-600 px-4 py-2 text-left text-sm text-white hover:bg-red-700" onclick={() => removeMessage('everyone')}><strong>Delete for everyone</strong><span class="block text-xs text-red-200">Removes it for both participants.</span></button>{/if}</div><button class="mt-3 w-full px-4 py-2 text-sm text-gray-500" onclick={() => deleteTarget = null}>Cancel</button></div></div>{/if}
{#if deleteContactTarget}<div class="fixed inset-0 z-50 flex items-center justify-center bg-black/40"><div class="mx-4 w-full max-w-sm rounded-lg bg-white p-6 shadow-xl"><h3 class="mb-1 text-base font-semibold text-gray-900">Remove conversation with {deleteContactTarget.name}?</h3><p class="mb-4 text-sm text-gray-500">This clears the entire thread from your view and removes them from your list.</p><div class="flex justify-end gap-2"><button class="rounded-md border border-gray-300 px-4 py-2 text-sm text-gray-600 hover:bg-gray-50" onclick={() => deleteContactTarget = null}>Cancel</button><button class="rounded-md bg-red-600 px-4 py-2 text-sm text-white hover:bg-red-700" onclick={deleteConversation}>Delete</button></div></div></div>{/if}
{#if showNewChat}<div class="fixed inset-0 z-50 flex items-center justify-center bg-black/40"><div class="mx-4 w-full max-w-sm rounded-lg bg-white p-6 shadow-xl"><h3 class="mb-4 text-lg font-semibold text-gray-900">New Message</h3><form onsubmit={(event) => { event.preventDefault(); startChat(); }}><label for="new-chat-user" class="mb-1 block text-sm font-medium text-gray-700">Select person</label><select id="new-chat-user" bind:value={selectedUserId} required class="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-500"><option value="" disabled>Choose a person…</option>{#each all_users as person (person.id)}<option value={person.id}>{person.name}</option>{/each}</select><div class="mt-4 flex justify-end gap-2"><button type="button" class="rounded-md border border-gray-300 px-4 py-2 text-sm text-gray-600 hover:bg-gray-50" onclick={() => showNewChat = false}>Cancel</button><button type="submit" class="rounded-md bg-red-600 px-4 py-2 text-sm text-white hover:bg-red-700">Start chat</button></div></form></div></div>{/if}
</div>
