import { Injectable, effect, signal } from '@angular/core';
import { Lang, Text } from './content';

const KEY = 'portfolio-lang';

@Injectable({ providedIn: 'root' })
export class Language {
  readonly current = signal<Lang>(initialLang());

  constructor() {
    effect(() => {
      const lang = this.current();
      document.documentElement.lang = lang;
      try {
        localStorage.setItem(KEY, lang);
      } catch {
        // Penyimpanan bisa diblokir browser; pilihan tetap berlaku sampai halaman ditutup.
      }
    });
  }

  t(text: Text): string {
    return text[this.current()];
  }
}

function initialLang(): Lang {
  try {
    const saved = localStorage.getItem(KEY);
    if (saved === 'id' || saved === 'en') return saved;
  } catch {
    // Lanjut ke bahasa browser.
  }
  return navigator.language.toLowerCase().startsWith('id') ? 'id' : 'en';
}
