export interface User{
    id:number | string;
    name: string;
}

export interface UserState {
  users: User[];
  currentUser: User | null;
}