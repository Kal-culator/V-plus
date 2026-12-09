import { beforeEach, describe, expect, it, vi } from 'vitest';
import { tryAutoStudentLogin } from '../../src/features/auto-student-login';
import contentEntryRaw from '../../src/entrypoints/content.ts?raw';
import earlyEntryRaw from '../../src/entrypoints/early.content.ts?raw';
import shellHtml from '../fixtures/shell-logged-in.html?raw';

const LANDING_STD_FORM_HTML = `
  <!doctype html>
  <html>
    <body>
      <main>
        <h1>VTOP translates to "VIT on TOP"</h1>
        <div class="row">
          <div class="card">
            <div class="card-body">
              <h5>Student</h5>
              <form id="stdForm" action="/vtop/prelogin/setup" method="post">
                <input type="hidden" name="_csrf" value="csrf-student-token" />
                <input type="hidden" name="flag" value="VTOP" />
                <button type="submit" id="stdBtn">Student Login</button>
              </form>
            </div>
          </div>
          <div class="card">
            <div class="card-body">
              <h5>Employee</h5>
              <form id="empForm" action="/vtop/prelogin/setup" method="post">
                <button type="submit">Employee Login</button>
              </form>
            </div>
          </div>
          <div class="card">
            <div class="card-body">
              <h5>Parent</h5>
              <form id="parForm" action="/vtop/prelogin/setup" method="post">
                <button type="submit">Parent Login</button>
              </form>
            </div>
          </div>
          <div class="card">
            <div class="card-body">
              <h5>Alumni</h5>
              <form id="almForm" action="/vtop/prelogin/setup" method="post">
                <button type="submit">Alumni Login</button>
              </form>
            </div>
          </div>
        </div>
      </main>
    </body>
  </html>
`;

const LANDING_CARD_ONLY_HTML = `
  <!doctype html>
  <html>
    <body>
      <h1>VTOP translates to 'VIT on TOP'</h1>
      <div class="cards">
        <div class="card">
          <h3>Employee</h3>
          <form action="/vtop/prelogin/setup" method="post">
            <input type="hidden" name="_csrf" value="emp-csrf" />
            <button type="submit" id="empSubmit">Open</button>
          </form>
        </div>
        <div class="card">
          <h3>Student</h3>
          <form action="/vtop/prelogin/setup" method="post">
            <input type="hidden" name="_csrf" value="std-csrf" />
            <button type="submit" id="studentCardSubmit">Open</button>
          </form>
        </div>
        <div class="card"><h3>Parent</h3></div>
        <div class="card"><h3>Alumni</h3></div>
      </div>
    </body>
  </html>
`;

function loadDocAtUrl(html: string, url: string): Document {
  const parsed = new DOMParser().parseFromString(html, 'text/html');
  document.head.innerHTML = parsed.head.innerHTML;
  document.body.innerHTML = parsed.body.innerHTML;
  window.history.replaceState(null, '', new URL(url).pathname);
  return document;
}

describe('Auto-Open Student Login', () => {
  beforeEach(() => {
    window.sessionStorage.clear();
    document.head.innerHTML = '';
    document.body.innerHTML = '';
    window.history.replaceState(null, '', '/');
  });

  it('auto-triggers #stdForm submit button on VTOP landing page when enabled', () => {
    const doc = loadDocAtUrl(
      LANDING_STD_FORM_HTML,
      'https://vtop.vitap.ac.in/vtop/open/page',
    );
    const stdBtn = doc.querySelector('#stdBtn') as HTMLButtonElement;
    const empBtn = doc.querySelector('#empForm button') as HTMLButtonElement;
    const stdForm = doc.querySelector('#stdForm') as HTMLFormElement;

    const stdClickSpy = vi.fn();
    const empClickSpy = vi.fn();
    const submitSpy = vi.fn((e: Event) => e.preventDefault());
    stdBtn.addEventListener('click', stdClickSpy);
    empBtn.addEventListener('click', empClickSpy);
    stdForm.addEventListener('submit', submitSpy);

    const result = tryAutoStudentLogin(doc, {
      enabled: true,
      now: 100_000,
    });

    expect(result.triggered).toBe(true);
    expect(stdClickSpy).toHaveBeenCalledTimes(1);
    expect(submitSpy).toHaveBeenCalledTimes(1);
    expect(empClickSpy).not.toHaveBeenCalled();
    expect(window.sessionStorage.getItem('vtop_helper_auto_student_login_ts')).toBe('100000');
  });

  it('falls back to clicking the Student role card prelogin form when #stdForm id is absent', () => {
    const doc = loadDocAtUrl(
      LANDING_CARD_ONLY_HTML,
      'https://vtop.vitap.ac.in/vtop/',
    );
    const studentBtn = doc.querySelector('#studentCardSubmit') as HTMLButtonElement;
    const empBtn = doc.querySelector('#empSubmit') as HTMLButtonElement;

    const studentClickSpy = vi.fn();
    const empClickSpy = vi.fn();
    studentBtn.addEventListener('click', studentClickSpy);
    empBtn.addEventListener('click', empClickSpy);
    doc.body.addEventListener('submit', (e) => e.preventDefault());

    const result = tryAutoStudentLogin(doc, {
      enabled: true,
      now: 200_000,
    });

    expect(result.triggered).toBe(true);
    expect(studentClickSpy).toHaveBeenCalledTimes(1);
    expect(empClickSpy).not.toHaveBeenCalled();
  });

  it('does nothing when autoStudentLogin setting is disabled', () => {
    const doc = loadDocAtUrl(
      LANDING_STD_FORM_HTML,
      'https://vtop.vitap.ac.in/vtop/open/page',
    );
    const stdBtn = doc.querySelector('#stdBtn') as HTMLButtonElement;
    const clickSpy = vi.fn();
    stdBtn.addEventListener('click', clickSpy);

    const result = tryAutoStudentLogin(doc, {
      enabled: false,
      now: 100_000,
    });

    expect(result.triggered).toBe(false);
    expect(result.reason).toBe('disabled');
    expect(clickSpy).not.toHaveBeenCalled();
    expect(window.sessionStorage.getItem('vtop_helper_auto_student_login_ts')).toBeNull();
  });

  it('does nothing on /vtop/login, /vtop/prelogin/setup, or logged-in /vtop/content pages', () => {
    const loginDoc = loadDocAtUrl(
      `
        <html><body>
          <form id="vtopLoginForm" action="/vtop/login" method="post">
            <input type="text" name="username" />
            <input type="password" name="password" />
            <button type="submit" id="submitBtn">Sign In</button>
          </form>
        </body></html>
      `,
      'https://vtop.vitap.ac.in/vtop/login',
    );
    expect(
      tryAutoStudentLogin(loginDoc, {
        enabled: true,
        now: 300_000,
      }).triggered,
    ).toBe(false);

    const preloginDoc = loadDocAtUrl(
      LANDING_STD_FORM_HTML,
      'https://vtop.vitap.ac.in/vtop/prelogin/setup',
    );
    expect(
      tryAutoStudentLogin(preloginDoc, {
        enabled: true,
        now: 300_000,
      }).triggered,
    ).toBe(false);

    const loggedInDoc = loadDocAtUrl(
      shellHtml,
      'https://vtop.vitap.ac.in/vtop/content',
    );
    expect(
      tryAutoStudentLogin(loggedInDoc, {
        enabled: true,
        now: 300_000,
      }).triggered,
    ).toBe(false);
  });

  it('enforces 5-second sessionStorage cooldown guard to prevent rapid reload loops', () => {
    const doc1 = loadDocAtUrl(
      LANDING_STD_FORM_HTML,
      'https://vtop.vitap.ac.in/vtop/open/page',
    );
    const spy1 = vi.fn();
    doc1.querySelector('#stdBtn')?.addEventListener('click', spy1);
    doc1.querySelector('#stdForm')?.addEventListener('submit', (e) => e.preventDefault());

    expect(
      tryAutoStudentLogin(doc1, {
        enabled: true,
        now: 500_000,
      }).triggered,
    ).toBe(true);
    expect(spy1).toHaveBeenCalledTimes(1);

    // 2 seconds later -> blocked by cooldown
    const doc2 = loadDocAtUrl(
      LANDING_STD_FORM_HTML,
      'https://vtop.vitap.ac.in/vtop/open/page',
    );
    const spy2 = vi.fn();
    doc2.querySelector('#stdBtn')?.addEventListener('click', spy2);

    const blocked = tryAutoStudentLogin(doc2, {
      enabled: true,
      now: 502_000,
    });
    expect(blocked.triggered).toBe(false);
    expect(blocked.reason).toBe('cooldown');
    expect(spy2).not.toHaveBeenCalled();

    // 5+ seconds later -> allowed again
    const doc3 = loadDocAtUrl(
      LANDING_STD_FORM_HTML,
      'https://vtop.vitap.ac.in/vtop/open/page',
    );
    const spy3 = vi.fn();
    doc3.querySelector('#stdBtn')?.addEventListener('click', spy3);
    doc3.querySelector('#stdForm')?.addEventListener('submit', (e) => e.preventDefault());

    expect(
      tryAutoStudentLogin(doc3, {
        enabled: true,
        now: 505_001,
      }).triggered,
    ).toBe(true);
    expect(spy3).toHaveBeenCalledTimes(1);
  });

  it('wires auto-student-login into early and idle content scripts', () => {
    expect(earlyEntryRaw).toContain('autoStudentLogin');
    expect(contentEntryRaw).toContain('autoStudentLogin');
  });
});
