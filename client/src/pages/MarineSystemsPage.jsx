import { Link } from "react-router";

function MarineSystemsPage() {
  return (
    <main className="setup-page">
      <div className="setup-content">
        <p className="setup-eyebrow">MARINEF</p>
        <h1 className="setup-title">Marine Systems</h1>

        <p className="setup-description">
          Pasarellalar, marine vinçleri, tender sistemleri ve yat
          ekipmanlarının detay sayfası burada hazırlanacak.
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

export default MarineSystemsPage;