export type User = {
    username: string;
    password: string;
}

export type Token = {
    access: string;
    refresh: string;
}

export type AuthContextType = {
    isAuthenticated: boolean;
    jwtToken: string | null;
    login: (access: string, refresh: string) => void;
}