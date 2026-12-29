// Dept 2 (Part 2) Minigame: Modular Linux Command Token Builder + Visual 9-Bit rwx Permission Vault Lock
import { DEPT2_DATA } from '../../data/chapters/dept2_cafe_linux.js';
import { soundManager } from '../../systems/SoundManager.js';

const TOKEN_BANK = [
  'ls',
  'cat',
  'grep',
  'clear',
  'rm',
  '-la',
  'redirect',
  'Failed',
  '.secret_menu',
  'kiosk.conf',
  'auth.log',
  'menu.txt'
];

function escapeHtml(text) {
  return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

export class Dept2LinuxMinigame {
  constructor() {
    this.reset();
  }

  reset() {
    this.stage = 'cli'; // 'cli' -> 'vault'
    this.draft = '';
    this.progress = {
      listedAll: false,
      readSecret: false,
      greppedRedirect: false,
      greppedAuth: false
    };
    this.history = [
      {
        kind: 'ok',
        text: 'TuxOS /opt/cafe-kiosk ready. Build commands below and tap RUN (or CLEAR anytime).'
      }
    ];
    // 9-bit live chmod permission tumbler starting at unsafe 777 (rwxrwxrwx)
    this.bits = {
      owner: { r: true, w: true, x: true },
      group: { r: true, w: true, x: true },
      others: { r: true, w: true, x: true }
    };
  }

  render(host) {
    if (this.stage === 'cli') {
      this.renderCliBuilder(host);
    } else {
      this.renderVaultLock(host);
    }
  }

  renderCliBuilder(host) {
    host.ensureStageGuide('dept2_cli');
    const p = this.progress;
    const cliDone = p.listedAll && p.readSecret && p.greppedRedirect && p.greppedAuth;
    const doneCount =
      (p.listedAll ? 1 : 0) +
      (p.readSecret ? 1 : 0) +
      (p.greppedRedirect ? 1 : 0) +
      (p.greppedAuth ? 1 : 0);
    const hasDraft = Boolean(this.draft.trim());

    const visibleHistory = this.history.slice(-10);
    const historyHtml = visibleHistory
      .map((entry) => {
        const cls =
          entry.kind === 'cmd'
            ? 'cli-line-cmd'
            : entry.kind === 'err'
              ? 'cli-line-err'
              : entry.kind === 'ok'
                ? 'cli-line-ok'
                : '';
        return `<div class="${cls}">${escapeHtml(entry.text)}</div>`;
      })
      .join('');

    let currentTaskPrompt =
      'TASK 1 / 4: List all files in this folder, including hidden files and permissions.';
    if (p.listedAll && !p.readSecret) {
      currentTaskPrompt = 'TASK 2 / 4: Open and read the contents of .secret_menu.';
    } else if (p.listedAll && p.readSecret && !p.greppedRedirect) {
      currentTaskPrompt = 'TASK 3 / 4: Search inside kiosk.conf for the word "redirect".';
    } else if (p.listedAll && p.readSecret && p.greppedRedirect && !p.greppedAuth) {
      currentTaskPrompt =
        'TASK 4 / 4: Bridge Dept 1 logs to Linux! Search auth.log for "Failed" SSH brute-force logins.';
    } else if (cliDone) {
      currentTaskPrompt = 'ALL 4 CLUES FOUND! Tap the green button below to open the 9-bit rwx Vault.';
    }

    host.bodyEl.innerHTML = `
      <div class="mg-stage-bar">
        <span>STAGE 1 / 2: LINUX COMMAND BUILDER</span>
        <span>${doneCount} / 4 CLUES</span>
      </div>
      <div class="mg-split">
        <div class="mg-split-vis" style="gap:4px;">
          <div class="cli-goals">
            <div class="cli-goal ${p.listedAll ? 'is-done' : ''}">${p.listedAll ? '[OK]' : '[1]'} List all files + hidden</div>
            <div class="cli-goal ${p.readSecret ? 'is-done' : ''}">${p.readSecret ? '[OK]' : '[2]'} Read .secret_menu</div>
            <div class="cli-goal ${p.greppedRedirect ? 'is-done' : ''}">${p.greppedRedirect ? '[OK]' : '[3]'} Search "redirect"</div>
            <div class="cli-goal ${p.greppedAuth ? 'is-done' : ''}">${p.greppedAuth ? '[OK]' : '[4]'} Grep "Failed" auth.log</div>
          </div>
          <div class="cli-console" id="mg-cli-box">${historyHtml}</div>
        </div>
        <div class="mg-split-ctrl">
          <div class="mg-task-prompt ${cliDone ? 'is-done' : ''}">${currentTaskPrompt}</div>
          <div class="cli-input-row">
            <span class="cli-prompt-tag">$</span>
            <input
              type="text"
              class="cli-input js-cli-input"
              placeholder="Tap tokens below or type..."
              autocomplete="off"
              autocapitalize="none"
              spellcheck="false"
            />
            <button type="button" class="mg-mini-btn js-clear" title="Clear console">CLR</button>
            <button type="button" class="mg-mini-btn js-del" title="Delete last word">DEL</button>
            <button type="button" class="cli-run-btn ${hasDraft ? 'mg-tap-cue' : ''} js-run">RUN</button>
          </div>
          <div class="cli-chips js-tokens"></div>
        </div>
      </div>
      <div class="term-actions">
        <button type="button" class="term-submit-btn ${cliDone ? 'mg-tap-cue' : ''} js-next-vault" ${cliDone ? '' : 'disabled'}>
          ${
            cliDone
              ? 'OPEN 9-BIT rwx PERMISSION LOCK -> <span class="mg-tap-pill">TAP</span>'
              : 'FIND ALL 4 LINUX CLUES TO UNLOCK CHMOD VAULT'
          }
        </button>
      </div>
    `;

    const consoleBox = host.bodyEl.querySelector('#mg-cli-box');
    consoleBox.scrollTop = consoleBox.scrollHeight;

    const inputEl = host.bodyEl.querySelector('.js-cli-input');
    inputEl.value = this.draft;
    inputEl.addEventListener('input', () => {
      this.draft = inputEl.value;
    });
    inputEl.addEventListener('keydown', (e) => {
      e.stopPropagation();
      if (e.key === 'Enter') {
        e.preventDefault();
        this.runCommand(host, inputEl.value, true);
      } else if (e.key === 'Escape') {
        e.preventDefault();
        host.close();
      }
    });

    host.bodyEl.querySelector('.js-clear').addEventListener('click', () => {
      soundManager.playSfx('tap');
      this.draft = '';
      this.history = [{ kind: 'ok', text: 'Console cleared (/opt/cafe-kiosk).' }];
      host.setNotice(null);
      host.render();
    });

    host.bodyEl.querySelector('.js-del').addEventListener('click', () => {
      soundManager.playSfx('tap');
      const parts = this.draft.trim().split(/\s+/).filter(Boolean);
      parts.pop();
      this.draft = parts.join(' ');
      inputEl.value = this.draft;
    });

    host.bodyEl.querySelector('.js-run').addEventListener('click', () => {
      this.runCommand(host, inputEl.value, false);
    });

    const tokenWrap = host.bodyEl.querySelector('.js-tokens');
    for (const tok of TOKEN_BANK) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `cli-chip ${tok === 'rm' ? 'is-danger-tok' : ''}`;
      btn.textContent = tok;
      btn.addEventListener('click', () => {
        soundManager.playSfx('tap');
        if (tok === 'clear') {
          this.draft = '';
          this.history = [{ kind: 'ok', text: 'Console cleared (/opt/cafe-kiosk).' }];
          host.render();
          return;
        }
        this.draft = this.draft.trim() ? `${this.draft.trim()} ${tok}` : tok;
        host.render();
      });
      tokenWrap.appendChild(btn);
    }

    host.bodyEl.querySelector('.js-next-vault').addEventListener('click', () => {
      if (!cliDone) return;
      soundManager.playSfx('interact');
      this.stage = 'vault';
      host.setNotice(
        'Great detective work! Read the target policy and RWX legend to lock kiosk.conf down from unsafe 777!',
        true
      );
      host.render();
    });

    host.renderNotice();
  }

  runCommand(host, rawCmd, refocus) {
    const clean = rawCmd.trim().replace(/\s+/g, ' ');
    if (!clean) return;
    this.draft = '';

    const parts = clean.split(' ');
    const base = parts[0].toLowerCase();
    const args = parts.slice(1);
    const files = DEPT2_DATA.cli.files;

    this.history.push({ kind: 'cmd', text: `${DEPT2_DATA.cli.prompt} ${clean}` });

    // Destructive decoy command costs 1 heart!
    if (base === 'rm') {
      this.history.push({
        kind: 'err',
        text: 'BLOCKED! Never delete campus system configs with "rm"! Audit & secure them instead.'
      });
      host.loseHeart('Whoa! "rm" deletes files! Use ls -la, cat, and grep to investigate safely.');
      return;
    }

    if (base === 'clear') {
      soundManager.playSfx('tap');
      this.history = [{ kind: 'ok', text: 'Console cleared. Working directory: /opt/cafe-kiosk' }];
    } else if (base === 'pwd') {
      soundManager.playSfx('tap');
      this.history.push({ kind: 'out', text: '/opt/cafe-kiosk' });
    } else if (base === 'help') {
      soundManager.playSfx('tap');
      this.history.push({
        kind: 'out',
        text: 'Try combining tokens: [ls] [-la] | [cat] [.secret_menu] | [grep] [redirect] [kiosk.conf] | [grep] [Failed] [auth.log]'
      });
    } else if (base === 'ls') {
      soundManager.playSfx('tap');
      const f = args.join(' ');
      if ((f.includes('a') && f.includes('l')) || f === '-la' || f === '-al') {
        this.progress.listedAll = true;
        this.history.push({
          kind: 'ok',
          text: [
            '-rw-r--r-- 1 root kiosk 248 Dec 22 .secret_menu',
            '-rw-r----- 1 root adm   410 Dec 22 auth.log',
            '-rwxrwxrwx 1 root kiosk 312 Dec 22 kiosk.conf  <-- DANGER: 777!',
            '-rw-r--r-- 1 root kiosk 184 Dec 22 menu.txt'
          ].join('\n')
        });
      } else if (f.includes('a')) {
        this.history.push({
          kind: 'out',
          text: '.secret_menu  auth.log  kiosk.conf  menu.txt  order_sync.sh\n(Nice! Hidden .secret_menu appeared - add -l as "ls -la" to inspect permissions too!)'
        });
      } else {
        this.history.push({
          kind: 'out',
          text: 'auth.log  kiosk.conf  menu.txt  order_sync.sh\n(Hint: add "-la" to reveal hidden dotfiles and permission bits!)'
        });
      }
    } else if (base === 'cat') {
      const target = (args[0] || '').replace(/^\/opt\/cafe-kiosk\//, '').replace(/^\.\//, '');
      if (files[target]) {
        soundManager.playSfx('tap');
        if (target === '.secret_menu') this.progress.readSecret = true;
        this.history.push({ kind: target === '.secret_menu' ? 'ok' : 'out', text: files[target].join('\n') });
      } else {
        soundManager.playSfx('error');
        this.history.push({ kind: 'err', text: `cat: ${target || '(missing file)'}: No such file` });
      }
    } else if (base === 'grep') {
      const cleanArgs = args.filter((a) => !a.startsWith('-'));
      const pat = (cleanArgs[0] || '').replace(/^["']|["']$/g, '');
      const target = (cleanArgs[1] || '').replace(/^\/opt\/cafe-kiosk\//, '').replace(/^\.\//, '');
      if (!pat || !target || !files[target]) {
        soundManager.playSfx('error');
        this.history.push({ kind: 'err', text: 'Usage: grep <word> <file> (try searching for "redirect" in kiosk.conf)' });
      } else {
        const matches = files[target].filter((l) => l.toLowerCase().includes(pat.toLowerCase()));
        if (matches.length) {
          soundManager.playSfx('interact');
          let outText = matches.join('\n');
          if (target === 'kiosk.conf' && pat.toLowerCase().includes('redirect')) {
            this.progress.greppedRedirect = true;
          }
          if (target === 'auth.log' && pat.toLowerCase().includes('fail')) {
            this.progress.greppedAuth = true;
            outText +=
              '\n# SSH brute-force burst from 192.168.55.99! Just like Dept 1 Event 4625 - rate limits & strong keys stop it.';
          }
          this.history.push({ kind: 'ok', text: outText });
        } else {
          soundManager.playSfx('tap');
          this.history.push({ kind: 'out', text: `(no lines matched "${pat}" in ${target})` });
        }
      }
    } else {
      soundManager.playSfx('error');
      this.history.push({ kind: 'err', text: `Unknown command "${base}". Combine tokens: ls, cat, grep, or pwd.` });
    }

    host.render();
    if (refocus) {
      host.bodyEl.querySelector('.js-cli-input')?.focus();
    }
  }

  computeOctal() {
    const calc = (g) => (g.r ? 4 : 0) + (g.w ? 2 : 0) + (g.x ? 1 : 0);
    const sym = (g) => (g.r ? 'r' : '-') + (g.w ? 'w' : '-') + (g.x ? 'x' : '-');
    const o = calc(this.bits.owner);
    const g = calc(this.bits.group);
    const t = calc(this.bits.others);
    return {
      octal: `${o}${g}${t}`,
      symbolic: `-${sym(this.bits.owner)}${sym(this.bits.group)}${sym(this.bits.others)}`
    };
  }

  drawVaultDoor(ctx, W, H, octal, symbolic) {
    ctx.imageSmoothingEnabled = false;
    ctx.fillStyle = '#060d19';
    ctx.fillRect(0, 0, W, H);

    // Steel Vault Frame with corner bolts
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(16, 6, W - 32, H - 12);
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 2;
    ctx.strokeRect(16, 6, W - 32, H - 12);

    // Count turned-off bits to physically slide heavy steel locking bolts outward!
    const { owner, group, others } = this.bits;
    const offCount =
      (group.w ? 0 : 1) +
      (others.w ? 0 : 1) +
      (owner.x ? 0 : 1) +
      (group.x ? 0 : 1) +
      (others.x ? 0 : 1);
    const boltReach = Math.round((offCount / 5) * 14);

    // Left & Right Mechanical Steel Bolts (slide into wall sockets as bits lock down!)
    ctx.fillStyle = '#94a3b8';
    ctx.fillRect(16 - boltReach, 18, 12 + boltReach, 10);
    ctx.fillRect(16 - boltReach, 46, 12 + boltReach, 10);
    ctx.fillRect(W - 28, 18, 12 + boltReach, 10);
    ctx.fillRect(W - 28, 46, 12 + boltReach, 10);

    // Inner recessed dark control panel
    ctx.fillStyle = '#0b1426';
    ctx.fillRect(32, 12, W - 64, H - 24);
    ctx.strokeStyle = '#2b4c7e';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(32, 12, W - 64, H - 24);

    // 3 Physical Rotating Octal Tumbler Drums on Left
    const digits = octal.split('');
    const labels = ['OWN', 'GRP', 'OTH'];
    for (let i = 0; i < 3; i += 1) {
      const dx = 46 + i * 38;
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(dx, 17, 30, 36);
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(dx, 17, 30, 36);
      // Mechanical gear teeth ridges top & bottom
      ctx.fillStyle = '#1e3a5f';
      ctx.fillRect(dx + 3, 19, 24, 3);
      ctx.fillRect(dx + 3, 48, 24, 3);
      ctx.fillStyle = '#facc15';
      ctx.font = 'bold 17px "Pixelify Sans", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(digits[i], dx + 15, 41);
      ctx.fillStyle = '#f1f5f9';
      ctx.font = 'bold 7.5px "Pixelify Sans", monospace';
      ctx.fillText(labels[i], dx + 15, 62);
    }

    // Live Terminal Readout Plate on Right
    ctx.fillStyle = '#060d19';
    ctx.fillRect(168, 17, 150, 44);
    ctx.strokeStyle = '#2b4c7e';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(168, 17, 150, 44);
    ctx.fillStyle = '#7dd3fc';
    ctx.font = 'bold 11px "Pixelify Sans", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(`chmod ${octal} kiosk.conf`, 243, 34);
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 11px "Pixelify Sans", monospace';
    ctx.fillText(symbolic, 243, 52);
  }

  renderVaultLock(host) {
    host.ensureStageGuide('dept2_vault');
    const { octal, symbolic } = this.computeOctal();

    host.bodyEl.innerHTML = `
      <div class="mg-stage-bar">
        <span>STAGE 2 / 2: 9-BIT rwx PERMISSION VAULT</span>
        <span>LOCK DOWN kiosk.conf</span>
      </div>
      <div class="mg-vault-policy">
        <strong>ACT 1 LEAST PRIVILEGE GOAL:</strong> Just like Guest Pass vs. Master Key, Owner (Kiosk) can Read &amp; Edit; Group and Others stay Read-Only (no editing); plain text configs never need Execute (x).
      </div>
      <div class="mg-rwx-legend font-code">
        <span><strong>r</strong> = Read (+4)</span>
        <span><strong>w</strong> = Write (+2)</span>
        <span><strong>x</strong> = Execute (+1, run program, NOT delete)</span>
      </div>
      <div class="mg-split">
        <div class="mg-split-vis">
          <div class="arc-canvas-wrap" style="margin-bottom:5px;">
            <canvas class="arc-canvas js-vault-canvas" width="360" height="76"></canvas>
          </div>
        </div>
        <div class="mg-split-ctrl">
          <div class="mg-vault-grid"></div>
        </div>
      </div>
      <div class="term-actions">
        <button type="button" class="mg-mini-btn js-back-cli">&lt;- CLI</button>
        <button type="button" class="term-submit-btn js-lock">
          APPLY chmod ${octal} &amp; LOCK VAULT
        </button>
      </div>
    `;

    const vaultCanvas = host.bodyEl.querySelector('.js-vault-canvas');
    if (vaultCanvas) {
      this.drawVaultDoor(vaultCanvas.getContext('2d'), vaultCanvas.width, vaultCanvas.height, octal, symbolic);
    }

    const grid = host.bodyEl.querySelector('.mg-vault-grid');
    const groups = [
      { key: 'owner', label: 'OWNER (Kiosk)', desc: 'Read + Edit' },
      { key: 'group', label: 'GROUP (Staff)', desc: 'Read-Only' },
      { key: 'others', label: 'OTHERS (Campus)', desc: 'Read-Only' }
    ];

    for (const grp of groups) {
      const state = this.bits[grp.key];
      const digit = (state.r ? 4 : 0) + (state.w ? 2 : 0) + (state.x ? 1 : 0);
      const activeParts = [];
      if (state.r) activeParts.push('r(4)');
      if (state.w) activeParts.push('w(2)');
      if (state.x) activeParts.push('x(1)');
      const sumFormula = activeParts.length ? `${activeParts.join('+')}=${digit}` : 'none=0';

      const col = document.createElement('div');
      col.className = 'mg-vault-col';
      col.innerHTML = `
        <div class="mg-vault-title">${grp.label}</div>
        <div class="mg-vault-digit font-code">${digit}</div>
        <div class="mg-vault-sum font-code">${sumFormula}</div>
        <div class="mg-vault-sub">${grp.desc}</div>
        <div class="mg-bit-btns">
          <button type="button" class="mg-bit ${state.r ? 'is-on' : ''}" data-bit="r">r: Read (+4)</button>
          <button type="button" class="mg-bit ${state.w ? 'is-on' : ''}" data-bit="w">w: Write (+2)</button>
          <button type="button" class="mg-bit ${state.x ? 'is-on' : ''}" data-bit="x">x: Exec (+1)</button>
        </div>
      `;
      col.querySelectorAll('.mg-bit').forEach((btn) => {
        btn.addEventListener('click', () => {
          soundManager.playSfx('tap');
          const b = btn.dataset.bit;
          this.bits[grp.key][b] = !this.bits[grp.key][b];
          host.setNotice(null);
          host.render();
        });
      });
      grid.appendChild(col);
    }

    host.bodyEl.querySelector('.js-back-cli').addEventListener('click', () => {
      soundManager.playSfx('tap');
      this.stage = 'cli';
      host.render();
    });

    host.bodyEl.querySelector('.js-lock').addEventListener('click', () => {
      const { owner, group, others } = this.bits;
      if (group.w && others.w) {
        host.loseHeart(
          `Mode ${octal} leaves Write (w) ON for both Group and Others! Turn OFF Write (w) on Group and Others so nobody can tamper with kiosk.conf.`
        );
        return;
      }
      if (group.w) {
        host.loseHeart(
          `Mode ${octal} still gives GROUP Write (w) permission! Only Owner should be able to edit kiosk.conf - turn OFF Group Write (w).`
        );
        return;
      }
      if (others.w) {
        host.loseHeart(
          `Mode ${octal} still gives OTHERS Write (w) permission! World-writable configs let any campus user hijack the kiosk - turn OFF Others Write (w).`
        );
        return;
      }
      if (!owner.r || !owner.w) {
        host.loseHeart(
          `Mode ${octal} locks out the Owner! Keep OWNER Read (r=4) and Write (w=2) ON so the kiosk can read and edit its config (4 + 2 = 6).`
        );
        return;
      }
      if (owner.x || group.x || others.x) {
        host.loseHeart(
          `Mode ${octal} still has Execute (x=1) ON! Remember: x means "run as a program/script" (not delete). Plain text config files like kiosk.conf should have all x bits OFF.`
        );
        return;
      }
      if (octal === '604') {
        host.loseHeart('Mode 604 gives Others more access than Group! Keep Group and Others matched (Read-Only 644, or Owner-Only 600).');
        return;
      }

      host.complete(host.getHearts());
    });

    host.renderNotice();
  }
}
