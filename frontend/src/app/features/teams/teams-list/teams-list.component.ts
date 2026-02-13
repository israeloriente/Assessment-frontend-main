import { Component } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { BehaviorSubject, catchError, finalize, of, switchMap } from 'rxjs';
import { TeamsService } from '../../../core/services/teams.service';
import { Team } from '../../../core/models/team.model';

@Component({
  selector: 'app-teams-list',
  standalone: true,
  imports: [AsyncPipe, RouterLink],
  templateUrl: './teams-list.component.html',
  styleUrl: './teams-list.component.scss',
})
export class TeamsListComponent {
  private readonly load$ = new BehaviorSubject<void>(undefined);

  loading = true;
  error: string | null = null;

  readonly teams$ = this.load$.pipe(
    switchMap(() => {
      this.loading = true;
      this.error = null;
      return this.teamsService.getTeams().pipe(
        catchError(() => {
          this.error = 'Failed to load teams.';
          return of([] as Team[]);
        }),
        finalize(() => (this.loading = false)),
      );
    }),
  );

  constructor(private teamsService: TeamsService) {}

  retry(): void {
    this.load$.next();
  }
}
