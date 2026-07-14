export default function Header() {
  return (
    <header>
      <div className="wrap nav">
        <a className="logo" href="#top" aria-label="V B Group home">
          <span className="logo-mark">VB</span>
          <span className="logo-text">
            V B Group<small>V B Technologies Pvt. Ltd</small>
          </span>
        </a>
        <nav aria-label="Primary">
          <ul>
            <li><a href="#about">Group</a></li>
            <li><a href="#construction">Construction</a></li>
            <li><a href="#it">AI &amp; IT</a></li>
            <li><a href="#training">Training</a></li>
            <li><a href="#healthcare">Healthcare</a></li>
          </ul>
        </nav>
        <a className="nav-cta" href="#contact">GET IN TOUCH</a>
      </div>
    </header>
  );
}
