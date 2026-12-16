// Interactive disclosures and sample demos for SelectedWork.astro.
// Works progressively: without JS, anchor links, case-study links, external links,
// and <noscript> content remain accessible.

const SQL_SAMPLES = {
  en: {
    lang: 'en',
    dir: 'ltr',
    text: 'How many shipments were delivered?',
  },
  ur: {
    lang: 'ur',
    dir: 'rtl',
    text: 'کتنی کھیپیں پہنچائی گئیں؟',
  },
  ar: {
    lang: 'ar',
    dir: 'rtl',
    text: 'كم عدد الشحنات التي تم تسليمها؟',
  },
} as const;

type SqlLang = keyof typeof SQL_SAMPLES;

function initSelectedWork(): void {
  const root = document.getElementById('work');
  if (!root || root.dataset.workInit === '1') return;
  root.dataset.workInit = '1';

  // 1. Row disclosure toggles (Try filter, Try query, Results, Details)
  const toggles = root.querySelectorAll<HTMLButtonElement>('[data-work-toggle]');
  for (const btn of toggles) {
    const targetId = btn.getAttribute('aria-controls');
    const panel = targetId ? document.getElementById(targetId) : null;
    if (!panel) continue;

    btn.addEventListener('click', () => {
      const nextOpen = btn.getAttribute('aria-expanded') !== 'true';
      btn.setAttribute('aria-expanded', String(nextOpen));
      panel.hidden = !nextOpen;
    });

    panel.addEventListener('keydown', (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      btn.setAttribute('aria-expanded', 'false');
      panel.hidden = true;
      btn.focus();
    });
  }

  // 2. Bao Jobs remote eligibility filter demo
  const baoDemo = root.querySelector<HTMLElement>('[data-bao-demo]');
  if (baoDemo) {
    const filterBtn = baoDemo.querySelector<HTMLButtonElement>('[data-bao-filter]');
    const rows = baoDemo.querySelectorAll<HTMLElement>('[data-bao-row]');
    const note = baoDemo.querySelector<HTMLElement>('[data-bao-note]');

    if (filterBtn && note) {
      const applyFilter = (filtered: boolean) => {
        filterBtn.setAttribute('aria-pressed', String(filtered));
        for (const row of rows) {
          const eligible = row.dataset.eligible !== 'false';
          row.hidden = filtered && !eligible;
        }
        note.textContent = filtered
          ? '2 of 3 sample roles accept applicants in Pakistan.'
          : 'Showing all three examples. Select the filter to check eligibility.';
      };

      filterBtn.addEventListener('click', () => {
        const next = filterBtn.getAttribute('aria-pressed') !== 'true';
        applyFilter(next);
      });
    }
  }

  // 3. Multilingual Text-to-SQL sample query demo (EN / Urdu / Arabic RTL)
  const sqlDemo = root.querySelector<HTMLElement>('[data-sql-demo]');
  if (sqlDemo) {
    const buttons = sqlDemo.querySelectorAll<HTMLButtonElement>('[data-sql-lang]');
    const display = sqlDemo.querySelector<HTMLElement>('[data-sql-question]');

    if (display && buttons.length > 0) {
      const pick = (lang: SqlLang) => {
        const sample = SQL_SAMPLES[lang];
        display.lang = sample.lang;
        display.dir = sample.dir;
        display.textContent = sample.text;
        for (const b of buttons) {
          b.setAttribute('aria-pressed', String(b.dataset.sqlLang === lang));
        }
      };

      for (const b of buttons) {
        b.addEventListener('click', () => {
          const lang = b.dataset.sqlLang as SqlLang | undefined;
          if (lang && lang in SQL_SAMPLES) pick(lang);
        });
      }
    }
  }
}

initSelectedWork();
