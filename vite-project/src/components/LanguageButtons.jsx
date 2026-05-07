const LanguageButtons = ({ languages, currentLanguage, onLanguageChange }) => {
  return (
    <div>
      {languages.map((lang) => (
        <button
          Key={lang}
          onClick={() => onLanguageChange(lang)}
          style={{
            margin: "5px",
            padding: "8px 14px",
            backgroundColor: currentLanguage === lang ? "lightblue" : "",
            fontWeight: currentLanguage === lang ? "bold" : "normal",
            border:
              currentLanguage === lang
                ? "2px solid steelblue"
                : "1px solid gray",
            cursor: "pointer",
          }}
        >
          {lang}
        </button>
      ))}
    </div>
  );
};

export default LanguageButtons;
