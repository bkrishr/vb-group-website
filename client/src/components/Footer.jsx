export default function Footer() {
  return (
    <footer>
      <div className="wrap foot">
        <small>
          © {new Date().getFullYear()} V B TECHNOLOGIES PVT. LTD · CONSTRUCTION PMC · AI SOLUTIONS &amp; IT ·
          TRAINING &amp; PLACEMENT · SRIDHAR MEDI SYSTEMS (A V B GROUP COMPANY)
        </small>
        <ul className="foot-links">
          <li><a href="#about">Group</a></li>
          <li><a href="#construction">Construction</a></li>
          <li><a href="#it">AI &amp; IT</a></li>
          <li><a href="#training">Training</a></li>
          <li><a href="#healthcare">Healthcare</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </div>
    </footer>
  );
}
