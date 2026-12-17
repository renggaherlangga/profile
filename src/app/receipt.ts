import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { cases, profile, ui } from './content';
import { Language } from './language';

/** Struk kasir di halaman depan. Tiap baris adalah tautan ke studi kasusnya. */
@Component({
  selector: 'app-receipt',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="window">
      <div class="paper">
        <p class="center">
          <strong>{{ profile.name }}</strong><br />{{ profile.job }}<br />{{ profile.place }}
        </p>
        <ol>
          @for (c of cases; track c.id) {
            <li>
              <a [href]="'#' + c.id">
                <span class="item">{{ c.name }}</span>
                <span class="stack">{{ c.stack.join(', ') }}</span>
              </a>
            </li>
          }
        </ol>
        <p class="total">
          <span>{{ lang.t(ui.receiptTotal) }}</span>
          <span>{{ cases.length }} {{ lang.t(ui.receiptCount) }}</span>
        </p>
        <p class="center">{{ lang.t(ui.receiptThanks) }}</p>
        <div class="barcode" aria-hidden="true"></div>
      </div>
    </div>
    <div class="printer" aria-hidden="true">
      <i class="slot"></i><i class="lid"></i><i class="light"></i><i class="button"></i>
    </div>
  `,
  styleUrl: './receipt.css',
})
export class Receipt {
  protected readonly lang = inject(Language);
  protected readonly ui = ui;
  protected readonly cases = cases;
  protected readonly profile = profile;
}
