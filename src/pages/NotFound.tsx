import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import { Button } from '../components/Button';

export default function NotFound() {
  return (
    <>
      <Seo title="Page not found" description="The page you were looking for could not be found." />
      <section className="flex min-h-[80vh] items-center py-32 md:py-40">
        <div className="mx-auto max-w-3xl px-6 text-center md:px-10">
          <p className="text-[11px] uppercase tracking-ultra text-gold">
            404 — Not Found
          </p>
          <h1 className="mt-6 text-5xl leading-tight md:text-7xl">
            The page you were looking for
            <br />
            could not be found.
          </h1>
          <p className="mt-8 text-lg leading-relaxed text-stone">
            It may have been moved or no longer exists.
          </p>
          <div className="mt-10 flex justify-center gap-4">
            <Button to="/" variant="primary">
              Return Home
            </Button>
            <Link
              to="/about"
              className="inline-flex items-center px-7 py-4 text-[13px] uppercase tracking-widest underline-grow"
            >
              About the Foundation
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}