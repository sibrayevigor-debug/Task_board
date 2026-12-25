import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Store } from '@ngrx/store';
import { combineLatest, Observable, Subject } from 'rxjs';
import { filter, map, take, takeUntil } from 'rxjs/operators';

import { Task } from '../../../../Models/task'

import { PokerCard, PokerSession, PokerVote } from '../../../../Models/poker';
import * as PokerActions from '../../../../Store/poker/actions';
import * as PokerSelectors from '../../../../Store/poker/selectors';
import { selectCurrentUser } from '../../../../Store/user/selectors';
import { selectAllTasks } from '../../../../Store/task/selectors';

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

  // Потоки данных из Poker Store
  deck$: Observable<PokerCard[]> = this.store.select(PokerSelectors.selectPokerDeck);
  session$: Observable<PokerSession | null> = this.store.select(PokerSelectors.selectCurrentSession);
  visibleVotes$: Observable<PokerVote[]> = this.store.select(PokerSelectors.selectVisibleVotes);
  averageEstimate$: Observable<number | null> = this.store.select(PokerSelectors.selectAverageEstimate);
  allTasks$: Observable<Task[]> = this.store.select(selectAllTasks);

  // Поток состояния загрузки
  isLoading$: Observable<boolean> = this.store.select(PokerSelectors.loadindSpinerTasks);

  // Реактивная форма для утверждения итоговой оценки
  estimateForm = new FormGroup<EstimateForm>({
    finalEstimate: new FormControl<number | null>(null, [
      Validators.required,
      Validators.min(0)
    ])
  });

  currentUserId: string | number | null = null;
  currentTaskId: string | number | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private store: Store
  ) {}

  ngOnInit(): void {
    // Берём ID задачи из роута и реального текущего пользователя через selectCurrentUser
    combineLatest([
      this.route.paramMap.pipe(map((params) => params.get('id'))),
      this.store.select(selectCurrentUser)
    ])
      .pipe(
        filter(([taskId, user]) => !!taskId && !!user),
        take(1),
        takeUntil(this.destroy$)
      )
      .subscribe(([taskId, user]) => {
        const validTaskId = taskId!;
        const validUserId = user!.id;

        // Сохраняем оба ID в свойства класса
        this.currentTaskId = validTaskId;
        this.currentUserId = validUserId;

        this.store.dispatch(
          PokerActions.startPokerSession({
            taskId: validTaskId,
            participantIds: [validUserId]
          })
        );
      });

    // Подставляем среднюю оценку в форму после вскрытия карт
    this.averageEstimate$
      .pipe(
        filter((avg) => avg !== null),
        takeUntil(this.destroy$)
      )
      .subscribe((avg) => {
        this.estimateForm.patchValue({ finalEstimate: avg });
      });
  }

  onSelectCard(card: PokerCard): void {
    if (!this.currentUserId) return;

    this.store.dispatch(
      PokerActions.castVote({
        userId: this.currentUserId,
        value: card
      })
    );
  }

  onRevealCards(): void {
    this.store.dispatch(PokerActions.revealCards());
  }

  onResetVoting(): void {
    this.estimateForm.reset();
    this.store.dispatch(PokerActions.resetVoting());
  }

  onConfirmEstimate(): void {
    if (this.estimateForm.invalid || !this.currentTaskId) {
      this.estimateForm.markAllAsTouched();
      return;
    }

    const estimate = Number(this.estimateForm.value.finalEstimate);

    this.store.dispatch(
      PokerActions.patchEstimate({ taskId: this.currentTaskId!, estimate })
    );

    this.router.navigate(['/poker']);
  }

  onCancel(): void {
    this.store.dispatch(PokerActions.closePokerSession());
    this.router.navigate(['/poker']);
  }

  ngOnDestroy(): void {
    this.store.dispatch(PokerActions.closePokerSession());
    this.destroy$.next();
    this.destroy$.complete();
  }
}
