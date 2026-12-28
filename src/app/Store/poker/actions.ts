import { createAction, props } from '@ngrx/store';
import { PokerCard, PokerSession } from '../../Models/poker';

// --- ЗАПРОС СЕССИИ ---

// Событие запроса конкретной сессии по ID
export const loadSessionByTaskId = createAction(
    '[Poker API] Load Poker By TaskId',
    props<{ taskId: string | number}>()
)

// Событие успешного ответа от сервера 
export const loadSessionByTaskIdSuccess = createAction(
    '[Poker API] Load Poker By TaskId Task Success',
    props<{ taskId: string | number; session: PokerSession | null }>()
)

// Событие ошибки (вызывается из Effect, если сервер вернул ошибку)
export const loadSessionByTaskIdFailure = createAction(
  '[Poker API] Load Poker By TaskId Task Failure',
  props<{ error: any }>() 
);

// --- СОЗДАНИЕ СЕССИИ ---

// Событие начала создания сесии 
export const createSession = createAction(
  '[Poker API] Create Session', 
  props<{ session: Omit<PokerSession, 'id'> }>() 
);

// Событие успешного ответа от сервера 
export const createSessionSuccess = createAction(
  '[Poker API] Create Session Success',
  props<{ session: PokerSession }>() 
);

// Событие ошибки (вызывается из Effect, если сервер вернул ошибку)
export const createSessionFailure = createAction(
  '[Poker API] Create Session Failure',
  props<{ error: any }>() 
);

// --- ИЗМЕНЕНИЕ ОЦЕНКИ ---

// Событие начала изменения статуса сесии
export const patchSession = createAction(
  '[Poker API] Patch Session Task', 
  props<{ id: string | number; changes: Partial<PokerSession> }>() 
);

// Событие успешного изменения 
export const patchSessionSuccess = createAction(
  '[Poker API] Patch Session Success',
  props<{ session: PokerSession }>() 
);

// Событие ошибки (вызывается из Effect, если сервер вернул ошибку)
export const patchSessionFailure = createAction(
  '[Poker API] Patch Session Failure',
  props<{ error: any }>() 
);

// --- УДАЛЕНИЕ ЗАДАЧИ ---

// Событие начала удаления сесии
export const deletSession = createAction(
  '[Poker API] Delet Session', 
  props<{id: string | number}>() 
);

// Событие успешного удаления 
export const deletSessionSuccess = createAction(
  '[Poker API] Delet Task Success',
  props<{ id: string | number }>() 
);

// Событие ошибки (вызывается из Effect, если сервер вернул ошибку)
export const deletSessionFailure = createAction(
  '[Poker API] Delet Session Failure',
  props<{ error: any }>() 
);

// --- УПРАВЛЕНИЕ СЕССИЕЙ ---

// Запуск сессии
export const startPokerSession = createAction(
    '[Poker] Start Session',
    props<{taskId: string | number; participantIds: Array<string | number>}>()
)

// Закрытие сессии
export const closePokerSession = createAction(
    '[Poker] Close Session',
)

// --- ПРОЦЕСС ГОЛОСОВАНИЯ ---

// Голосование
export const castVote = createAction(
    '[Poker] Cast Vote',
    props<{userId: string | number; value: PokerCard}>()
)

// Вскрытие карт
export const revealCards = createAction(
    '[Poker] Cast Reveal',
)

// Переголосование
export const resetVoting = createAction(
    '[Poker] Cast Reset',
    props<{ userId: string | number }>()
)

// Завершение голосования (блокировка выбора карт, разрешено вскрытие)
export const finishVoting = createAction(
  '[Poker] Finish Voting'
)

// --- ИЗМЕНЕНИЕ ОЦЕНКИ ---

// Событие начала изменения оценки (вызывается из компонента при отправке формы)
export const patchEstimate = createAction(
  '[Poker] Patch Estimate Task', 
  props<{ taskId: string | number, estimate: number }>() 
);

// Событие успешного изменения 
export const patchEstimateSuccess = createAction(
  '[Poker] Patch Estimate Task Success',
  props<{ taskId: string | number, estimate: number }>() 
);

// Событие ошибки (вызывается из Effect, если сервер вернул ошибку)
export const patchEstimateFailure = createAction(
  '[Poker] Patch Estimate Task Failure',
  props<{ error: any }>() 
);