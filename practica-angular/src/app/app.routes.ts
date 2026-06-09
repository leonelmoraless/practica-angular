import { Routes } from '@angular/router';
import { Login } from './login/login';
import { VoiceTranslator } from './voice-translator/voice-translator';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: Login },
  { path: 'translator', component: VoiceTranslator },
  { path: '**', redirectTo: 'login' }
];
