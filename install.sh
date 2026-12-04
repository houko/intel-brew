#!/bin/bash
# Install Homebrew on x86_64 macOS: Intel Macs and Hackintoshes (Intel or AMD).
#
# The official installer (https://github.com/Homebrew/install) refuses to run on anything but Apple Silicon, while Homebrew itself still runs on x86_64 as a Tier 3 platform: https://docs.brew.sh/Support-Tiers. This script performs the same steps the official installer used to perform on x86_64: it creates the /usr/local prefix, clones Homebrew/brew into /usr/local/Homebrew at its latest release tag and links /usr/local/bin/brew. Everything after that is done by brew itself.
#
# Usage:
#   /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/houko/intel-brew/main/install.sh)"
#
# Options:
#   -n, --dry-run   Print what would be done without changing anything.
#   -h, --help      Show this help.
#
# Environment:
#   NONINTERACTIVE=1             Do not ask for confirmation (implied when stdin is not a terminal).
#   HOMEBREW_BREW_GIT_REMOTE     Use a mirror of Homebrew/brew instead of GitHub.

set -u

HOMEBREW_PREFIX="/usr/local"
HOMEBREW_REPOSITORY="${HOMEBREW_PREFIX}/Homebrew"
HOMEBREW_BREW_DEFAULT_GIT_REMOTE="https://github.com/Homebrew/brew"
HOMEBREW_BREW_GIT_REMOTE="${HOMEBREW_BREW_GIT_REMOTE:-${HOMEBREW_BREW_DEFAULT_GIT_REMOTE}}"
MACOS_OLDEST_SUPPORTED="11.0"
UNINSTALL_URL="https://raw.githubusercontent.com/Homebrew/install/HEAD/uninstall.sh"

# no analytics during installation, same as the official installer
export HOMEBREW_NO_ANALYTICS_THIS_RUN=1
export HOMEBREW_NO_ANALYTICS_MESSAGE_OUTPUT=1

if [[ -t 1 ]]
then
  tty_bold=$'\033[1m'
  tty_blue=$'\033[1;34m'
  tty_red=$'\033[1;31m'
  tty_yellow=$'\033[1;33m'
  tty_reset=$'\033[0m'
else
  tty_bold=""
  tty_blue=""
  tty_red=""
  tty_yellow=""
  tty_reset=""
fi

ohai() {
  printf "%s==>%s %s%s%s\n" "${tty_blue}" "${tty_reset}" "${tty_bold}" "$*" "${tty_reset}"
}

warn() {
  printf "%sWarning%s: %s\n" "${tty_yellow}" "${tty_reset}" "$*" >&2
}

abort() {
  printf "%sError%s: %s\n" "${tty_red}" "${tty_reset}" "$*" >&2
  exit 1
}

usage() {
  cat <<EOS
Install Homebrew on x86_64 macOS (Intel Macs and Hackintoshes) into ${HOMEBREW_PREFIX}.

Usage: install.sh [options]
  -n, --dry-run   Print what would be done without changing anything.
  -h, --help      Show this help.

Environment:
  NONINTERACTIVE=1           Do not ask for confirmation.
  HOMEBREW_BREW_GIT_REMOTE   Use a mirror of Homebrew/brew instead of GitHub.
EOS
  exit "${1:-0}"
}

DRY_RUN=""
while [[ $# -gt 0 ]]
do
  case "$1" in
    -n | --dry-run) DRY_RUN=1 ;;
    -h | --help) usage 0 ;;
    *)
      warn "Unrecognized option: '$1'"
      usage 1
      ;;
  esac
  shift
done

if [[ ! -t 0 || -n "${CI-}" ]]
then
  NONINTERACTIVE=1
fi

# Print a command, then run it unless this is a dry run.
execute() {
  printf "  %s\n" "$*"
  [[ -n "${DRY_RUN}" ]] && return 0
  "$@" || abort "Failed during: $*"
}

execute_sudo() {
  execute /usr/bin/sudo "$@"
}

retry() {
  local tries="$1" n="$1"
  shift
  [[ -n "${DRY_RUN}" ]] && {
    printf "  %s\n" "$*"
    return 0
  }
  until "$@"
  do
    n=$((n - 1))
    [[ "${n}" -le 0 ]] && abort "Failed ${tries} times doing: $*"
    warn "Retrying in 2 seconds: $*"
    sleep 2
  done
}

version_lt() {
  # Compare major.minor versions.
  local a_major="${1%%.*}" b_major="${2%%.*}"
  local a_minor="${1#*.}" b_minor="${2#*.}"
  a_minor="${a_minor%%.*}"
  b_minor="${b_minor%%.*}"
  [[ "${1}" == "${a_major}" ]] && a_minor=0
  [[ "${2}" == "${b_major}" ]] && b_minor=0
  [[ "${a_major}" -lt "${b_major}" || ("${a_major}" -eq "${b_major}" && "${a_minor}" -lt "${b_minor}") ]]
}

# ---- Preflight checks ----

[[ "$(/usr/bin/uname -s)" == "Darwin" ]] || abort "This script is for macOS. On Linux use the official installer: https://brew.sh"

if [[ "$(/usr/bin/uname -m)" != "x86_64" || "$(/usr/sbin/sysctl -n sysctl.proc_translated 2>/dev/null)" == "1" ]]
then
  abort "This Mac has an Apple Silicon processor (or this shell runs under Rosetta). Use the official installer instead: https://brew.sh"
fi

[[ "${EUID:-$(id -u)}" -ne 0 ]] || abort "Don't run this as root! Run it as your normal user; it asks for sudo when needed."

macos_version="$(/usr/bin/sw_vers -productVersion)"
if version_lt "${macos_version}" "${MACOS_OLDEST_SUPPORTED}"
then
  abort "macOS ${macos_version} is too old. Homebrew needs macOS ${MACOS_OLDEST_SUPPORTED} or newer."
fi

if [[ -x "${HOMEBREW_PREFIX}/bin/brew" ]]
then
  ohai "Homebrew is already installed at ${HOMEBREW_PREFIX}/bin/brew; nothing to do."
  echo "To reinstall, uninstall it first:"
  echo "  /bin/bash -c \"\$(curl -fsSL ${UNINSTALL_URL})\""
  exit 0
fi

if [[ -e "${HOMEBREW_REPOSITORY}" && -n "$(/bin/ls -A "${HOMEBREW_REPOSITORY}" 2>/dev/null)" ]]
then
  abort "${HOMEBREW_REPOSITORY} exists and is not empty, but ${HOMEBREW_PREFIX}/bin/brew is missing. Remove ${HOMEBREW_REPOSITORY} (or run the official uninstall script) and try again."
fi

if ! /usr/bin/xcode-select -p >/dev/null 2>&1 || ! /usr/bin/git --version >/dev/null 2>&1
then
  if [[ -z "${DRY_RUN}" ]]
  then
    /usr/bin/xcode-select --install >/dev/null 2>&1 || true
  fi
  abort "The Xcode Command Line Tools are required. Finish their installation in the dialog that opened (or run 'xcode-select --install'), then run this script again."
fi
GIT="/usr/bin/git"

GROUP="admin"
if [[ " $(id -Gn) " != *" admin "* ]]
then
  GROUP="$(id -gn)"
fi

# ---- Plan ----

# Same layout the official installer created on x86_64, see Library/Homebrew/keg.rb in Homebrew/brew.
directories=(
  bin etc include lib libexec sbin share opt var
  Frameworks Cellar Caskroom Homebrew
  etc/bash_completion.d lib/pkgconfig
  share/aclocal share/doc share/info share/locale share/man
  share/man/man1 share/man/man2 share/man/man3 share/man/man4
  share/man/man5 share/man/man6 share/man/man7 share/man/man8
  share/zsh share/zsh/site-functions
  var/log var/homebrew var/homebrew/linked
)
# zsh refuses to load completions from group-writable directories.
zsh_dirs=("${HOMEBREW_PREFIX}/share/zsh" "${HOMEBREW_PREFIX}/share/zsh/site-functions")

mkdirs=()
fixdirs=()
for dir in "${directories[@]}"
do
  path="${HOMEBREW_PREFIX}/${dir}"
  if [[ ! -d "${path}" ]]
  then
    mkdirs+=("${path}")
  elif [[ ! -w "${path}" || "$(/usr/bin/stat -f %Su "${path}")" != "${USER}" ]]
  then
    fixdirs+=("${path}")
  fi
done

ohai "This script will install Homebrew to ${HOMEBREW_PREFIX} (x86_64, macOS ${macos_version}):"
echo "  ${HOMEBREW_PREFIX}/bin/brew"
echo "  ${HOMEBREW_REPOSITORY}"
if [[ "${#mkdirs[@]}" -gt 0 ]]
then
  ohai "The following new directories will be created and owned by ${USER}:${GROUP}:"
  printf "  %s\n" "${mkdirs[@]}"
fi
if [[ "${#fixdirs[@]}" -gt 0 ]]
then
  ohai "The following existing directories will be owned by ${USER}:${GROUP} and made writable:"
  printf "  %s\n" "${fixdirs[@]}"
fi
if [[ "${HOMEBREW_BREW_GIT_REMOTE}" != "${HOMEBREW_BREW_DEFAULT_GIT_REMOTE}" ]]
then
  ohai "Homebrew/brew will be cloned from ${HOMEBREW_BREW_GIT_REMOTE}"
fi

if [[ -z "${NONINTERACTIVE-}" && -z "${DRY_RUN}" ]]
then
  echo
  printf "Press %sRETURN%s to continue or any other key to abort: " "${tty_bold}" "${tty_reset}"
  IFS= read -r -s -n 1 key
  echo
  [[ -z "${key}" ]] || exit 1
fi

if [[ -z "${DRY_RUN}" ]]
then
  /usr/bin/sudo -v || abort "Homebrew needs sudo access to create directories in ${HOMEBREW_PREFIX}."
fi

# ---- Install ----

if [[ "${#mkdirs[@]}" -gt 0 ]]
then
  ohai "Creating directories"
  execute_sudo /bin/mkdir -p "${mkdirs[@]}"
fi

ohai "Setting ownership and permissions"
owned=("${mkdirs[@]+"${mkdirs[@]}"}" "${fixdirs[@]+"${fixdirs[@]}"}")
if [[ "${#owned[@]}" -gt 0 ]]
then
  execute_sudo /usr/sbin/chown "${USER}:${GROUP}" "${owned[@]}"
  execute_sudo /bin/chmod u+rwx,g+rwx "${owned[@]}"
fi
execute /bin/chmod go-w "${zsh_dirs[@]}"
execute /bin/mkdir -p "${HOME}/Library/Caches/Homebrew"

ohai "Downloading Homebrew/brew"
cd "${HOMEBREW_REPOSITORY}" 2>/dev/null || [[ -n "${DRY_RUN}" ]] || abort "Cannot enter ${HOMEBREW_REPOSITORY}."
execute "${GIT}" -c init.defaultBranch=main init --quiet
execute "${GIT}" config remote.origin.url "${HOMEBREW_BREW_GIT_REMOTE}"
execute "${GIT}" config remote.origin.fetch "+refs/heads/*:refs/remotes/origin/*"
execute "${GIT}" config --bool fetch.prune true
execute "${GIT}" config --bool core.autocrlf false
execute "${GIT}" config --bool core.symlinks true
retry 5 "${GIT}" fetch --quiet --force origin
retry 5 "${GIT}" fetch --quiet --force --tags origin
execute "${GIT}" remote set-head origin --auto

if [[ -n "${DRY_RUN}" ]]
then
  latest_tag="<latest release tag>"
else
  latest_tag="$("${GIT}" -c column.ui=never tag --list --sort=-version:refname | head -n 1)"
  [[ -n "${latest_tag}" ]] || abort "Failed to find the latest Homebrew/brew release tag."
fi
execute "${GIT}" checkout --quiet --force -B stable "${latest_tag}"
execute /bin/ln -sf ../Homebrew/bin/brew "${HOMEBREW_PREFIX}/bin/brew"

ohai "Running brew update"
execute "${HOMEBREW_PREFIX}/bin/brew" update --force --quiet

if [[ -n "${DRY_RUN}" ]]
then
  ohai "Dry run finished; nothing was changed."
  exit 0
fi

ohai "Installation successful!"
cat <<EOS

Homebrew treats x86_64 macOS as a Tier 3 platform (https://docs.brew.sh/Support-Tiers):
- Formulae are built from source because no bottles are published for x86_64; large ones can take a long time.
- Casks (prebuilt apps) install as usual if the app ships an Intel or universal build.
- Report x86_64-only problems to https://github.com/orgs/Homebrew/discussions, not to Homebrew's issue trackers.

Homebrew collects anonymous analytics; to opt out run: brew analytics off
To uninstall: /bin/bash -c "\$(curl -fsSL ${UNINSTALL_URL})"
EOS

case ":${PATH}:" in
  *":${HOMEBREW_PREFIX}/bin:"*) ;;
  *) warn "${HOMEBREW_PREFIX}/bin is not in your PATH. Add it in your shell profile: eval \"\$(${HOMEBREW_PREFIX}/bin/brew shellenv)\"" ;;
esac
