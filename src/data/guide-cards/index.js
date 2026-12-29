// Central Analyst Field Guide card registry (maps saved card IDs to study content)
import {
  CYBER101_A_DATA,
  CYBER101_B_DATA,
  CYBER101_C_DATA,
  CYBER101_D_DATA
} from '../chapters/cyber101_fundamentals.js';
import { DEPT1_DATA } from '../chapters/dept1_orientation.js';
import { DEPT2_DATA } from '../chapters/dept2_cafe_linux.js';
import { DEPT3_DATA } from '../chapters/dept3_arcade_merch.js';
import { DEPT4_DATA } from '../chapters/dept4_ai_robotics.js';
import { DEPT5_DATA } from '../chapters/dept5_forensics.js';
import { DEPT6_DATA } from '../chapters/dept6_soc_command.js';
import {
  ACT3_OSI_DATA,
  ACT3_FIREWALL_DATA,
  ACT3_CRYPTO_DATA
} from '../chapters/act3_crucible.js';
import { SQL_101_DATA, SQL_QUEST_POST_ROUTE, SQL_QUEST_FAIR } from '../chapters/sqlHelperQuests.js';
import { HARBOR_LIGHTHOUSE_DATA } from '../chapters/harborSideQuests.js';
import { ALL_CYBER_SIDE_GUIDE_CARDS } from '../chapters/cyberSideQuests.js';
import { ALL_GYM_GUIDE_CARDS } from '../drills/gymTracks.js';

const ALL_GUIDE_CARDS = [
  CYBER101_A_DATA.guideCard,
  CYBER101_B_DATA.guideCard,
  CYBER101_C_DATA.guideCard,
  CYBER101_D_DATA.guideCard,
  DEPT1_DATA.guideCard,
  DEPT2_DATA.guideCard,
  DEPT3_DATA.guideCard,
  DEPT4_DATA.guideCard,
  DEPT5_DATA.guideCard,
  DEPT6_DATA.guideCard,
  ACT3_OSI_DATA.guideCard,
  ACT3_FIREWALL_DATA.guideCard,
  ACT3_CRYPTO_DATA.guideCard,
  SQL_101_DATA.guideCard,
  SQL_QUEST_POST_ROUTE.guideCard,
  SQL_QUEST_FAIR.guideCard,
  HARBOR_LIGHTHOUSE_DATA.guideCard,
  ...ALL_CYBER_SIDE_GUIDE_CARDS,
  ...ALL_GYM_GUIDE_CARDS
];

const CARDS_BY_ID = Object.fromEntries(ALL_GUIDE_CARDS.map((card) => [card.id, card]));

export function getGuideCardsByIds(ids = []) {
  return ids.map((id) => CARDS_BY_ID[id]).filter(Boolean);
}
