import type { Language } from "../models";
import { languages } from "../data";
import { LanguageIcon } from "./LanguageIcon";

type LanguageSelectionProps = {
  onSelectLanguage: (language: Language) => void;
};

export const LanguageSelection = ({
  onSelectLanguage,
}: LanguageSelectionProps) => {
  return (
    <div className="language-selection">
      <div className="welcome-text">
        <h2>Choose Your Language Tutor</h2>
        <p>Select a language and I'll help you translate from English</p>
      </div>

      <div className="language-grid">
        {languages.map((language) => (
          <button
            key={language.id}
            className="language-card"
            onClick={() => onSelectLanguage(language)}
            aria-label={`Select ${language.name} tutor`}
          >
            <LanguageIcon code={language.code} name={language.name} />
            <span className="language-name">{language.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
};
