import { createReducer, on } from '@ngrx/store';

import { Comment } from '../../Models/comment';
import * as CommentActions from './action';

// Описываем структуру (интерфейс) нашего среза состояния в Store
export interface CommentState {
  comments: Comment[];
  loading: boolean;
  error: any   
}

// Начальные (пустые) значения фильтров при запуске или сбросе
export const initialState: CommentState = {
  comments: [],
  loading: false,
  error: null,
};

export const commentsReducer = createReducer( initialState,

// --- ЗАПРОС КОМИНТАРИЕВ ---

  // Когда отправлено действие loadCommentTaskId: включаем индикатор загрузки и очищаем старые ошибки
  on(CommentActions.loadCommentTaskId, (state) => ({ ...state,loading: true,error: null
  })),

  // Когда коминтарии успешно загружена: добавляем её в конец массива и выключаем загрузку
  on(CommentActions.loadCommentTaskIdSuccess, (state, { comments }) =>{

    // Собираем ID всех пришедших с сервера коминтариев за эту дату
    const loadedIds = new Set(comments.map(c => String(c.id)))

    // Оставляем в Store коминтариев за другие дни и добавляем свежие за выбранную дату
    const otherComment = state.comments.filter(c => !loadedIds.has(String(c.id)))
    return {
        ...state,
        comments: [...otherComment, ...comments],
        loading:false
    };
  }),

    // Если произошла ошибка: выключаем загрузку и сохраняем ошибку в состояние
    on(CommentActions.loadCommentTaskIdFailure, (state, { error }) => ({...state, loading: false, error
  })),

// --- СОЗДАНИЕ КОМИНТАРИЯ ---

  // Когда отправлено действие createComment: включаем индикатор загрузки и очищаем старые ошибки
  on(CommentActions.createComment, (state) => ({ ...state,loading: true,error: null
  })),

  // Когда коминтарий успешно создано: добавляем её в конец массива и выключаем загрузку
  on(CommentActions.createCommentSuccess, (state, { comment }) => ({...state,  comments: [...state.comments, comment], loading: false
  })),

  // Если произошла ошибка: выключаем загрузку и сохраняем ошибку в состояние
   on(CommentActions.createCommentFailure, (state, { error }) => ({...state, loading: false, error
  })),

// --- УДАЛЕНИЕ КОМИНТАРИЯ ---

  // Когда отправлено действие deletComment: включаем индикатор загрузки и очищаем старые ошибки
  on(CommentActions.deletComment, (state) => ({ ...state,loading: true,error: null
  })),

  // Когда коминтари успешно удалено
  on(CommentActions.deletCommentSuccess,  (state, { id }) => ({...state,  
    comments : state.comments.filter(c => String(c.id) !== String(id)),
    loading: false 
  })),

  // Если произошла ошибка: выключаем загрузку и сохраняем ошибку в состояние
   on(CommentActions.deletCommentFailure, (state, { error }) => ({...state, loading: false, error
  })),

// --- ИЗМЕНЕНИЕ КОМИНТАРИЯ ---

  // Когда отправлено действие patchComment: включаем индикатор загрузки и очищаем старые ошибки
  on(CommentActions.patchComment, (state) => ({ ...state,error: null, loading: true,
  })),

  // Когда коминтарий успешно изменина
  on(CommentActions.patchCommentSuccess,  (state, { comment }) => ({...state,  
    comments : state.comments.map(c =>  String(c.id) === String(comment.id)? comment : c),
    loading: false 
  })),

  // Если произошла ошибка: выключаем загрузку и сохраняем ошибку в состояние
   on(CommentActions.patchCommentFailure, (state, { error }) => ({...state, loading: false, error
  })),
)