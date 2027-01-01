# PSX Translation Lab — v1

Sito statico bilingue (IT/EN), senza dipendenze esterne o backend. I contenuti sono in `data/catalog.json`.

## Anteprima locale

Dalla cartella del repository: `python -m http.server 8000`, poi aprire http://localhost:8000. Non aprire direttamente index.html: il browser deve poter caricare il JSON via HTTP.

## Gestione contenuti

- `projects`: una scheda per gioco. `id` univoco, `title`, `languages` (codici IT/EN/FR/DE/ES), `status` (development/released), `serial` (null se non confermato), `summary` bilingue, `color` esadecimale.
- `publicationOrder`: numero intero progressivo assegnato alla prima pubblicazione di ogni scheda (prossimo numero = massimo esistente + 1). La Home mostra le schede più recenti per prime; Progetti ordina per titolo A–Z. Gli aggiornamenti a schede già pubblicate non modificano questo numero.
- `cover`: percorso locale es. assets/images/gioco/cover.webp. Lasciare null finché la copertina non è disponibile.
- `screenshots`: elenco di oggetti {"src":"assets/images/gioco/shot01.webp","alt":{"it":"Descrizione","en":"Description"}}.
- `downloads`: elenco di oggetti con title bilingue, version, format, notes bilingue e url HTTPS di MEGA. Lasciare l'elenco vuoto finché non esiste un link reale; il sito mostra "Patch disponibile" solo con status released e almeno un link MEGA valido.
- `changelog` e `news`: oggetti con date (YYYY-MM-DD), title e body bilingui.
- `tools`: elenco di utility con summary bilingue e downloads. Le istruzioni di applicazione saranno incluse negli archivi delle rispettive patch.
- Nessun archivio o immagine BIN/CUE completa nel sito: soltanto le patch differenziali tramite link esterni.

## GitHub Pages

Solo dopo approvazione del proprietario, aprire **Settings → Pages**, scegliere **Deploy from a branch**, **main** e **/ (root)**, quindi salvare. I percorsi relativi sono compatibili con il prefisso /psx-translation-lab/ e la navigazione hash funziona anche aggiornando una scheda direttamente.

Non è incluso alcun workflow di pubblicazione automatica; l'attivazione di Pages resta una decisione separata. Il catalogo iniziale indica progetti in sviluppo, senza percentuali o versioni della patch non confermate.

## Modalità sito in preparazione

Il valore `site.comingSoon` in `data/catalog.json` è impostato a `true`: la homepage pubblica non mostra i link alle sezioni. Le pagine restano accessibili tramite indirizzi diretti come `#/catalog`, `#/news`, `#/tools` e `#/project/devilman`. Su queste pagine il menu è disponibile per facilitare i test. Non è un sistema di autenticazione: repository, sorgenti e pagine sono pubblici. Il meta tag robots `noindex, nofollow` in `index.html` chiede ai motori di ricerca di non indicizzare il sito durante la preparazione, ma non ne limita l'accesso. Per il lancio pubblico impostare `site.comingSoon` a `false` e rimuovere il meta tag robots.

Per evitare versioni miste in cache, aggiornare il parametro `v` di CSS, JS e catalogo quando i file cambiano. In caso di cache della homepage, visitare `?v=20261230-01` o ricaricare forzatamente con Ctrl+F5.

## Anteprima di sviluppo

Il tema Modern Dark V1 è quello scelto per il sito. Il branch `backup-modern-v1` conserva la revisione originale. `preview-modern.html` permette di navigare tutte le sezioni mentre la homepage pubblica rimane in preparazione. L'anteprima non è collegata dalla homepage, ma è accessibile a chi ne conosce l'URL; non è protetta da autenticazione.
