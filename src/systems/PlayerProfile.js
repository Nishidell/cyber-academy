// Player Identity & Childhood-Friend Crush Pairing Helper
// Approach 1: Male Cadet -> Mika (@mika.sato), Female Cadet -> Ren (@ren.takahashi)

export function normalizePlayerName(raw) {
  const cleaned = String(raw || '')
    .replace(/[^a-zA-Z0-9 _'-]/g, '')
    .trim()
    .slice(0, 12);
  return cleaned || 'Cadet';
}

export function normalizeGender(raw) {
  return raw === 'female' ? 'female' : 'male';
}

export function getCrushProfile(gender = 'male') {
  if (normalizeGender(gender) === 'female') {
    return {
      id: 'ren',
      name: 'Ren',
      upper: 'REN',
      handle: '@ren.takahashi',
      account: 'ren.takahashi',
      spriteKey: 'player',
      spriteUrl: 'assets/sprites/player.png',
      accent: '#38bdf8'
    };
  }
  return {
    id: 'mika',
    name: 'Mika',
    upper: 'MIKA',
    handle: '@mika.sato',
    account: 'mika.sato',
    spriteKey: 'npc_amelia',
    spriteUrl: 'assets/sprites/Amelia_16x16.png',
    accent: '#f472b6'
  };
}

export function personalizeText(text, playerName = 'Cadet', gender = 'male') {
  const name = normalizePlayerName(playerName);
  const crush = getCrushProfile(gender);
  let out = String(text || '');

  // Replace explicit placeholders first
  out = out.replace(/\{PLAYER\}/g, name);
  out = out.replace(/\{CRUSH\}/g, crush.name);

  // Swap direct address "Cadet" -> chosen player name when customized
  if (name !== 'Cadet') {
    out = out
      .replace(/, Cadet!/g, `, ${name}!`)
      .replace(/, Cadet\?/g, `, ${name}?`)
      .replace(/, Cadet\./g, `, ${name}.`)
      .replace(/include Cadet,/g, `include ${name},`)
      .replace(/Hey Cadet/g, `Hey ${name}`);
  }

  // Swap Mika -> Ren automatically for Female Cadet route
  if (crush.id === 'ren') {
    out = out
      .replace(/\bMika\b/g, 'Ren')
      .replace(/\bMIKA\b/g, 'REN')
      .replace(/\bmika\.sato\b/g, 'ren.takahashi')
      .replace(/\bmika\b/g, 'ren');
  }

  return out;
}

export function personalizeDialoguePages(pages, playerName = 'Cadet', gender = 'male') {
  if (!Array.isArray(pages)) return [];
  const name = normalizePlayerName(playerName);
  const crush = getCrushProfile(gender);

  return pages.map((page) => {
    let speaker = String(page.speaker || 'SYSTEM').toUpperCase();
    if (speaker === 'CADET') {
      speaker = name.toUpperCase();
    } else if (crush.id === 'ren') {
      if (speaker === 'MIKA') speaker = 'REN';
      else if (speaker === 'MIKA [TEXT]') speaker = 'REN [TEXT]';
    }

    return {
      ...page,
      speaker,
      text: personalizeText(page.text || '', name, gender)
    };
  });
}
