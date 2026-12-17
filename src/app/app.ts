import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { cases, education, experience, Lang, others, profile, skills, ui } from './content';
import { Gallery } from './gallery';
import { Language } from './language';
import { Receipt } from './receipt';
import { Social } from './social';

@Component({
  selector: 'app-root',
  imports: [Gallery, Receipt, Social],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './app.html',
  host: { '(window:scroll)': 'onScroll()' },
})
export class App {
  protected readonly lang = inject(Language);
  protected readonly ui = ui;
  /** Tombol kembali ke atas baru muncul setelah bagian pembuka hampir terlewati. */
  protected readonly scrolled = signal(false);
  protected readonly profile = profile;
  protected readonly cases = cases;
  protected readonly others = others;
  protected readonly experience = experience;
  protected readonly education = education;
  protected readonly skills = skills;
  protected readonly langs: { code: Lang; label: string; name: string }[] = [
    { code: 'id', label: 'ID', name: 'Bahasa Indonesia' },
    { code: 'en', label: 'EN', name: 'English' },
  ];

  protected onScroll(): void {
    this.scrolled.set(window.scrollY > window.innerHeight * 0.6);
  }
}
