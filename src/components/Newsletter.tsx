export default function Newsletter() {
  return (
    <section aria-labelledby="newsletter-heading" className="bg-paper border-t border-line">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 border border-line">
          <div className="bg-navy text-white p-8 sm:p-10 flex flex-col justify-center">
            <p className="label-caps text-xs text-sea-glass mb-3">Newsletter</p>
            <h2 id="newsletter-heading" className="font-serif text-3xl mb-3">
              Harbor Brief
            </h2>
            <p className="text-sea-glass leading-relaxed">
              Rhode Island&rsquo;s essential news, communities, food, culture and coastal
              reporting&mdash;delivered each morning.
            </p>
          </div>
          <div className="bg-salt p-8 sm:p-10 flex flex-col justify-center">
            <form className="flex flex-col sm:flex-row gap-3" aria-label="Newsletter signup">
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                required
                placeholder="you@email.com"
                className="flex-1 border border-line bg-paper px-4 py-3 text-sm text-ink placeholder:text-muted focus:outline-none focus:border-harbor"
              />
              <button
                type="submit"
                className="label-caps text-xs bg-brick text-white px-6 py-3 shrink-0"
              >
                Subscribe
              </button>
            </form>
            <p className="text-xs text-muted mt-3">
              We respect your privacy. Unsubscribe at any time. See our{" "}
              <a href="/privacy" className="underline hover:text-brick">
                Privacy Policy
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
