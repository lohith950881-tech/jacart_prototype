import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <div className="mx-auto flex max-w-[1280px] flex-col items-center justify-center px-4 py-24 text-center sm:px-6">
      <p className="font-mono text-sm font-semibold text-[#0071E3]">404</p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#1D1D1F] sm:text-4xl">
        Page not found
      </h1>
      <p className="mt-3 max-w-md text-sm text-[#6E6E73]">
        The page you requested could not be found in the JACART prototype.
      </p>
      <Link
        to="/"
        className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#0071E3] px-6 py-2.5 text-sm font-medium text-white hover:bg-[#005CBB]"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to homepage</span>
      </Link>
    </div>
  );
}
