// Phase C Batch 1: Metro Archives Cozy SQL Helper Quests (Prerequisite SQL 101 + 3 Neighborhood Errands)
// Cheerful, practical data-helper tasks: Library Catalog, Byte Mart Store, Campus Post Office, & Club Fair!

export const SQL_QUEST_ORDER = [
  'sql_101_basics',
  'sql_quest_store',
  'sql_quest_post',
  'sql_quest_post_route',
  'sql_quest_fair'
];

// Quests hosted directly inside Metro Archives & Public Library
export const LIBRARY_SQL_QUESTS = ['sql_101_basics', 'sql_quest_fair'];

// Quests hosted in other neighborhood facilities (appear in Library Replay Archive once finished!)
export const WORLD_SQL_SIDE_QUESTS = ['sql_quest_store', 'sql_quest_post', 'sql_quest_post_route'];

export const SQL_101_DATA = {
  id: 'sql_101_basics',
  flagKey: 'clearedSql101',
  starKey: 'sql_101_basics',
  prereqFlag: null,
  prereqLabel: 'OPEN TO ALL CADETS',
  locationLabel: 'Metro Archives & Library',
  badge: 'PREREQUISITE',
  shortTitle: 'SQL 101: Library Database Basics',
  subtitle: 'SELECT, WHERE, ORDER BY & LIMIT with Archivist Iris',
  tables: {
    books: {
      desc: 'Metro Archives Book Catalog',
      columns: ['book_id', 'title', 'category', 'shelf', 'available', 'rating'],
      rows: [
        { book_id: 101, title: 'Pixel Art Basics', category: 'Design', shelf: 'A1', available: 'YES', rating: 4.6 },
        { book_id: 102, title: 'Intro to SQL', category: 'Cyber', shelf: 'B2', available: 'YES', rating: 4.9 },
        { book_id: 103, title: 'Cozy Coffee Recipes', category: 'Life', shelf: 'C1', available: 'YES', rating: 4.5 },
        { book_id: 104, title: 'Linux Pocket Guide', category: 'Cyber', shelf: 'B1', available: 'NO', rating: 4.8 },
        { book_id: 105, title: 'Campus Network Map', category: 'Cyber', shelf: 'B3', available: 'YES', rating: 4.7 },
        { book_id: 106, title: 'Robotics Wiring 101', category: 'Tech', shelf: 'D2', available: 'YES', rating: 4.4 },
        { book_id: 107, title: 'Safe Web Tips', category: 'Cyber', shelf: 'B2', available: 'YES', rating: 4.6 }
      ]
    }
  },
  stages: [
    {
      stageKey: 'sql_101_select',
      builderMode: 'template',
      label: 'STAGE 1 / 3: SELECT & COLUMNS (TEMPLATE)',
      goal: 'Fill in the blanks! Pull ONLY "title" and "shelf" from the "books" table.',
      starterSql: '',
      template: [
        { kind: 'fixed', text: 'SELECT' },
        { kind: 'blank', id: 'col1', hint: 'column 1' },
        { kind: 'fixed', text: ',' },
        { kind: 'blank', id: 'col2', hint: 'column 2' },
        { kind: 'fixed', text: 'FROM' },
        { kind: 'blank', id: 'tbl', hint: 'table' }
      ],
      chips: [
        { text: 'title', kind: 'col' },
        { text: 'shelf', kind: 'col' },
        { text: '*', kind: 'col' },
        { text: 'rating', kind: 'col' },
        { text: 'category', kind: 'col' },
        { text: 'books', kind: 'tbl' }
      ],
      verify(res) {
        const cols = res.columns.map((c) => c.toLowerCase());
        if (res.meta.fromTable !== 'books') {
          return { ok: false, msg: 'Make sure you query FROM books!' };
        }
        if (cols.length !== 2 || !cols.includes('title') || !cols.includes('shelf')) {
          return {
            ok: false,
            msg: 'Pick ONLY the two columns "title" and "shelf" (avoid * or extra columns)!'
          };
        }
        if (res.rows.length !== 7) {
          return { ok: false, msg: 'Show all 7 library books without filtering yet!' };
        }
        return {
          ok: true,
          msg: 'Awesome! SELECT title, shelf FROM books grabs just the exact columns Iris needs!'
        };
      }
    },
    {
      stageKey: 'sql_101_where',
      builderMode: 'template',
      label: 'STAGE 2 / 3: WHERE FILTERING (TEMPLATE)',
      goal: 'Fill in the blanks to find an OPEN Cyber book! Filter "books" WHERE category = \'Cyber\' AND available = \'YES\'.',
      starterSql: '',
      template: [
        { kind: 'blank', id: 'kw1', hint: 'keyword' },
        { kind: 'fixed', text: 'title FROM' },
        { kind: 'blank', id: 'tbl', hint: 'table' },
        { kind: 'fixed', text: 'WHERE category =' },
        { kind: 'blank', id: 'val1', hint: 'category value' },
        { kind: 'fixed', text: 'AND available =' },
        { kind: 'blank', id: 'val2', hint: 'status value' }
      ],
      chips: [
        { text: 'SELECT', kind: 'kw' },
        { text: 'ORDER BY', kind: 'kw' },
        { text: 'books', kind: 'tbl' },
        { text: 'shelf', kind: 'col' },
        { text: "'Cyber'", kind: 'val' },
        { text: "'Design'", kind: 'val' },
        { text: "'YES'", kind: 'val' },
        { text: "'NO'", kind: 'val' }
      ],
      verify(res) {
        if (!res.meta.hasWhere) {
          return { ok: false, msg: 'Add a WHERE clause to filter matching rows!' };
        }
        const titles = res.rows.map((r) => r.title).filter(Boolean).sort();
        const expected = ['Campus Network Map', 'Intro to SQL', 'Safe Web Tips'];
        if (res.rows.length !== 3) {
          return {
            ok: false,
            msg: `Expected 3 available Cyber books, but got ${res.rows.length} rows! Use category = 'Cyber' AND available = 'YES'.`
          };
        }
        if (titles.length === 3 && JSON.stringify(titles) !== JSON.stringify(expected)) {
          return { ok: false, msg: 'Check both filters: category = \'Cyber\' AND available = \'YES\'!' };
        }
        return {
          ok: true,
          msg: 'Spot on! WHERE + AND filtered 7 books down to the exact 3 open Cyber books!'
        };
      }
    },
    {
      stageKey: 'sql_101_order',
      builderMode: 'template',
      label: 'STAGE 3 / 3: ORDER BY & LIMIT (TEMPLATE)',
      goal: 'Fill the blanks to pick Today\'s Top Shelf Book! Sort rating highest-first (DESC) and show ONLY top 1 (LIMIT 1).',
      starterSql: '',
      template: [
        { kind: 'fixed', text: 'SELECT title, rating FROM' },
        { kind: 'blank', id: 'tbl', hint: 'table' },
        { kind: 'blank', id: 'sort', hint: 'sort keyword' },
        { kind: 'fixed', text: 'rating' },
        { kind: 'blank', id: 'dir', hint: 'sort direction' },
        { kind: 'fixed', text: 'LIMIT' },
        { kind: 'blank', id: 'num', hint: 'row count' }
      ],
      chips: [
        { text: 'books', kind: 'tbl' },
        { text: 'ORDER BY', kind: 'kw' },
        { text: 'WHERE', kind: 'kw' },
        { text: 'DESC', kind: 'kw' },
        { text: 'ASC', kind: 'kw' },
        { text: '1', kind: 'val' },
        { text: '3', kind: 'val' }
      ],
      verify(res) {
        if (!res.meta.hasOrderBy || res.meta.orderDir !== 'DESC') {
          return { ok: false, msg: 'Sort highest-first using ORDER BY rating DESC!' };
        }
        if (res.meta.limit !== 1 || res.rows.length !== 1) {
          return { ok: false, msg: 'Add LIMIT 1 at the end so only the #1 top-rated book appears!' };
        }
        const row = res.rows[0];
        if (row.title && row.title !== 'Intro to SQL') {
          return { ok: false, msg: 'Sort by rating DESC so "Intro to SQL" (4.9) rises to the top!' };
        }
        return {
          ok: true,
          msg: 'SQL 101 Complete! "Intro to SQL" (4.9 stars) is on the Featured Shelf, and all Community Helper Errands are unlocked!'
        };
      }
    }
  ],
  guideCard: {
    id: 'guide_sql_101',
    title: 'SQL 101: SELECT, WHERE, ORDER BY & LIMIT',
    bullets: [
      'Tables = Spreadsheets: Each Row is one record (like 1 book), and each Column is one field (like title or rating).',
      'SELECT cols FROM table: Choose exact column names (or * for all columns) from the table you want to inspect.',
      'WHERE & AND: Filter rows so only matching records appear (example: WHERE category = \'Cyber\' AND available = \'YES\').',
      'ORDER BY & LIMIT: Sort results with ASC (low-to-high) or DESC (high-to-low), then trim to the top rows with LIMIT 1!'
    ]
  },
  journalEntry:
    'Completed SQL 101 at Metro Archives! Learned SELECT, WHERE, ORDER BY, and LIMIT with Archivist Iris and unlocked the Neighborhood SQL Helper Errands.'
};

export const SQL_QUEST_STORE = {
  id: 'sql_quest_store',
  flagKey: 'clearedSqlQuest1',
  starKey: 'sql_quest_store',
  prereqFlag: 'clearedSql101',
  prereqLabel: 'Requires SQL 101 (Metro Archives)',
  locationLabel: 'Byte Mart 24H (West Street)',
  badge: 'BYTE MART 24H',
  builderMode: 'freeform',
  shortTitle: 'Byte Mart Snack Restock',
  subtitle: 'Neighborhood Store | WHERE, AND & ORDER BY',
  stageKey: 'sql_quest_store',
  goal: 'Byte Mart\'s clerk needs to restock their lowest-stock DRINK (stock < 5). Query store_inventory & suppliers, then tap SUBMIT REPORT!',
  tables: {
    store_inventory: {
      desc: 'Byte Mart 24H Shelf Count',
      columns: ['item_id', 'item_name', 'category', 'stock', 'supplier_id'],
      rows: [
        { item_id: 'S01', item_name: 'Hash-Brown Onigiri', category: 'Snacks', stock: 3, supplier_id: 'SUP-1' },
        { item_id: 'S02', item_name: 'Cipher Soda', category: 'Drinks', stock: 11, supplier_id: 'SUP-2' },
        { item_id: 'S03', item_name: 'TLS Matcha Latte', category: 'Drinks', stock: 2, supplier_id: 'SUP-3' },
        { item_id: 'S04', item_name: 'Zero-Trust Ramen', category: 'Snacks', stock: 9, supplier_id: 'SUP-1' },
        { item_id: 'S05', item_name: 'Firewall Yuzu Spark', category: 'Drinks', stock: 4, supplier_id: 'SUP-2' },
        { item_id: 'S06', item_name: 'Melon Cream Bun', category: 'Snacks', stock: 6, supplier_id: 'SUP-1' },
        { item_id: 'S07', item_name: 'Hot SQL Espresso', category: 'Drinks', stock: 8, supplier_id: 'SUP-3' }
      ]
    },
    suppliers: {
      desc: 'Local Morning Delivery Vendors',
      columns: ['supplier_id', 'company', 'delivery_day', 'phone'],
      rows: [
        { supplier_id: 'SUP-1', company: 'Sunny Bento Co', delivery_day: 'Daily 6AM', phone: '555-0110' },
        { supplier_id: 'SUP-2', company: 'FizzPop Beverage', delivery_day: 'Tue & Fri', phone: '555-0144' },
        { supplier_id: 'SUP-3', company: 'GreenLeaf Tea Mill', delivery_day: 'Daily 7AM', phone: '555-0192' }
      ]
    }
  },
  chips: [
    { text: 'SELECT', kind: 'kw' },
    { text: '*', kind: 'col' },
    { text: 'item_name', kind: 'col' },
    { text: ',', kind: 'op' },
    { text: 'stock', kind: 'col' },
    { text: 'supplier_id', kind: 'col' },
    { text: 'FROM', kind: 'kw' },
    { text: 'store_inventory', kind: 'tbl' },
    { text: 'suppliers', kind: 'tbl' },
    { text: 'WHERE', kind: 'kw' },
    { text: 'category', kind: 'col' },
    { text: '=', kind: 'op' },
    { text: '<', kind: 'op' },
    { text: 'AND', kind: 'kw' },
    { text: "'Drinks'", kind: 'val' },
    { text: '5', kind: 'val' },
    { text: "'SUP-3'", kind: 'val' },
    { text: 'ORDER BY', kind: 'kw' },
    { text: 'ASC', kind: 'kw' }
  ],
  requireSqlCheck(history) {
    return history.some((h) => h.meta.fromTable === 'store_inventory' && h.meta.hasWhere);
  },
  requireSqlMsg: 'Run a filtered SELECT ... WHERE query on store_inventory first so you verify the shelf counts!',
  reportTitle: 'BYTE MART RESTOCK ORDER',
  reportBtnLabel: 'SEND RESTOCK ORDER',
  questions: [
    {
      id: 'q_item',
      prompt: '1. Which DRINK has the lowest stock right now?',
      options: [
        { id: 'onigiri', label: 'Hash-Brown Onigiri (3 left)' },
        { id: 'matcha', label: 'TLS Matcha Latte (2 left)' },
        { id: 'yuzu', label: 'Firewall Yuzu Spark (4 left)' },
        { id: 'soda', label: 'Cipher Soda (11 left)' }
      ],
      correct: 'matcha',
      wrongHint: 'Filter store_inventory with category = \'Drinks\' AND stock < 5, then sort ORDER BY stock ASC!'
    },
    {
      id: 'q_sup',
      prompt: '2. Which supplier delivers that drink (check suppliers table)?',
      options: [
        { id: 'sup1', label: 'Sunny Bento Co (555-0110)' },
        { id: 'sup2', label: 'FizzPop Beverage (555-0144)' },
        { id: 'sup3', label: 'GreenLeaf Tea Mill (555-0192)' }
      ],
      correct: 'sup3',
      wrongHint: 'Match the drink\'s supplier_id (SUP-3) inside the suppliers table (SELECT * FROM suppliers)!'
    }
  ],
  journalEntry:
    'Helped Byte Mart restock TLS Matcha Latte via GreenLeaf Tea Mill using SQL WHERE & ORDER BY filtering!'
};

export const SQL_QUEST_POST = {
  id: 'sql_quest_post',
  flagKey: 'clearedSqlQuest2',
  starKey: 'sql_quest_post',
  prereqFlag: 'clearedSql101',
  prereqLabel: 'Requires SQL 101',
  locationLabel: 'Harbor Side Post Office (1F)',
  badge: 'HARBOR POST OFFICE',
  builderMode: 'template',
  shortTitle: 'Post Office Parcel Match',
  subtitle: 'Harbor Mailroom | Template INNER JOIN & WHERE',
  stageKey: 'sql_quest_post',
  goal: 'Fill in the blanks! JOIN "parcels" with "students" on student_id and filter WHERE status = \'HOLD\' AND fragile = \'YES\', then tap SEND PICKUP SLIP!',
  template: [
    { kind: 'fixed', text: 'SELECT name, dorm_room, item FROM' },
    { kind: 'blank', id: 'tbl1', hint: 'table 1' },
    { kind: 'fixed', text: 'JOIN' },
    { kind: 'blank', id: 'tbl2', hint: 'table 2' },
    { kind: 'fixed', text: 'ON parcels.student_id =' },
    { kind: 'blank', id: 'jcol', hint: 'matching id' },
    { kind: 'fixed', text: 'WHERE status =' },
    { kind: 'blank', id: 'st', hint: 'status' },
    { kind: 'fixed', text: 'AND fragile =' },
    { kind: 'blank', id: 'fr', hint: 'yes/no' }
  ],
  tables: {
    parcels: {
      desc: 'Campus Post Office Parcel Desk',
      columns: ['parcel_id', 'student_id', 'item', 'fragile', 'status'],
      rows: [
        { parcel_id: 'P-401', student_id: 'STU-02', item: 'Pixel Keycaps', fragile: 'NO', status: 'DELIVERED' },
        { parcel_id: 'P-402', student_id: 'STU-04', item: 'Ceramic Tea Mug', fragile: 'YES', status: 'DELIVERED' },
        { parcel_id: 'P-403', student_id: 'STU-05', item: 'Campus Hoodie', fragile: 'NO', status: 'HOLD' },
        { parcel_id: 'P-404', student_id: 'STU-03', item: 'Glass Lens Kit', fragile: 'YES', status: 'HOLD' },
        { parcel_id: 'P-405', student_id: 'STU-01', item: 'USB-C Cable Pack', fragile: 'NO', status: 'DELIVERED' },
        { parcel_id: 'P-406', student_id: 'STU-06', item: 'Vintage Vinyl', fragile: 'YES', status: 'IN_TRANSIT' }
      ]
    },
    students: {
      desc: 'Campus Dorm Directory',
      columns: ['student_id', 'name', 'dorm_room', 'club'],
      rows: [
        { student_id: 'STU-01', name: 'Kai Chen', dorm_room: 'Dorm 1F-104', club: 'Linux Club' },
        { student_id: 'STU-02', name: 'Tessa Lin', dorm_room: 'Dorm 2F-201', club: 'Wi-Fi Squad' },
        { student_id: 'STU-03', name: 'Sora Tan', dorm_room: 'Dorm 2F-204', club: 'Photo Club' },
        { student_id: 'STU-04', name: 'Milo Park', dorm_room: 'Dorm 1F-108', club: 'Hardware Lab' },
        { student_id: 'STU-05', name: 'Jules Rivera', dorm_room: 'Dorm 3F-302', club: 'Retro Arcade' },
        { student_id: 'STU-06', name: 'Renzo Cruz', dorm_room: 'Dorm 2F-209', club: 'Music Club' }
      ]
    }
  },
  chips: [
    { text: 'parcels', kind: 'tbl' },
    { text: 'students', kind: 'tbl' },
    { text: 'students.student_id', kind: 'col' },
    { text: 'parcels.parcel_id', kind: 'col' },
    { text: "'HOLD'", kind: 'val' },
    { text: "'DELIVERED'", kind: 'val' },
    { text: "'YES'", kind: 'val' },
    { text: "'NO'", kind: 'val' }
  ],
  requireSqlCheck(history) {
    return history.some((h) => Boolean(h.meta.joinTable) && h.meta.hasWhere);
  },
  requireSqlMsg: 'Fill in the JOIN ... ON ... WHERE blanks and tap RUN QUERY first to match Sora Tan\'s parcel!',
  reportTitle: 'POST OFFICE PICKUP SLIP',
  reportBtnLabel: 'SEND PICKUP SLIP',
  questions: [
    {
      id: 'q_student',
      prompt: '1. Which student owns the FRAGILE parcel currently on HOLD?',
      options: [
        { id: 'jules', label: 'Jules Rivera (Campus Hoodie)' },
        { id: 'sora', label: 'Sora Tan (Glass Lens Kit)' },
        { id: 'milo', label: 'Milo Park (Ceramic Tea Mug)' },
        { id: 'renzo', label: 'Renzo Cruz (Vintage Vinyl)' }
      ],
      correct: 'sora',
      wrongHint: 'Fill in WHERE status = \'HOLD\' AND fragile = \'YES\' and tap RUN QUERY!'
    },
    {
      id: 'q_room',
      prompt: '2. Which dorm room should the Post Office deliver the pickup notice to?',
      options: [
        { id: 'r104', label: 'Dorm 1F-104' },
        { id: 'r204', label: 'Dorm 2F-204' },
        { id: 'r302', label: 'Dorm 3F-302' },
        { id: 'r209', label: 'Dorm 2F-209' }
      ],
      correct: 'r204',
      wrongHint: 'Check the dorm_room column returned alongside Sora Tan in your joined table!'
    }
  ],
  journalEntry:
    'Helped Harbor Post Office match Sora Tan\'s fragile Glass Lens Kit to Dorm 2F-204 using SQL INNER JOIN!'
};

export const SQL_QUEST_POST_ROUTE = {
  id: 'sql_quest_post_route',
  flagKey: 'clearedSqlQuestPost2',
  starKey: 'sql_quest_post_route',
  prereqFlag: 'clearedSqlQuest2',
  prereqLabel: 'Requires Post Office Parcel Match',
  locationLabel: 'Harbor Express Van / P.O. Boxes',
  badge: 'HARBOR EXPRESS VAN',
  shortTitle: 'Harbor Express Route & P.O. Box #144',
  subtitle: 'Carrier Ben Delivery Van | GROUP BY SUM & Freeform JOIN',
  tables: {
    mail_routes: {
      desc: 'Harbor Side Morning Express Manifest',
      columns: ['route_id', 'zone', 'box_no', 'item', 'weight_kg', 'priority'],
      rows: [
        { route_id: 'R-01', zone: 'Pier', box_no: 104, item: 'Marine Rope Coil', weight_kg: 9, priority: 'NORMAL' },
        { route_id: 'R-02', zone: 'Beach', box_no: 112, item: 'Coconut Syrup Pack', weight_kg: 7, priority: 'NORMAL' },
        { route_id: 'R-03', zone: 'Lighthouse', box_no: 144, item: 'Lighthouse Bulb Kit', weight_kg: 16, priority: 'URGENT' },
        { route_id: 'R-04', zone: 'Plaza', box_no: 108, item: 'Waffle Cone Box', weight_kg: 6, priority: 'NORMAL' },
        { route_id: 'R-05', zone: 'Lighthouse', box_no: 144, item: 'Solar Relay Battery', weight_kg: 12, priority: 'NORMAL' },
        { route_id: 'R-06', zone: 'Beach', box_no: 118, item: 'Volleyball Net Spare', weight_kg: 5, priority: 'NORMAL' },
        { route_id: 'R-07', zone: 'Pier', box_no: 104, item: 'Weatherproof Tape', weight_kg: 4, priority: 'NORMAL' }
      ]
    },
    po_boxes: {
      desc: 'Harbor Post Office Coastal P.O. Box Directory',
      columns: ['box_no', 'holder', 'landmark', 'pickup_code'],
      rows: [
        { box_no: 104, holder: 'Harbor Dockmaster', landmark: 'West Freight Pier', pickup_code: 'PIER-04' },
        { box_no: 108, holder: 'Vendor Milo', landmark: 'Scoops & Bytes Truck', pickup_code: 'CONE-08' },
        { box_no: 112, holder: 'Bartender Kairo', landmark: 'Shark Cove Beach Bar', pickup_code: 'COVE-12' },
        { box_no: 118, holder: 'Spiker Kia', landmark: 'Swimming Beach Cove', pickup_code: 'VOLLEY-18' },
        { box_no: 144, holder: 'Lighthouse Crew', landmark: 'Harbor Point Lighthouse', pickup_code: 'BEACON-44' }
      ]
    }
  },
  stage1: {
    stageKey: 'sql_post_route_load',
    builderMode: 'template',
    label: 'STAGE 1 / 2: VAN LOAD BY ZONE (TEMPLATE)',
    goal: 'Fill in the blanks! Sum cargo weight_kg per Harbor zone using GROUP BY zone and sort heaviest first (DESC).',
    template: [
      { kind: 'fixed', text: 'SELECT zone,' },
      { kind: 'blank', id: 'agg', hint: 'aggregate' },
      { kind: 'fixed', text: 'FROM' },
      { kind: 'blank', id: 'tbl', hint: 'table' },
      { kind: 'blank', id: 'grp', hint: 'group keyword' },
      { kind: 'fixed', text: 'zone ORDER BY SUM(weight_kg)' },
      { kind: 'blank', id: 'dir', hint: 'direction' }
    ],
    chips: [
      { text: 'SUM(weight_kg)', kind: 'col' },
      { text: 'COUNT(*)', kind: 'col' },
      { text: 'mail_routes', kind: 'tbl' },
      { text: 'po_boxes', kind: 'tbl' },
      { text: 'GROUP BY', kind: 'kw' },
      { text: 'WHERE', kind: 'kw' },
      { text: 'DESC', kind: 'kw' },
      { text: 'ASC', kind: 'kw' }
    ],
    verify(res) {
      if (!res.meta.hasGroupBy) {
        return { ok: false, msg: 'Use GROUP BY zone to sum cargo weight for each coastal zone!' };
      }
      const hasSum = res.columns.some((c) => c.toUpperCase().includes('SUM'));
      if (!hasSum) {
        return { ok: false, msg: 'Pick SUM(weight_kg) so Carrier Ben sees total kilograms per zone!' };
      }
      if (res.meta.orderDir !== 'DESC' || res.rows[0]?.zone !== 'Lighthouse') {
        return { ok: false, msg: 'Sort ORDER BY SUM(weight_kg) DESC so the heaviest zone (Lighthouse, 28 kg) appears first!' };
      }
      return {
        ok: true,
        msg: 'Balanced! Lighthouse carries 28 kg of morning gear! Now JOIN mail_routes with po_boxes to dispatch the URGENT drop!'
      };
    }
  },
  stage2: {
    stageKey: 'sql_post_route_box',
    builderMode: 'freeform',
    label: 'STAGE 2 / 2: URGENT P.O. BOX DISPATCH (FREEFORM)',
    goal: 'Build a JOIN query yourself! Combine mail_routes JOIN po_boxes ON mail_routes.box_no = po_boxes.box_no WHERE priority = \'URGENT\', then tap DISPATCH EXPRESS VAN!',
    chips: [
      { text: 'SELECT', kind: 'kw' },
      { text: 'holder', kind: 'col' },
      { text: ',', kind: 'op' },
      { text: 'landmark', kind: 'col' },
      { text: 'pickup_code', kind: 'col' },
      { text: 'item', kind: 'col' },
      { text: '*', kind: 'col' },
      { text: 'FROM', kind: 'kw' },
      { text: 'mail_routes', kind: 'tbl' },
      { text: 'JOIN', kind: 'kw' },
      { text: 'po_boxes', kind: 'tbl' },
      { text: 'ON', kind: 'kw' },
      { text: 'mail_routes.box_no', kind: 'col' },
      { text: '=', kind: 'op' },
      { text: 'po_boxes.box_no', kind: 'col' },
      { text: 'WHERE', kind: 'kw' },
      { text: 'priority', kind: 'col' },
      { text: "'URGENT'", kind: 'val' }
    ],
    requireSqlCheck(history) {
      return history.some((h) => Boolean(h.meta.joinTable) && h.meta.hasWhere);
    },
    requireSqlMsg: 'Run a JOIN query combining mail_routes and po_boxes with WHERE priority = \'URGENT\' before dispatching Carrier Ben!',
    reportTitle: 'HARBOR EXPRESS DISPATCH SLIP',
    reportBtnLabel: 'DISPATCH EXPRESS VAN',
    questions: [
      {
        id: 'q_landmark',
        prompt: '1. Which Harbor landmark gets the URGENT Lighthouse Bulb Kit (Box #144)?',
        options: [
          { id: 'pier', label: 'West Freight Pier (Harbor Dockmaster)' },
          { id: 'bar', label: 'Shark Cove Beach Bar (Bartender Kairo)' },
          { id: 'lighthouse', label: 'Harbor Point Lighthouse (Lighthouse Crew)' },
          { id: 'truck', label: 'Scoops & Bytes Truck (Vendor Milo)' }
        ],
        correct: 'lighthouse',
        wrongHint: 'JOIN mail_routes and po_boxes ON mail_routes.box_no = po_boxes.box_no WHERE priority = \'URGENT\'!'
      },
      {
        id: 'q_code',
        prompt: '2. Which pickup code unlocks Box #144 for Carrier Ben?',
        options: [
          { id: 'pier04', label: 'PIER-04' },
          { id: 'cove12', label: 'COVE-12' },
          { id: 'beacon44', label: 'BEACON-44' },
          { id: 'cone08', label: 'CONE-08' }
        ],
        correct: 'beacon44',
        wrongHint: 'Inspect the pickup_code column returned for Box #144 in your joined table!'
      }
    ]
  },
  guideCard: {
    id: 'guide_harbor_sql_route',
    title: 'Harbor SQL Logistics: SUM() & Multi-Table Dispatch',
    bullets: [
      'SUM(column) + GROUP BY: Adds numeric totals per category (example: SELECT zone, SUM(weight_kg) FROM mail_routes GROUP BY zone).',
      'ORDER BY SUM(col) DESC: Places the heaviest or highest-priority group right at row #1.',
      'Freeform INNER JOIN: Connect operational manifests (mail_routes) to reference directories (po_boxes) via shared keys like box_no.',
      'Clean relational lookup keeps contact codes in one table instead of duplicating them across every shipment!'
    ]
  },
  journalEntry:
    'Helped Carrier Ben balance the Harbor Express van with GROUP BY SUM(weight_kg) and dispatched the URGENT Lighthouse Bulb Kit to P.O. Box #144 (BEACON-44)!'
};

export const SQL_QUEST_FAIR = {
  id: 'sql_quest_fair',
  flagKey: 'clearedSqlQuest3',
  starKey: 'sql_quest_fair',
  prereqFlag: 'clearedSql101',
  prereqLabel: 'Requires SQL 101',
  locationLabel: 'Metro Archives & Library',
  badge: 'LIBRARY QUEST',
  shortTitle: 'Club Fair & Safe Search',
  subtitle: 'Campus Fair | GROUP BY, COUNT, LIKE & Safe SQL',
  tables: {
    club_signups: {
      desc: 'Campus Club Fair Signups',
      columns: ['signup_id', 'student', 'club'],
      rows: [
        { signup_id: 1, student: 'Kai', club: 'Robotics Club' },
        { signup_id: 2, student: 'Sora', club: 'Photo Club' },
        { signup_id: 3, student: 'Milo', club: 'Robotics Club' },
        { signup_id: 4, student: 'Jules', club: 'Retro Arcade' },
        { signup_id: 5, student: 'Tessa', club: 'Robotics Club' },
        { signup_id: 6, student: 'Renzo', club: 'Music Club' },
        { signup_id: 7, student: 'Nora', club: 'Photo Club' },
        { signup_id: 8, student: 'Eli', club: 'Retro Arcade' },
        { signup_id: 9, student: 'Bea', club: 'Robotics Club' }
      ]
    },
    search_logs: {
      desc: 'Fair Booth Search Box Logs',
      columns: ['log_id', 'booth', 'query_text', 'rows_returned'],
      rows: [
        { log_id: 1, booth: 'Photo Club', query_text: 'camera', rows_returned: 2 },
        { log_id: 2, booth: 'Music Club', query_text: 'guitar', rows_returned: 1 },
        { log_id: 3, booth: 'Robotics Club', query_text: 'drone', rows_returned: 4 },
        { log_id: 4, booth: 'Retro Arcade', query_text: "' OR '1'='1", rows_returned: 99 },
        { log_id: 5, booth: 'Robotics Club', query_text: 'battery', rows_returned: 3 },
        { log_id: 6, booth: 'Photo Club', query_text: 'lens', rows_returned: 2 }
      ]
    }
  },
  stage1: {
    stageKey: 'sql_quest_fair_group',
    builderMode: 'freeform',
    label: 'STAGE 1 / 2: GROUP BY & COUNT(*)',
    goal: 'Count signups per club in "club_signups" using GROUP BY club (and COUNT(*)) to see which booth needs extra chairs!',
    chips: [
      { text: 'SELECT', kind: 'kw' },
      { text: 'club', kind: 'col' },
      { text: ',', kind: 'op' },
      { text: 'COUNT(*)', kind: 'col' },
      { text: 'FROM', kind: 'kw' },
      { text: 'club_signups', kind: 'tbl' },
      { text: 'GROUP BY', kind: 'kw' },
      { text: 'ORDER BY', kind: 'kw' },
      { text: 'DESC', kind: 'kw' }
    ],
    verify(res) {
      if (!res.meta.hasGroupBy) {
        return { ok: false, msg: 'Use GROUP BY club to group and tally each club\'s signups!' };
      }
      const hasCount = res.columns.some((c) => c.toUpperCase().includes('COUNT'));
      if (!hasCount) {
        return { ok: false, msg: 'Include COUNT(*) in SELECT so you see how many signups each club got!' };
      }
      if (res.rows.length !== 4) {
        return { ok: false, msg: 'Query FROM club_signups GROUP BY club to summarize all 4 clubs!' };
      }
      return {
        ok: true,
        msg: 'Nice! Robotics Club leads with 4 signups and gets extra chairs! Next: fix a quirky search box bug!'
      };
    }
  },
  stage2: {
    stageKey: 'sql_quest_fair_safe',
    builderMode: 'freeform',
    label: 'STAGE 2 / 2: LIKE SEARCH & SAFE QUERIES',
    goal: 'A fair booth search box accidentally dumped 99 rows! Filter "search_logs" using LIKE \'%OR%\' to spot the glitchy input, then tap PATCH SEARCH BOX!',
    chips: [
      { text: 'SELECT', kind: 'kw' },
      { text: '*', kind: 'col' },
      { text: 'booth', kind: 'col' },
      { text: ',', kind: 'op' },
      { text: 'query_text', kind: 'col' },
      { text: 'FROM', kind: 'kw' },
      { text: 'search_logs', kind: 'tbl' },
      { text: 'WHERE', kind: 'kw' },
      { text: 'LIKE', kind: 'kw' },
      { text: "'%OR%'", kind: 'val' },
      { text: 'rows_returned', kind: 'col' },
      { text: '>', kind: 'op' },
      { text: '10', kind: 'val' }
    ],
    requireSqlCheck(history) {
      return history.some((h) => h.meta.fromTable === 'search_logs' && h.meta.hasWhere);
    },
    requireSqlMsg: 'Query search_logs with WHERE query_text LIKE \'%OR%\' (or rows_returned > 10) first to inspect the log!',
    reportTitle: 'SAFE SEARCH BOX PATCH',
    reportBtnLabel: 'PATCH SEARCH BOX',
    questions: [
      {
        id: 'q_booth',
        prompt: '1. Which booth log had the "\' OR \'1\'=\'1" test input returning 99 rows?',
        options: [
          { id: 'photo', label: 'Photo Club' },
          { id: 'arcade', label: 'Retro Arcade' },
          { id: 'robotics', label: 'Robotics Club' },
          { id: 'music', label: 'Music Club' }
        ],
        correct: 'arcade',
        wrongHint: 'Run SELECT * FROM search_logs WHERE query_text LIKE \'%OR%\' to see which booth returned 99 rows!'
      },
      {
        id: 'q_patch',
        prompt: '2. How do we prevent user text from ever breaking a SQL query (SQL Injection)?',
        options: [
          { id: 'concat', label: 'Glue user input directly into the SQL string with +' },
          { id: 'param', label: 'Use Parameterized Queries (?) so input stays strictly data' },
          { id: 'hide', label: 'Hide the search bar label with CSS' }
        ],
        correct: 'param',
        wrongHint: 'Parameterized Queries (Prepared Statements using ?) separate SQL commands from user input so quotes can never become code!'
      }
    ]
  },
  guideCard: {
    id: 'guide_sql_master',
    title: 'SQL Helper Pro: JOIN, GROUP BY & Safe Queries',
    bullets: [
      'INNER JOIN ... ON: Connects two related tables by a shared key (example: parcels JOIN students ON parcels.student_id = students.student_id).',
      'GROUP BY & COUNT(*): Tallies how many rows belong to each category (example: SELECT club, COUNT(*) FROM club_signups GROUP BY club).',
      'LIKE & % Wildcards: Searches partial text inside a column (example: WHERE query_text LIKE \'%OR%\').',
      'Parameterized Queries (?): Never glue user input directly into SQL text! Prepared statements keep input strictly as data and stop SQL Injection.'
    ]
  },
  journalEntry:
    'Helped the Campus Club Fair count Robotics Club signups with GROUP BY + COUNT(*) and secured the booth search bar with Parameterized Queries!'
};

export const ALL_SQL_QUESTS = {
  sql_101_basics: SQL_101_DATA,
  sql_quest_store: SQL_QUEST_STORE,
  sql_quest_post: SQL_QUEST_POST,
  sql_quest_post_route: SQL_QUEST_POST_ROUTE,
  sql_quest_fair: SQL_QUEST_FAIR
};
