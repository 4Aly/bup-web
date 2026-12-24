import { Link } from "react-router-dom";
import legal from "./content/legal.json";
import settings from "./content/settings.json";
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
            <p className="foot__line">Builders Utility Program. Renders, block swapping and blueprints for commercial Minecraft builders.</p>
            <a className="foot__mail" href={settings.app.path}>Open the app</a>
          </div>
          <nav className="foot__cols" aria-label="Footer links">
            <div>
              <p className="foot__h">Product</p>
              <ul>
                <li><Link to="/#features">Features</Link></li>
                <li><a href={settings.app.path}>Open the app</a></li>
                <li><Link to="/#pricing">Pricing</Link></li>
              </ul>
            </div>
            <div>
              <p className="foot__h">Help</p>
              <ul>
                <li><Link to="/wiki">Wiki</Link></li>
                <li><Link to="/wiki/first-render">Your first render</Link></li>
                <li><Link to="/wiki/troubleshooting">Fix a problem</Link></li>
                <li><a href={settings.contact[0].href} target="_blank" rel="noreferrer">Discord</a></li>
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
