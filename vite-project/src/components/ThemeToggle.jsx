const ThemeToggle = ({ isDark, toggleTheme }) => {
  return (

    <div className ='theme-toggle'>
    <button onClick={toggleTheme}>
      {isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
    </button>
    </div>
  );
};
export default ThemeToggle;
