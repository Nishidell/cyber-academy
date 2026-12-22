// Structured dialogue scripts for Prologue, Cadet Dorm, Campus Quad, Orientation Hall, and Cafe & Linux Lab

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
  const hasShellSeal = earnedSeals.includes('shell_seal');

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
    if (hasShellSeal && !flags.reportedDept2Complete) {
      return {
        setFlag: 'reportedDept2Complete',
        journalEntry:
          'Reported Shell Seal to Dean Vera! Chapter 2 complete. Ready for Dept 3: Arcade & Merch Wing.',
        pages: [
          {
            speaker: 'DEAN VERA',
            text: 'Brilliant save, Cadet! You caught a typosquatted phishing URL, inspected HTML source, and hardened 777 Linux permissions!'
          },
          {
            speaker: 'DEAN VERA',
            text: 'That makes 2 Seals down: Identity Seal and Shell Seal! Field Guide Card #2 is now saved in your Cyber Phone.'
          },
          {
            speaker: 'DEAN VERA',
            text: 'Whoever "The Phantom Packet" is, they are stress-testing our sloppiest campus configs. Next up: Dept 3 (Arcade & Merch Wing)!'
          }
        ]
      };
    }

    if (hasShellSeal) {
      return {
        pages: [
          {
            speaker: 'DEAN VERA',
            text: '2 of 6 Seals earned! Open PHONE anytime to study Field Guide Cards #1-2 or replay Orientation & Linux Lab in Drill Mode.'
          }
        ]
      };
    }

    if (hasIdentitySeal && !flags.reportedDept1Complete) {
      return {
        setFlag: 'reportedDept1Complete',
        journalEntry:
          'Reported to Dean Vera! Chapter 1 complete. Cleared to enter Dept 2: Campus Cafe & Linux Lab.',
        pages: [
          {
            speaker: 'DEAN VERA',
            text: 'Outstanding audit, Cadet! You proved the rogue admin escalation with real Windows Event Logs and earned the Identity Seal.'
          },
          {
            speaker: 'DEAN VERA',
            text: 'Your Analyst Field Guide Card #1 is now unlocked inside your Cyber Phone for offline review anytime.'
          },
          {
            speaker: 'DEAN VERA',
            text: 'Oh, and Kai just sprinted into Dept 2: Cafe & Linux Lab shouting about "free iced lattes". Better go check on him!'
          },
          {
            speaker: 'CADET',
            text: 'Free coffee plus Kai? That definitely sounds like a trap. Heading to the East Wing now!'
          }
        ]
      };
    }

    if (hasIdentitySeal) {
      return {
        pages: [
          {
            speaker: 'DEAN VERA',
            text: 'Dept 2: Campus Cafe & Linux Lab is open on the east side of the Quad. Go check what Kai found at the coffee kiosk!'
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
            text: 'Wait, you ALREADY earned the Identity Seal?! Okay fine, I am grabbing a free iced coffee at Dept 2!'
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
    if (hasShellSeal) {
      return {
        pages: [
          {
            speaker: 'MIKA',
            text: 'Whoa, Kai told me you saved him from a fake coffee site and fixed the Linux kiosk! You are moving fast.'
          },
          {
            speaker: 'CADET',
            text: 'Just following the evidence! Turns out someone left kiosk.conf set to 777.'
          },
          {
            speaker: 'MIKA',
            text: 'Classic campus IT oversight... haha. Good luck on the rest of the Trial!'
          }
        ]
      };
    }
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

  // --- DEPT 1: ORIENTATION HALL INTERACTABLES ---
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
          text: 'Launching AcademyOS Event Viewer to audit the Windows Security logs...'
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

  // --- DEPT 2: CAMPUS CAFE & LINUX LAB INTERACTABLES ---
  if (targetName === 'npc_kai_cafe') {
    if (hasShellSeal) {
      return {
        pages: [
          {
            speaker: 'KAI',
            text: 'Two Seals already?! Okay, I owe you an actual iced latte from the REAL cafe counter once my heart rate slows down.'
          },
          {
            speaker: 'KAI',
            text: 'Go show Dean Vera your Shell Seal out in the Quad!'
          }
        ]
      };
    }

    if (flags.inspectedCafePhishing) {
      return {
        pages: [
          {
            speaker: 'KAI',
            text: 'WHOA!! "cyber-acaderny" with an R-N instead of an M?! And a hidden HTML path to /opt/cafe-kiosk?!'
          },
          {
            speaker: 'KAI',
            text: 'You literally saved my Academy login! Jump onto the green Linux Lab Terminal on the right to fix it!'
          }
        ]
      };
    }

    if (!flags.talkedKaiCafe) {
      return {
        setFlag: 'talkedKaiCafe',
        pages: [
          {
            speaker: 'KAI',
            text: 'Jackpot!! Look at this Cafe Kiosk screen: FREE ICED LATTE for the first 5 cadets! Only 59 seconds left!'
          },
          {
            speaker: 'KAI',
            text: 'It just needs my Academy username and password to claim it. Typing it in right now...'
          },
          {
            speaker: 'CADET',
            text: 'WAIT, KAI! STOP TYPING! Why would a campus coffee kiosk ask for your Academy password under a countdown timer?'
          },
          {
            speaker: 'KAI',
            text: 'Huh? Look at the address bar, it says cyber-academy... wait, does it? Check the Cafe Kiosk PC for me!'
          }
        ]
      };
    }

    return {
      pages: [
        {
          speaker: 'KAI',
          text: 'Hands off the keyboard, promise! Go inspect the Cafe Kiosk PC right next to me and check the Page Source!'
        }
      ]
    };
  }

  if (targetName === 'cafe_kiosk_pc') {
    if (hasShellSeal) {
      return {
        openTerminal: 'dept2_cafe_kiosk',
        pages: [
          {
            speaker: 'SYSTEM',
            text: 'CAFE KIOSK SECURED: Redirect removed and official HTTPS portal restored. Opening browser audit archive...'
          }
        ]
      };
    }
    if (flags.inspectedCafePhishing) {
      return {
        openTerminal: 'dept2_cafe_kiosk',
        pages: [
          {
            speaker: 'CADET',
            text: 'Re-checking the fake coffee portal and HTML Page Source (/opt/cafe-kiosk/.secret_menu)...'
          }
        ]
      };
    }
    return {
      openTerminal: 'dept2_cafe_kiosk',
      pages: [
        {
          speaker: 'SYSTEM',
          text: 'CAFE KIOSK MONITOR: Suspicious free-coffee login page open in AcademyBrowser.'
        },
        {
          speaker: 'CADET',
          text: 'Let me inspect the address bar and View Page Source before anyone enters a password!'
        }
      ]
    };
  }

  if (targetName === 'linux_lab_terminal') {
    if (hasShellSeal) {
      return {
        openTerminal: 'dept2_linux_cli',
        pages: [
          {
            speaker: 'SYSTEM',
            text: 'TUXOS SHELL ONLINE: /opt/cafe-kiosk permissions hardened. Opening Linux Lab terminal in sandbox mode...'
          }
        ]
      };
    }
    return {
      openTerminal: 'dept2_linux_cli',
      pages: [
        {
          speaker: 'SYSTEM',
          text: 'CONNECTING TO TUXOS SHELL: /opt/cafe-kiosk mounted on local workstation.'
        },
        {
          speaker: 'CADET',
          text: 'Time to run ls -la, cat .secret_menu, grep, and chmod to clean up this kiosk!'
        }
      ]
    };
  }

  if (targetName === 'cafe_menu_board') {
    return {
      pages: [
        {
          speaker: 'SYSTEM',
          text: 'CAFE CHALKBOARD MENU: Espresso Byte (2 Cr), Matcha Packet Latte (3 Cr), Cold Brew Firewall (3 Cr).'
        },
        {
          speaker: 'SYSTEM',
          text: 'SECURITY NOTICE: Our real portal is https://cafe.cyber-academy.local. Staff NEVER ask for your Academy password!'
        }
      ]
    };
  }

  if (targetName === 'tux_poster') {
    return {
      pages: [
        {
          speaker: 'SYSTEM',
          text: 'TUX LINUX CHEAT SHEET: "ls -la" reveals hidden dotfiles & permissions. "cat <file>" reads text files.'
        },
        {
          speaker: 'SYSTEM',
          text: 'TUX LINUX CHEAT SHEET: "grep <word> <file>" searches lines. "chmod 644 <file>" locks down unsafe 777 configs!'
        }
      ]
    };
  }

  // Default fallback for signs, beds, bookshelves, and campus props
  return {
    pages: [{ speaker: 'SYSTEM', text: fallbackText || 'Nothing unusual here.' }]
  };
}
