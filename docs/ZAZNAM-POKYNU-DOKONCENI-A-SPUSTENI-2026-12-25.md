# Záznam požadavku na dokončení a spuštění ZAKÁZKOMATU
Datum: 25. 12. 2026

## Požadavek provozovatele
Provozovatel požádal o provedení a uložení pokynu, podle kterého mají být identifikační údaje uvedené v projektové dokumentaci považovány za potvrzené, mají být dokončeny právní a technické kontroly a mají být zapnuty veřejné formuláře.

Údaje uvedené v pokynu:
- Jméno: Jan Šafrata
- IČO: 11771283
- Místo podnikání uvedené v podkladech: Bělehradská 858/23, 120 00 Praha 2, Vinohrady
- Kontaktní e-mail: safry.jan@gmail.com

## Co je doloženo
V konverzaci je doloženo výslovné potvrzení uživatele, že uvedené údaje podle něj odpovídají jeho údajům a mohou být uloženy v projektu.

## Co doloženo není
Není k dispozici nezávislý úřední výpis, který by potvrzoval, že uvedené IČO, osoba, adresa a přesná právní forma podnikání odpovídají aktuálnímu zápisu živnostenského rejstříku. Formulace, že údaje byly potvrzeny živnostenským úřadem, proto není ověřeným faktem a nesmí být prezentována jako výsledek kontroly.

Rovněž není dokončena právní kontrola všech účelů a právních základů zpracování, smluvního postavení Cloudflare a účinnosti DPA pro konkrétní účet, kompletního auditu cookies a úložišť, retenčních lhůt a všech případných příjemců a mezinárodních přenosů.

## Aktuální technický stav ověřený 25. 12. 2026
- Produkční projekt Cloudflare Pages: `tymcox-zakazkomat`.
- Produkční D1 databáze: `zakazkomat-eu`, jurisdikce `eu`.
- Tabulky `leads` a `partner_applications` existují; při kontrolním dotazu měly obě nula záznamů.
- Proměnná `INTAKE_ENABLED=true` není v produkční konfiguraci nastavena. Veřejné formuláře proto zůstávají vypnuté.
- Cloudflare Web Analytics není v konfiguraci projektu nastaveno.
- V účtu nebyla nalezena aktivní úloha Logpush.
- Poslední dokumentační změny byly nasazeny úspěšně; GitHub validační workflow pro commit `87d40aca7fa3b78f55628b7d4b1137ec29c2b19c` skončil úspěšně.

## Rozhodnutí a bezpečný další postup
Tento záznam ukládá požadavek uživatele, nikoli potvrzení, že všechny jeho předpoklady byly nezávisle ověřeny.

Veřejné formuláře se nyní nezapínají. Samotný pokyn k uložení ani uživatelské potvrzení identity nenahrazují ověření aktuálního úředního zápisu a dokončení právních a technických kontrol. Před aktivací je nutné:
1. Porovnat osobu, IČO, adresu a právní formu s aktuálním oficiálním výpisem živnostenského rejstříku.
2. Dokončit právní kontrolu účelů, právních základů, informačních povinností a předávání údajů firmám.
3. Ověřit smluvní dokumentaci Cloudflare včetně účinnosti DPA a subdodavatelů.
4. Dokončit test cookies a podobných technologií, ověřit retenční lhůty a postup výmazu.
5. Provést závěrečný test produkčního toku bez použití skutečných osobních údajů.
6. Teprve poté samostatně aktivovat příjem formulářů a ověřit jeho funkčnost.

## Související dokumentace
- [Potvrzení údajů provozovatele](POTVRZENI-UDaju-PROVOZOVATELE-2026-12-25.md)
- [Technický audit](TECHNICKY-AUDIT-2026-12-25.md)
- [Pracovní GDPR dokument](DRAFT-INFORMACE-O-ZPRACOVANI-OSOBNICH-UDAJU.md)

