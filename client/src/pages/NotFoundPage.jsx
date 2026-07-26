import { Link } from "react-router";

function NotFoundPage() {
  return (
    <main className="setup-page">
      <div className="setup-content">
        <p className="setup-eyebrow">404</p>
        <h1 className="setup-title">Sayfa Bulunamadı</h1>

        <p className="setup-description">
          Aradığın sayfa kaldırılmış veya adresi değiştirilmiş olabilir.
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

export default NotFoundPage;