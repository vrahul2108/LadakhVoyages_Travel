export default function NotFound({ path }) {
  const name = path === '/privacy' ? 'Privacy Policy' : path === '/terms' ? 'Terms of Service' : 'Page not found';
  return <section className="pt-32 pb-20 bg-background"><div className="container mx-auto px-4 text-center">
    <p className="text-accent font-semibold text-sm uppercase tracking-wider">404 · Page unavailable</p>
    <h1 className="font-serif text-4xl md:text-5xl font-bold mt-4 mb-6">{name}</h1>
    <p className="text-muted-foreground max-w-xl mx-auto">This page is not available on the original website. You can return home or contact us for assistance.</p>
    <div className="flex justify-center flex-wrap gap-4 mt-8"><a className="bg-accent text-accent-foreground px-6 py-3 rounded-md" href="/">Return Home</a><a className="border px-6 py-3 rounded-md" href="/contact">Contact Us</a></div>
  </div></section>;
}
