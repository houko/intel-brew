export const REPO = 'houko/intel-brew'
export const REPO_URL = `https://github.com/${REPO}`
export const INSTALL_COMMAND = `/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/${REPO}/main/install.sh)"`
export const UNINSTALL_COMMAND = '/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/uninstall.sh)"'
