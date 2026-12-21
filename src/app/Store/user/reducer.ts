import { createReducer, on } from '@ngrx/store';
import { User } from '../../Models/user';
import * as UserActions from './action';


// Описываем структуру (интерфейс) нашего среза состояния в Store
export interface UserState {
  users: User[];
  currentUser: User | null;    
  loading: boolean; 
  error: any;    
}

// Начальное состояние хранилища при старте приложения
export const initialState: UserState = {
  users: [],
  currentUser: null,
  loading: false,
  error: null
};

export const UsersReducer = createReducer( initialState,

   // --- ЗАГРУЗКА Пользователя ---

   // Когда отправлено действие loadTasks: включаем индикатор загрузки и очищаем старые ошибки
  on(UserActions.loadUsers, (state) => ({ ...state, loading: true,error: null
  })),

  // Когда задача успешно создана: добавляем её в конец массива и выключаем загрузку
  on(UserActions.loadUsersSuccess, (state, { users }) => ({...state,  users, loading: false
  })),

  // Если произошла ошибка: выключаем загрузку и сохраняем ошибку в состояние
   on(UserActions.loadUsersFailure, (state, { error }) => ({...state, loading: false, error
  })),


  // --- СОЗДАНИЕ ПОЛЬЗОВАТЕЛЯ ---

  // Когда отправлено действие createTask: включаем индикатор загрузки и очищаем старые ошибки
  on(UserActions.createUsers, (state) => ({ ...state, loading: true,error: null
  })),

  // Когда задача успешно создана: добавляем её в конец массива и выключаем загрузку
  on(UserActions.createUsersSuccess, (state, { users: createdUser }) => ({
    ...state,  
    users: [...state.users, createdUser], 
    currentUser: createdUser, 
    loading: false
  })),

  // Если произошла ошибка: выключаем загрузку и сохраняем ошибку в состояние
   on(UserActions.createUsersFailure, (state, { error }) => ({...state, loading: false, error
  })),

  // --- АВТОРИЗАЦИЯ (ВЫБОР И ВЫХОД) ---


    on(UserActions.selectUser, (state, {id}) => ({ 
        ...state, 
        currentUser: state.users.find((u) => String(u.id) === String(id)) ?? null,
        error: null
    })),

    on(UserActions.logoutUser, (state) => ({...state, currentUser:null
    }))
)
