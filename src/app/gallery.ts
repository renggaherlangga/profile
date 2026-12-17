import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { Text, ui } from './content';
import { Language } from './language';

/**
 * Gambar overview satu proyek: bisa digeser, dan bisa diperbesar dengan diklik.
 * Tombol geser hanya muncul kalau gambarnya lebih dari satu.
 */
@Component({
  selector: 'app-gallery',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="stage">
      <div class="track" #track (scroll)="sync(track)" (pointerdown)="target = null" (wheel)="target = null">
        @for (src of images(); track $index) {
          <button type="button" class="slide" [attr.aria-label]="label(ui.zoom, $index)" (click)="open($index, viewer)">
            <img [src]="src" alt="" loading="lazy" />
          </button>
        }
      </div>
      @if (many()) {
        <button type="button" class="arrow prev" [attr.aria-label]="lang.t(ui.previous)" (click)="go(-1, track)"></button>
        <button type="button" class="arrow next" [attr.aria-label]="lang.t(ui.next)" (click)="go(1, track)"></button>
      }
    </div>
    @if (many()) {
      <div class="dots">
        @for (src of images(); track $index) {
          <button
            type="button"
            [attr.aria-label]="label(ui.picture, $index)"
            [attr.aria-current]="$index === index()"
            (click)="show($index, track)"
          ></button>
        }
      </div>
    }

    <dialog
      #viewer
      [attr.aria-label]="name()"
      (click)="viewer.close()"
      (keydown.arrowleft)="go(-1, track)"
      (keydown.arrowright)="go(1, track)"
    >
      @if (opened()) {
        <img [src]="images()[index()]" [alt]="label(ui.picture, index())" />
      }
      <div class="bar" (click)="$event.stopPropagation()">
        @if (many()) {
          <button type="button" class="arrow prev" [attr.aria-label]="lang.t(ui.previous)" (click)="go(-1, track)"></button>
          <span>{{ index() + 1 }} / {{ images().length }}</span>
          <button type="button" class="arrow next" [attr.aria-label]="lang.t(ui.next)" (click)="go(1, track)"></button>
        }
        <button type="button" class="btn" (click)="viewer.close()">{{ lang.t(ui.close) }}</button>
      </div>
    </dialog>
  `,
  styleUrl: './gallery.css',
})
export class Gallery {
  readonly name = input.required<string>();
  readonly images = input.required<string[]>();

  protected readonly lang = inject(Language);
  protected readonly ui = ui;
  protected readonly index = signal(0);
  protected readonly opened = signal(false);
  protected readonly many = computed(() => this.images().length > 1);

  /** Gambar yang sedang dituju tombol. Selama bergerak ke sana, posisi geser belum dibaca. */
  protected target: number | null = null;

  protected label(text: Text, i: number): string {
    return `${this.lang.t(text)}: ${this.name()}` + (this.many() ? ` (${i + 1}/${this.images().length})` : '');
  }

  /** Maju atau mundur; dari gambar terakhir kembali ke gambar pertama. */
  protected go(step: number, track: HTMLElement): void {
    const total = this.images().length;
    this.show((this.index() + step + total) % total, track);
  }

  protected show(i: number, track: HTMLElement): void {
    this.index.set(i);
    this.target = i;
    track.scrollLeft = i * track.clientWidth;
  }

  /** Dipanggil saat digeser dengan jari, supaya titik penandanya ikut pindah. */
  protected sync(track: HTMLElement): void {
    const width = track.clientWidth;
    if (!width) return;
    if (this.target !== null) {
      if (Math.abs(track.scrollLeft - this.target * width) < 2) this.target = null;
      return;
    }
    this.index.set(Math.round(track.scrollLeft / width));
  }

  protected open(i: number, viewer: HTMLDialogElement): void {
    this.index.set(i);
    this.opened.set(true);
    viewer.showModal();
  }
}
