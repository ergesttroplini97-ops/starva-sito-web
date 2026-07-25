// ============================================
// NOT FOUND PAGE - 404 brandizzata
// ============================================

import { Link } from 'react-router';

const NotFoundPage = () => (
  <div className="flex min-h-screen flex-col items-center justify-center bg-cream px-5 text-center">
    <p className="font-display text-8xl text-gold md:text-9xl">404</p>
    <h1 className="mt-4 font-display text-3xl text-charcoal md:text-4xl">
      Questa pagina si è fatta bella altrove
    </h1>
    <p className="mt-3 max-w-md text-warmGray">
      L&apos;indirizzo che cercavi non esiste o è stato spostato. Nessun problema: ti riportiamo noi
      sulla strada giusta.
    </p>
    <div className="mt-8 flex flex-wrap justify-center gap-4">
      <Link to="/" className="btn-secondary">
        Torna alla home
      </Link>
      <Link to="/prenota" className="btn-primary">
        Prenota ora
      </Link>
    </div>
  </div>
);

export default NotFoundPage;
