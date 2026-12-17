import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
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
})
export class App {
  protected readonly lang = inject(Language);
  protected readonly ui = ui;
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
}
