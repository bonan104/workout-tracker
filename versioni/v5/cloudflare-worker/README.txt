BACKEND AI - CLOUDFLARE WORKERS

1) Crea un account Cloudflare e apri Workers & Pages > Create > Worker.
2) Crea il Worker e sostituisci il codice iniziale con index.js di questa cartella.
3) In Settings > Variables and Secrets aggiungi OPENAI_API_KEY come SECRET (mai come variabile in chiaro).
4) Facoltativo: aggiungi OPENAI_MODEL come variabile di testo; modello predefinito gpt-6.2-sol.
5) Deploy. Copia l'URL https://NOME-WORKER.TUO-SUBDOMAIN.workers.dev
6) Nell'index.html dell'app sostituisci INSERISCI_QUI_URL_WORKER_CLOUDFLARE con l'URL del Worker.
7) Carica index.html aggiornato nel repository GitHub workout-tracker (sovrascrivi il file esistente) e attendi Pages.

IMPORTANTE: la chiave API va creata su https://platform.openai.com/api-keys e inserita SOLO nel campo Secret di Cloudflare. Non inserirla mai nell'HTML, GitHub o in chat.

Per tenere sotto controllo i costi: imposta un budget/alert nella sezione Billing/Usage di OpenAI e controlla periodicamente l'utilizzo. Il piano Workers Free ha limiti di richieste gratuiti ma l'uso del modello OpenAI resta a pagamento. L'endpoint non sostituisce un sistema completo anti-abuso: prima di renderlo pubblico conviene aggiungere protezione Turnstile/rate limiting.
