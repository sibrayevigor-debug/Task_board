import { createReducer, on } from '@ngrx/store';
import { Meeting } from '../../Models/meeting';
import * as MeetingActions from './action';

// Описываем структуру (интерфейс) нашего среза состояния в Store
export interface MeetingState {
  meetings: Meeting[];
  loading: boolean;
  error: any   
}

// Начальные (пустые) значения фильтров при запуске или сбросе
export const initialState: MeetingState = {
  meetings: [],
  loading: false,
  error: null,
};

export const meetingsReducer = createReducer( initialState,

   // --- ЗАГРУЗКА СОБЫТИЯ ---

   // Когда отправлено действие loadMeetings: включаем индикатор загрузки и очищаем старые ошибки
  on(MeetingActions.loadMeetings, (state) => ({ ...state,loading: true,error: null
  })),

  // Когда события успешно создана: добавляем её в конец массива и выключаем загрузку
  on(MeetingActions.loadMeetingSuccess, (state, { meetings }) => ({...state,   meetings, loading: false
  })),

  // Если произошла ошибка: выключаем загрузку и сохраняем ошибку в состояние
   on(MeetingActions.loadMeetingFailures, (state, { error }) => ({...state, loading: false, error
  })),

// --- ЗАПРОС СОБЫТИЯ ---

  // Когда отправлено действие loadMeetingByData: включаем индикатор загрузки и очищаем старые ошибки
  on(MeetingActions.loadMeetingByData, (state) => ({ ...state,loading: true,error: null
  })),

  // Когда событие успешно загружена: добавляем её в конец массива и выключаем загрузку
  on(MeetingActions.loadMeetingByDataSuccess, (state, { meetings }) =>{

    // Собираем ID всех пришедших с сервера митингов за эту дату
    const loadedIds = new Set(meetings.map(m => String(m.id)))

    // Оставляем в Store митинги за другие дни и добавляем свежие за выбранную дату
    const otherMeeting = state.meetings.filter(m => !loadedIds.has(String(m.id)))
    return {
        ...state,
        meetings: [...otherMeeting, ...meetings],
        loading:false
    };
  }),

    // Если произошла ошибка: выключаем загрузку и сохраняем ошибку в состояние
    on(MeetingActions.loadMeetingByDataFailure, (state, { error }) => ({...state, loading: false, error
  })),

// --- СОЗДАНИЕ СОБЫТИЯ ---

  // Когда отправлено действие createMeeting: включаем индикатор загрузки и очищаем старые ошибки
  on(MeetingActions.createMeeting, (state) => ({ ...state,loading: true,error: null
  })),

  // Когда событие успешно создано: добавляем её в конец массива и выключаем загрузку
  on(MeetingActions.createMeetingSuccess, (state, { meeting }) => ({...state,  meetings: [...state.meetings, meeting], loading: false
  })),

  // Если произошла ошибка: выключаем загрузку и сохраняем ошибку в состояние
   on(MeetingActions.createMeetingFailure, (state, { error }) => ({...state, loading: false, error
  })),

 // --- УДАЛЕНИЕ СОБЫТИЯ ---

  // Когда отправлено действие deletMeeting: включаем индикатор загрузки и очищаем старые ошибки
  on(MeetingActions.deletMeeting, (state) => ({ ...state,loading: true,error: null
  })),

  // Когда событие успешно удалено
  on(MeetingActions.deletMeetingSuccess,  (state, { id }) => ({...state,  
    meetings : state.meetings.filter(m => String(m.id) !== String(id)),
    loading: false 
  })),

  // Если произошла ошибка: выключаем загрузку и сохраняем ошибку в состояние
   on(MeetingActions.deletMeetingFailure, (state, { error }) => ({...state, loading: false, error
  })),

  // --- ПОЛНОЕ ИЗМЕНЕНИЯ СОБЫТИЯ ---
  
    // Когда отправлено действие putTask: включаем индикатор загрузки и очищаем старые ошибки
    on(MeetingActions.putMeeting, (state) => ({ ...state,loading: true,error: null
    })),
  
    // Когда событие успешно изменино
    on(MeetingActions.putMeetingSuccess,  (state, { meeting }) => ({...state,  
      meetings : state.meetings.map(m =>  String(m.id) === String(meeting.id)? meeting : m),
      loading: false 
    })),
  
    // Если произошла ошибка: выключаем загрузку и сохраняем ошибку в состояние
     on(MeetingActions.putMeetingFailure, (state, { error }) => ({...state, loading: false, error
    })),
)