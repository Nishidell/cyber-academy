// Cozy Offline SQL Helper Minigame (Metro Archives)
// Hosts: SQL 101 (3 guided stages), Errand #1 Byte Mart, Errand #2 Post Office JOIN, Errand #3 Club Fair & Safe Search
// Mobile-first one-screen layout: Top goal, Touch-First Chip Builder (or Raw SQL Toggle), Live Results Table, Bottom Pinned Actions!
import { runMiniSql } from '../../systems/MiniSqlEngine.js';
import {
  SQL_101_DATA,
  SQL_QUEST_STORE,
  SQL_QUEST_POST,
  SQL_QUEST_POST_ROUTE,
  SQL_QUEST_FAIR
} from '../../data/chapters/sqlHelperQuests.js';
import { soundManager } from '../../systems/SoundManager.js';

function joinChipsToSql(tokens) {
  let out = '';
  for (let i = 0; i < tokens.length; i += 1) {
    const tok = tokens[i];
    if (i === 0) {
      out += tok;
    } else if (tok === ',') {
      out += ',';
    } else {
      out += ` ${tok}`;
    }
  }
  return out;
}

function escapeHtml(val) {
  return String(val ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export class SqlHelperMinigame {
  constructor(questId) {
    this.questId = questId;
    this.modalEl = null;
    this.reset();
  }

  reset() {
    this.cleanup();
    this.stageIdx = 0;
    this.inputMode = 'chips'; // 'chips' | 'raw'
    this.chipTokens = [];
    this.templateValues = {};
    this.templateHistory = [];
    this.activeBlankId = null;
    this.rawSql = '';
    this.lastResult = null;
    this.queryHistory = [];
    this.reportPicks = {};
  }

  resetEditorState() {
    this.chipTokens = [];
    this.templateValues = {};
    this.templateHistory = [];
    this.activeBlankId = null;
    this.rawSql = '';
    this.lastResult = null;
  }

  cleanup() {
    if (this.modalEl) {
      this.modalEl.remove();
      this.modalEl = null;
    }
  }

  getActiveConfig() {
    if (this.questId === 'sql_101_basics') {
      const st = SQL_101_DATA.stages[this.stageIdx] || SQL_101_DATA.stages[0];
      return {
        kind: 'verify_query',
        builderMode: st.builderMode || 'freeform',
        template: st.template || null,
        stageKey: st.stageKey,
        stageLabel: st.label,
        goal: st.goal,
        tables: SQL_101_DATA.tables,
        chips: st.chips,
        verify: st.verify,
        isLastStage: this.stageIdx >= SQL_101_DATA.stages.length - 1,
        primaryActionLabel:
          this.stageIdx >= SQL_101_DATA.stages.length - 1 ? 'VERIFY & FINISH' : 'VERIFY STAGE ->'
      };
    }

    if (this.questId === 'sql_quest_store') {
      return {
        kind: 'discover_report',
        builderMode: SQL_QUEST_STORE.builderMode || 'freeform',
        template: SQL_QUEST_STORE.template || null,
        stageKey: SQL_QUEST_STORE.stageKey,
        stageLabel: 'ERRAND #1 // BYTE MART RESTOCK',
        goal: SQL_QUEST_STORE.goal,
        tables: SQL_QUEST_STORE.tables,
        chips: SQL_QUEST_STORE.chips,
        requireSqlCheck: SQL_QUEST_STORE.requireSqlCheck,
        requireSqlMsg: SQL_QUEST_STORE.requireSqlMsg,
        reportTitle: SQL_QUEST_STORE.reportTitle,
        reportBtnLabel: SQL_QUEST_STORE.reportBtnLabel,
        questions: SQL_QUEST_STORE.questions,
        primaryActionLabel: 'SUBMIT REPORT'
      };
    }

    if (this.questId === 'sql_quest_post') {
      return {
        kind: 'discover_report',
        builderMode: SQL_QUEST_POST.builderMode || 'freeform',
        template: SQL_QUEST_POST.template || null,
        stageKey: SQL_QUEST_POST.stageKey,
        stageLabel: 'ERRAND #2 // POST OFFICE PARCELS',
        goal: SQL_QUEST_POST.goal,
        tables: SQL_QUEST_POST.tables,
        chips: SQL_QUEST_POST.chips,
        requireSqlCheck: SQL_QUEST_POST.requireSqlCheck,
        requireSqlMsg: SQL_QUEST_POST.requireSqlMsg,
        reportTitle: SQL_QUEST_POST.reportTitle,
        reportBtnLabel: SQL_QUEST_POST.reportBtnLabel,
        questions: SQL_QUEST_POST.questions,
        primaryActionLabel: 'SEND PICKUP SLIP'
      };
    }

    if (this.questId === 'sql_quest_post_route') {
      if (this.stageIdx === 0) {
        const s1 = SQL_QUEST_POST_ROUTE.stage1;
        return {
          kind: 'verify_query',
          builderMode: s1.builderMode || 'template',
          template: s1.template || null,
          stageKey: s1.stageKey,
          stageLabel: s1.label,
          goal: s1.goal,
          tables: { mail_routes: SQL_QUEST_POST_ROUTE.tables.mail_routes },
          chips: s1.chips,
          verify: s1.verify,
          isLastStage: false,
          primaryActionLabel: 'VERIFY VAN LOAD ->'
        };
      }
      const s2 = SQL_QUEST_POST_ROUTE.stage2;
      return {
        kind: 'discover_report',
        builderMode: s2.builderMode || 'freeform',
        template: s2.template || null,
        stageKey: s2.stageKey,
        stageLabel: s2.label,
        goal: s2.goal,
        tables: SQL_QUEST_POST_ROUTE.tables,
        chips: s2.chips,
        requireSqlCheck: s2.requireSqlCheck,
        requireSqlMsg: s2.requireSqlMsg,
        reportTitle: s2.reportTitle,
        reportBtnLabel: s2.reportBtnLabel,
        questions: s2.questions,
        primaryActionLabel: 'DISPATCH EXPRESS VAN'
      };
    }

    // sql_quest_fair (2 stages: Stage 0 = GROUP BY verify, Stage 1 = LIKE + Safe Search Report)
    if (this.stageIdx === 0) {
      const s1 = SQL_QUEST_FAIR.stage1;
      return {
        kind: 'verify_query',
        builderMode: s1.builderMode || 'freeform',
        template: s1.template || null,
        stageKey: s1.stageKey,
        stageLabel: s1.label,
        goal: s1.goal,
        tables: { club_signups: SQL_QUEST_FAIR.tables.club_signups },
        chips: s1.chips,
        verify: s1.verify,
        isLastStage: false,
        primaryActionLabel: 'VERIFY TALLY ->'
      };
    }

    const s2 = SQL_QUEST_FAIR.stage2;
    return {
      kind: 'discover_report',
      builderMode: s2.builderMode || 'freeform',
      template: s2.template || null,
      stageKey: s2.stageKey,
      stageLabel: s2.label,
      goal: s2.goal,
      tables: { search_logs: SQL_QUEST_FAIR.tables.search_logs },
      chips: s2.chips,
      requireSqlCheck: s2.requireSqlCheck,
      requireSqlMsg: s2.requireSqlMsg,
      reportTitle: s2.reportTitle,
      reportBtnLabel: s2.reportBtnLabel,
      questions: s2.questions,
      primaryActionLabel: 'PATCH SEARCH BOX'
    };
  }

  ensureExplicitTour(host, stageKey) {
    // Explicit literal stage keys for static Spotlight Tour verification
    if (stageKey === 'sql_101_select') host.ensureStageGuide('sql_101_select');
    else if (stageKey === 'sql_101_where') host.ensureStageGuide('sql_101_where');
    else if (stageKey === 'sql_101_order') host.ensureStageGuide('sql_101_order');
    else if (stageKey === 'sql_quest_store') host.ensureStageGuide('sql_quest_store');
    else if (stageKey === 'sql_quest_post') host.ensureStageGuide('sql_quest_post');
    else if (stageKey === 'sql_post_route_load') host.ensureStageGuide('sql_post_route_load');
    else if (stageKey === 'sql_post_route_box') host.ensureStageGuide('sql_post_route_box');
    else if (stageKey === 'sql_quest_fair_group') host.ensureStageGuide('sql_quest_fair_group');
    else if (stageKey === 'sql_quest_fair_safe') host.ensureStageGuide('sql_quest_fair_safe');
  }

  isTemplateActive(cfg) {
    return this.inputMode === 'chips' && cfg?.builderMode === 'template' && Array.isArray(cfg.template);
  }

  getTemplateBlanks(cfg) {
    if (!Array.isArray(cfg?.template)) return [];
    return cfg.template.filter((p) => p.kind === 'blank');
  }

  syncActiveBlank(cfg) {
    const blanks = this.getTemplateBlanks(cfg);
    if (!blanks.length) {
      this.activeBlankId = null;
      return;
    }
    const stillValid = blanks.some((b) => b.id === this.activeBlankId);
    if (!stillValid) {
      const firstEmpty = blanks.find((b) => !this.templateValues[b.id]);
      this.activeBlankId = firstEmpty ? firstEmpty.id : blanks[blanks.length - 1].id;
    }
  }

  assembleTemplateSql(cfg) {
    const tokens = [];
    for (const part of cfg.template || []) {
      if (part.kind === 'fixed') {
        tokens.push(part.text);
      } else {
        const val = this.templateValues[part.id];
        if (val) tokens.push(val);
      }
    }
    return joinChipsToSql(tokens);
  }

  getFirstEmptyBlank(cfg) {
    return this.getTemplateBlanks(cfg).find((b) => !this.templateValues[b.id]) || null;
  }

  getCurrentSql(cfg = this.getActiveConfig()) {
    if (this.inputMode === 'raw') return this.rawSql;
    if (this.isTemplateActive(cfg)) return this.assembleTemplateSql(cfg);
    return joinChipsToSql(this.chipTokens);
  }

  renderResultsHtml() {
    if (!this.lastResult) {
      return `
        <div class="sql-empty-state">
          Tap chips above (or switch to <strong>TYPE SQL</strong>) and tap <strong>RUN QUERY</strong> to inspect live campus rows!
        </div>
      `;
    }
    if (!this.lastResult.ok) {
      return `
        <div class="sql-err-state">
          <strong>SQL TIP:</strong> ${escapeHtml(this.lastResult.error)}
        </div>
      `;
    }
    const { columns, rows } = this.lastResult;
    if (rows.length === 0) {
      return `
        <div class="sql-empty-state">
          Query ran cleanly, but <strong>0 rows</strong> matched your filter. Try adjusting your WHERE values!
        </div>
      `;
    }
    const thHtml = columns.map((c) => `<th>${escapeHtml(c)}</th>`).join('');
    const bodyHtml = rows
      .map(
        (r) =>
          `<tr>${columns.map((c) => `<td>${escapeHtml(r[c])}</td>`).join('')}</tr>`
      )
      .join('');
    return `
      <div class="sql-res-meta">${rows.length} ROW${rows.length === 1 ? '' : 'S'} RETURNED</div>
      <table class="sql-table">
        <thead><tr>${thHtml}</tr></thead>
        <tbody>${bodyHtml}</tbody>
      </table>
    `;
  }

  render(host) {
    const cfg = this.getActiveConfig();
    this.ensureExplicitTour(host, cfg.stageKey);
    const isTpl = this.isTemplateActive(cfg);
    if (isTpl) this.syncActiveBlank(cfg);
    const currentSql = this.getCurrentSql(cfg);
    const tableNames = Object.keys(cfg.tables).join(', ');
    const queryRanOk = Boolean(this.lastResult?.ok);
    const canSubmitReport =
      cfg.kind === 'discover_report' ? cfg.requireSqlCheck(this.queryHistory) : queryRanOk;

    const chipsHtml = cfg.chips
      .map(
        (chip, idx) =>
          `<button type="button" class="sql-chip is-${chip.kind} js-sql-chip" data-idx="${idx}">${escapeHtml(chip.text)}</button>`
      )
      .join('');

    let editorInner = '';
    if (isTpl) {
      const tplPartsHtml = cfg.template
        .map((part) => {
          if (part.kind === 'fixed') {
            return `<span class="sql-tpl-fixed">${escapeHtml(part.text)}</span>`;
          }
          const val = this.templateValues[part.id] || '';
          const isFocus = this.activeBlankId === part.id;
          return `<button type="button" class="sql-tpl-blank ${val ? 'is-filled' : ''} ${
            isFocus ? 'is-active' : ''
          } js-sql-blank" data-bid="${escapeHtml(part.id)}" title="${
            val ? 'Tap to clear or replace' : `Tap to fill (${escapeHtml(part.hint || 'blank')})`
          }">${val ? escapeHtml(val) : '____'}</button>`;
        })
        .join('');
      const hasFilled = Object.keys(this.templateValues).length > 0;
      editorInner = `
        <div class="sql-preview-row is-template">
          <div class="sql-tpl-wrap">${tplPartsHtml}</div>
          <button type="button" class="sql-undo-btn js-sql-undo" ${
            hasFilled ? '' : 'disabled'
          }>&lt;- UNDO</button>
        </div>
        <div class="sql-chip-tray">${chipsHtml}</div>
      `;
    } else if (this.inputMode === 'chips') {
      editorInner = `
        <div class="sql-preview-row">
          <div class="sql-preview-text ${currentSql ? '' : 'is-placeholder'}">${
            currentSql ? escapeHtml(currentSql) : 'Tap SQL chips below to build your query...'
          }</div>
          <button type="button" class="sql-undo-btn js-sql-undo" ${
            this.chipTokens.length ? '' : 'disabled'
          }>&lt;- UNDO</button>
        </div>
        <div class="sql-chip-tray">${chipsHtml}</div>
      `;
    } else {
      editorInner = `
        <textarea class="sql-raw-input js-sql-raw" rows="2" spellcheck="false" autocomplete="off" placeholder="Type SQL here (example: SELECT * FROM ${escapeHtml(Object.keys(cfg.tables)[0])})">${escapeHtml(this.rawSql)}</textarea>
        <div class="sql-raw-tip">Tables here: <strong>${escapeHtml(tableNames)}</strong> (tap SCHEMA for exact column names!)</div>
      `;
    }

    host.bodyEl.innerHTML = `
      <div class="sql-mg-wrap">
        <div class="mg-stage-bar sql-top-bar">
          <span>${escapeHtml(cfg.stageLabel)}</span>
          <div class="sql-bar-tools">
            <button type="button" class="sql-tool-btn js-sql-schema">SCHEMA</button>
            <button type="button" class="sql-tool-btn ${
              this.inputMode === 'raw' ? 'is-active' : ''
            } js-sql-mode">${
              this.inputMode === 'chips'
                ? 'TYPE SQL'
                : cfg.builderMode === 'template'
                  ? 'USE TEMPLATE'
                  : 'USE CHIPS'
            }</button>
          </div>
        </div>
        <div class="sql-goal-box">${escapeHtml(cfg.goal)}</div>
        <div class="sql-editor-box">${editorInner}</div>
        <div class="sql-result-box">${this.renderResultsHtml()}</div>
      </div>
      <div class="term-actions">
        <button type="button" class="mg-mini-btn js-sql-clear" style="flex:0 0 auto;">CLEAR</button>
        <button type="button" class="arc-btn is-nav js-sql-run">RUN QUERY</button>
        <button type="button" class="term-submit-btn ${
          canSubmitReport ? 'mg-tap-cue' : ''
        } js-sql-verify">${escapeHtml(cfg.primaryActionLabel)}</button>
      </div>
    `;
    host.renderNotice();

    // Schema Modal button
    host.bodyEl.querySelector('.js-sql-schema').addEventListener('click', () => {
      soundManager.playSfx('page');
      this.openSchemaModal(cfg);
    });

    // Mode Toggle (Template/Chips <-> Raw Typing)
    host.bodyEl.querySelector('.js-sql-mode').addEventListener('click', () => {
      soundManager.playSfx('tap');
      if (this.inputMode === 'chips') {
        this.rawSql = this.getCurrentSql(cfg);
        this.inputMode = 'raw';
      } else {
        this.inputMode = 'chips';
      }
      host.render();
    });

    // Template blank tap: tapping a filled blank clears it & focuses it; tapping an empty blank focuses it
    host.bodyEl.querySelectorAll('.js-sql-blank').forEach((btn) => {
      btn.addEventListener('click', () => {
        const bid = btn.dataset.bid;
        if (!bid) return;
        soundManager.playSfx('tap');
        if (this.templateValues[bid]) {
          delete this.templateValues[bid];
          this.templateHistory = this.templateHistory.filter((id) => id !== bid);
        }
        this.activeBlankId = bid;
        this.rawSql = this.assembleTemplateSql(cfg);
        host.render();
      });
    });

    // Chip buttons
    host.bodyEl.querySelectorAll('.js-sql-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        soundManager.playSfx('tap');
        const chip = cfg.chips[Number(btn.dataset.idx)];
        if (!chip) return;
        if (isTpl) {
          this.syncActiveBlank(cfg);
          const targetId = this.activeBlankId || this.getFirstEmptyBlank(cfg)?.id;
          if (targetId) {
            this.templateValues[targetId] = chip.text;
            this.templateHistory = this.templateHistory.filter((id) => id !== targetId);
            this.templateHistory.push(targetId);
            const nextEmpty = this.getFirstEmptyBlank(cfg);
            if (nextEmpty) {
              this.activeBlankId = nextEmpty.id;
            }
            this.rawSql = this.assembleTemplateSql(cfg);
            host.render();
          }
          return;
        }
        this.chipTokens.push(chip.text);
        this.rawSql = joinChipsToSql(this.chipTokens);
        host.render();
      });
    });

    // Undo last filled blank or chip
    const undoBtn = host.bodyEl.querySelector('.js-sql-undo');
    if (undoBtn) {
      undoBtn.addEventListener('click', () => {
        if (isTpl) {
          if (!this.templateHistory.length) return;
          soundManager.playSfx('tap');
          const lastId = this.templateHistory.pop();
          delete this.templateValues[lastId];
          this.activeBlankId = lastId;
          this.rawSql = this.assembleTemplateSql(cfg);
          host.render();
          return;
        }
        if (!this.chipTokens.length) return;
        soundManager.playSfx('tap');
        this.chipTokens.pop();
        this.rawSql = joinChipsToSql(this.chipTokens);
        host.render();
      });
    }

    // Raw textarea live sync + Ctrl+Enter run
    const rawInput = host.bodyEl.querySelector('.js-sql-raw');
    if (rawInput) {
      rawInput.addEventListener('input', () => {
        this.rawSql = rawInput.value;
      });
      rawInput.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
          e.preventDefault();
          this.executeQuery(host, cfg);
        }
      });
    }

    // Bottom Pinned Actions
    host.bodyEl.querySelector('.js-sql-clear').addEventListener('click', () => {
      soundManager.playSfx('tap');
      this.resetEditorState();
      host.setNotice(null);
      host.render();
    });

    host.bodyEl.querySelector('.js-sql-run').addEventListener('click', () => {
      this.executeQuery(host, cfg);
    });

    host.bodyEl.querySelector('.js-sql-verify').addEventListener('click', () => {
      this.handlePrimaryVerify(host, cfg);
    });
  }

  executeQuery(host, cfg) {
    if (this.isTemplateActive(cfg)) {
      const missing = this.getFirstEmptyBlank(cfg);
      if (missing) {
        this.activeBlankId = missing.id;
        soundManager.playSfx('tap');
        host.setNotice(`Fill every blank in the SQL template first (missing: ${missing.hint})!`, false);
        host.render();
        return;
      }
    }
    const sql = this.getCurrentSql(cfg);
    const res = runMiniSql(sql, cfg.tables);
    this.lastResult = res;
    if (res.ok) {
      soundManager.playSfx('interact');
      this.queryHistory.push(res);
      host.setNotice(
        `Query ran! Returned ${res.rows.length} row${res.rows.length === 1 ? '' : 's'} from ${res.meta.fromTable}.`,
        true
      );
    } else {
      soundManager.playSfx('tap');
      host.setNotice(`SQL Tip: ${res.error}`, false);
    }
    host.render();
  }

  handlePrimaryVerify(host, cfg) {
    if (cfg.kind === 'verify_query') {
      if (this.isTemplateActive(cfg)) {
        const missing = this.getFirstEmptyBlank(cfg);
        if (missing) {
          this.activeBlankId = missing.id;
          soundManager.playSfx('tap');
          host.setNotice(`Fill every blank in the SQL template first (missing: ${missing.hint})!`, false);
          host.render();
          return;
        }
      }
      const sql = this.getCurrentSql(cfg);
      const res = runMiniSql(sql, cfg.tables);
      this.lastResult = res;
      if (!res.ok) {
        soundManager.playSfx('tap');
        host.setNotice(`Fix query first: ${res.error}`, false);
        host.render();
        return;
      }
      this.queryHistory.push(res);
      const check = cfg.verify(res);
      if (!check.ok) {
        host.loseHeart(check.msg);
        return;
      }
      soundManager.playSfx('interact');
      if (cfg.isLastStage) {
        host.complete(host.getHearts());
      } else {
        this.stageIdx += 1;
        this.resetEditorState();
        this.queryHistory = [];
        host.setNotice(check.msg, true);
        host.render();
      }
      return;
    }

    // Discover & Report mode (Errands #1, #2, and #3 Stage 2)
    // Auto-run current query if user typed/tapped one and forgot to click RUN first!
    const currentSql = this.getCurrentSql(cfg).trim();
    if (currentSql && (!this.lastResult || this.lastResult.normalizedSql !== currentSql)) {
      const autoRes = runMiniSql(currentSql, cfg.tables);
      if (autoRes.ok) {
        this.lastResult = autoRes;
        this.queryHistory.push(autoRes);
      }
    }

    if (!cfg.requireSqlCheck(this.queryHistory)) {
      soundManager.playSfx('tap');
      host.setNotice(cfg.requireSqlMsg, false);
      host.render();
      return;
    }
    soundManager.playSfx('interact');
    this.openReportModal(host, cfg);
  }

  openSchemaModal(cfg) {
    this.cleanup();
    const modal = document.createElement('div');
    modal.className = 'sql-modal-backdrop';
    const tablesHtml = Object.entries(cfg.tables)
      .map(([tblName, tbl]) => {
        const colsHtml = tbl.columns
          .map((c) => `<span class="sql-schema-col">${escapeHtml(c)}</span>`)
          .join('');
        return `
          <div class="sql-schema-card">
            <div class="sql-schema-head">
              <strong>${escapeHtml(tblName)}</strong>
              <span>${tbl.rows.length} rows - ${escapeHtml(tbl.desc)}</span>
            </div>
            <div class="sql-schema-cols">${colsHtml}</div>
          </div>
        `;
      })
      .join('');

    modal.innerHTML = `
      <div class="sql-modal-card" role="dialog" aria-modal="true" aria-label="Database Schema">
        <div class="sql-modal-title">DATABASE TABLES &amp; COLUMNS (SCHEMA)</div>
        <div class="sql-modal-body">${tablesHtml}</div>
        <div class="sql-modal-foot">
          <button type="button" class="term-submit-btn js-close-modal">BACK TO CONSOLE</button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
    this.modalEl = modal;

    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        soundManager.playSfx('tap');
        this.cleanup();
      }
    });
    modal.querySelector('.js-close-modal').addEventListener('click', () => {
      soundManager.playSfx('tap');
      this.cleanup();
    });
  }

  openReportModal(host, cfg) {
    this.cleanup();
    const modal = document.createElement('div');
    modal.className = 'sql-modal-backdrop';

    const renderModalBody = () => {
      const qHtml = cfg.questions
        .map((q) => {
          const picked = this.reportPicks[q.id] || null;
          const optsHtml = q.options
            .map(
              (o) => `
                <button type="button" class="sql-opt-btn ${
                  picked === o.id ? 'is-picked' : ''
                } js-rep-opt" data-qid="${escapeHtml(q.id)}" data-oid="${escapeHtml(o.id)}">
                  ${picked === o.id ? '[X] ' : '[ ] '}${escapeHtml(o.label)}
                </button>
              `
            )
            .join('');
          return `
            <div class="sql-rep-q">
              <div class="sql-rep-prompt">${escapeHtml(q.prompt)}</div>
              <div class="sql-rep-opts">${optsHtml}</div>
            </div>
          `;
        })
        .join('');

      modal.innerHTML = `
        <div class="sql-modal-card" role="dialog" aria-modal="true" aria-label="${escapeHtml(cfg.reportTitle)}">
          <div class="sql-modal-title">${escapeHtml(cfg.reportTitle)}</div>
          <div class="sql-modal-body">${qHtml}</div>
          <div class="sql-modal-foot">
            <button type="button" class="mg-mini-btn js-rep-back" style="flex:0 0 auto;">BACK TO SQL</button>
            <button type="button" class="term-submit-btn js-rep-confirm">${escapeHtml(cfg.reportBtnLabel)}</button>
          </div>
        </div>
      `;

      modal.querySelectorAll('.js-rep-opt').forEach((btn) => {
        btn.addEventListener('click', () => {
          soundManager.playSfx('tap');
          this.reportPicks[btn.dataset.qid] = btn.dataset.oid;
          renderModalBody();
        });
      });

      modal.querySelector('.js-rep-back').addEventListener('click', () => {
        soundManager.playSfx('tap');
        this.cleanup();
      });

      modal.querySelector('.js-rep-confirm').addEventListener('click', () => {
        for (const q of cfg.questions) {
          const pick = this.reportPicks[q.id];
          if (!pick) {
            soundManager.playSfx('tap');
            host.setNotice('Pick an answer for every helper report item before submitting!', false);
            return;
          }
          if (pick !== q.correct) {
            this.cleanup();
            host.loseHeart(q.wrongHint);
            return;
          }
        }
        this.cleanup();
        host.complete(host.getHearts());
      });
    };

    document.body.appendChild(modal);
    this.modalEl = modal;
    renderModalBody();
  }
}
