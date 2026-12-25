# ZAKÁZKOMAT – stav projektu k 25. 12. 2026

Tento záznam shrnuje ověřený stav z kontroly GitHubu a projektové dokumentace. Neobsahuje žádné přístupové tokeny, hesla ani jiné tajné údaje.

## Identita projektu
- Název: ZAKÁZKOMAT (projekt „Zakázkomat“).
- GitHub: https://github.com/Tymcox/Tymcox-Zakazkomat-.
- Produkční web: https://tymcox-zakazkomat.pages.dev/
- Administrace: https://tymcox-zakazkomat.pages.dev/admin.html
- Cloudflare dashboard: https://dash.cloudflare.com/
- Architektura: Cloudflare Pages + Pages Functions + D1.

## Potvrzené technické výsledky
- Větev/commit kontrolovaný v GitHubu: `ad6c14c2e445f54392e64158367de3f1000f10c7`.
- GitHub Actions workflow „Validate ZAKÁZKOMAT“, běh č. 75, skončil `success`.
- Job `validate`: úspěšně prošla kontrola syntaxe Pages Functions, API validační testy, kontrola požadovaných souborů a databázového schématu.
- Testovací soubor obsahuje 20 testů. Předchozí souhrn kontroly uvádí 20/20 úspěšných testů.
- Projektová dokumentace uvádí připojenou databázi D1 a chráněnou administraci. V této navazující kontrole nebyl proveden nový přímý produkční zápis do D1 ani nezávislé přihlášení do administrace.

## Aktuální bezpečnostní a provozní stav
- Veřejný příjem poptávek a registrací je záměrně vypnutý.
- Proměnná `INTAKE_ENABLED` se nesmí zapnout, dokud nejsou splněny právní a provozní podmínky.
- Endpointy `/api/lead` a `/api/partner` při vypnutém příjmu vracejí HTTP 503.
- `ADMIN_TOKEN` musí zůstat tajný Cloudflare secret; nikdy jej nevkládat do repozitáře, veřejného HTML ani projektových poznámek.
- Ochrana API v testech zahrnuje validaci vstupů, souhlasu/seznámení s informacemi, honeypot, omezení četnosti požadavků a odmítnutí neoprávněných administrátorských požadavků.

## Právní dokumentace
- Veřejná stránka `/ochrana-udaju.html` výslovně popisuje předspouštěcí režim a upozorňuje, že nejde o finální informační oznámení pro budoucí formuláře.
- Před spuštěním je nutné dokončit a ověřit informace podle čl. 13 GDPR, konkrétní účely a právní základy, příjemce údajů, dobu uchování, postup výmazu, údaje správce a smluvní rámec zpracovatele.
- V repozitáři je pracovní návrh v `docs/DRAFT-INFORMACE-O-ZPRACOVANI-OSOBNICH-UDAJU.md`; je nutné jej ověřit a dopracovat, ne považovat za automaticky schválený dokument.

## Předávání zakázek a rozsah MVP
- Pravidla v `docs/PRAVIDLA-PREDANI-POPTAVEK.md` počítají v MVP s návrhem jedné vhodné firmy a kontrolou administrátorem před předáním osobních údajů.
- Nevybrané firmy nesmějí dostat kontaktní údaje zákazníka.
- Každé předání má být zaznamenáno.
- Automatické e-mailové notifikace/rozesílání, automatické ověřování firem a automatické předávání osobních údajů nejsou podle README součástí dokončeného MVP.

## Další práce v pořadí
1. Ověřit aktuální údaje správce a dokončit veřejné informace o zpracování osobních údajů.
2. Ověřit administraci bezpečným přihlášením bez sdílení tokenu v chatu.
3. Provést kontrolované produkční ověření health checku, přístupových práv a databáze bez ukládání skutečných osobních údajů.
4. Otestovat administrátorskou správu a změny stavů na bezpečných testovacích datech.
5. Teprve po splnění předchozích bodů rozhodnout o aktivaci `INTAKE_ENABLED=true` v Production a ověřit formuláře.
6. Následně doplnit notifikace a pravidla předávání zakázek jako samostatně testované funkce.

## Odkazy na důkazy
- Úspěšný workflow č. 75: https://github.com/Tymcox/Tymcox-Zakazkomat-./actions/runs/51834749837
- README a bezpečné spuštění: https://github.com/Tymcox/Tymcox-Zakazkomat-./blob/ad6c14c2e445f54392e64158367de3f1000f10c7/README.md
- Pravidla předání poptávek: https://github.com/Tymcox/Tymcox-Zakazkomat-./blob/ad6c14c2e445f54392e64158367de3f1000f10c7/docs/PRAVIDLA-PREDANI-POPTAVEK.md

**Závěr:** Technická validace v CI je úspěšná, ale ostrý příjem poptávek není potvrzen ani aktivován. Tento rozdíl musí zůstat jasně uveden ve všech dalších stavech projektu.
