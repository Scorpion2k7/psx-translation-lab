# PSX Translation Lab — v1

Sito statico bilingue (IT/EN), senza dipendenze esterne o backend. I contenuti sono in `data/catalog.json`.

## Anteprima locale

Dalla cartella del repository: `python -m http.server 8000`, poi aprire http://localhost:8000. Non aprire direttamente index.html: il browser deve poter caricare il JSON via HTTP.

## Gestione contenuti

- `projects`: una scheda per gioco. `id` univoco, `title`, `languages` (codici IT/EN/FR/DE/ES), `status` (development/released), `serial` (null se non confermato), `summary` bilingue, `color` esadecimale.
- `cover`: percorso locale es. assets/images/gioco/cover.webp. Lasciare null finché la copertina non è disponibile.
- `screenshots`: elenco di oggetti {"src":"assets/images/gioco/shot01.webp","alt":{"it":"Descrizione","en":"Description"}}.
- `downloads`: elenco di oggetti con title bilingue, version, format, notes bilingue e url HTTPS di MEGA. Lasciare l'elenco vuoto finché non esiste un link reale; il sito mostra "Patch disponibile" solo con status released e almeno un link MEGA valido.
- `changelog` e `news`: oggetti con date (YYYY-MM-DD), title e body bilingui.
- `tools`: elenco di utility con summary bilingue e downloads; `guides`: titoli e passi in entrambe le lingue.
- Nessun archivio o immagine BIN/CUE completa nel sito: soltanto le patch differenziali tramite link esterni.

## GitHub Pages

Solo dopo approvazione del proprietario, aprire **Settings → Pages**, scegliere **Deploy from a branch**, **main** e **/ (root)**, quindi salvare. I percorsi relativi sono compatibili con il prefisso /psx-translation-lab/ e la navigazione hash funziona anche aggiornando una scheda direttamente.

Non è incluso alcun workflow di pubblicazione automatica; l'attivazione di Pages resta una decisione separata. Il catalogo iniziale indica progetti in sviluppo, senza percentuali o versioni della patch non confermate.
