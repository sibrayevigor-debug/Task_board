import { createFeatureSelector, createSelector } from '@ngrx/store';

import { PokerCard, PokerSession, VoteUser } from '../../Models/poker';
import { PokerState } from './reducer';
import { selectAllUsers, selectCurrentUser } from '../user/selectors';

// Общий список нечисловых (специальных) карт
const SPECIAL_CARDS: readonly PokerCard[] = [
  PokerCard.Question,
  PokerCard.Impossible,
  PokerCard.Break,
];

// Карты открыты для всех при вскрытии или после завершения сессии
const isCardsOpen = (status: PokerSession['status']): boolean =>
  status === 'revealed' || status === 'finished';

// Получаем весь срез состояния 'poker' 
export const selectPokerState = createFeatureSelector<PokerState>('poker');

// Получение колоды доступных карт
export const selectPokerDeck = createSelector(
 selectPokerState,
  (state) => state.card
)

// Получение текущей активной сессии
export const selectCurrentSession = createSelector(
 selectPokerState,
  (state) => state.session
)

// Селектор для получения флага loading
export const loadindSpinerTasks = createSelector(
    selectPokerState,
    (state) => state.loading
)

// Текущий статус голосования
export const selectSessionStatus = createSelector(
    selectCurrentSession,
    (session) => session?.status ?? null
)

// ID задачи, для которой запущено текущее голосование
export const selectSessionTaskId = createSelector(
    selectCurrentSession,
    (session) => session?.taskId ?? null
)

// Безопасный список голосов
export const selectVisibleVotes = createSelector(
    selectCurrentSession,
    selectCurrentUser,
    (session, currentUser) => {
        if(!session) return []
        const canSeeAll = isCardsOpen(session.status);

        return session.voted.map((vote) => {
            const isMyVote = String(vote.userId) === String(currentUser?.id); 
            return {
            ...vote,
            value: canSeeAll || isMyVote ? vote.value: null
        };
    });
    }
)

// Проверка, проголосовали ли все участники в комнате
export const selectAllParticipantsVoted = createSelector(
    selectCurrentSession,
    (session) =>
        !!session &&
        session.voted.length >0 &&
        session.voted.every((vote) => vote.hasVoted && vote.value !==null
    )
)

// Cелектор для получения массива числовых оценок
export const selectNumericVotes = createSelector(
  selectCurrentSession,
  (session) => {
    if(!session || session.status !== 'revealed') return null;

   // Оставляем только числовые оценки и преобразуем их в числа
    const numericValues = session.voted

    .map((vote) => vote.value)
    .filter(
        (val): val is PokerCard =>
            val !== null && !SPECIAL_CARDS.includes(val)
    )
    .map((val) => Number(val));

    return numericValues.length > 0 ? numericValues : null;
    }
)

// Cелектор для получения средней оценок
export const selectAverageEstimate = createSelector(
    selectNumericVotes,
    (numericValues) => {
        if (!numericValues) return null
        const sum = numericValues.reduce((acc, num) => acc + num, 0);
        return Math.round((sum / numericValues.length) * 10) / 10;
    }
)

// Cелектор для получения максимальной оценки
export const selectMaxEstimate = createSelector(
    selectNumericVotes,
    (numericValues) => {
        if (!numericValues || numericValues.length === 0) return null
        return Math.max(...numericValues);
    }
)

// Cелектор для получения минимальный оценки
export const selectMinEstimate = createSelector(
    selectNumericVotes,
    (numericValues) => {
        if (!numericValues || numericValues.length === 0) return null
        return Math.min(...numericValues);
    }
)

// Возвращает массив проголосовавших участников с их именами и выбранными картами (если карты вскрыты)
export const selectVotedParticipants = createSelector(
  selectCurrentSession,
  selectAllUsers,
  (session, users) => {
    if (!session) return [];
    const canSeeAll = isCardsOpen(session.status);

    return session.voted
      // Оставляем только тех, кто уже сделал выбор (hasVoted === true)
      .filter((vote) => vote.hasVoted && vote.value !== null)
      // Подтягиваем имя пользователя из UserStore по userId
      .map((vote) => {
        const user =
        vote.userId !== null
        ? users.find((u) => String(u.id) === String(vote.userId))
        : undefined
        return {
          ...vote,
          value: canSeeAll ? vote.value : null,
          userName: user ? user.name : `User #${vote.userId ?? 'unknown'}`,
        };
      });
  }
)

// Вспомогательный селектор: участники с числовыми оценками
const selectNumericVoteParticipants = createSelector(
    selectVotedParticipants,
    (participants): VoteUser[] =>
        participants.reduce<VoteUser[]>((acc, p) =>{
            if(p.value !== null && !SPECIAL_CARDS.includes(p.value)) {
                acc.push({
                    userId: p.userId,
                    userName: p.userName,
                    value: Number(p.value),
                });
            }
        return acc;
    }, [])
)

// Пользователи с минимальной оценкой
export const selectMinVoteUsers = createSelector(
    selectNumericVoteParticipants,
    selectMinEstimate,
      (numericParticipants, minEstimate): VoteUser[] =>{
        if (minEstimate === null) return [];
        return numericParticipants.filter((p) => p.value === minEstimate);
      }
)

// Пользователи с минимальной оценкой
export const selectMaxVoteUsers = createSelector(
    selectNumericVoteParticipants,
    selectMaxEstimate,
      (numericParticipants, maxEstimate): VoteUser[] =>{
        if (maxEstimate === null) return [];
        return numericParticipants.filter((p) => p.value === maxEstimate);
      }
)

// Возвращает список участников, выбравших карты со специальными символами (после вскрытия)
export const selectSpecialVoteUsers = createSelector(
    selectVotedParticipants,
    (participants): VoteUser<PokerCard>[] =>
        participants.reduce<VoteUser<PokerCard>[]>((acc, p) =>{
            if(p.value !== null && SPECIAL_CARDS.includes(p.value)) {
                acc.push({
                    userId: p.userId,
                    userName: p.userName,
                    value: p.value,
                });
            }
        return acc;
    }, [])
)