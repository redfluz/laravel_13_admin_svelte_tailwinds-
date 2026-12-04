<script lang="ts">
    import { Link, router, usePage, usePoll } from '@inertiajs/svelte';
    import {
        Activity,
        BookOpen,
        KeyRound,
        LayoutList,
        Link2,
        LogOut,
        MessageCircle,
        ShieldCheck,
        SlidersHorizontal,
    } from '@lucide/svelte';
    import { onMount } from 'svelte';
    import * as MessageController from '../actions/App/Http/Controllers/MessageController';
    import { playNotificationSound, registerNotificationSoundUnlock } from '../lib/notification-sound';
    const page = usePage();
    const icons: Record<string, typeof Activity> = {
        'layout-list': LayoutList,
        'shield-check': ShieldCheck,
        'key-round': KeyRound,
        'book-open': BookOpen,
        'sliders-horizontal': SlidersHorizontal,
        'link-2': Link2,
        activity: Activity,
    };

    usePoll(5000, { only: ['auth'] });

    onMount(() => registerNotificationSoundUnlock());

    let previousUnreadCount = page.props.auth.unread_message_count;
    $effect(() => {
        const count = page.props.auth.unread_message_count;
        if (count > previousUnreadCount) {
            playNotificationSound();
        }
        previousUnreadCount = count;
    });
</script>

<header class="border-b border-gray-200 bg-white">
    <div class="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <nav class="flex items-center gap-1" aria-label="Main">
            {#each page.props.auth.nav as item (item.route_path)}
                {@const Icon = icons[item.icon] ?? LayoutList}
                <Link
                    href={item.route_path}
                    class={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium transition duration-150 ease-in-out ${page.url === item.route_path || page.url.startsWith(item.route_path + '/') ? 'bg-gray-100 text-gray-900' : 'text-gray-500 hover:bg-gray-100 hover:text-gray-900'}`}
                >
                    <Icon size={16} aria-hidden="true" />
                    {item.name}
                </Link>
            {/each}
        </nav>

        <div class="flex items-center gap-3">
            {#if page.props.auth.roles.length > 0}
                <span class="inline-flex items-center gap-1.5 rounded-full bg-red-50 px-2 py-1 text-xs font-medium uppercase tracking-wider text-red-700">
                    <ShieldCheck size={13} aria-hidden="true" />
                    {page.props.auth.roles.join(', ')}
                </span>
            {/if}
            <Link
                href={MessageController.index.url()}
                title="Messages"
                class={`relative inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium transition duration-150 ease-in-out ${page.url.startsWith('/messages') ? 'bg-gray-100 text-gray-900' : 'text-gray-500 hover:bg-gray-100 hover:text-gray-900'}`}
            >
                <MessageCircle size={16} aria-hidden="true" />
                Messages
                {#if page.props.auth.unread_message_count > 0}
                    <span class="absolute -right-1 -top-1 inline-flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-red-600 px-1 text-[10px] font-bold leading-none text-white">
                        {page.props.auth.unread_message_count > 99 ? '99+' : page.props.auth.unread_message_count}
                    </span>
                {/if}
            </Link>
            <Link
                href="/profile"
                title="Edit profile"
                class={`truncate text-sm ${page.url.startsWith('/profile') ? 'font-medium text-gray-900' : 'text-gray-600 hover:text-gray-900'}`}
            >
                {page.props.auth.user?.name}
            </Link>
            <button
                type="button"
                class="inline-flex items-center gap-1.5 rounded-md border border-gray-300 bg-white px-3 py-1.5 text-xs font-semibold uppercase tracking-widest text-gray-700 transition duration-150 ease-in-out hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                onclick={() => router.post('/logout')}
            >
                <LogOut size={14} aria-hidden="true" />
                Sign out
            </button>
        </div>
    </div>
</header>
