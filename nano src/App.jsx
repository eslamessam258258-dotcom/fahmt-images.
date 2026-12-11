* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  font-family: Arial, sans-serif;
}

body {
  background: #0A1A3A;
  display: flex;
  justify-content: center;
  direction: ltr;
}

.phone {
  position: relative;
  direction: ltr;
  width: 100%;
  max-width: 430px;
  min-height: 100vh;
  background: linear-gradient(to bottom, #0A1A3A 0%, #1A3A6A 100%);
  padding: 12px 0 20px;
  overflow-x: hidden;
  color: #0A1A3A;
}

.phone-padded {
  padding: 10px 12px 14px;
}

.side-nav {
  position: absolute;
  right: 8px;
  top: 94px;
  z-index: 30;
  background: #000;
  border-radius: 22px;
  padding: 6px 4px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  box-shadow: 0 10px 24px rgba(0, 0, 0, .45);
  border: 1px solid rgba(255, 255, 255, .12);
}

.side-nav button {
  border: 0;
  background: transparent;
  color: #94a3b8;
  width: 44px;
  padding: 4px 2px;
  border-radius: 12px;
  font-size: 8px;
  font-weight: 700;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1px;
}

.side-nav button.active {
  background: #0B6ED8;
  color: #fff;
}

.side-nav button span {
  font-size: 13px;
}

/* 0. LOGIN SCREEN */
.login-page { min-height: calc(100vh - 32px); display: flex; flex-direction: column; justify-content: center; padding: 10px 0; }
.login-logo { text-align: center; color: #fff; font-size: 28px; font-weight: 900; }
.login-logo span { display: block; width: 64px; height: 3.5px; background: #38BDF8; margin: 6px auto 0; border-radius: 10px; }
.login-title { text-align: center; color: #fff; font-size: 26px; font-weight: 800; margin-top: 20px; }
.login-sub { text-align: center; color: #CBD5E1; font-size: 13px; margin: 6px 16px 24px; }
.login-field { backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); border: 1px solid rgba(255, 255, 255, .32); box-shadow: 0 8px 24px rgba(0, 0, 0, .28); width: 88%; padding: 12px 16px; margin-bottom: 14px; }
.login-left { margin-right: auto; margin-left: -12px; border-radius: 0 22px 22px 0; border-left: 0; padding-left: 24px; background: linear-gradient(105deg, rgba(147, 197, 253, .42) 0%, rgba(196, 181, 253, .32) 55%, rgba(255, 255, 255, .10) 100%); }
.login-right { margin-left: auto; margin-right: -12px; border-radius: 22px 0 0 22px; border-right: 0; padding-right: 24px; background: linear-gradient(255deg, rgba(251, 207, 232, .42) 0%, rgba(254, 215, 170, .32) 55%, rgba(255, 255, 255, .10) 100%); }
.login-field label { display: block; font-size: 10.5px; font-weight: 800; letter-spacing: .7px; color: #E0F2FE; margin-bottom: 6px; }
.login-inp-row { display: flex; align-items: center; gap: 8px; background: rgba(255, 255, 255, .88); border-radius: 14px; padding: 9px 12px; }
.login-inp-row input { flex: 1; border: 0; outline: none; background: transparent; font-size: 13.5px; font-weight: 600; color: #0A1A3A; min-width: 0; }
.eye-btn { background: transparent; border: 0; cursor: pointer; font-size: 15px; }
.login-actions { padding: 4px 16px 0; }
.forgot-row { text-align: right; margin-bottom: 14px; }
.forgot-row button { background: transparent; border: 0; color: #7DD3FC; font-size: 12px; font-weight: 700; cursor: pointer; }
.login-btn { width: 100%; background: #0B6ED8; color: #fff; border: 0; padding: 13px; border-radius: 16px; font-size: 15px; font-weight: 800; cursor: pointer; box-shadow: 0 8px 20px rgba(11, 110, 216, .4); }
.login-or { display: flex; align-items: center; gap: 10px; margin: 16px 0; color: #94A3B8; font-size: 12px; }
.login-or span { flex: 1; height: 1px; background: rgba(255, 255, 255, .18); }
.google-btn { width: 100%; background: #fff; color: #0A1A3A; border: 0; padding: 12px; border-radius: 16px; font-size: 14px; font-weight: 800; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 8px; box-shadow: 0 6px 18px rgba(0, 0, 0, .22); }
.login-msg { text-align: center; color: #93C5FD; font-size: 12px; font-weight: 700; margin-top: 10px; }

/* 1. HOME (LEARN) */
.black-card {
  background: #000;
  color: #fff;
  margin: 0 12px;
  border-radius: 20px;
  padding: 10px 12px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, .45);
  border: 1px solid rgba(255, 255, 255, .12);
  position: relative;
  z-index: 35;
}

.user { display: flex; align-items: center; gap: 8px; flex: 1; min-width: 0; }
.avatar { width: 38px; height: 38px; border-radius: 50%; background: #D9D9D9; display: flex; align-items: flex-end; justify-content: center; font-size: 22px; flex-shrink: 0; overflow: hidden; }
.user-info b { font-size: 17px; line-height: 1.1; display: block; color: #fff; }
.user-info p { color: #ddd; font-size: 12px; margin-top: 2px; }
.streak { flex-shrink: 0; text-align: right; }
.streak .fire { font-size: 22px; }
.streak b { font-size: 11px; display: block; color: #fff; }
.streak p { color: #ddd; font-size: 11px; }

.lang-row { display: flex; align-items: stretch; justify-content: space-between; gap: 10px; padding-right: 62px; margin-top: 10px; direction: ltr; }
.biz-row { display: flex; align-items: stretch; justify-content: space-between; gap: 10px; padding-left: 14px; margin-top: 10px; direction: ltr; }
.exam-box { width: 72px; background: #fff; border-radius: 18px; box-shadow: 0 6px 16px rgba(0, 0, 0, .25); display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; font-size: 11px; font-weight: 800; color: #0B6ED8; cursor: pointer; border: 1.5px solid #dbeafe; flex-shrink: 0; position: relative; z-index: 10; }
.card { background: #fff; color: #0A1A3A; border-radius: 18px; padding: 9px 11px 7px; box-shadow: 0 6px 16px rgba(0, 0, 0, .25); margin-top: 10px; width: 66%; position: relative; cursor: pointer; }
.card-left { margin-right: auto; border-radius: 0 18px 18px 0; z-index: 5; }
.lang-card { margin-top: 0; margin-right: 0; flex: 1; }
.card-right { margin-left: auto; border-radius: 18px 0 0 18px; padding-right: 62px; z-index: 1; }
.biz-card { margin-top: 0; margin-left: 0; flex: 1; }
.card-fade-prog, .card-fade-design, .card-fade-biz { backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px); box-shadow: 0 6px 18px rgba(0, 0, 0, .22); border: 1px solid rgba(255, 255, 255, .28); }
.card-fade-prog { background: linear-gradient(255deg, rgba(255, 255, 255, .32) 0%, rgba(233, 213, 255, .90) 36%, rgba(245, 208, 254, .82) 68%, rgba(251, 207, 232, .28) 100%); }
.card-fade-design { background: linear-gradient(105deg, rgba(255, 255, 255, .32) 0%, rgba(251, 207, 232, .90) 36%, rgba(254, 215, 170, .82) 68%, rgba(255, 237, 213, .28) 100%); }
.card-fade-biz { background: linear-gradient(255deg, rgba(255, 255, 255, .32) 0%, rgba(254, 215, 170, .90) 36%, rgba(167, 243, 208, .82) 68%, rgba(153, 246, 228, .28) 100%); }
.row { display: flex; align-items: center; gap: 8px; }
.icon { width: 32px; height: 32px; border-radius: 50%; color: #fff; display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 12px; flex-shrink: 0; }
.icon-blue { background: #3A8DFF; }
.icon-purple { background: #9B4DFF; }
.icon-pink { background: #FF5C9A; }
.icon-orange { background: #FF8A3D; }
.card h2 { font-size: 14px; line-height: 1.15; color: #0A1A3A; }
.card h2 span { font-weight: 400; font-size: 12px; display: block; color: #334155; }
.progress-wrap { display: flex; align-items: center; gap: 6px; margin-top: 5px; }
.bar { flex: 1; height: 6px; background: rgba(255, 255, 255, .65); border-radius: 20px; overflow: hidden; }
.fill { height: 100%; border-radius: 20px; transition: width 0.3s ease; }
.fill-blue { background: #3A7DFF; }
.fill-purple { background: #9B4DFF; }
.fill-pink { background: #FF3E8F; }
.fill-teal { background: #00B9A0; }
.pct { font-size: 11px; font-weight: 600; color: #0A1A3A; }
.continue { font-size: 10px; color: #334155; margin-top: 5px; }

/* EXAM & HOMEWORK SUB-PAGES */
.sub-panel { background: #fff; border-radius: 20px; padding: 16px; margin: 12px 62px 0 12px; box-shadow: 0 8px 22px rgba(0, 0, 0, .3); color: #0A1A3A; }
.sub-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }
.sub-head h2 { font-size: 17px; color: #0A1A3A; }
.back-btn { background: #EAF2FF; color: #0B6ED8; border: 0; padding: 6px 11px; border-radius: 10px; font-size: 11px; font-weight: 800; cursor: pointer; }
.quiz-opt { width: 100%; text-align: left; padding: 10px 12px; border-radius: 11px; border: 1.5px solid #E2E8F0; background: #F8FAFC; margin-top: 8px; font-size: 13px; font-weight: 700; cursor: pointer; color: #0A1A3A; }
.quiz-opt.correct { background: #DCFCE7; border-color: #22C55E; color: #166534; }
.quiz-opt.wrong { background: #FEE2E2; border-color: #EF4444; color: #991B1B; }
.hw-item { display: flex; align-items: center; gap: 10px; padding: 10px; border-radius: 12px; background: #F8FAFC; margin-top: 8px; cursor: pointer; border: 1px solid #E2E8F0; font-size: 12.5px; font-weight: 600; }
.hw-item.done { background: #ECFDF5; border-color: #A7F3D0; text-decoration: line-through; color: #065F46; }

/* 2. STORY & BREAK */
.sb-page { min-height: calc(100vh - 24px); display: flex; flex-direction: column; gap: 10px; }
.sb-top { background: #000; color: #fff; border-radius: 18px; padding: 10px 12px; display: flex; justify-content: space-between; align-items: center; box-shadow: 0 8px 20px rgba(0, 0, 0, .45); border: 1px solid rgba(255, 255, 255, .12); position: relative; z-index: 35; }
.sb-logo { font-size: 20px; font-weight: 900; display: flex; gap: 6px; align-items: center; }
.sb-streak { text-align: center; font-size: 10px; color: #ccc; line-height: 1.1; }
.sb-streak b { font-size: 14px; color: #fff; display: block; }
.sb-avatar { width: 34px; height: 34px; border-radius: 50%; background: #D9D9D9; display: flex; align-items: flex-end; justify-content: center; font-size: 20px; overflow: hidden; flex-shrink: 0; }
.sb-card { flex: 1; display: flex; flex-direction: column; justify-content: space-between; border-radius: 18px; padding: 14px 12px; margin-right: 58px; backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px); box-shadow: 0 6px 18px rgba(0, 0, 0, .22); border: 1px solid rgba(255, 255, 255, .28); }
.card-fade-story { background: linear-gradient(105deg, rgba(255, 255, 255, .32) 0%, rgba(233, 213, 255, .90) 36%, rgba(245, 208, 254, .82) 68%, rgba(251, 207, 232, .28) 100%); }
.card-fade-break { background: linear-gradient(255deg, rgba(255, 255, 255, .32) 0%, rgba(251, 207, 232, .90) 36%, rgba(254, 215, 170, .82) 68%, rgba(255, 237, 213, .28) 100%); }
.sb-card h2 { font-size: 16px; color: #0A2A6A; display: flex; gap: 6px; align-items: center; }
.story { display: flex; gap: 10px; margin: auto 0; align-items: center; }
.book { width: 76px; height: 112px; border-radius: 8px; background: linear-gradient(to bottom, #0A1A3A, #1A3A6A); color: #FFD98A; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 5px; flex-shrink: 0; box-shadow: 0 5px 12px rgba(0, 0, 0, .25); border: 2px solid #C9A227; }
.book span { font-size: 11px; line-height: 1.15; font-weight: 700; }
.book small { color: #fff; font-size: 8px; margin-top: 6px; }
.sb-info { flex: 1; min-width: 0; }
.sb-info h3 { font-size: 15px; color: #0A2A6A; line-height: 1.15; }
.sb-info p { color: #1E293B; font-size: 11px; margin-top: 4px; }
.pct-row { display: flex; gap: 6px; align-items: center; margin-top: 8px; font-size: 11px; font-weight: 700; color: #0A2A6A; }
.sb-bar { height: 7px; background: rgba(255, 255, 255, .65); border-radius: 20px; overflow: hidden; flex: 1; }
.sb-fill { height: 100%; background: #0B6ED8; transition: width 0.3s ease; }
.sb-btn { width: 100%; background: #0B6ED8; color: #fff; border: 0; padding: 10px; border-radius: 11px; font-size: 12px; font-weight: 700; margin-top: 10px; cursor: pointer; }
.break-timer { text-align: center; font-size: 38px; font-weight: 900; color: #0A2A6A; cursor: pointer; user-select: none; }
.break-sub { text-align: center; color: #1E293B; font-size: 11.5px; margin-top: 2px; }
.sb-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-top: 10px; }
.sb-item { background: rgba(255, 255, 255, .65); border-radius: 12px; padding: 12px 6px; text-align: center; color: #0A2A6A; font-size: 12px; font-weight: 700; cursor: pointer; border: 2px solid transparent; transition: all 0.2s ease; }
.sb-item.selected { border-color: #0B6ED8; background: rgba(255, 255, 255, .92); }
.sb-item div { width: 30px; height: 30px; border: 1.5px solid #0B6ED8; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 5px; font-size: 15px; }

/* 2b. SUDOKU */
.sdk-top { background: #000; color: #fff; border-radius: 18px; padding: 10px 14px; display: flex; align-items: center; justify-content: space-between; gap: 10px; position: relative; z-index: 35; box-shadow: 0 8px 20px rgba(0, 0, 0, .45); border: 1px solid rgba(255, 255, 255, .12); }
.sdk-top-left { display: flex; align-items: center; gap: 10px; }
.sdk-top .av { width: 36px; height: 36px; border-radius: 50%; background: #D9D9D9; display: flex; align-items: flex-end; justify-content: center; font-size: 21px; overflow: hidden; }
.sdk-top h1 { font-size: 22px; color: #fff; }
.sdk-sub { display: flex; justify-content: space-between; align-items: center; color: #fff; font-weight: 800; padding: 10px 6px 8px; margin-right: 58px; font-size: 13px; }
.sdk-wrap { margin-right: 58px; }
.sdk-card { background: #EAF2FF; border-radius: 18px; padding: 10px; box-shadow: 0 8px 20px rgba(0, 0, 0, .28); }
.sdk-badge { background: #fff; color: #0B6ED8; padding: 5px 14px; border-radius: 18px; font-size: 12px; font-weight: 800; width: fit-content; margin: 0 auto; display: block; }
.sdk-grid { display: grid; grid-template-columns: repeat(9, 1fr); gap: 0; margin-top: 8px; background: #0B4AA0; padding: 2px; border: 2px solid #0B4AA0; }
.sdk-cell { background: #fff; aspect-ratio: 1; display: flex; align-items: center; justify-content: center; font-size: 16px; font-weight: 700; color: #0B4AA0; border: 1px solid #D1D5DB; cursor: pointer; user-select: none; }
.sdk-cell.fixed { background: #F1F5F9; color: #0A1A3A; }
.sdk-cell.sel { background: #BFDBFE; }
.sdk-cell.notes { font-size: 8px; line-height: 1.1; color: #475569; padding: 1px; text-align: center; flex-wrap: wrap; }
.sdk-cell:nth-child(3n) { border-right: 2px solid #0B4AA0; }
.sdk-cell:nth-child(n+19):nth-child(-n+27), .sdk-cell:nth-child(n+46):nth-child(-n+54) { border-bottom: 2px solid #0B4AA0; }
.sdk-pad { background: #fff; border-radius: 18px; padding: 10px; margin-top: 8px; box-shadow: 0 8px 20px rgba(0, 0, 0, .28); }
.sdk-nums { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 6px; }
.sdk-nums button { padding: 7px; border: 2px solid #0B4AA0; background: #fff; color: #0B4AA0; border-radius: 14px; font-size: 18px; font-weight: 800; cursor: pointer; }
.sdk-nums button:active { background: #0B4AA0; color: #fff; }
.sdk-act { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; margin-top: 6px; }
.sdk-act button { padding: 7px; border: 2px solid #0B4AA0; background: #fff; color: #0B4AA0; border-radius: 14px; font-size: 14px; font-weight: 800; cursor: pointer; }
.sdk-act button.active { background: #0B4AA0; color: #fff; }
.sdk-timer { display: flex; justify-content: space-between; border: 2px solid #0B4AA0; border-radius: 14px; padding: 7px 11px; margin-top: 6px; color: #0B4AA0; font-size: 13px; font-weight: 800; }

/* 3. WHITEBOARD */
.board-shell { direction: ltr; width: 100%; max-width: 960px; height: 100vh; background: linear-gradient(to bottom, #0A1A3A 0%, #1A3A6A 100%); padding: 10px 12px 12px; color: #fff; display: flex; flex-direction: column; }
.board-shell.rotated { position: fixed; top: 0; left: 100vw; width: 100vh; height: 100vw; max-width: none; transform: rotate(90deg); transform-origin: top left; z-index: 100; }
.wb-top-bar { display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; flex-shrink: 0; }
.wb-spacer { width: 76px; }
.wb-top { text-align: center; font-size: 20px; font-weight: 900; }
.wb-top span { display: block; width: 50px; height: 3px; background: #38BDF8; margin: 2px auto 0; border-radius: 10px; }
.exit-btn { background: rgba(239, 68, 68, .22); border: 1px solid rgba(239, 68, 68, .55); color: #FCA5A5; padding: 6px 12px; border-radius: 11px; font-size: 12px; font-weight: 800; cursor: pointer; display: flex; align-items: center; gap: 4px; }
.board-wrap { flex: 1; min-height: 0; display: flex; flex-direction: row; gap: 10px; align-items: stretch; }
.toolbar { width: 64px; flex-shrink: 0; background: linear-gradient(165deg, rgba(255, 255, 255, .35) 0%, rgba(233, 213, 255, .92) 32%, rgba(251, 207, 232, .86) 66%, rgba(254, 215, 170, .78) 100%); backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px); border: 1px solid rgba(255, 255, 255, .32); border-radius: 18px; padding: 7px 5px; display: flex; flex-direction: column; justify-content: space-between; align-items: center; box-shadow: 0 8px 22px rgba(0, 0, 0, .28); overflow-y: auto; }
.tool-group { display: flex; flex-direction: column; gap: 5px; align-items: center; }
.tool { width: 36px; height: 36px; border-radius: 10px; border: 0; background: rgba(255, 255, 255, .88); font-size: 16px; cursor: pointer; box-shadow: 0 2px 6px rgba(0, 0, 0, .08); }
.tool.active { background: #0B6ED8; color: #fff; }
.tool-label { font-size: 8px; font-weight: 800; color: #0A2A6A; letter-spacing: .8px; }
.colors { background: rgba(255, 255, 255, .78); border-radius: 10px; padding: 5px; display: grid; grid-template-columns: 1fr 1fr; gap: 5px; }
.color { width: 17px; height: 17px; border-radius: 50%; cursor: pointer; border: 2px solid #fff; box-shadow: 0 0 0 1.5px #CBD5E1; }
.color.active { box-shadow: 0 0 0 2px #0B6ED8; }
.mini-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 4px; }
.mini-grid button { width: 23px; height: 23px; border: 0; background: rgba(255, 255, 255, .88); border-radius: 6px; font-size: 11px; cursor: pointer; display: flex; align-items: center; justify-content: center; }
.canvas-box { flex: 1; min-width: 0; height: 100%; background: #fff; border-radius: 18px; padding: 8px; box-shadow: 0 10px 25px rgba(0, 0, 0, .3); display: flex; flex-direction: column; }
canvas { flex: 1; width: 100%; height: 100%; background: #fff; border-radius: 12px; touch-action: none; cursor: crosshair; }

/* 4. CHAT (MISS SARAH) */
.chat-shell { background: #dbeafd; border-radius: 22px; overflow: hidden; margin-right: 58px; height: calc(100vh - 28px); min-height: 500px; display: flex; flex-direction: column; box-shadow: 0 10px 26px rgba(0, 0, 0, .32); }
.chat-head { background: #000; color: #fff; padding: 10px 12px; display: flex; align-items: center; justify-content: space-between; }
.chat-head-left { display: flex; align-items: center; gap: 8px; }
.chat-back { background: transparent; border: 0; color: #cbd5e1; font-size: 15px; cursor: pointer; padding-right: 2px; }
.chat-ms { width: 34px; height: 34px; border-radius: 50%; background: #1d63dc; display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 12px; color: #fff; flex-shrink: 0; }
.chat-name { font-size: 12.5px; font-weight: 800; color: #fff; }
.chat-online { font-size: 10px; color: #34d399; display: flex; align-items: center; gap: 4px; }
.chat-online span { width: 6px; height: 6px; border-radius: 50%; background: #34d399; display: inline-block; }
.chat-actions { display: flex; gap: 8px; }
.chat-actions button { background: transparent; border: 0; color: #fff; font-size: 14px; cursor: pointer; }
.chat-sub { text-align: center; font-size: 10px; color: #475569; padding: 6px 8px; }
.chat-msgs { flex: 1; overflow-y: auto; padding: 4px 10px 8px; display: flex; flex-direction: column; gap: 8px; }
.msg-row { display: flex; }
.msg-row.teacher { justify-content: flex-end; }
.msg-row.student { justify-content: flex-start; }
.bubble { max-width: 82%; border-radius: 16px; padding: 8px 11px; font-size: 11.5
