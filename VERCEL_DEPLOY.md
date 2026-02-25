# Vercel: kako uvek deployovati najnoviji master

Ako u build logu piše **Commit: bf46072**, Vercel ne vuče najnoviji kod sa GitHub-a.

## Rešenje: poveži projekat na Git ponovo

1. **Vercel Dashboard** → tvoj projekat (simmetrico-sport).
2. **Settings** → **Git**.
3. Proveri **Production Branch**: mora biti `master`.
4. Ako piše da je repo povezan:
   - Klikni **Disconnect** (odvoji repo).
   - Zatim **Connect Git Repository** → izaberi **GitHub** → **shox162/simmetrico-sport** → branch **master**.
5. Sačuvaj. Zatim **Deployments** → **Create Deployment** → Branch **master** → Deploy.

## Ili: novi projekat (najsigurnije)

1. **Add New** → **Project**.
2. **Import** repozitorijum **shox162/simmetrico-sport** (iz GitHub-a).
3. Branch: **master**. Klikni **Deploy**.
4. Novi projekat će uvek vući trenutni master (50f3dde ili noviji).

## Provera

Nakon uspešnog deploya, u build logu na vrhu treba da piše npr.:
`Cloning ... Commit: 50f3dde` (ili noviji hash), a **ne** bf46072.
