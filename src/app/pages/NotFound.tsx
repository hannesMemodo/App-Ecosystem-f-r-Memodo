import { Link } from "react-router";
import { Button } from "../components/ui/button";
import { Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
      <h1 className="text-9xl font-bold text-gray-200">404</h1>
      <h2 className="text-3xl font-bold mt-4">Seite nicht gefunden</h2>
      <p className="text-gray-600 mt-2 mb-8">
        Die von Ihnen gesuchte Seite existiert nicht.
      </p>
      <Link to="/">
        <Button>
          <Home className="w-4 h-4 mr-2" />
          Zurück zum Dashboard
        </Button>
      </Link>
    </div>
  );
}
