function Header() {
  return (
    <header className="header">
      <div className="search-box">
        <span className="search-icon">⌕</span>
        <input type="text" placeholder="Search for TV series" />
      </div>
    </header>
  );
}

export default Header;