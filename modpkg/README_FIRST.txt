============================================================
 EMERALD PROTOCOL v2.5.0  -  GREEN LANTERN: SAN ANDREAS
 Paste-ready file package
============================================================

WHAT'S NEW IN v2.5.0
--------------------
  - Holder suit system: 6 suits, custom colours, emblems, perks
  - Dwellable bases: 6 safehouses across San Andreas
  - Miraculous protocol: Cat Noir's ring + Ladybug's earrings,
    all 10 powers, both kwami, transformation
  - Emerald.ini exposes SuitSystem / BaseSystem / MiraculousSystem

WHAT THIS PACKAGE IS
--------------------
A drop-in file set for GTA San Andreas 1.0 US with SA Essentials 2.0+
and III.VC.SA Limit Adjuster 2.1+.

It contains:
  Emerald.ini .............. pre-tuned Limit Adjuster profile
  emerald.fxt .............. 36 custom in-game text keys
  install_emerald.bat ...... copies the files into your game folder
  uninstall_emerald.bat .... removes them and restores your backup
  emerald/data/ ............ suit, base, construct, campaign, control
                             and Miraculous manifests
  BUILD_NOTES.txt .......... what is and is not included

WHAT IT DOES NOT CONTAIN
------------------------
The compiled runtime (emerald.asi) is NOT included in this package.
A working ASI has to be compiled from C++ against the plugin-sdk for
your exact game version. This package is the configuration, text and
installer layer that the runtime reads. See BUILD_NOTES.txt.

INSTALL (2 MINUTES)
-------------------
1. Back up your game folder.
2. Make sure you have:
     - GTA San Andreas 1.0 US (compact) - not Steam / Definitive
     - SA Essentials 2.0 or newer
     - III.VC.SA Limit Adjuster 2.1 or newer
3. Double-click install_emerald.bat.
4. Drag your GTA San Andreas folder onto the window and press Enter.
5. Merge Emerald.ini into your Limit Adjuster .ini if your loader does
   not read Emerald.ini directly.
6. Launch the game and watch for "EMERALD PROTOCOL ONLINE".

NEW SYSTEMS
-----------
SUITS     Press the suit wheel (default: J) to swap frames. Each suit
          changes defence, flight, charge and stealth. Recolour the
          weave and pick an emblem in the Emerald menu.
BASES     Buy safehouses with in-game cash. Your residence sets the
          default recharge rate. Ring bearers can be stationed at a
          base and appear there on fast travel.
MIRACULOUS  Press K to transform. Cataclysm, Lucky Charm, Miraculous
          Ladybug, Akuma Purification and the rest run on cooldowns,
          not willpower. Plagg and Tikki comment on everything.

CRASH PREVENTION
----------------
- Keep StreamingMemory at 512 MB on 32-bit builds.
- Do not stack another total conversion.
- Disable ENB / ReShade while installing.
- If the game closes without an error, check:
    Documents/EmeraldProtocol/crash.log

CONTROLS
--------
  Q  Construct wheel        F  Equip / cycle construct
  G  Give or revoke a ring  H  Colossus Frame
  R  Recharge at battery    TAB  Ring bearer commands
  M  Campaign map           V  Summon Oan Interceptor
  J  Suit wheel             K  Transform (Miraculous)
  B  Base menu              N  Toggle power source

SUPPORT
-------
This is a fan-made concept project. Not affiliated with Rockstar Games,
Take-Two Interactive, DC Comics or Warner Bros. Miraculous is a
property of its respective rights holders.
