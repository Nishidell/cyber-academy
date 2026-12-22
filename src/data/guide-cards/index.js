// Central Analyst Field Guide card registry (maps saved card IDs to study content)
import { DEPT1_DATA } from '../chapters/dept1_orientation.js';

const ALL_GUIDE_CARDS = [DEPT1_DATA.guideCard];

const CARDS_BY_ID = Object.fromEntries(ALL_GUIDE_CARDS.map((card) => [card.id, card]));

export function getGuideCardsByIds(ids = []) {
  return ids.map((id) => CARDS_BY_ID[id]).filter(Boolean);
}
