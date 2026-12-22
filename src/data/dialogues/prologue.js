// Structured dialogue scripts for Prologue, Cadet Dorm, Campus Quad, and Orientation Hall

export const SPEAKER_COLORS = {
  CADET: '#38bdf8',
  'MIKA [TEXT]': '#f472b6',
  MIKA: '#f472b6',
  'DEAN VERA': '#facc15',
  KAI: '#4ade80',
  JOURNAL: '#c084fc',
  PHONE: '#94a3b8',
  SYSTEM: '#38bdf8'
};

export function getDialogueForTarget(targetName, flags = {}, fallbackText = '', earnedSeals = []) {
  const hasIdentitySeal = earnedSeals.includes('identity_seal');

  if (targetName === 'desk_pc') {
    if (!flags.readRejectionText) {
      return {
        setFlag: 'readRejectionText',
        journalEntry: "Status: Time to lock in. At least packets don't ghost me.",
        pages: [
          { speaker: 'PHONE', text: 'Bzzzt... 1 unread message on your dorm desk.' },
          {
            speaker: 'MIKA [TEXT]',
            text: "Hey! You're really nice, I just want to focus on myself right now. Good luck with the Badge Trial though!"
          },
          { speaker: 'CADET', text: '...' },
          {
            speaker: 'CADET',
            text: "Alright. Phone face down. Time to lock in on cybersecurity. At least packets don't ghost me."
          },
          {
            speaker: 'JOURNAL',
            text: 'Dorm Journal updated: "Status: Time to lock in." Head outside to the Campus Quad and meet Dean Vera.'
          }
        ]
      };
    }
    return {
      triggerSave: true,
      pages: [
        {
          speaker: 'SYSTEM',
          text: 'Desk PC synced: Offline progress saved with verified integrity checksum!'
        },
        {
          speaker: 'CADET',
          text: 'Phone is staying face down. Time to earn those Department Seals.'
        }
      ]
    };
  }

  if (targetName === 'npc_dean_vera') {
    if (hasIdentitySeal && !flags.reportedDept1Complete) {
      return {
        setFlag: 'reportedDept1Complete',
        journalEntry:
          'Reported to Dean Vera! Chapter 1 complete. Ready for Dept 2: Campus Cafe & Linux Lab.',
        pages: [
          {
            speaker: 'DEAN VERA',
            text: 'Outstanding audit, Cadet! You proved the rogue admin escalation with real Windows Event Logs and earned the Identity Seal.'
          },
          {
            speaker: 'DEAN VERA',
            text: 'Your Analyst Field Guide Card #1 is now unlocked inside your Cyber Deck for offline review anytime.'
          },
          {
            speaker: 'DEAN VERA',
            text: 'Take a breather by the eco-pond. Next up in Chapter 2: Campus Cafe & Linux Lab (Shell Seal)!'
          }
        ]
      };
    }
    if (hasIdentitySeal) {
      return {
        pages: [
          {
            speaker: 'DEAN VERA',
            text: 'Great work on Chapter 1, Cadet! Open DECK anytime to review your Field Guide or replay Orientation Hall in Drill Mode.'
          }
        ]
      };
    }
    if (!flags.metDeanVera) {
      return {
        setFlag: 'metDeanVera',
        pages: [
          {
            speaker: 'DEAN VERA',
            text: 'Welcome to the annual Junior Defender Trial, Cadet! Ready to earn your Blue Shield License?'
          },
          {
            speaker: 'DEAN VERA',
            text: 'Rule number one at Cyber Academy: prove what happened with real evidence, never guesses.'
          },
          {
            speaker: 'DEAN VERA',
            text: 'Head into Orientation Hall right behind me. Someone locked the welcome screen with a rogue admin account!'
          },
          {
            speaker: 'CADET',
            text: 'On it, Dean Vera! Checking Orientation Hall now.'
          }
        ]
      };
    }
    return {
      pages: [
        {
          speaker: 'DEAN VERA',
          text: 'Check the notice board and roster inside Orientation Hall, then audit the Event Viewer terminal.'
        }
      ]
    };
  }

  if (targetName === 'npc_kai') {
    if (hasIdentitySeal) {
      return {
        pages: [
          {
            speaker: 'KAI',
            text: 'Wait, you ALREADY earned the Identity Seal?! Event ID 4720 AND 4732?! Okay, fine... next wing is mine!'
          }
        ]
      };
    }
    return {
      pages: [
        {
          speaker: 'KAI',
          text: 'Haha, beat you out here! I heard Orientation Hall is already acting glitchy.'
        },
        {
          speaker: 'KAI',
          text: 'Bet I snag the Identity Seal before you do. Just wait until I figure out what Event ID 4720 means...'
        }
      ]
    };
  }

  if (targetName === 'npc_mika') {
    if (flags.readRejectionText) {
      return {
        pages: [
          {
            speaker: 'MIKA',
            text: 'Oh, hey! The eco-pond duck is super chill today, right? Good luck on the Badge Trial!'
          },
          {
            speaker: 'CADET',
            text: '(Play it cool...) Thanks, Mika. Good luck to you too.'
          }
        ]
      };
    }
    return {
      pages: [
        {
          speaker: 'MIKA',
          text: 'Oh, hey! The campus looks really nice today. Did you check your phone back in the dorm?'
        }
      ]
    };
  }

  if (targetName === 'admin_terminal') {
    if (hasIdentitySeal) {
      return {
        openTerminal: 'dept1_terminal',
        pages: [
          {
            speaker: 'SYSTEM',
            text: 'ORIENTATION KIOSK ONLINE: Welcome screen restored. Re-opening Event Viewer in Drill Mode...'
          }
        ]
      };
    }
    return {
      openTerminal: 'dept1_terminal',
      pages: [
        {
          speaker: 'SYSTEM',
          text: 'ALERT: Orientation Welcome Screen frozen! Unauthorized Administrators group change detected.'
        },
        {
          speaker: 'CADET',
          text: 'Launching Cyber Deck Event Viewer to audit the Windows Security logs...'
        }
      ]
    };
  }

  if (targetName === 'osint_board') {
    return {
      setFlag: 'inspectedOsintBoard',
      pages: [
        {
          speaker: 'SYSTEM',
          text: 'ORIENTATION NOTICE: Temporary event accounts must never remain in the Administrators group.'
        },
        {
          speaker: 'SYSTEM',
          text: 'REMINDER: Default onboarding passwords expire immediately after first sign-in.'
        },
        {
          speaker: 'CADET',
          text: 'Noted! Checking for rogue local admin accounts and weak default credentials.'
        }
      ]
    };
  }

  if (targetName === 'checkin_desk') {
    return {
      setFlag: 'inspectedRosterBook',
      pages: [
        {
          speaker: 'SYSTEM',
          text: 'CADET ROSTER LOG: Verified attendees include Cadet, Kai, and Mika...'
        },
        {
          speaker: 'CADET',
          text: 'Wait a second. Who added an account called "phantom_guest" at 08:14 AM? Let me check the Event Terminal!'
        }
      ]
    };
  }

  // Default fallback for signs, beds, bookshelves, and campus props
  return {
    pages: [{ speaker: 'SYSTEM', text: fallbackText || 'Nothing unusual here.' }]
  };
}
