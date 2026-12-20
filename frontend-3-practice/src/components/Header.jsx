export default function Header() {
  return (
    <header className="header">
      <div className="header__inner">
        <a href="#" className="header__logo">Острый угол</a>
        <nav className="header__nav">
          <a href="#" className="header__link">Услуги</a>
          <a href="#" className="header__link">Мастера</a>
          <a href="#" className="header__link">Отзывы</a>
        </nav>
        <a href="#" className="header__book-btn">Записаться</a>
      </div>
    </header>
  );
}
