interface Props {
  canInstall: boolean;
  ios: boolean;
  installed: boolean;
  onInstall: () => void;
  onIosHint: () => void;
}

export function InstallButton({ canInstall, ios, installed, onInstall, onIosHint }: Props) {
  if (installed) return null;
  if (canInstall) {
    return (
      <button className="install-btn" onClick={onInstall}>
        INSTALL APP
      </button>
    );
  }
  if (ios) {
    return (
      <button className="install-btn" onClick={onIosHint}>
        INSTALL APP
      </button>
    );
  }
  return null;
}
