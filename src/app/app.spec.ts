import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { cases, profile, ui } from './content';

describe('App', () => {
  beforeEach(() => localStorage.setItem('portfolio-language', 'id'));
  afterEach(() => localStorage.clear());

  async function render() {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    return { fixture, page: fixture.nativeElement as HTMLElement };
  }

  it('menampilkan judul dan semua studi kasus', async () => {
    const { page } = await render();
    expect(page.querySelector('h1')?.textContent).toContain(ui.headline.id);
    expect(page.querySelectorAll('article').length).toBe(cases.length);
  });

  it('setiap studi kasus menampilkan semua gambarnya', async () => {
    const { page } = await render();
    for (const c of cases) {
      const shown = [...page.querySelectorAll(`#${c.id} .slide img`)].map((i) => i.getAttribute('src'));
      expect(c.images.length, c.id).toBeGreaterThan(0);
      expect(shown).toEqual(c.images);
    }
  });

  it('memakai bahasa Inggris kalau pengunjung belum memilih', async () => {
    localStorage.clear();
    const { page } = await render();
    expect(page.querySelector('h1')?.textContent).toContain(ui.headline.en);
    expect(document.documentElement.lang).toBe('en');
  });

  it('mengganti bahasa dan menyimpan pilihannya', async () => {
    const { fixture, page } = await render();
    page.querySelector<HTMLButtonElement>('button[aria-label="English"]')!.click();
    await fixture.whenStable();
    expect(page.querySelector('h1')?.textContent).toContain(ui.headline.en);
    expect(document.documentElement.lang).toBe('en');
    expect(localStorage.getItem('portfolio-language')).toBe('en');
  });

  it('ikon WhatsApp membuka nomor yang benar', async () => {
    const { page } = await render();
    expect(page.querySelector('a[aria-label="WhatsApp"]')?.getAttribute('href')).toBe('https://wa.me/' + profile.whatsapp);
  });

  it('tombol CV mengunduh file sesuai bahasa', async () => {
    const { fixture, page } = await render();
    const cv = () => page.querySelector('a[download]')?.getAttribute('href');
    expect(cv()).toBe(profile.cv?.id);
    page.querySelector<HTMLButtonElement>('button[aria-label="English"]')!.click();
    await fixture.whenStable();
    expect(cv()).toBe(profile.cv?.en);
  });

  it('tombol kembali ke atas muncul setelah halaman digulir', async () => {
    const { fixture, page } = await render();
    const shown = () => page.querySelector('a.to-top[href="#top"]')!.classList.contains('show');
    const scrollTo = async (y: number) => {
      vi.spyOn(window, 'scrollY', 'get').mockReturnValue(y);
      window.dispatchEvent(new Event('scroll'));
      await fixture.whenStable();
    };
    expect(shown()).toBe(false);
    await scrollTo(window.innerHeight);
    expect(shown()).toBe(true);
    await scrollTo(0);
    expect(shown()).toBe(false);
    vi.restoreAllMocks();
  });

  it('setiap tautan di dalam halaman punya tujuan', async () => {
    const { page } = await render();
    const links = [...page.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')];
    expect(links.length).toBeGreaterThan(cases.length);
    for (const a of links) {
      const target = a.getAttribute('href')!;
      expect(page.querySelector(target), target).toBeTruthy();
    }
  });
});
