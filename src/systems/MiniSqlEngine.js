// Lightweight 100% Offline SQL Query Engine for Cyber Academy (Metro Archives SQL Helper Desk)
// Pure JavaScript (zero eval, zero external deps, mobile WebView friendly).
// Supports: SELECT (columns, *, COUNT(*), SUM, AVG, MIN, MAX, AS aliases),
// FROM, INNER JOIN ... ON, WHERE (=, !=, <>, <, >, <=, >=, LIKE, AND, OR),
// GROUP BY, ORDER BY (ASC/DESC), LIMIT.

function tokenizeSql(input) {
  const tokens = [];
  let i = 0;
  const s = String(input || '');
  while (i < s.length) {
    const ch = s[i];
    if (/\s/.test(ch)) {
      i += 1;
      continue;
    }
    if (ch === ';' || ch === ',' || ch === '(' || ch === ')' || ch === '*') {
      tokens.push({ type: 'punct', value: ch });
      i += 1;
      continue;
    }
    if (ch === "'" || ch === '"') {
      const quote = ch;
      i += 1;
      let val = '';
      let closed = false;
      while (i < s.length) {
        if (s[i] === quote) {
          if (s[i + 1] === quote) {
            val += quote;
            i += 2;
            continue;
          }
          closed = true;
          i += 1;
          break;
        }
        val += s[i];
        i += 1;
      }
      if (!closed) {
        return { error: `Unclosed text quote ${quote}. Make sure text values have a matching ${quote} at the end!` };
      }
      tokens.push({ type: 'string', value: val });
      continue;
    }
    const two = s.slice(i, i + 2);
    if (two === '<=' || two === '>=' || two === '!=' || two === '<>') {
      tokens.push({ type: 'op', value: two });
      i += 2;
      continue;
    }
    if (ch === '=' || ch === '<' || ch === '>') {
      tokens.push({ type: 'op', value: ch });
      i += 1;
      continue;
    }
    if (/[0-9]/.test(ch) || (ch === '-' && /[0-9]/.test(s[i + 1] || ''))) {
      let num = ch;
      i += 1;
      while (i < s.length && /[0-9.]/.test(s[i])) {
        num += s[i];
        i += 1;
      }
      tokens.push({ type: 'number', value: Number(num) });
      continue;
    }
    if (/[A-Za-z_]/.test(ch)) {
      let ident = ch;
      i += 1;
      while (i < s.length && /[A-Za-z0-9_.]/.test(s[i])) {
        ident += s[i];
        i += 1;
      }
      tokens.push({ type: 'word', value: ident, upper: ident.toUpperCase() });
      continue;
    }
    return { error: `Unexpected character "${ch}" in your SQL query.` };
  }
  return { tokens };
}

function findTableKey(tables, rawName) {
  const lower = String(rawName || '').toLowerCase();
  return Object.keys(tables).find((k) => k.toLowerCase() === lower) || null;
}

function resolveField(rowObj, rawCol, availableCols) {
  const target = String(rawCol || '').toLowerCase();
  if (Object.prototype.hasOwnProperty.call(rowObj, rawCol)) {
    return { ok: true, key: rawCol, value: rowObj[rawCol] };
  }
  const exactKey = Object.keys(rowObj).find((k) => k.toLowerCase() === target);
  if (exactKey) {
    return { ok: true, key: exactKey, value: rowObj[exactKey] };
  }
  // Unqualified suffix lookup (e.g. "name" matches "students.name")
  if (!target.includes('.')) {
    const matches = Object.keys(rowObj).filter((k) => k.toLowerCase().endsWith(`.${target}`));
    if (matches.length === 1) {
      return { ok: true, key: matches[0], value: rowObj[matches[0]] };
    }
    if (matches.length > 1) {
      return {
        ok: false,
        error: `Column "${rawCol}" appears in multiple joined tables. Write table.${rawCol} (for example: ${matches[0]}).`
      };
    }
  }
  return {
    ok: false,
    error: `Column "${rawCol}" was not found. Tap SCHEMA to check exact column names (${availableCols.slice(0, 5).join(', ')}).`
  };
}

function likeMatch(value, pattern) {
  const text = String(value ?? '');
  const escaped = String(pattern ?? '')
    .replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    .replace(/%/g, '.*')
    .replace(/_/g, '.');
  return new RegExp(`^${escaped}$`, 'i').test(text);
}

function compareValues(left, op, right) {
  const lNum = typeof left === 'number' ? left : Number(left);
  const rNum = typeof right === 'number' ? right : Number(right);
  const bothNum =
    left !== '' &&
    right !== '' &&
    left !== null &&
    right !== null &&
    Number.isFinite(lNum) &&
    Number.isFinite(rNum) &&
    typeof left !== 'boolean' &&
    typeof right !== 'boolean';

  if (op === 'LIKE') return likeMatch(left, right);
  if (bothNum) {
    if (op === '=') return lNum === rNum;
    if (op === '!=' || op === '<>') return lNum !== rNum;
    if (op === '<') return lNum < rNum;
    if (op === '>') return lNum > rNum;
    if (op === '<=') return lNum <= rNum;
    if (op === '>=') return lNum >= rNum;
  }
  const ls = String(left ?? '').toLowerCase();
  const rs = String(right ?? '').toLowerCase();
  if (op === '=') return ls === rs;
  if (op === '!=' || op === '<>') return ls !== rs;
  if (op === '<') return ls < rs;
  if (op === '>') return ls > rs;
  if (op === '<=') return ls <= rs;
  if (op === '>=') return ls >= rs;
  return false;
}

function parseSelectItems(tokens, startIdx) {
  const items = [];
  let i = startIdx;
  while (i < tokens.length) {
    const t = tokens[i];
    if (t.type === 'word' && t.upper === 'FROM') break;
    if (t.type === 'punct' && t.value === ',') {
      i += 1;
      continue;
    }
    if (t.type === 'punct' && t.value === '*') {
      items.push({ kind: 'star', label: '*' });
      i += 1;
      continue;
    }
    // Aggregate function: COUNT(*), SUM(col), AVG(col), MIN(col), MAX(col)
    if (
      t.type === 'word' &&
      ['COUNT', 'SUM', 'AVG', 'MIN', 'MAX'].includes(t.upper) &&
      tokens[i + 1]?.type === 'punct' &&
      tokens[i + 1].value === '('
    ) {
      const fn = t.upper;
      const argTok = tokens[i + 2];
      const closeTok = tokens[i + 3];
      if (!argTok || closeTok?.type !== 'punct' || closeTok.value !== ')') {
        return { error: `Check parentheses inside ${fn}(...) in your SELECT list.` };
      }
      const arg = argTok.type === 'punct' && argTok.value === '*' ? '*' : argTok.value;
      i += 4;
      let alias = `${fn}(${arg})`;
      if (tokens[i]?.type === 'word' && tokens[i].upper === 'AS' && tokens[i + 1]?.type === 'word') {
        alias = tokens[i + 1].value;
        i += 2;
      }
      items.push({ kind: 'agg', fn, arg, label: alias });
      continue;
    }
    if (t.type === 'word') {
      const col = t.value;
      i += 1;
      let alias = col.includes('.') ? col.split('.').pop() : col;
      if (tokens[i]?.type === 'word' && tokens[i].upper === 'AS' && tokens[i + 1]?.type === 'word') {
        alias = tokens[i + 1].value;
        i += 2;
      }
      items.push({ kind: 'col', col, label: alias });
      continue;
    }
    return { error: `Unexpected item "${t.value}" in SELECT list.` };
  }
  if (items.length === 0) {
    return { error: 'Add column names (or *) after SELECT!' };
  }
  return { items, nextIdx: i };
}

function parseWhereClauses(tokens, startIdx) {
  const clauses = []; // [{ col, op, rhsType, rhsVal, joiner }]
  let i = startIdx;
  let pendingJoiner = null;

  const STOP_WORDS = new Set(['GROUP', 'ORDER', 'LIMIT']);

  while (i < tokens.length) {
    const t = tokens[i];
    if (t.type === 'punct' && t.value === ';') break;
    if (t.type === 'word' && STOP_WORDS.has(t.upper)) break;

    if (t.type === 'word' && (t.upper === 'AND' || t.upper === 'OR')) {
      if (clauses.length === 0 || pendingJoiner) {
        return { error: `Check placement of ${t.upper} in your WHERE condition.` };
      }
      pendingJoiner = t.upper;
      i += 1;
      continue;
    }

    if (t.type !== 'word') {
      return { error: `Expected a column name in WHERE, got "${t.value}".` };
    }
    const col = t.value;
    const opTok = tokens[i + 1];
    const valTok = tokens[i + 2];
    if (!opTok) {
      return { error: `Add a comparison like =, <, >, or LIKE after "${col}" in WHERE.` };
    }
    let op = null;
    if (opTok.type === 'op') op = opTok.value;
    else if (opTok.type === 'word' && opTok.upper === 'LIKE') op = 'LIKE';
    else {
      return { error: `Expected =, !=, <, >, or LIKE after "${col}", got "${opTok.value}".` };
    }
    if (!valTok || !['string', 'number', 'word'].includes(valTok.type)) {
      return { error: `Add a value after "${col} ${op}" (use quotes like 'Cyber' for text!).` };
    }
    clauses.push({
      col,
      op,
      rhsType: valTok.type,
      rhsVal: valTok.value,
      joiner: pendingJoiner
    });
    pendingJoiner = null;
    i += 3;
  }

  if (clauses.length === 0) {
    return { error: 'Add a condition after WHERE (example: WHERE category = \'Cyber\').' };
  }
  if (pendingJoiner) {
    return { error: `Add another condition after ${pendingJoiner} in WHERE.` };
  }
  return { clauses, nextIdx: i };
}

function evalWhereOnRow(row, clauses, availableCols) {
  // Respect SQL precedence: AND binds tighter than OR
  const groups = [[]];
  for (const c of clauses) {
    if (c.joiner === 'OR') groups.push([]);
    groups[groups.length - 1].push(c);
  }
  for (const andGroup of groups) {
    let groupOk = true;
    for (const c of andGroup) {
      const leftRes = resolveField(row, c.col, availableCols);
      if (!leftRes.ok) return { error: leftRes.error };
      let rightVal = c.rhsVal;
      if (c.rhsType === 'word') {
        const rightRes = resolveField(row, c.rhsVal, availableCols);
        rightVal = rightRes.ok ? rightRes.value : c.rhsVal;
      }
      if (!compareValues(leftRes.value, c.op, rightVal)) {
        groupOk = false;
        break;
      }
    }
    if (groupOk) return { pass: true };
  }
  return { pass: false };
}

function computeAggregate(fn, arg, groupRows, availableCols) {
  if (fn === 'COUNT') {
    if (arg === '*') return { ok: true, value: groupRows.length };
    let cnt = 0;
    for (const r of groupRows) {
      const res = resolveField(r, arg, availableCols);
      if (!res.ok) return res;
      if (res.value !== null && res.value !== undefined) cnt += 1;
    }
    return { ok: true, value: cnt };
  }
  const vals = [];
  for (const r of groupRows) {
    const res = resolveField(r, arg, availableCols);
    if (!res.ok) return res;
    const n = Number(res.value);
    if (Number.isFinite(n)) vals.push(n);
  }
  if (vals.length === 0) return { ok: true, value: 0 };
  if (fn === 'SUM') return { ok: true, value: vals.reduce((a, b) => a + b, 0) };
  if (fn === 'AVG') return { ok: true, value: Number((vals.reduce((a, b) => a + b, 0) / vals.length).toFixed(2)) };
  if (fn === 'MIN') return { ok: true, value: Math.min(...vals) };
  if (fn === 'MAX') return { ok: true, value: Math.max(...vals) };
  return { ok: false, error: `Unsupported aggregate function ${fn}.` };
}

/**
 * Execute an offline SQL query against a quest's dataset object:
 * dataset = { tableName: { columns: ['a', 'b'], rows: [{ a: 1, b: 'x' }, ...] } }
 */
export function runMiniSql(sqlText, dataset) {
  const trimmed = String(sqlText || '').trim().replace(/;+\s*$/, '');
  if (!trimmed) {
    return { ok: false, error: 'Your query is empty! Tap chips above (or switch to TYPE SQL) to build a query.' };
  }

  const tokRes = tokenizeSql(trimmed);
  if (tokRes.error) return { ok: false, error: tokRes.error };
  const tokens = tokRes.tokens.filter((t) => !(t.type === 'punct' && t.value === ';'));
  if (tokens.length === 0) {
    return { ok: false, error: 'Build a SELECT query first!' };
  }

  let idx = 0;
  if (!(tokens[idx]?.type === 'word' && tokens[idx].upper === 'SELECT')) {
    return { ok: false, error: 'Start your query with SELECT (example: SELECT title, shelf FROM books).' };
  }
  idx += 1;

  const selRes = parseSelectItems(tokens, idx);
  if (selRes.error) return { ok: false, error: selRes.error };
  const selectItems = selRes.items;
  idx = selRes.nextIdx;

  if (!(tokens[idx]?.type === 'word' && tokens[idx].upper === 'FROM')) {
    return { ok: false, error: 'Add FROM followed by a table name (tap SCHEMA to see tables).' };
  }
  idx += 1;

  if (tokens[idx]?.type !== 'word') {
    return { ok: false, error: 'Add a table name right after FROM.' };
  }
  const rawFrom = tokens[idx].value;
  const fromTable = findTableKey(dataset, rawFrom);
  if (!fromTable) {
    return {
      ok: false,
      error: `Table "${rawFrom}" was not found. Available tables: ${Object.keys(dataset).join(', ')}.`
    };
  }
  idx += 1;

  // Optional FROM alias
  let fromAlias = fromTable;
  const CLAUSE_STARTERS = new Set(['INNER', 'JOIN', 'WHERE', 'GROUP', 'ORDER', 'LIMIT']);
  if (tokens[idx]?.type === 'word' && tokens[idx].upper === 'AS' && tokens[idx + 1]?.type === 'word') {
    fromAlias = tokens[idx + 1].value;
    idx += 2;
  } else if (tokens[idx]?.type === 'word' && !CLAUSE_STARTERS.has(tokens[idx].upper)) {
    fromAlias = tokens[idx].value;
    idx += 1;
  }

  // Build initial working rows with qualified keys
  const baseDef = dataset[fromTable];
  const baseCols = baseDef.columns;
  let workingRows = baseDef.rows.map((r) => {
    const obj = {};
    for (const c of baseCols) {
      obj[`${fromAlias}.${c}`] = r[c];
    }
    return obj;
  });
  let displayStarCols = baseCols.map((c) => ({ key: `${fromAlias}.${c}`, label: c }));
  let availableCols = baseCols.map((c) => `${fromAlias}.${c}`);
  let joinTable = null;

  // Optional INNER JOIN ... ON ...
  if (
    tokens[idx]?.type === 'word' &&
    (tokens[idx].upper === 'JOIN' ||
      (tokens[idx].upper === 'INNER' && tokens[idx + 1]?.type === 'word' && tokens[idx + 1].upper === 'JOIN'))
  ) {
    if (tokens[idx].upper === 'INNER') idx += 1;
    idx += 1; // consume JOIN
    if (tokens[idx]?.type !== 'word') {
      return { ok: false, error: 'Add a second table name right after JOIN.' };
    }
    const rawJoin = tokens[idx].value;
    joinTable = findTableKey(dataset, rawJoin);
    if (!joinTable) {
      return {
        ok: false,
        error: `Join table "${rawJoin}" was not found. Available tables: ${Object.keys(dataset).join(', ')}.`
      };
    }
    idx += 1;

    let joinAlias = joinTable;
    if (tokens[idx]?.type === 'word' && tokens[idx].upper === 'AS' && tokens[idx + 1]?.type === 'word') {
      joinAlias = tokens[idx + 1].value;
      idx += 2;
    } else if (tokens[idx]?.type === 'word' && tokens[idx].upper !== 'ON' && !CLAUSE_STARTERS.has(tokens[idx].upper)) {
      joinAlias = tokens[idx].value;
      idx += 1;
    }

    if (!(tokens[idx]?.type === 'word' && tokens[idx].upper === 'ON')) {
      return { ok: false, error: `Add ON to link ${fromTable} and ${joinTable} (example: ON ${fromTable}.student_id = ${joinTable}.student_id).` };
    }
    idx += 1;

    const leftOn = tokens[idx];
    const eqOn = tokens[idx + 1];
    const rightOn = tokens[idx + 2];
    if (leftOn?.type !== 'word' || eqOn?.type !== 'op' || eqOn.value !== '=' || rightOn?.type !== 'word') {
      return { ok: false, error: 'Complete the JOIN ... ON condition like: ON table1.id = table2.id' };
    }
    idx += 3;

    const joinDef = dataset[joinTable];
    const joinCols = joinDef.columns;
    const allAvail = [...availableCols, ...joinCols.map((c) => `${joinAlias}.${c}`)];
    const joined = [];
    for (const lr of workingRows) {
      for (const rr of joinDef.rows) {
        const merged = { ...lr };
        for (const c of joinCols) {
          merged[`${joinAlias}.${c}`] = rr[c];
        }
        const lv = resolveField(merged, leftOn.value, allAvail);
        if (!lv.ok) return { ok: false, error: lv.error };
        const rv = resolveField(merged, rightOn.value, allAvail);
        if (!rv.ok) return { ok: false, error: rv.error };
        if (compareValues(lv.value, '=', rv.value)) {
          joined.push(merged);
        }
      }
    }
    workingRows = joined;
    availableCols = allAvail;
    displayStarCols = [
      ...displayStarCols,
      ...joinCols
        .filter((c) => !baseCols.includes(c))
        .map((c) => ({ key: `${joinAlias}.${c}`, label: c }))
    ];
  }

  // Optional WHERE
  let hasWhere = false;
  let whereClauses = [];
  if (tokens[idx]?.type === 'word' && tokens[idx].upper === 'WHERE') {
    hasWhere = true;
    idx += 1;
    const wRes = parseWhereClauses(tokens, idx);
    if (wRes.error) return { ok: false, error: wRes.error };
    whereClauses = wRes.clauses;
    idx = wRes.nextIdx;

    const filtered = [];
    for (const row of workingRows) {
      const check = evalWhereOnRow(row, whereClauses, availableCols);
      if (check.error) return { ok: false, error: check.error };
      if (check.pass) filtered.push(row);
    }
    workingRows = filtered;
  }

  // Optional GROUP BY
  let hasGroupBy = false;
  let groupCol = null;
  if (tokens[idx]?.type === 'word' && tokens[idx].upper === 'GROUP') {
    if (!(tokens[idx + 1]?.type === 'word' && tokens[idx + 1].upper === 'BY')) {
      return { ok: false, error: 'Write GROUP BY followed by a column name (example: GROUP BY club).' };
    }
    idx += 2;
    if (tokens[idx]?.type !== 'word') {
      return { ok: false, error: 'Add a column name after GROUP BY.' };
    }
    hasGroupBy = true;
    groupCol = tokens[idx].value;
    idx += 1;
  }

  // Optional ORDER BY
  let hasOrderBy = false;
  let orderTarget = null;
  let orderDir = 'ASC';
  if (tokens[idx]?.type === 'word' && tokens[idx].upper === 'ORDER') {
    if (!(tokens[idx + 1]?.type === 'word' && tokens[idx + 1].upper === 'BY')) {
      return { ok: false, error: 'Write ORDER BY followed by a column name (example: ORDER BY rating DESC).' };
    }
    idx += 2;
    // Allow ORDER BY COUNT(*) DESC or ORDER BY col DESC
    if (
      tokens[idx]?.type === 'word' &&
      ['COUNT', 'SUM', 'AVG', 'MIN', 'MAX'].includes(tokens[idx].upper) &&
      tokens[idx + 1]?.type === 'punct' &&
      tokens[idx + 1].value === '(' &&
      tokens[idx + 3]?.type === 'punct' &&
      tokens[idx + 3].value === ')'
    ) {
      const arg = tokens[idx + 2]?.value || '*';
      orderTarget = `${tokens[idx].upper}(${arg})`;
      idx += 4;
    } else if (tokens[idx]?.type === 'word') {
      orderTarget = tokens[idx].value;
      idx += 1;
    } else {
      return { ok: false, error: 'Add a column name after ORDER BY.' };
    }
    hasOrderBy = true;
    if (tokens[idx]?.type === 'word' && (tokens[idx].upper === 'ASC' || tokens[idx].upper === 'DESC')) {
      orderDir = tokens[idx].upper;
      idx += 1;
    }
  }

  // Optional LIMIT
  let limitVal = null;
  if (tokens[idx]?.type === 'word' && tokens[idx].upper === 'LIMIT') {
    idx += 1;
    if (tokens[idx]?.type !== 'number' || !Number.isInteger(tokens[idx].value) || tokens[idx].value < 1) {
      return { ok: false, error: 'Add a positive whole number after LIMIT (example: LIMIT 1).' };
    }
    limitVal = tokens[idx].value;
    idx += 1;
  }

  if (idx < tokens.length) {
    return { ok: false, error: `Unexpected extra word "${tokens[idx].value}" near the end of your query.` };
  }

  // Project rows (either grouped/aggregated or flat)
  const hasAgg = selectItems.some((s) => s.kind === 'agg');
  let outColumns = [];
  let outRows = [];

  if (hasGroupBy || hasAgg) {
    const groupsMap = new Map();
    if (hasGroupBy) {
      for (const r of workingRows) {
        const gRes = resolveField(r, groupCol, availableCols);
        if (!gRes.ok) return { ok: false, error: gRes.error };
        const key = String(gRes.value);
        if (!groupsMap.has(key)) groupsMap.set(key, []);
        groupsMap.get(key).push(r);
      }
    } else {
      groupsMap.set('__all__', workingRows);
    }

    outColumns = selectItems.map((s) => s.label);
    for (const grpRows of groupsMap.values()) {
      const outRow = {};
      for (const item of selectItems) {
        if (item.kind === 'agg') {
          const aggRes = computeAggregate(item.fn, item.arg, grpRows, availableCols);
          if (!aggRes.ok) return { ok: false, error: aggRes.error };
          outRow[item.label] = aggRes.value;
        } else if (item.kind === 'col') {
          const firstRow = grpRows[0];
          const fRes = firstRow ? resolveField(firstRow, item.col, availableCols) : { ok: true, value: null };
          if (!fRes.ok) return { ok: false, error: fRes.error };
          outRow[item.label] = fRes.value;
        }
      }
      outRows.push(outRow);
    }

    if (hasOrderBy && orderTarget) {
      const sortKey =
        outColumns.find((c) => c.toLowerCase() === orderTarget.toLowerCase()) ||
        outColumns.find((c) => c.toLowerCase().endsWith(orderTarget.toLowerCase()));
      if (!sortKey) {
        return { ok: false, error: `Cannot ORDER BY "${orderTarget}" because it is not in your grouped SELECT columns.` };
      }
      outRows.sort((a, b) => {
        const av = a[sortKey];
        const bv = b[sortKey];
        const cmp =
          typeof av === 'number' && typeof bv === 'number'
            ? av - bv
            : String(av ?? '').localeCompare(String(bv ?? ''));
        return orderDir === 'DESC' ? -cmp : cmp;
      });
    }
  } else {
    // Non-aggregated sort happens BEFORE projection so you can ORDER BY a column not listed in SELECT!
    if (hasOrderBy && orderTarget) {
      if (workingRows.length > 0) {
        const probe = resolveField(workingRows[0], orderTarget, availableCols);
        if (!probe.ok) return { ok: false, error: probe.error };
        const sortFieldKey = probe.key;
        workingRows = [...workingRows].sort((a, b) => {
          const av = a[sortFieldKey];
          const bv = b[sortFieldKey];
          const cmp =
            typeof av === 'number' && typeof bv === 'number'
              ? av - bv
              : String(av ?? '').localeCompare(String(bv ?? ''));
          return orderDir === 'DESC' ? -cmp : cmp;
        });
      }
    }

    const colSpecs = [];
    for (const item of selectItems) {
      if (item.kind === 'star') {
        for (const sc of displayStarCols) colSpecs.push(sc);
      } else {
        colSpecs.push({ rawCol: item.col, label: item.label });
      }
    }
    outColumns = colSpecs.map((c) => c.label);

    for (const r of workingRows) {
      const outRow = {};
      for (const spec of colSpecs) {
        if (spec.key) {
          outRow[spec.label] = r[spec.key];
        } else {
          const res = resolveField(r, spec.rawCol, availableCols);
          if (!res.ok) return { ok: false, error: res.error };
          outRow[spec.label] = res.value;
        }
      }
      outRows.push(outRow);
    }

    // Validate selected column names even when WHERE returned 0 rows!
    if (workingRows.length === 0) {
      const dummyRow = {};
      for (const c of availableCols) dummyRow[c] = '';
      for (const spec of colSpecs) {
        if (!spec.key) {
          const res = resolveField(dummyRow, spec.rawCol, availableCols);
          if (!res.ok) return { ok: false, error: res.error };
        }
      }
    }
  }

  if (limitVal !== null) {
    outRows = outRows.slice(0, limitVal);
  }

  return {
    ok: true,
    columns: outColumns,
    rows: outRows,
    normalizedSql: trimmed,
    meta: {
      selectItems,
      fromTable,
      joinTable,
      hasWhere,
      whereClauses,
      hasGroupBy,
      groupCol,
      hasOrderBy,
      orderTarget,
      orderDir,
      limit: limitVal
    }
  };
}
