EMERALD PROTOCOL - RUNTIME SOURCE
=================================
The compiled runtime (emerald.asi) is not included in this package.

A GTA San Andreas ASI is a compiled Windows DLL. It must be built with
the plugin-sdk against the exact game version (1.0 US) and then loaded
by an ASI loader such as the Ultimate ASI Loader.

The runtime reads the files in this package:
  Emerald.ini        limits and runtime settings
  emerald.fxt        custom text keys (EMER01 - EMER18)
  emerald/data/*.txt construct, campaign and control manifests

If you are building the runtime yourself, keep the hard-light object
cap at 64 and use pooled peds. Those two rules are what keep the
invasion finale stable with SA Essentials and the Limit Adjuster.
