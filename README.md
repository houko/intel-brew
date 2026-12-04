# x86-brew

Install [Homebrew](https://brew.sh) on x86_64 macOS: Intel Macs and Hackintoshes (Intel or AMD). Website: https://blog.xiaomo.info/intel-brew/

Since September 2026 the official installer stops with `Homebrew on macOS is only supported on Apple Silicon processors!`. Homebrew itself still runs on x86_64: it is a [Tier 3](https://docs.brew.sh/Support-Tiers) platform, which means no official support and no prebuilt bottles, but `brew` works and builds formulae from source. Only the installer refuses.

This script does what the official installer used to do on x86_64, and nothing else:

1. Creates the `/usr/local` prefix directories and makes them owned by you.
2. Clones [Homebrew/brew](https://github.com/Homebrew/brew) into `/usr/local/Homebrew` at its latest release tag.
3. Links `/usr/local/bin/brew` and runs `brew update`.

Homebrew is not modified. From then on `brew update`, `brew upgrade` and everything else come from upstream.

This is an unofficial project, not affiliated with Homebrew.

## Install

```bash
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/houko/intel-brew/main/install.sh)"
```

The script lists every directory it will create or change and waits for confirmation. To see the exact commands without changing anything, download it and run `bash install.sh --dry-run`.

| Option / variable | Effect |
| --- | --- |
| `--dry-run` | Print the commands without running them |
| `NONINTERACTIVE=1` | Skip the confirmation prompt |
| `HOMEBREW_BREW_GIT_REMOTE=<url>` | Clone Homebrew/brew from a mirror |

Requirements: macOS 11 or newer on an x86_64 machine (an Intel Mac or a Hackintosh), the Xcode Command Line Tools (the script opens their installer if they are missing), and an administrator account.

## What to expect on x86_64

- **Formulae build from source.** Small ones take minutes; large ones such as `llvm` or `gcc` can take hours.
- **Casks install normally** when the app ships an Intel or universal build.
- **Problems specific to x86_64** go to [Homebrew Discussions](https://github.com/orgs/Homebrew/discussions), not to Homebrew's issue trackers. Problems with this script go to this repository's issues.
- Homebrew plans to stop running on x86_64 entirely around September 2027. After that, this script can no longer help; [MacPorts](https://www.macports.org) still supports x86_64.

## Uninstall

The official uninstaller works on x86_64:

```bash
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/uninstall.sh)"
```

## Development

| Path | What |
| --- | --- |
| `install.sh` | The installer. Stays at the repository root so the install URL never changes. |
| `apps/web` | The website: TanStack Start (prerendered to static HTML), Router and Table, styled with Tailwind CSS. Deployed to GitHub Pages on every push to `main`. |

```bash
pnpm install
pnpm dev          # website on http://localhost:3000/intel-brew/
pnpm build        # static site in apps/web/dist/client
pnpm lint:sh      # shellcheck install.sh
```

## License

[BSD 2-Clause](LICENSE)
