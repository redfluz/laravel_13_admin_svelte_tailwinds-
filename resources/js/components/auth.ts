export interface AuthUser {
    id: number;
    name: string;
    email: string;
}

export interface NavPage {
    name: string;
    route_path: string;
    icon: string;
    can_add: boolean;
    can_update: boolean;
    can_remove: boolean;
}

export interface SharedProps {
    [key: string]: unknown;
    name: string;
    status: string | null;
    error: string | null;
    auth: {
        user: AuthUser | null;
        abilities: string[];
        roles: string[];
        nav: NavPage[];
        unread_message_count: number;
    };
}
