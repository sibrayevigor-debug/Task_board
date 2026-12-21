export interface User{
    id:number | string;
    name: string;
}

export interface UserFilter {
  users: User[];
  currentUser: User | null;
}