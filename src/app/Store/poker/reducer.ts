import { createReducer, on } from '@ngrx/store';

import { PokerSession, PokerCard} from '../../Models/poker';
import * as PokerActions from './actions';

// Стандартная колода карт Planning Poker
export const POKER_DECK: PokerCard[] =[
    PokerCard.Zero,
    PokerCard.One,
    PokerCard.Two,
    PokerCard.Three,
    PokerCard.Five,
    PokerCard.Eight,
    PokerCard.Thirteen,
    PokerCard.TwentyOne,
    PokerCard.ThirtyFour,
    PokerCard.FiftyFive,
    PokerCard.EightyNine,
    PokerCard.Question,
    PokerCard.Impossible,
    PokerCard.Break
]

// Описываем структуру (интерфейс) нашего среза состояния в Store
export interface PokerState {
  session : PokerSession| null;  
  card:  PokerCard[];
  loading: boolean; 
  error: any;    
}

// Начальное состояние хранилища при старте приложения
export const initialState: PokerState = {
  session: null,
  card:  POKER_DECK,
  loading: false,
  error: null,
};

// создаёт новое состояние на основе старого и пришедшего Action
export const pockerReducer = createReducer( initialState,

// --- ЗАПРОС СЕССИИ ---

  // Когда отправлено действие loadSessionByTaskId: включаем индикатор загрузки и очищаем старые ошибки
  on(PokerActions.loadSessionByTaskId, (state) => ({ ...state,loading: true,error: null
  })),

  // Когда задача успешно загружена: добавляем её в конец массива и выключаем загрузку
    on(PokerActions.loadSessionByTaskIdSuccess, (state, { session }) => ({...state, session, loading: false,
  })),

    // Если произошла ошибка: выключаем загрузку и сохраняем ошибку в состояние
 on(PokerActions.loadSessionByTaskIdFailure, (state, { error }) => ({...state, loading: false, error
  })),

// --- СОЗДАНИЕ СЕССИИ ---

  // Когда отправлено действие createSession: включаем индикатор загрузки и очищаем старые ошибки
  on(PokerActions.createSession, (state, { session }) => ({ ...state, session: { ...session, id: null }, loading: true,error: null
  })),

  // Когда задача успешно создана: добавляем её в конец массива и выключаем загрузку
  on(PokerActions.createSessionSuccess, (state, { session }) => ({...state,  session, loading: false
  })),

  // Если произошла ошибка: выключаем загрузку и сохраняем ошибку в состояние
   on(PokerActions.createSessionFailure, (state, { error }) => ({...state, loading: false, error
  })),

// --- ИЗМЕНЕНИЕ СЕССИИ ---

  // Когда отправлено действие patchSession: включаем индикатор загрузки и очищаем старые ошибки
  on(PokerActions.patchSession, (state) => ({ ...state, loading: true, error: null
  })),

  // Когда задача успешно изменина
  on(PokerActions.patchSessionSuccess,  (state, { session }) => ({...state, session, loading: false 
  })),

  // Если произошла ошибка: выключаем загрузку и сохраняем ошибку в состояние
   on(PokerActions.patchSessionFailure, (state, { error }) => ({...state, loading: false, error
  })),

// --- УДАЛЕНИЕ ЗАДАЧИ ---

  // Когда отправлено действие deletSession: включаем индикатор загрузки и очищаем старые ошибки
  on(PokerActions.deletSession, (state) => ({ ...state, loading: true, error: null
  })),

  // Когда задача успешно удалена
  on(PokerActions.deletSessionSuccess, (state, { id }) => ({...state, session: null, loading: false
  })),

  // Если произошла ошибка: выключаем загрузку и сохраняем ошибку в состояние
   on(PokerActions.deletSessionFailure, (state, { error }) => ({...state, loading: false, error
  })),

// --- УПРАВЛЕНИЕ СЕССИЕЙ ---

    // Запуск новой сессии
    on(PokerActions.startPokerSession, (state, {taskId, participantIds}) =>({... state, loading: false, error: null,
    session:{ 
        id: Date.now(), 
        taskId,   
        status: 'voted' as const,
        finalEstimate: null,
        voted: participantIds.map((userId) => ({
            userId,
            value: null,
            hasVoted: false
        }))  
    },
    })),

    // Закрытие сессии
    on(PokerActions.closePokerSession, (state) => ({ ...state, session: null, loading: false, error: null 
    })),

// --- ПРОЦЕСС ГОЛОСОВАНИЯ ---

    // Голосование участника:
    on(PokerActions.castVote , (state, {userId ,value}) => {
        if (!state.session || state.session.status ==='revealed') return state;

        const updateVoited = state.session.voted.map((vote) =>
        String(vote.userId) === String(userId)
        ? { ...vote, value, hasVoted: true }
        : vote
        );

        return{
            ...state,
            session:{
                ...state.session,
                voted: updateVoited
            }
        }
    }),

    // Вскрытие карт
    on(PokerActions.resetVoting, (state) => {
        if (!state.session) return state;

        return{
            ...state,
            session:{
                ...state.session,
                status: 'voted' as const,
                finalEstimate: null,
                voted : state.session.voted.map((vote) =>({
                    ...vote,
                    value: null,
                    hasVpted: false
                }))        
            },
        };
    }),

    // Переголосование
    on(PokerActions.revealCards, (state) => {
        if (!state.session) return state;

        return {
            ...state,
            session:{
                ...state.session,
                status: 'revealed' as const,
            },
        };
    }),

    // Завершение голосования создателем задачи
    on(PokerActions.finishVoting, (state) => {
        if(!state.session) return state;

        const allHaveValues =
        state.session.voted.length>0 &&
        state.session.voted.every((vote) => vote.value !== null)

        if(!allHaveValues){
            return state;
        }

        return{
            ...state,
            session:{
                ...state.session,
                status:"finished" as const
            }
        }
    }),
// --- ИЗМЕНЕНИЕ ОЦЕНКИ ---

    // Когда отправлено действие patchEstimate: включаем индикатор загрузки и очищаем старые ошибки
    on(PokerActions.patchEstimate,(state) => ({...state, loading: true, error: null
    })),

    // Когда задача успешно создана: добавляем её в конец массива и выключаем загрузку
    on(PokerActions.patchEstimateSuccess,(state, { estimate }) =>({...state, loading: false, 
        session: state.session
        ?{...state.session, finalEstimate: estimate } : null 
    })),

    // Если произошла ошибка: выключаем загрузку и сохраняем ошибку в состояние
    on(PokerActions.patchEstimateFailure, (state, {error} ) =>({...state, loading:false, error
    }))
)