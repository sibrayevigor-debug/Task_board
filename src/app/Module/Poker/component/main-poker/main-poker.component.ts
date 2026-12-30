import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Store } from '@ngrx/store';
import { combineLatest, Observable, Subject } from 'rxjs';
import { distinctUntilChanged, filter, map, switchMap, takeUntil } from 'rxjs/operators';


import { Task } from '../../../../Models/task';
import { User } from '../../../../Models/user';
import { PokerCard, PokerSession, PokerVote, ExtremeVoteUser } from '../../../../Models/poker';

import { loadTasks } from '../../../../Store/task/actions';
import * as PokerActions from '../../../../Store/poker/actions';
import * as PokerSelectors from '../../../../Store/poker/selectors';
import { selectCurrentUser } from '../../../../Store/user/selectors';
import {
  selectIsTaskReporter,
  selectIsTaskAssignee,
  selectCanManageTask,
  selectCurrentUserTasks,
  selectTaskParticipantsCount
} from '../../../../Store/task/selectors';

// Интерфейс строгой типизации для реактивной формы итоговой оценки
interface EstimateForm {
  finalEstimate: FormControl<number | null>;
}

@Component({
  selector: 'app-main-poker',
  templateUrl: './main-poker.component.html',
  styleUrls: ['./main-poker.component.css']
})
export class MainPokerComponent implements OnDestroy, OnInit {

  private destroy$ = new Subject<void>();

  // --- ПОТОКИ СОСТОЯНИЯ PLANNING POKER ---
  deck$: Observable<PokerCard[]> = this.store.select(PokerSelectors.selectPokerDeck);
  session$: Observable<PokerSession | null> = this.store.select(PokerSelectors.selectCurrentSession);
  visibleVotes$: Observable<PokerVote[]> = this.store.select(PokerSelectors.selectVisibleVotes);
  averageEstimate$: Observable<number | null> = this.store.select(PokerSelectors.selectAverageEstimate);
  maxEstimate$: Observable<number | null> = this.store.select(PokerSelectors.selectMaxEstimate);
  mimEstimate$: Observable<number | null> = this.store.select(PokerSelectors.selectMinEstimate);
  maxEstimateUser$: Observable<ExtremeVoteUser[]> = this.store.select(PokerSelectors.selectMaxVoteUsers);
  minEstimateUser$: Observable<ExtremeVoteUser[]> = this.store.select(PokerSelectors.selectMinVoteUsers)
  isLoading$: Observable<boolean> = this.store.select(PokerSelectors.loadindSpinerTasks);

  // --- ПОТОКИ ЗАДАЧ И ПОЛЬЗОВАТЕЛЕЙ ---
  Tasks$: Observable<Task[]> = this.store.select(selectCurrentUserTasks);
  currentUser$: Observable<User | null> = this.store.select(selectCurrentUser);
  
 // Поток валидного ID задачи из URL (/poker/:id)
  private taskId$: Observable<string> = this.route.paramMap.pipe(
    map((params) => params.get('id')),
    filter((id): id is string => !!id)
  );

  // --- ПРОВЕРКА РОЛЕЙ ЧЕРЕЗ СЕЛЕКТОРЫ STORE ---
  isReporter$: Observable<boolean> = this.taskId$.pipe(
    switchMap((id) => this.store.select(selectIsTaskReporter(id)))
  );

  isAssignee$: Observable<boolean> = this.taskId$.pipe(
    switchMap((id) => this.store.select(selectIsTaskAssignee(id)))
  );

  canManageTask$: Observable<boolean> = this.taskId$.pipe(
    switchMap((id) => this.store.select(selectCanManageTask(id)))
  );

  participantsCount$: Observable<number> = this.taskId$.pipe(
  switchMap((id) => this.store.select(selectTaskParticipantsCount(id)))
  );

  allParticipantsVoted$: Observable<boolean> = this.store.select(PokerSelectors.selectAllParticipantsVoted
  );

  hasSpecialCards$: Observable<boolean> = this.store.select(PokerSelectors.selectHasSpecialCards
  );

  // Поток текущей оцениваемой задачи по ID из URL
  currentTask$: Observable<Task | undefined> = combineLatest([
  this.Tasks$,
  this.taskId$
  ]).pipe(
  map(([tasks, id]) => tasks.find((t) => String(t.id) === String(id)))
  );

  votedParticipants$ = this.store.select(PokerSelectors.selectVotedParticipants);

  // Реактивная форма для утверждения итоговой оценки
  estimateForm = new FormGroup<EstimateForm>({
    finalEstimate: new FormControl<number | null>(null, [
      Validators.required,
      Validators.min(0)
    ])
  });

  

  // Сохраняем ID текущего пользователя и оцениваемой задачи для отправки в экшены
  currentUserId: string | number | null = null;
  currentTaskId: string | number | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private store: Store
  ) {}

  ngOnInit(): void {
    this.store.dispatch(loadTasks());
    
    // Берём ID задачи из роута и реального текущего пользователя через selectCurrentUser
    combineLatest([
      this.route.paramMap.pipe(map((params) => params.get('id'))),
      this.currentUser$
    ])
      .pipe(
        filter(([taskId, user]) => !!taskId && !!user),
        distinctUntilChanged(
        ([prevTaskId, prevUser], [currTaskId, currUser]) =>
          prevTaskId === currTaskId && String(prevUser?.id) === String(currUser?.id)
        ),
        takeUntil(this.destroy$)
      )
      .subscribe(([taskId, user]) => {
        const validTaskId = taskId!;
        const validUserId = user!.id;

        // Сохраняем оба ID в свойства класса
        this.currentTaskId = validTaskId;
        this.currentUserId = validUserId;

        // Загружаем существующую сессию с json-server
        this.store.dispatch(PokerActions.loadSessionByTaskId({ taskId: this.currentTaskId}));
      }
    );


    // Подставляем среднюю оценку в форму после вскрытия карт
    this.averageEstimate$
      .pipe(
        takeUntil(this.destroy$)
      )
      .subscribe((avg) => {
        this.estimateForm.patchValue({ finalEstimate: avg });
      });
  }

  

  // Выбор карты из колоды
  onSelectCard(card: PokerCard): void {
    if (!this.currentUserId) return;

    this.store.dispatch(
      PokerActions.castVote({
        userId: this.currentUserId,
        value: card
      })
    );
  }

  // Вскрытие карт на столе
  onRevealCards(): void {
    this.store.dispatch(PokerActions.revealCards());
  }

  // Сброс текущего раунда голосования
  onResetVoting(): void {
    this.estimateForm.reset();
    this.store.dispatch(PokerActions.resetVoting());
  }

  // Утверждение итоговой оценки и отправка PATCH-запроса на сервер
  onConfirmEstimate(sessionId: string | number | null): void {
    if (this.estimateForm.invalid || !this.currentTaskId) {
      this.estimateForm.markAllAsTouched();
      return;
    }

    const estimate = Number(this.estimateForm.value.finalEstimate);

    // Запускаем эффект сохранения оценки
    this.store.dispatch(
      PokerActions.patchEstimate({ taskId: this.currentTaskId!, estimate })
    );

    // Удаляем сессию покера с json-server
    if (sessionId !== null) {
    this.store.dispatch(PokerActions.deletSession({ id: sessionId }));
    }

    this.router.navigate(['/poker']);
  }

  // Принудительный выход из комнаты по кнопке Exit без сохранения оценки
  onCancel(): void {
    this.store.dispatch(PokerActions.closePokerSession());
    this.router.navigate(['/poker']);
  }

  onFinishVoting(): void {
  this.store.dispatch(PokerActions.finishVoting());
  }

  // Отмена вскрытия карт (возврат в режим голосования без сброса оценок)
  onCancelReveal(session: PokerSession): void {
    if (!session.id) return;

    this.estimateForm.reset();
    this.store.dispatch(
      PokerActions.patchSession({
      id: session.id,
      changes: { status: 'finished' }
      })
    );
  }

  // Жизненный цикл при уничтожении компонента: очищаем сессию и завершаем все RxJS-подписки
  ngOnDestroy(): void {
    this.store.dispatch(PokerActions.closePokerSession());
    this.destroy$.next();
    this.destroy$.complete();
  }
}
