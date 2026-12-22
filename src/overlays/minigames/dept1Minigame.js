// Dept 1 Minigame: Stage 1 (Papers, Please Security Log Triage) + Stage 2 (Among Us Account Switchboard)
import { soundManager } from '../../systems/SoundManager.js';
import { getCrushProfile } from '../../systems/PlayerProfile.js';

function makeTriageEvents(crush) {
  return [
    {
      time: '08:02:11',
      eventId: '4624',
      account: 'dean.vera',
      summary: 'Successful interactive login (Type 2)',
      details: 'Authorized Academy Director signed in at Reception Console.',
      isThreat: false,
      wrongHint: 'Event 4624 for Dean Vera at Reception is normal authorized activity! Stamp APPROVE.'
    },
    {
      time: '08:09:44',
      eventId: '4625',
      account: 'kai.chen',
      summary: 'Failed login - invalid password (1 attempt)',
      details: 'Single password typo by student Kai Chen. Succeeded 12 seconds later.',
      isThreat: false,
      wrongHint: 'One single password typo (4625) by a real student is harmless noise, not a breach! Stamp APPROVE.'
    },
    {
      time: '08:14:19',
      eventId: '4720',
      account: 'phantom_guest',
      summary: 'New local user account created by kiosk_setup',
      details: 'Created using weak default onboarding password "Welcome2026!" left active from setup.',
      isThreat: true,
      wrongHint: 'Event 4720 created an unauthorized account with a weak default password! Always QUARANTINE rogue creations.'
    },
    {
      time: '08:11:03',
      eventId: '4624',
      account: crush.account,
      summary: 'Successful interactive login (Type 2)',
      details: `Normal student badge sign-in by ${crush.name} at Cadet Kiosk #02.`,
      isThreat: false,
      wrongHint: `Event 4624 is a normal student sign-in by ${crush.name} at Cadet Kiosk #02. Stamp APPROVE.`
    },
    {
      time: '08:14:22',
      eventId: '4732',
      account: 'phantom_guest',
      summary: 'Member added to local security group: Administrators',
      details: 'Temporary account "phantom_guest" was granted full local Administrators privilege!',
      isThreat: true,
      wrongHint: 'Event 4732 escalated a rogue guest account to Administrators! Huge Least Privilege violation - QUARANTINE it!'
    },
    {
      time: '08:15:05',
      eventId: '4624',
      account: 'phantom_guest',
      summary: 'Remote Network Login (Type 3) -> Welcome screen locked',
      details: 'Rogue admin account signed in remotely and pinned a Phantom Packet prank lock screen.',
      isThreat: true,
      wrongHint: 'That is the rogue admin account logging in remotely to hijack the screen! Stamp QUARANTINE.'
    }
  ];
}

function makeInitialSwitches(crush) {
  return {
    accounts: [
      { id: 'dean.vera', role: 'Academy Director', active: true, admin: true, wantActive: true, wantAdmin: true },
      { id: 'kai.chen', role: 'Cadet Student', active: true, admin: false, wantActive: true, wantAdmin: false },
      { id: crush.account, role: 'Cadet Student', active: true, admin: false, wantActive: true, wantAdmin: false },
      { id: 'phantom_guest', role: 'Unknown Setup Acct', active: true, admin: true, wantActive: false, wantAdmin: false }
    ],
    defaultPwdRotated: false
  };
}

export class Dept1Minigame {
  constructor() {
    this.reset();
  }

  reset() {
    this.stage = 'triage'; // 'triage' -> 'switchboard'
    this.eventIdx = 0;
    this.crush = null;
    this.events = null;
    this.sw = null;
  }

  ensureSynced(host) {
    const gender = host.getState?.()?.playerGender || 'male';
    const nextCrush = getCrushProfile(gender);
    if (!this.crush || this.crush.id !== nextCrush.id || !this.events || !this.sw) {
      this.crush = nextCrush;
      this.events = makeTriageEvents(nextCrush);
      this.sw = makeInitialSwitches(nextCrush);
    }
  }

  render(host) {
    this.ensureSynced(host);
    if (this.stage === 'triage') {
      this.renderTriage(host);
    } else {
      this.renderSwitchboard(host);
    }
  }

  renderTriage(host) {
    const ev = this.events[this.eventIdx];
    const progressPct = Math.round((this.eventIdx / this.events.length) * 100);
    const isAlertCode = ev.eventId === '4720' || ev.eventId === '4732';

    host.bodyEl.innerHTML = `
      <div class="mg-stage-bar">
        <span>STAGE 1 / 2: LIVE SECURITY LOG TRIAGE</span>
        <span>EVENT ${this.eventIdx + 1} / ${this.events.length}</span>
      </div>
      <div class="mg-progress-track"><div class="mg-progress-fill" style="width:${progressPct}%"></div></div>
      <div class="mg-howto">
        <div class="mg-howto-goal">GOAL: Sort all 6 security logs (Approve safe logins, Quarantine threats).</div>
        <div class="mg-howto-steps">HOW TO PLAY: Read the Event ID and Account below. Tap <strong>APPROVE (SAFE)</strong> for normal staff/student logins (4624 / single 4625 typo), or tap <strong>QUARANTINE (THREAT)</strong> for rogue account creation (4720), Admin escalation (4732), or phantom_guest logins.</div>
      </div>
      <div class="mg-ticket">
        <div class="mg-ticket-head">
          <span class="mg-code ${isAlertCode ? 'is-alert' : ''}">EVENT ID ${ev.eventId}</span>
          <span class="mg-time">${ev.time}</span>
        </div>
        <div class="mg-ticket-acct">ACCOUNT: <strong>${ev.account}</strong></div>
        <div class="mg-ticket-sum">${ev.summary}</div>
        <div class="mg-ticket-det">${ev.details}</div>
      </div>
      <div class="mg-stamp-row">
        <button type="button" class="mg-stamp is-safe js-approve">APPROVE (SAFE)</button>
        <button type="button" class="mg-stamp is-danger js-quarantine">QUARANTINE (THREAT)</button>
      </div>
    `;

    host.renderNotice();

    const judge = (playerSaysThreat) => {
      if (playerSaysThreat === ev.isThreat) {
        soundManager.playSfx('interact');
        this.eventIdx += 1;
        if (this.eventIdx >= this.events.length) {
          this.stage = 'switchboard';
          host.setNotice(
            'Stage 1 Clear! All 6 logs triaged. Now neutralize the rogue account on the Account Switchboard!',
            true
          );
        } else {
          host.setNotice(
            ev.isThreat
              ? `Quarantined Event ${ev.eventId} (${ev.account})!`
              : `Approved legit Event ${ev.eventId} (${ev.account}).`,
            true
          );
        }
        host.render();
      } else {
        host.loseHeart(ev.wrongHint);
      }
    };

    host.bodyEl.querySelector('.js-approve').addEventListener('click', () => judge(false));
    host.bodyEl.querySelector('.js-quarantine').addEventListener('click', () => judge(true));
  }

  renderSwitchboard(host) {
    host.bodyEl.innerHTML = `
      <div class="mg-stage-bar">
        <span>STAGE 2 / 2: ACCOUNT PERMISSION SWITCHBOARD</span>
        <span>LEAST PRIVILEGE FIX</span>
      </div>
      <div class="mg-howto">
        <div class="mg-howto-goal">GOAL: Disable the rogue account and rotate the weak default password without locking out real users.</div>
        <div class="mg-howto-steps">HOW TO PLAY: (1) Flip <strong>phantom_guest</strong> ACTIVE and ADMIN to <strong>OFF</strong>. (2) Keep dean.vera, kai.chen, and ${this.crush.account} as they are. (3) Tap <strong>WEAK DEFAULT!</strong> to rotate it to SAFE, then tap <strong>APPLY SWITCHBOARD</strong>.</div>
      </div>
      <div class="mg-sw-list"></div>
      <div class="mg-sw-global"></div>
      <div class="term-actions">
        <button type="button" class="term-submit-btn js-apply">APPLY SWITCHBOARD &amp; RESTORE KIOSK</button>
      </div>
    `;

    const listEl = host.bodyEl.querySelector('.mg-sw-list');
    for (const acc of this.sw.accounts) {
      const row = document.createElement('div');
      row.className = `mg-sw-row ${acc.id === 'phantom_guest' && (acc.active || acc.admin) ? 'is-warn' : ''}`;
      row.innerHTML = `
        <div class="mg-sw-meta">
          <strong>${acc.id}</strong>
          <span>${acc.role}</span>
        </div>
        <div class="mg-sw-controls">
          <button type="button" class="mg-toggle ${acc.active ? 'is-on' : 'is-off'} js-active">
            ACTIVE: ${acc.active ? 'ON' : 'OFF'}
          </button>
          <button type="button" class="mg-toggle ${acc.admin ? 'is-admin' : 'is-off'} js-admin">
            ADMIN: ${acc.admin ? 'ON' : 'OFF'}
          </button>
        </div>
      `;
      row.querySelector('.js-active').addEventListener('click', () => {
        soundManager.playSfx('tap');
        acc.active = !acc.active;
        host.setNotice(null);
        host.render();
      });
      row.querySelector('.js-admin').addEventListener('click', () => {
        soundManager.playSfx('tap');
        acc.admin = !acc.admin;
        host.setNotice(null);
        host.render();
      });
      listEl.appendChild(row);
    }

    const globalEl = host.bodyEl.querySelector('.mg-sw-global');
    globalEl.innerHTML = `
      <div class="mg-sw-row ${this.sw.defaultPwdRotated ? '' : 'is-warn'}">
        <div class="mg-sw-meta">
          <strong>kiosk_setup Default Password ("Welcome2026!")</strong>
          <span>Onboarding credential hygiene</span>
        </div>
        <button type="button" class="mg-toggle ${this.sw.defaultPwdRotated ? 'is-on' : 'is-admin'} js-pwd">
          ${this.sw.defaultPwdRotated ? 'ROTATED (SAFE)' : 'WEAK DEFAULT!'}
        </button>
      </div>
    `;
    globalEl.querySelector('.js-pwd').addEventListener('click', () => {
      soundManager.playSfx('tap');
      this.sw.defaultPwdRotated = !this.sw.defaultPwdRotated;
      host.setNotice(null);
      host.render();
    });

    host.bodyEl.querySelector('.js-apply').addEventListener('click', () => {
      for (const acc of this.sw.accounts) {
        if (acc.id === 'phantom_guest') {
          if (acc.admin) {
            host.loseHeart('phantom_guest still has ADMIN ON! Flip ADMIN to OFF to revoke rogue privileges.');
            return;
          }
          if (acc.active) {
            host.loseHeart('phantom_guest is still ACTIVE! Flip ACTIVE to OFF to disable the rogue account.');
            return;
          }
        } else {
          if (!acc.active) {
            host.loseHeart(`Oops! You disabled legitimate user ${acc.id}! Keep authorized staff & students ACTIVE.`);
            return;
          }
          if (acc.admin !== acc.wantAdmin) {
            host.loseHeart(
              acc.wantAdmin
                ? `Oops! Dean Vera needs ADMIN ON to manage Orientation Hall!`
                : `Least Privilege alert: student ${acc.id} should NOT have ADMIN privileges!`
            );
            return;
          }
        }
      }

      if (!this.sw.defaultPwdRotated) {
        host.loseHeart('You forgot to rotate the weak "Welcome2026!" onboarding password! Flip it to ROTATED.');
        return;
      }

      host.complete(host.getHearts());
    });

    host.renderNotice();
  }
}
