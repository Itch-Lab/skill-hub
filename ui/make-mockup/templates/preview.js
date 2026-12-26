/* Preview helper: not part of any template, never copy it into a mockup.
   Lets index.html switch theme and language, and size its frames.
   Opened on its own, a template takes them from the hash: web/header.html#light,ko */
(() => {
  const root = document.documentElement;

  /* Korean preview text. Templates are written in English; this swaps the visible words only. */
  const KO = {
    'Create': '만들기', 'Cancel': '취소', 'Skip': '건너뛰기', 'Delete': '삭제', 'Save': '저장', 'Saving': '저장 중',
    'New': '새로 만들기', 'Search': '검색', 'Name': '이름', 'Email': '이메일', 'Invalid email': '잘못된 이메일',
    'Description': '설명', 'Add a description': '설명 추가',
    'Todo': '할 일', 'In progress': '진행 중', 'Done': '완료', 'Day': '일', 'Week': '주', 'Month': '월',
    'Public': '공개', 'Private': '비공개',
    'Draft': '초안', 'In review': '검토 중', 'Blocked': '보류', 'Failed': '실패',
    'Product': '제품', 'Pricing': '요금제', 'Docs': '문서', 'Changelog': '업데이트', 'Log in': '로그인', 'Sign up': '회원가입',
    'Home': '홈', 'Inbox': '수신함', 'Projects': '프로젝트', 'Reports': '리포트', 'Billing': '결제',
    'Onboarding': '온보딩', 'Public API': '공개 API', 'Settings': '설정',
    'Privacy': '개인정보처리방침', 'Terms': '이용약관',
    'New project': '새 프로젝트', 'Lead': '담당자',
    'Rename': '이름 변경', 'Duplicate': '복제', 'Copy link': '링크 복사',
    'Project created': '프로젝트를 만들었어요', 'Undo': '실행 취소', "Couldn't save": '저장하지 못했어요', 'Retry': '다시 시도'
  };
  const original = new Map();
  const setLang = lang => {
    if (!document.body) return;
    const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    for (let n; (n = walk.nextNode());) {
      if (!original.has(n)) {
        const key = n.nodeValue.trim();
        if (!KO[key]) continue;
        original.set(n, n.nodeValue);
      }
      const en = original.get(n);
      n.nodeValue = lang === 'ko' ? en.replace(en.trim(), KO[en.trim()]) : en;
    }
    document.querySelectorAll('[placeholder]').forEach(el => {
      el.dataset.en ??= el.placeholder;
      el.placeholder = lang === 'ko' && KO[el.dataset.en] ? KO[el.dataset.en] : el.dataset.en;
    });
    root.lang = lang === 'ko' ? 'ko' : 'en';
  };
  const setTheme = t => { if (t === 'light') root.dataset.theme = 'light'; else delete root.dataset.theme; };

  const opts = location.hash.slice(1).split(',');
  setTheme(opts.includes('light') ? 'light' : 'dark');
  addEventListener('message', e => {
    if (!e.data) return;
    if (e.data.theme) setTheme(e.data.theme);
    if (e.data.lang) setLang(e.data.lang);
  });

  const css = document.createElement('style');
  css.textContent = `
    .pv{display:flex;flex-direction:column;gap:var(--s8);padding:var(--s8)}
    .pv-group{display:flex;flex-direction:column;gap:var(--s3)}
    .pv-label{color:var(--text);font-size:var(--fs-xs);font-weight:500}
    .pv-row{display:flex;flex-wrap:wrap;align-items:center;gap:var(--s3)}
    .pv-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:var(--s4);align-items:start;max-width:960px}`;
  document.head.appendChild(css);

  addEventListener('DOMContentLoaded', () => {
    if (opts.includes('ko')) setLang('ko');
    if (window.parent !== window) {
      const post = () => parent.postMessage({ height: Math.ceil(root.getBoundingClientRect().height) }, '*');
      new ResizeObserver(post).observe(root);
      post();
    }
  });

  document.addEventListener('click', e => {
    const sw = e.target.closest('.switch');
    if (sw) sw.setAttribute('aria-checked', sw.getAttribute('aria-checked') !== 'true');
    const sg = e.target.closest('.seg > button');
    if (sg) sg.parentElement.querySelectorAll('button').forEach(b => b.setAttribute('aria-checked', b === sg));
    if (e.target.closest('a[href="#"]')) e.preventDefault();
  });
})();
