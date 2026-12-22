import { inject } from '@angular/core';
import { CanActivateFn, Router, Routes } from '@angular/router';
import { getTechnique } from './core/techniques.data';

/** Redirect unknown technique ids to the lesson list instead of rendering an empty page. */
const techniqueExists: CanActivateFn = (route) =>
  getTechnique(route.paramMap.get('id') ?? '') ? true : inject(Router).createUrlTree(['/learn']);

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home').then((m) => m.HomePage),
    title: 'AI-Promting-Learner — Learn the craft of AI prompting',
  },
  {
    path: 'learn',
    loadComponent: () => import('./pages/learn/learn').then((m) => m.LearnPage),
    title: 'Learn techniques — AI-Promting-Learner',
  },
  {
    path: 'learn/:id',
    canActivate: [techniqueExists],
    loadComponent: () => import('./pages/technique/technique').then((m) => m.TechniquePage),
    title: 'Technique — AI-Promting-Learner',
  },
  {
    path: 'practice',
    loadComponent: () => import('./pages/practice/practice').then((m) => m.PracticePage),
    title: 'Practice field — AI-Promting-Learner',
  },
  { path: '**', redirectTo: '' },
];
