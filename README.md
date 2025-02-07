# Notatdelingsplattform


## Kjøre prosjektet

Før du begynner må du sette opp Git hooks:

### Windows:
```batch
.scripts\install-hooks.bat
```

### Mac/Linux:
```bash
chmod +x .scripts/install-hooks.sh && .scripts/install-hooks.sh
```

Laste ned nødvendigheter:
```bash
npm i
```

Lag en .env fil i root mappen og legg til følgende:
```bash
NEXT_PUBLIC_SUPABASE_URL="https://<your_supabase_url>.supabase.co"
NEXT_PUBLIC_SUPABASE_ANON_KEY="<your_supabase_anon_key>"
NEXT_PUBLIC_SITE_URL="http://localhost:3000"
```

Disse verdiene har Peder

Kjøre prosjektet:
```bash
npm run dev
```
