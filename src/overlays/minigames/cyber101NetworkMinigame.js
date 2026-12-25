// Act 1 Station 101-C: How the Internet Works (IP, MAC, DNS, HTTPS & Numbered Port Doors 22/53/80/443!)
import { CYBER101_C_DATA } from '../../data/chapters/cyber101_fundamentals.js';
import { soundManager } from '../../systems/SoundManager.js';
import { shuffleArray, shuffleNoRepeat } from '../../utils/shuffle.js';

const PORT_DOORS = [
  { port: '22', proto: 'SSH' },
  { port: '53', proto: 'DNS' },
  { port: '80', proto: 'HTTP' },
  { port: '443', proto: 'HTTPS' }
];

export class Cyber101NetworkMinigame {
  constructor() {
    this.lastStreetSig = '';
    this.lastVisitorSig = '';
    this.lastDoorSig = '';
    this.reset();
  }

  reset() {
    this.stage = 1; // 1 = Cyber Street-Map (IP/MAC/DNS/HTTPS), 2 = 4-Door Port Switchboard
    this.streetIdx = 0;
    this.portIdx = 0;
    this.solvedLandmarks = new Set();
    this.openedPorts = new Set();

    const streetRes = shuffleNoRepeat(
      CYBER101_C_DATA.streetItems,
      (x) => x.answer,
      this.lastStreetSig
    );
    this.lastStreetSig = streetRes.signature;
    this.streetDeck = streetRes.list.map((item) => ({
      ...item,
      options: shuffleArray(item.options)
    }));

    const visitorRes = shuffleNoRepeat(
      CYBER101_C_DATA.portVisitors,
      (x) => x.port,
      this.lastVisitorSig
    );
    this.lastVisitorSig = visitorRes.signature;
    this.visitorDeck = visitorRes.list;

    const doorRes = shuffleNoRepeat(PORT_DOORS, (d) => d.port, this.lastDoorSig);
    this.lastDoorSig = doorRes.signature;
    this.portDoors = doorRes.list;
  }

  cleanup() {}

  render(host) {
    if (this.stage === 1) this.renderStreetMap(host);
    else this.renderPortHallway(host);
  }

  // --- STAGE 1 / 2: CYBER STREET-MAP OF THE INTERNET ---
  renderStreetMap(host) {
    host.ensureStageGuide('c101_net');
    const items = this.streetDeck;
    const cur = items[this.streetIdx];
    if (!cur) {
      this.stage = 2;
      this.render(host);
      return;
    }

    const pct = Math.round((this.streetIdx / items.length) * 100);
    const btnsHtml = cur.options
      .map(
        (opt) =>
          `<button type="button" class="arc-btn is-nav js-net-opt" data-v="${opt.value}" style="font-size:9.5px;">${opt.label}</button>`
      )
      .join('');

    host.bodyEl.innerHTML = `
      <div class="mg-stage-bar">
        <span>STAGE 1 / 2: STREET MAP OF THE INTERNET</span>
        <span>CONCEPT ${this.streetIdx + 1} / ${items.length}</span>
      </div>
      <div class="mg-progress-track"><div class="mg-progress-fill" style="width:${pct}%"></div></div>
      <div class="mg-split">
        <div class="mg-split-vis">
          <div class="arc-canvas-wrap" style="margin-bottom:7px;">
            <canvas class="arc-canvas js-street-cv" width="380" height="86"></canvas>
          </div>
        </div>
        <div class="mg-split-ctrl">
          <div class="mg-ticket" style="margin-bottom:0;">
            <div class="mg-ticket-head">
              <span class="mg-code">MATCH THE INTERNET BUILDING BLOCK</span>
              <span class="mg-time">PICK 1 BELOW</span>
            </div>
            <div class="mg-ticket-sum" style="font-size:11.5px;">${cur.clue}</div>
            <div class="mg-ticket-det" style="color:#ffffff;">Analogy: ${cur.analogy}</div>
          </div>
        </div>
      </div>
      <div class="arc-pad-row">${btnsHtml}</div>
    `;
    host.renderNotice();

    const cv = host.bodyEl.querySelector('.js-street-cv');
    this.drawStreetMap(cv.getContext('2d'), cv.width, cv.height);

    host.bodyEl.querySelectorAll('.js-net-opt').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.dataset.v === cur.answer) {
          soundManager.playSfx('interact');
          this.solvedLandmarks.add(cur.answer);
          this.streetIdx += 1;
          if (this.streetIdx >= items.length) {
            this.stage = 2;
            host.setNotice(
              'Internet Street-Map unlocked! Now route 4 incoming visitors to the right numbered Port Doors (22, 53, 80, 443)!',
              true
            );
          } else {
            host.setNotice(cur.okMsg, true);
          }
          host.render();
        } else {
          host.loseHeart(cur.wrongHint);
        }
      });
    });
  }

  drawStreetMap(ctx, W, H) {
    ctx.imageSmoothingEnabled = false;
    ctx.fillStyle = '#050c19';
    ctx.fillRect(0, 0, W, H);

    // Connecting glowing fiber road across all 4 landmarks
    ctx.fillStyle = '#1e3a5f';
    ctx.fillRect(24, 42, W - 48, 4);

    const nodes = [
      { id: 'IP', x: 18, title: 'IP', sub: 'House Addr' },
      { id: 'MAC', x: 108, title: 'MAC', sub: 'Chip Plate' },
      { id: 'DNS', x: 198, title: 'DNS', sub: 'Phonebook' },
      { id: 'HTTPS', x: 288, title: 'HTTPS', sub: 'TLS Lock' }
    ];

    for (const n of nodes) {
      const ok = this.solvedLandmarks.has(n.id);
      ctx.fillStyle = ok ? '#0d3324' : '#0f172a';
      ctx.fillRect(n.x, 14, 76, 58);
      ctx.strokeStyle = ok ? '#4ade80' : '#2b4c7e';
      ctx.lineWidth = ok ? 2 : 1.5;
      ctx.strokeRect(n.x, 14, 76, 58);

      ctx.fillStyle = ok ? '#4ade80' : '#38bdf8';
      ctx.font = 'bold 11px "Pixelify Sans", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(n.title, n.x + 38, 38);

      ctx.fillStyle = ok ? '#bbf7d0' : '#94a3b8';
      ctx.font = 'bold 8px "Pixelify Sans", monospace';
      ctx.fillText(n.sub, n.x + 38, 56);
    }
  }

  // --- STAGE 2 / 2: NUMBERED PORT DOORS (22 / 53 / 80 / 443) ---
  renderPortHallway(host) {
    host.ensureStageGuide('c101_ports');
    const visitors = this.visitorDeck;
    const cur = visitors[this.portIdx];
    if (!cur) {
      host.complete(host.getHearts());
      return;
    }

    const pct = Math.round((this.portIdx / visitors.length) * 100);
    const doorBtnsHtml = this.portDoors
      .map(
        (d) =>
          `<button type="button" class="arc-btn is-nav font-code js-door" data-p="${d.port}" style="font-size:10px;">PORT ${d.port}</button>`
      )
      .join('');

    host.bodyEl.innerHTML = `
      <div class="mg-stage-bar">
        <span>STAGE 2 / 2: NUMBERED SERVER PORT DOORS</span>
        <span>VISITOR ${this.portIdx + 1} / ${visitors.length}</span>
      </div>
      <div class="mg-progress-track"><div class="mg-progress-fill" style="width:${pct}%"></div></div>
      <div class="mg-prompt-head">Which port should this case scenario go to?</div>
      <div class="mg-split">
        <div class="mg-split-vis">
          <div class="arc-canvas-wrap mg-editable-cue" style="margin-bottom:7px;">
            <canvas class="arc-canvas js-port-cv" width="380" height="90" style="cursor:pointer;"></canvas>
          </div>
        </div>
        <div class="mg-split-ctrl">
          <div class="mg-ticket" style="margin-bottom:0;">
            <div class="mg-ticket-head">
              <span class="mg-code">KNOCKING AT SERVER HALLWAY</span>
              <span class="mg-time">TAP MATCHING PORT DOOR</span>
            </div>
            <div class="mg-ticket-sum" style="font-size:11.5px;">${cur.visitor}</div>
            <div class="mg-ticket-det" style="color:#ffffff;">${cur.detail}</div>
          </div>
        </div>
      </div>
      <div class="arc-pad-row">${doorBtnsHtml}</div>
    `;
    host.renderNotice();

    const cv = host.bodyEl.querySelector('.js-port-cv');
    this.drawPortDoors(cv.getContext('2d'), cv.width, cv.height);

    const pickDoor = (port) => {
      if (port === cur.port) {
        soundManager.playSfx('interact');
        this.openedPorts.add(port);
        this.portIdx += 1;
        if (this.portIdx >= visitors.length) {
          host.complete(host.getHearts());
        } else {
          host.setNotice(cur.okMsg, true);
          host.render();
        }
      } else {
        host.loseHeart(cur.wrongHint);
      }
    };

    host.bodyEl.querySelectorAll('.js-door').forEach((btn) => {
      btn.addEventListener('click', () => pickDoor(btn.dataset.p));
    });

    cv.addEventListener('click', (e) => {
      if (host.isGuideOpen?.()) return;
      const rect = cv.getBoundingClientRect();
      const rx = ((e.clientX - rect.left) / rect.width) * cv.width;
      const idx = Math.max(0, Math.min(3, Math.floor((rx - 14) / 90)));
      pickDoor(this.portDoors[idx].port);
    });
  }

  drawPortDoors(ctx, W, H) {
    ctx.imageSmoothingEnabled = false;
    ctx.fillStyle = '#050c19';
    ctx.fillRect(0, 0, W, H);
    // Floor hallway strip
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, H - 12, W, 12);

    this.portDoors.forEach((d, idx) => {
      const dx = 18 + idx * 90;
      const opened = this.openedPorts.has(d.port);
      // Door frame
      ctx.fillStyle = opened ? '#0d3324' : '#13223b';
      ctx.fillRect(dx, 12, 74, 66);
      ctx.strokeStyle = opened ? '#4ade80' : '#38bdf8';
      ctx.lineWidth = 2;
      ctx.strokeRect(dx, 12, 74, 66);

      // Top transom LED bar
      ctx.fillStyle = opened ? '#4ade80' : '#facc15';
      ctx.fillRect(dx + 16, 17, 42, 4);

      // Crisp metallic door handle
      ctx.fillStyle = '#cbd5e1';
      ctx.fillRect(dx + 60, 44, 5, 10);

      // Door number label (100% neutral - player picks from memory of the Big 4 Ports!)
      ctx.fillStyle = '#f8fafc';
      ctx.font = 'bold 13px "Roboto Mono", Consolas, "DejaVu Sans Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`:${d.port}`, dx + 36, 46);
      ctx.fillStyle = opened ? '#86efac' : '#94a3b8';
      ctx.font = 'bold 8.5px "Pixelify Sans", monospace';
      ctx.fillText(opened ? `${d.proto} OK` : 'TAP DOOR', dx + 36, 65);
    });
  }
}
