import { createAction, props } from '@ngrx/store';
import { PokerCard } from '../../Models/poker';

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