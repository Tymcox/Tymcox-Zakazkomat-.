# ZAKÁZKOMAT
Cloudflare Pages + Pages Functions + D1.

## Aktuální stav
Projekt je nasazený na Cloudflare Pages. Databázové připojení a chráněná administrace byly ověřeny. Veřejný příjem poptávek a registrací je záměrně vypnutý. Na veřejné stránce nejsou aktivní formuláře, aby návštěvníci nemohli omylem odeslat údaje. Veřejná stránka ochrany osobních údajů je pouze předspouštěcí oznámení, nikoli finální informace podle čl. 13 GDPR. Pracovní návrh je v docs/DRAFT-INFORMACE-O-ZPRACOVANI-OSOBNICH-UDAJU.md.

- Web: https://tymcox-zakazkomat.pages.dev
- Administrace: https://tymcox-zakazkomat.pages.dev/admin.html
- Kontrola služby: /api/health
- Ve výchozím stavu endpointy /api/lead a /api/partner vracejí HTTP 503.
- Administrace vyžaduje tajný token ADMIN_TOKEN; bez něj vrací HTTP 401.

## Technická architektura
- Statický responzivní web v češtině.
- Cloudflare Pages Functions pro API.
- Cloudflare D1 pro poptávky a registrace firem.
- Administrace s přístupovým tokenem, přehledem záznamů a změnou stavů.
- Interní návrhy vhodných firem podle oboru a lokality. Návrhy nejsou automatickým předáním poptávky.
- Serverová validace vstupů, honeypot a omezení četnosti.
- GitHub Actions kontroluje syntaxi funkcí, API testy a databázové schéma.

## Ochrana osobních údajů

- Veřejné formuláře zůstávají skryté / vypnuté do ověření správce a dokončení informací podle čl. 13 GDPR.
- Pracovní návrh: docs/DRAFT-INFORMACE-O-ZPRACOVANI-OSOBNICH-UDAJU.md.
- Veřejná stránka /ochrana-udaju.html popisuje pouze předspouštěcí režim a výslovně upozorňuje, že nejde o finální informační oznámení.
- Před aktivací je nutné potvrdit právní základy, příjemce, retenci, Cloudflare DPA a případné mezinárodní přenosy.

## Bezpečné spuštění
Veřejný příjem formulářů nezapínejte, dokud nejsou ověřeny skutečné identifikační údaje provozovatele a zveřejněny úplné informace o zpracování osobních údajů podle GDPR. Samotné IČO bez potvrzení aktuálního stavu a sídla není dostačující.

Po splnění právních a provozních podmínek lze v Cloudflare Pages nastavit proměnnou `INTAKE_ENABLED=true` pro Production. Do té doby ji nenastavujte. `ADMIN_TOKEN` musí zůstat uložený jako secret a nikdy nesmí být součástí veřejného HTML nebo repozitáře.

## Co ještě není součástí dokončeného MVP
- Automatické e-mailové notifikace a rozesílání poptávek.
- Automatické ověřování firem v registrech.
- Automatické předávání osobních údajů zákazníka třetím stranám.
- Právně schválené podmínky služby, úplné informace správce a retenční pravidla.

## Lokální validace
```bash
find functions -name '*.js' -print0 | xargs -0 -n1 node --check
node --experimental-default-type=module --test tests/api-validation.test.js
```

## Rozpočtové pravidlo
Nepřidávat placené služby ani tarify bez výslovného rozhodnutí provozovatele. Nejdříve využít bezplatné možnosti a ověřit jejich aktuální limity.
