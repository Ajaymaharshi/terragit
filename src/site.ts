// Source repository for the product.
export const REPO_URL = 'https://github.com/Ajaymaharshi/Terrapingit';

// Not import.meta.env.BASE_URL: Vite's server build turns the relative base into '/',
// so prerendered paths would differ from the client's.
export const asset = (path: string) => `./${path}`;

export type Feature = {
  id: string;
  title: string;
  body: string[];
  image: string;
  alt: string;
  width: number;
  height: number;
};

export const features: Feature[] = [
  {
    id: 'commit',
    title: 'Commit',
    body: [
      'Tick the files to include, write the message, then pick Commit or Commit & Push from the split button. Lines added and removed show per file.',
      'Amend, Signed-off-by and author or date overrides sit where TortoiseGit puts them.',
    ],
    image: 'screenshots/commit.png',
    alt: 'Commit dialog with a checkable file list and lines added and removed per file',
    width: 860,
    height: 680,
  },
  {
    id: 'diff',
    title: 'Diff',
    body: [
      'Side by side, with changed words highlighted inside each line. F7 and Shift+F7 jump between differences. If you prefer FileMerge, VS Code, Beyond Compare, Kaleidoscope or Meld, set it once in Settings.',
    ],
    image: 'screenshots/diff.png',
    alt: 'Side-by-side diff of a Rust file with one changed line highlighted',
    width: 1180,
    height: 760,
  },
  {
    id: 'conflicts',
    title: 'Edit conflicts',
    body: [
      'When a pull, merge or rebase stops, each conflict opens with Theirs, Mine and the merged result. Take one side, both in either order, or edit by hand, then Save and Mark as Resolved.',
      'Git swaps ours and theirs during a rebase. TerrapinGit swaps them back, so Mine is always your side.',
    ],
    image: 'screenshots/conflicts.png',
    alt: 'Conflict editor showing two unresolved conflicts with theirs and mine side by side',
    width: 1180,
    height: 800,
  },
  {
    id: 'blame',
    title: 'Blame',
    body: [
      'Revision, author and date for every line, coloured by age. Click a line to see the commit that last changed it, or double-click to open that change.',
    ],
    image: 'screenshots/blame.png',
    alt: 'Blame view listing revision, author and date beside each line of a file',
    width: 1180,
    height: 780,
  },
  {
    id: 'launcher',
    title: 'Launcher',
    body: [
      'Open TerrapinGit from the Dock and every command is in one window. Pick a folder, or drop one on the Dock icon.',
    ],
    image: 'screenshots/menu.png',
    alt: 'Launcher window listing Git commands for the chosen working tree',
    width: 620,
    height: 720,
  },
];

export const installSteps = [
  {
    title: 'Install the build tools',
    note: 'Rust and the Xcode Command Line Tools. Full Xcode is not needed.',
    code: `curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
xcode-select --install`,
  },
  {
    title: 'Build and install',
    note: 'Builds the app, signs it ad-hoc, copies it to /Applications, enables the Finder extension and links the terrapingit command.',
    code: `git clone ${REPO_URL}.git
cd Terrapingit
./build-macos.sh --install`,
  },
  {
    title: 'Turn on the Finder extension if needed',
    note: 'System Settings › General › Login Items & Extensions › Extensions › TerrapinGit, then restart Finder.',
    code: 'killall Finder',
  },
];

export const terminalExample = `terrapingit commit ~/src/project
terrapingit log ~/src/project/README.md --all
terrapingit diff ~/src/project/src/main.rs --rev1 HEAD~3
terrapingit /command:pull /path:"/Users/me/src/project"`;

export const questions = [
  {
    title: 'Is there a TortoiseGit for Mac?',
    body: 'TortoiseGit itself runs only on Windows. TerrapinGit is an independent app that brings the same dialogs, overlay icons and right-click commands to Finder on macOS.',
  },
  {
    title: 'Does it work on Intel Macs?',
    body: 'Apple Silicon is the default. Building with the --universal option adds Intel support. Both need macOS 11 or later.',
  },
  {
    title: 'Does it support Subversion?',
    body: 'No. TerrapinGit works with Git repositories only. If you are moving from TortoiseSVN, most commands have a direct Git equivalent, listed in the README.',
  },
];

export type Command = {name: string; dialog: string; notes: string};

export const commands: Command[] = [
  {name: 'commit', dialog: 'Git Commit', notes: 'File list, amend, Commit & Push'},
  {name: 'log', dialog: 'Show log', notes: 'Graph, filters, reset, revert, cherry-pick'},
  {name: 'diff', dialog: 'Diff', notes: 'Side by side, word highlights'},
  {name: 'repostatus', dialog: 'Check for modifications', notes: 'Working tree status'},
  {name: 'pull · fetch · push', dialog: 'Pull / Fetch / Push', notes: 'Rebase, autostash, force with lease'},
  {name: 'sync', dialog: 'Sync', notes: 'Outgoing and incoming commits'},
  {name: 'switch · branch · tag · merge', dialog: 'Branching', notes: 'Base on HEAD, branch, tag or commit'},
  {name: 'blame', dialog: 'Blame', notes: 'Age colours, detect moved lines'},
  {name: 'repobrowser', dialog: 'Repo-browser', notes: 'Any revision, folder tree'},
  {name: 'conflicteditor', dialog: 'Edit conflicts', notes: 'Theirs, Mine, Merged'},
  {name: 'createpatch · applypatch', dialog: 'Patches', notes: '3-way merge, git am'},
  {name: 'export', dialog: 'Export', notes: 'zip, tar.gz or tar'},
  {name: 'stashsave · stashpop', dialog: 'Stash', notes: ''},
  {name: 'statistics', dialog: 'Statistics', notes: 'By author and by week'},
];

export const parts = [
  {
    title: 'Rust core',
    body: 'Every dialog and all git work, drawn with egui. Also runs as the status agent.',
  },
  {
    title: 'Swift launcher and Finder extension',
    body: 'macOS only offers Finder Sync and URL handling to Swift and Objective-C, so these two pieces are Swift.',
  },
  {
    title: 'Local status agent',
    body: 'The sandboxed extension cannot run git, so it asks the agent on 127.0.0.1:47823. Status is cached per repository for 1.5 seconds.',
  },
];
