export type User = {
    id: number;
    name: string;
    email: string;
    avatar?: string;
    email_verified_at: string | null;
    created_at: string;
    updated_at: string;
    [key: string]: unknown;
};

export type Auth = {
    user: User;
    abilities: string[];
    roles: string[];
    nav: Array<{
        name: string;
        route_path: string;
        icon: string;
        can_add: boolean;
        can_update: boolean;
        can_remove: boolean;
    }>;
    unread_message_count: number;
};
