export interface Meeting{
    id?: number | string;
    name: string;
    description: string;
    date: string;
    userIds: (number | string)[];
}