import data from "../data/data.json";

export default function TopNav() {
  return <nav className="site-nav" aria-label="Primary">
    <div className="wrap bar">
      <a href="/" className="brand" aria-label={data.profile.name + " home"}>SS<span>.</span></a>
      <a href="/#work">Work</a>
      <a href="/search?mode=image">Demo</a>
      <a className="wide-link" href="/#services">Services</a>
      <a className="wide-link" href="/#about">About</a>
      <a href="/#contact">Contact ↗</a>
    </div>
  </nav>;
}
