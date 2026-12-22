export async function GET(request) {
    const q = new URL(request.url).searchParams.get("q");

    if (!q || q.length < 2) {
        return Response.json({ erreur: "saisie trop courte" }, { status: 400 });
    }

    try {
        const reponse = await fetch(
            `https://recherche-entreprises.api.gouv.fr/search?q=${encodeURIComponent(q)}&per_page=5`
        );
        if (!reponse.ok) {
            throw new Error(`erreur ${reponse.status}`);
        }
        const donnees = await reponse.json();

        // on ne garde que le nom+siren
        const entreprises = donnees.results.map((e) => ({
            nom_complet: e.nom_complet,
            siren:e.siren
        }));
        return Response.json(entreprises);
    } catch (erreur) {
        return Response.json({ erreur: "service indisponible" }, { status: 502 });
    }
}