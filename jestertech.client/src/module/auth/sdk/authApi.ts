import { api } from "../../../api/api";
import type { IAPIMessage } from "../../../types/apiTypes";
import type { IUser } from "../utils/IUser";

export const Register = async (Name: string, Email: string, Password: string) => {
    return await api.post<IAPIMessage>('/Auth/register', { Name, Email, Password });
}

export const Login = async (email: string, password: string): Promise<IUser> => {
    return await api.post<IUser>('/Auth/login', { email, password }) as IUser;
}

export const Status = async (): Promise<IUser> => {
    return await api.get<IUser>('/Auth/status',
        { credentials: 'include' }) as IUser;
}

export const Logout = async () => {
    return await api.post<IAPIMessage>('/Auth/logout',
        {},
        { credentials: 'include' }
    );
}