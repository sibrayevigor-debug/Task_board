export enum MeetingRole {
  Organizer = 'Организатор',
  Creator = 'Создатель',
  Participant = 'Участник',
  None = ''
}

export interface Meeting{
    id?: number | string;
    name: string;
    reporter: number | string;
    description: string;
    date: string;
    userIds: (number | string)[];
}
