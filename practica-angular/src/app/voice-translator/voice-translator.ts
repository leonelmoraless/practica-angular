import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { TagModule } from 'primeng/tag';
import { SelectModule } from 'primeng/select';
import { FormsModule } from '@angular/forms';
import { RatingModule } from 'primeng/rating';

interface Language {
  name: string;
  code: string;
}

@Component({
  selector: 'app-voice-translator',
  imports: [ButtonModule, CardModule, TagModule, SelectModule, FormsModule, RatingModule],
  templateUrl: './voice-translator.html',
  styleUrl: './voice-translator.scss',
})
export class VoiceTranslator {
  isListening = false;
  inputText = '';
  translatedText = '';
  inputStatus: 'idle' | 'listening' | 'processing' = 'idle';
  translationStatus: 'idle' | 'waiting' | 'ready' = 'idle';

  constructor(private router: Router) {}

  cerrarSesion(): void {
    this.router.navigate(['/login']);
  }

  verPlanes(): void {
    this.router.navigate(['/planes']);
  }

  languages: Language[] = [
    { name: 'Español', code: 'es-MX' },
    { name: 'Inglés', code: 'en-US' },
    { name: 'Francés', code: 'fr-FR' },
    { name: 'Alemán', code: 'de-DE' },
    { name: 'Portugués', code: 'pt-BR' },
    { name: 'Italiano', code: 'it-IT' },
    { name: 'Japonés', code: 'ja-JP' },
    { name: 'Chino', code: 'zh-CN' },
  ];

  sourceLang: Language = this.languages[0]; // Español
  targetLang: Language = this.languages[1]; // Inglés

  ratingValue!: number;

  get inputStatusLabel(): string {
    return 'En espera';
  }

  get inputStatusSeverity(): 'info' | 'warn' | 'success' | 'danger' | 'secondary' | 'contrast' {
    return 'secondary';
  }

  get translationStatusLabel(): string {
    return 'En espera';
  }

  get translationStatusSeverity(): 'info' | 'warn' | 'success' | 'danger' | 'secondary' | 'contrast' {
    return 'secondary';
  }
}
