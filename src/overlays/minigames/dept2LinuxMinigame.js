// Dept 2 (Part 2) Minigame: Modular Linux Command Token Builder + Visual 9-Bit rwx Permission Vault Lock
import { DEPT2_DATA } from '../../data/chapters/dept2_cafe_linux.js';
import { soundManager } from '../../systems/SoundManager.js';

const TOKEN_BANK = [
  'ls',
  'cat',
  'grep',
  'pwd',
  'rm',
  '-la',
  '-r',
  'redirect',
  'latte',
  '.secret_menu',
  'kiosk.conf',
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
      greppedRedirect: false
    };
    this.history = [
      {
        kind: 'ok',
        text: 'TuxOS v6.8 LTS - Connected to /opt/cafe-kiosk. Assemble commands from tokens below (or type freehand)!'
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
    const p = this.progress;
    const cliDone = p.listedAll && p.readSecret && p.greppedRedirect;

    const historyHtml = this.history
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

    host.bodyEl.innerHTML = `
      <div class="mg-stage-bar">
        <span>STAGE 1 / 2: LINUX COMMAND BUILDER</span>
        <span>${(p.listedAll ? 1 : 0) + (p.readSecret ? 1 : 0) + (p.greppedRedirect ? 1 : 0)} / 3 CLUES</span>
      </div>
      <div class="mg-howto">
        <div class="mg-howto-goal">GOAL: Run 3 safe Linux investigation commands to uncover the kiosk hijack clue.</div>
        <div class="mg-howto-steps">HOW TO PLAY: Tap words from the green token tray below to build a command (or type it), then tap <strong>RUN</strong>! Run in order: <strong>ls -la</strong>, then <strong>cat .secret_menu</strong>, then <strong>grep redirect kiosk.conf</strong>. Never run red <strong>rm</strong>!</div>
      </div>
      <div class="cli-goals">
        <div class="cli-goal ${p.listedAll ? 'is-done' : ''}">${p.listedAll ? '[OK]' : '[1]'} Reveal dotfiles &amp; perms</div>
        <div class="cli-goal ${p.readSecret ? 'is-done' : ''}">${p.readSecret ? '[OK]' : '[2]'} Read .secret_menu</div>
        <div class="cli-goal ${p.greppedRedirect ? 'is-done' : ''}">${p.greppedRedirect ? '[OK]' : '[3]'} Search kiosk.conf for hijack</div>
        <div class="cli-goal ${cliDone ? 'is-done' : ''}">[4] Unlock rwx Permission Vault</div>
      </div>
      <div class="cli-console" id="mg-cli-box">${historyHtml}</div>
      <div class="cli-input-row">
        <span class="cli-prompt-tag">$</span>
        <input
          type="text"
          class="cli-input js-cli-input"
          placeholder="Tap tokens below or type command..."
          autocomplete="off"
          autocapitalize="none"
          spellcheck="false"
        />
        <button type="button" class="mg-mini-btn js-del">DEL</button>
        <button type="button" class="cli-run-btn js-run">RUN</button>
      </div>
      <div class="cli-chips js-tokens"></div>
      <div class="term-actions">
        <button type="button" class="term-submit-btn js-next-vault" ${cliDone ? '' : 'disabled'}>
          ${cliDone ? 'OPEN 9-BIT rwx PERMISSION LOCK ->' : 'FIND ALL 3 LINUX CLUES TO UNLOCK CHMOD VAULT'}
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
        this.draft = this.draft.trim() ? `${this.draft.trim()} ${tok}` : tok;
        inputEl.value = this.draft;
      });
      tokenWrap.appendChild(btn);
    }

    host.bodyEl.querySelector('.js-next-vault').addEventListener('click', () => {
      if (!cliDone) return;
      soundManager.playSfx('interact');
      this.stage = 'vault';
      host.setNotice(
        'Great detective work! Now dial the 9-bit rwx Permission Vault down from 777 to safe 644 or 600!',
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
        text: 'Try combining tokens: [ls] [-la] | [cat] [.secret_menu] | [grep] [redirect] [kiosk.conf]'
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
            '-rwxrwxrwx 1 root kiosk 312 Dec 22 kiosk.conf  <-- DANGER: 777!',
            '-rw-r--r-- 1 root kiosk 184 Dec 22 menu.txt'
          ].join('\n')
        });
      } else {
        this.history.push({
          kind: 'out',
          text: 'kiosk.conf  menu.txt  order_sync.sh\n(Hint: add "-la" to reveal hidden dotfiles and permission bits!)'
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
          if (target === 'kiosk.conf' && pat.toLowerCase().includes('redirect')) {
            this.progress.greppedRedirect = true;
          }
          this.history.push({ kind: 'ok', text: matches.join('\n') });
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

  renderVaultLock(host) {
    const { octal, symbolic } = this.computeOctal();
    const isSafe = octal === '644' || octal === '600' || octal === '640';

    host.bodyEl.innerHTML = `
      <div class="mg-stage-bar">
        <span>STAGE 2 / 2: 9-BIT rwx PERMISSION VAULT</span>
        <span>TARGET: SAFE CONFIG (644 OR 600)</span>
      </div>
      <div class="mg-howto">
        <div class="mg-howto-goal">GOAL: Lock kiosk.conf permissions down from unsafe 777 to safe 644 (or 600).</div>
        <div class="mg-howto-steps">HOW TO PLAY: Tap the <strong>R / W / X</strong> buttons to toggle each permission ON or OFF. Keep OWNER at <strong>R+W (6)</strong>, turn <strong>OFF</strong> Write (W) on Group &amp; Others, and turn <strong>OFF</strong> all Execute (X) buttons, then tap <strong>APPLY chmod</strong>!</div>
      </div>
      <div class="mg-vault-readout ${isSafe ? 'is-safe' : 'is-danger'}">
        <div class="mg-vault-cmd">chmod <strong>${octal}</strong> kiosk.conf</div>
        <div class="mg-vault-sym">${symbolic}</div>
      </div>
      <div class="mg-vault-grid"></div>
      <div class="term-actions">
        <button type="button" class="mg-mini-btn js-back-cli">&lt;- CLI</button>
        <button type="button" class="term-submit-btn js-lock">APPLY chmod ${octal} &amp; LOCK VAULT</button>
      </div>
    `;

    const grid = host.bodyEl.querySelector('.mg-vault-grid');
    const groups = [
      { key: 'owner', label: 'OWNER (Kiosk)', desc: 'Needs Read + Write' },
      { key: 'group', label: 'GROUP (Staff)', desc: 'Read-only or None' },
      { key: 'others', label: 'OTHERS (Campus)', desc: 'Read-only or None' }
    ];

    for (const grp of groups) {
      const state = this.bits[grp.key];
      const digit = (state.r ? 4 : 0) + (state.w ? 2 : 0) + (state.x ? 1 : 0);
      const col = document.createElement('div');
      col.className = 'mg-vault-col';
      col.innerHTML = `
        <div class="mg-vault-title">${grp.label}</div>
        <div class="mg-vault-digit">${digit}</div>
        <div class="mg-vault-sub">${grp.desc}</div>
        <div class="mg-bit-btns">
          <button type="button" class="mg-bit ${state.r ? 'is-on' : ''}" data-bit="r">R (+4)</button>
          <button type="button" class="mg-bit ${state.w ? 'is-on' : ''}" data-bit="w">W (+2)</button>
          <button type="button" class="mg-bit ${state.x ? 'is-on' : ''}" data-bit="x">X (+1)</button>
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
      if (group.w || others.w) {
        host.loseHeart(
          `Mode ${octal} still allows GROUP or OTHERS to write! Turn OFF Write (W) on Group & Others so nobody can hijack kiosk.conf.`
        );
        return;
      }
      if (!owner.r || !owner.w) {
        host.loseHeart(
          `Mode ${octal} locks out the Owner! Keep OWNER Read (+4) and Write (+2) ON (= 6).`
        );
        return;
      }
      if (owner.x || group.x || others.x) {
        host.loseHeart(
          `Mode ${octal} has Execute (X) bits turned ON! kiosk.conf is a plain text config file, not a program - turn OFF all X switches!`
        );
        return;
      }
      if (octal === '604') {
        host.loseHeart('Unusual mode 604 gives Others more access than Group! Use standard 644 (rw-r--r--) or 600 (rw-------).');
        return;
      }

      host.complete(host.getHearts());
    });

    host.renderNotice();
  }
}
