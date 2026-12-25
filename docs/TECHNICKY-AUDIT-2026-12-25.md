# Technický audit ZAKÁZKOMAT – pokračování 25. 12. 2026

## Rozsah
Kontrola aktuálních souborů ve větvi main repozitáře Tymcox/Tymcox-Zakazkomat-.

## Potvrzené nálezy z kódu
- Veřejná stránka obsahuje oba formuláře, ale submit tlačítka jsou v HTML disabled a text výslovně říká, že příjem je vypnutý.
- API endpointy `/api/lead` a `/api/partner` před validací i zápisem kontrolují `INTAKE_ENABLED === "true"`. Bez proměnné vrací HTTP 503.
- Administrátorské API `/api/admin/leads` vyžaduje `ADMIN_TOKEN`; bez platného tokenu vrací HTTP 401. Token je zadáván do stránky administrace a ukládá se jen v paměti stránky.
- API validuje JSON, délky vstupů, povinná pole, e-mail, honeypot a omezuje počet odeslání podle hashované IP adresy.
- Administrace umí načíst záznamy a měnit stavy. Změna stavu je chráněna tokenem.
- V repozitáři je 20 automatických testů. Testy používají falešnou databázi a ověřují validaci, výchozí vypnutí příjmu, ochranu administrace a chybové stavy. Samy o sobě nedokazují end-to-end funkčnost v produkční D1.
- Čištění záznamů starších 365 dní se spouští při GET administrace a při odeslání formuláře. Není doložena samostatná plánovaná úloha, která by mazání prováděla pravidelně i bez návštěvy administrace či odeslání formuláře. Veřejný dokument proto nesmí tvrdit, že automatický výmaz je plně provozně zajištěn.

## Rozpor v identifikaci správce
- Pracovní GDPR návrh tvrdí, že IČO 11771283 a pražská adresa byly ověřeny.
- Následná veřejná rejstříková kontrola tuto identitu nepotvrdila.
- Do vyjasnění se nesmí pracovní návrh publikovat jako finální právní oznámení a jeho ověřovací checkboxy se nesmějí považovat za nezávislý důkaz.

## Stav produkční konfigurace při kontrole
- Cloudflare Pages projekt: `tymcox-zakazkomat`.
- D1 binding `DB` je přítomen.
- Produkční konfigurace obsahuje tajný `ADMIN_TOKEN`, jeho hodnotu nelze zobrazit ani zapisovat do repozitáře.
- Proměnná `INTAKE_ENABLED` není v produkční konfiguraci nastavena.
- Příjem poptávek a registrací zůstává vypnutý.

## Další technické úkoly bez potřeby osobních údajů
1. Přidat pravidelný D1 cleanup přes Cloudflare Cron Trigger / scheduled Worker nebo jiný ověřený mechanismus a otestovat jej.
2. Doplnit bezpečný auditní záznam administrátorských změn (bez ukládání tokenu).
3. Otestovat skutečné produkční GET health endpointu a administraci bez použití reálných zákaznických dat; přihlášení ověřit pouze přes bezpečný tok tajného tokenu.
4. Ověřit, že frontend a API používají shodné názvy polí a že obě větve formulářů jsou po právním dokončení funkčně propojené.
5. Vyřešit právní identifikaci správce a doplnit finální informace podle čl. 13 GDPR.
6. Až poté rozhodnout o zapnutí `INTAKE_ENABLED=true` a provést kontrolovaný test.

## Důležité omezení
Tento audit vychází z aktuálního zdrojového kódu a Cloudflare konfigurace. Neprohlašuje, že přihlášení administrátora bylo úspěšně provedeno ani že ostré formuláře přijímají data.
