import type { Language } from "../models";

type HeaderProps = {
  showBackButton?: boolean;
  onBack?: () => void;
  language?: Language | null;
};

const FlagIcon = ({ code, name }: { code: string; name: string }) => (
  <img
    src={`/flags/${code}.svg`}
    alt={`${name} flag`}
    className="header-flag-img"
    loading="lazy"
  />
);

export const Header = ({ showBackButton, onBack, language }: HeaderProps) => {
  return (
    <header className="header">
      <div className="header-bg" aria-hidden="true" />

      <div className="header-content">
        <img src="/parrot.png" alt="PollyGlot mascot" className="header-logo" />
        <div>
          <h1 className="header-title">PollyGlot</h1>
          <p className="header-subtitle">AI-Powered Translation</p>
        </div>
      </div>

      {showBackButton && language && (
        <button className="header-start-over-btn" onClick={onBack}>
          <span className="start-over-flag">
            <FlagIcon code={language.code} name={language.name} />
          </span>
          <span>Change Language</span>
        </button>
      )}
    </header>
  );
};
