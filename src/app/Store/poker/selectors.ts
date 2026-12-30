import { createFeatureSelector, createSelector } from '@ngrx/store';

import { PokerCard } from '../../Models/poker';
import { PokerState } from './reducer';
import { selectAllUsers, selectCurrentUser } from '../user/selectors';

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
        const isReveled = session.status === 'revealed';

        return session.voted.map((vote) => {
            const isMyVote = String(vote.userId) === String(currentUser?.id); 
            return {
            ...vote,
            value: isReveled || isMyVote ? vote.value: null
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
    if(!session || session.status !== 'revealed') return null
   const nonNumericCards: PokerCard[] =[
    PokerCard.Question,
    PokerCard.Impossible,
    PokerCard.Break
   ];

   // Оставляем только числовые оценки и преобразуем их в числа
    const numericValues = session.voted
    .map((vote) => vote.value)
    .filter(
        (val): val is PokerCard =>
            val !== null && !nonNumericCards.includes(val)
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
        if (!numericValues) return null
        return Math.max(...numericValues);
    }
)

// Cелектор для получения минимальный оценки
export const selectMinEstimate = createSelector(
    selectNumericVotes,
    (numericValues) => {
        if (!numericValues) return null
        return Math.min(...numericValues);
    }
)

// Возвращает массив проголосовавших участников с их именами и выбранными картами (если карты вскрыты)
export const selectVotedParticipants = createSelector(
  selectCurrentSession,
  selectAllUsers,
  (session, users) => {
    if (!session) return [];

    return session.voted
      // Оставляем только тех, кто уже сделал выбор (hasVoted === true)
      .filter((vote) => vote.value !== null)
      // Подтягиваем имя пользователя из UserStore по userId
      .map((vote) => {
        const user = users.find((u) => String(u.id) === String(vote.userId));
        return {
          ...vote,
          value: session.status === "revealed" ? vote.value : null,
          userName: user ? user.name : `User #${vote.userId}`
        };
      });
  }
)

// проверяет, есть ли среди голосов карты с пециальными символами
export const selectHasSpecialCards = createSelector(
    selectCurrentSession,
    (session) => {
        if (!session) return false;

        const specialCards: PokerCard[] =[
            PokerCard.Break,
            PokerCard.Impossible,
            PokerCard.Question
        ];

        return session.voted.some((vote) => vote.value !== null && specialCards.includes(vote.value))
    }
)