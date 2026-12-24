import { Link } from "react-router-dom";
import legal from "./content/legal.json";
import FooterCrest from "./FooterCrest";
import SheduxCredit from "./SheduxCredit";

export default function Footer() {
  return (
    <footer className="foot">
      <FooterCrest />
      <div className="wrap">
        <div className="foot__top">
          <div className="foot__brand">
            <span className="brand"><img src="/logo.svg" alt="" width={24} height={24} />BUP</span>
            <p className="foot__line">Builders Utility Program. A Windows app that turns your Minecraft builds into cinematic renders, with a growing toolbox made for builders.</p>
            <Link className="foot__mail" to="/#download">Download for Windows</Link>
          </div>
          <nav className="foot__cols" aria-label="Footer links">
            <div>
              <p className="foot__h">Product</p>
              <ul>
                <li><Link to="/#features">Features</Link></li>
                <li><Link to="/#download">Download</Link></li>
                <li><Link to="/#pricing">Pricing</Link></li>
              </ul>
            </div>
            <div>
              <p className="foot__h">Legal</p>
              <ul>
                {legal.map((p) => <li key={p.slug}><Link to={"/legal/" + p.slug}>{p.label}</Link></li>)}
              </ul>
            </div>
          </nav>
        </div>
        <div className="foot__base">
          <p className="foot__legal">&copy; {new Date().getFullYear()} BUP. Not an official Minecraft product.</p>
          <SheduxCredit />
        </div>
      </div>
    </footer>
  );
}
