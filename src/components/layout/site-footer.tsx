export function SiteFooter() {
  const columns = [
    {
      title: "Produit",
      links: ["Dashboard", "Journal", "Statistiques", "Abonnements"],
    },
    {
      title: "Communaute",
      links: ["Groupes", "Defis", "Ressources", "Temoignages"],
    },
    {
      title: "Projet",
      links: ["Professionnels", "FAQ", "Confidentialite", "Contact"],
    },
    {
      title: "Compte",
      links: ["Connexion", "Inscription", "Mot de passe oublie", "Support"],
    },
  ];

  return (
    <footer className="border-t border-border bg-white/82">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-6 py-12 md:grid-cols-[1.3fr_repeat(4,1fr)] md:px-8">
        <div className="max-w-sm space-y-3">
          <p className="text-lg font-semibold text-ink-950">AddictLess</p>
          <p className="text-sm leading-6 text-ink-600">
            Plateforme moderne d&apos;aide a l&apos;arret des addictions, d&apos;abord centree
            sur le tabac.
          </p>
        </div>
        {columns.map((column) => (
          <div key={column.title}>
            <h2 className="text-sm font-semibold text-ink-950">
              {column.title}
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-ink-600">
              {column.links.map((link) => (
                <li key={link}>{link}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-2 px-6 py-5 text-sm text-ink-600 md:flex-row md:items-center md:justify-between md:px-8">
          <p>@2026 AddictLess</p>
          <p>Self-hosted ready : Next.js, Prisma, MySQL, Node.js.</p>
        </div>
      </div>
    </footer>
  );
}
