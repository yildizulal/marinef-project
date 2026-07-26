import { Link } from "react-router";

function MedicalSystemsPage() {
  return (
    <main className="setup-page">
      <div className="setup-content">
        <p className="setup-eyebrow">MARINEF</p>
        <h1 className="setup-title">Medical Systems</h1>

        <p className="setup-description">
          Hiperbarik, wellness, kriyoterapi ve hipobarik sistemlerin detay
          sayfası burada hazırlanacak.
        </p>

        <div className="setup-links">
          <Link className="setup-link" to="/">
            Ana Sayfaya Dön
          </Link>
        </div>
      </div>
    </main>
  );
}

export default MedicalSystemsPage;