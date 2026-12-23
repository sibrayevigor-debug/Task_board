export interface Meeting{
    id?: number | string;
    name: string;
    reporter: number | string;
    description: string;
    date: string;
    userIds: (number | string)[];
}