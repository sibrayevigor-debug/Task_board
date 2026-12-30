export enum PokerCard{
    Zero = '0',
    One  = '1',
    Two = '2',
    Three ='3',
    Five = '5',
    Eight = '8',
    Thirteen = '13',
    TwentyOne = '21',
    ThirtyFour = '34',
    FiftyFive ='55',
    EightyNine = '89',
    Question = '?',
    Impossible ='∞',
    Break = '☕'
}

export interface PokerVote{
    userId: string | number | null;
    value: PokerCard | null;
    hasVoted: boolean
}

export interface PokerSession{
    id : string | number | null;
    taskId: string | number | null;
    status: 'voted' | 'finished' | 'revealed';
    voted: PokerVote[],
    finalEstimate: number | null
}

export interface VoteUser<T = number | PokerCard> {
  userId: string | number | null;
  userName: string;
  value: T;
}

