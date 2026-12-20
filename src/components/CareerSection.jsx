import { ArrowIcon } from "./Icons";
import SiteImage from "./SiteImage";
import "../styles/career.css";

// Platsbanken search for Strandbergs' open positions
const JOBS_URL =
  "https://arbetsformedlingen.se/platsbanken/annonser?q=Strandbergs%20Personlig%20assistans";

const scrollToContact = () => {
  document.getElementById("contact-end")?.scrollIntoView({ behavior: "smooth" });
};

const CareerSection = () => {
  return (
    <section className="career-section">
      <div className="career-container">
        <div className="career-sub-container career-sub-container-text">
          <p className="subtitle">Gör skillnad med oss</p>
          <h2>Redo att kliva in i en roll som förändrar liv?</h2>
          <SiteImage slot="careerTeam" aspect="4 / 3" className="career-image" />
        </div>
        <div className="career-sub-container">
          <h5>Personlig assistans börjar med dig.</h5>
          <p>
            Som personlig assistent är du en viktig del av en annan människas
            vardag. Du ger stöd utan att ta över och skapar utrymme för
            personens egna val. Vi söker dig som är lyhörd, engagerad och
            tycker om att arbeta nära människor. Hos Strandbergs bygger vi
            team där både du och personen du stöttar ska trivas.
          </p>
          <div className="career-btn-row">
            <a
              className="btn-secondary about-btn career-jobs-btn"
              href={JOBS_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Se lediga tjänster
              <ArrowIcon />
            </a>
            <button
              type="button"
              className="btn-secondary about-btn"
              onClick={scrollToContact}
            >
              Berätta om dig själv
              <ArrowIcon />
            </button>
          </div>
        </div>
      </div>

      <aside className="riktatid-card" aria-labelledby="riktatid-title">
        <SiteImage
          slot="careerRiktatid"
          aspect="16 / 10"
          className="riktatid-image"
        />
        <div className="riktatid-text">
          <p className="subtitle">Vårt system</p>
          <h5 id="riktatid-title">Vi använder RiktaTid</h5>
          <p>
            RiktaTid är systemet vi använder för schemaplanering, rapporter och
            digital signering. Som assistent får du en mobil webbapp, och
            anställningsbeviset signerar du snabbt och enkelt med BankID.
          </p>
          <ul className="riktatid-list">
            <li>Schemaplanering</li>
            <li>Mobil webbapp för assistenter</li>
            <li>Anställningsbevis med BankID</li>
          </ul>
        </div>
      </aside>
    </section>
  );
};

export default CareerSection;