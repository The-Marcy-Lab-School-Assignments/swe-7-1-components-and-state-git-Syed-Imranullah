import { useState } from "react";
import SizeButtons from "./components/SizeButtons";
import ThemeToggle from "./components/ThemeToggle";
import ClickHistory from "./components/ClickHistory";
import GreetingDisplay from "./components/GreetingDisplay";
import LanguageButtons from "./components/LanguageButtons";


const greetings = {
  English: "Good Morning",
  Spanish: "Buenos Días",
  "Haitian Creole": "Bonjou",
  Portuguese: "Bom Dia",
  French: "Bonjour",
  Japanese: "おはよう",
};

const App = () => {
  const [language, setLanguage] = useState("English");
  const [fontSize, setFontSize] = useState(24);
  const [isDark, setIsDark] = useState(false);
  const [history, setHistory] = useState([]);

  const handleLanguageChange = (lang) => {
    setLanguage(lang);
    setHistory((prev) => [lang, ...prev].slice(0, 5));
  };

  const increaseSize = () => {
    setFontSize((prev) => Math.min(prev + 4, 72));
  };

  const decreaseSize = () => {
    setFontSize((prev) => Math.max(prev - 4, 12));
  };

  const toggleTheme = () => {
    setIsDark((prev) => !prev);
  };

  const clearHistory = () => {
    setHistory([]);
  };

  return (
    <main
      style={{
        backgroundColor: isDark ? "#111" : "#fff",
        color: isDark ? "#fff" : "#111",
        minHeight: "100vh",
        padding: "30px",
        fontFamily: "sans-serif",
      }}
    >
      <ThemeToggle isDark={isDark} toggleTheme={toggleTheme} />

      <SizeButtons increaseSize={increaseSize} decreaseSize={decreaseSize} />

      <GreetingDisplay greeting={greetings[language]} fontSize={fontSize} />

      <LanguageButtons
        languages={Object.keys(greetings)}
        currentLanguage={language}
        onLanguageChange={handleLanguageChange}
      />

      <ClickHistory history={history} clearHistory={clearHistory} />
    </main>
  );
};

export default App;