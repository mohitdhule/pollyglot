type LanguageIconProps = {
  code: string;
  name: string;
};

export const LanguageIcon = ({ code, name }: LanguageIconProps) => {
  return (
    <img
      src={`/flags/${code}.svg`}
      alt={`${name} flag`}
      className="language-flag-img"
      loading="lazy"
    />
  );
};
