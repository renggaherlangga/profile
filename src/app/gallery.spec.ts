import { TestBed } from '@angular/core/testing';
import { Gallery } from './gallery';

describe('Gallery', () => {
  async function render(images: string[]) {
    const fixture = TestBed.createComponent(Gallery);
    fixture.componentRef.setInput('name', 'Dashboard');
    fixture.componentRef.setInput('images', images);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    const active = () => [...el.querySelectorAll('.dots button')].findIndex((b) => b.getAttribute('aria-current') === 'true');
    const click = async (selector: string) => {
      el.querySelector<HTMLElement>(selector)!.click();
      await fixture.whenStable();
    };
    return { el, active, click };
  }

  it('satu gambar tidak perlu tombol geser', async () => {
    const { el } = await render(['a.png']);
    expect(el.querySelectorAll('.slide img').length).toBe(1);
    expect(el.querySelector('.stage .arrow, .dots')).toBeNull();
  });

  it('beberapa gambar bisa digeser maju, mundur, dan berputar', async () => {
    const { el, active, click } = await render(['a.png', 'b.png', 'c.png']);
    expect(el.querySelectorAll('.slide img').length).toBe(3);
    expect(active()).toBe(0);
    await click('.stage .next');
    expect(active()).toBe(1);
    await click('.stage .prev');
    await click('.stage .prev');
    expect(active()).toBe(2);
    await click('.stage .next');
    expect(active()).toBe(0);
    await click('.dots button:nth-child(3)');
    expect(active()).toBe(2);
  });
});
