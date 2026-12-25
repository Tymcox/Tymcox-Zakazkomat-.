# Zakázkomat – příprava spuštění

Tento dokument připravuje obsah a kontrolní postup pro spuštění a eviduje aktuální produkční konfiguraci.

## 1. Text pro registraci řemeslníka

### Přidejte se do Zakázkomatu
Získejte přístup k novým poptávkám od zákazníků, kteří hledají řemeslníky a stavební firmy ve vašem okolí.

Vyplňte registrační formulář. Žádost nejprve zkontroluje správce. Odesláním žádosti nevzniká automaticky smlouva ani nárok na zakázku.

**Doporučená pole**
- Název firmy nebo jméno podnikatele
- IČO (pokud je přiděleno)
- Kontaktní osoba
- E-mail
- Telefon
- Obory činnosti
- Oblast působnosti (kraje / okresy)
- Web nebo portfolio (nepovinné)
- Stručné představení (nepovinné)
- Potvrzení, že žadatel uvedl pravdivé údaje
- Potvrzení seznámení s informacemi o zpracování osobních údajů

**Text tlačítka:** Odeslat žádost o registraci

**Potvrzení po odeslání:** Děkujeme za zájem o Zakázkomat. Vaši žádost jsme přijali. Po kontrole údajů vás budeme kontaktovat na uvedeném e-mailu.

## 2. Text pro zákaznickou poptávku

### Popište, co potřebujete
Napište nám, jakou práci potřebujete zajistit. Čím přesnější popis a lokalitu uvedete, tím snáze najdeme vhodného dodavatele.

**Doporučená pole**
- Co potřebujete udělat
- Podrobný popis zakázky
- Místo realizace (obec a PSČ)
- Předpokládaný termín
- Orientační rozpočet (nepovinné)
- Jméno a příjmení
- E-mail
- Telefon
- Příloha / fotografie (jen pokud je bezpečně podporována)
- Souhlas nebo potvrzení podle finálně schválených informací o zpracování údajů

**Text tlačítka:** Odeslat poptávku

**Potvrzení po odeslání:** Děkujeme, poptávku jsme přijali. Ozveme se vám na uvedený kontakt. Odeslání poptávky samo o sobě nezaručuje uzavření smlouvy ani dostupnost dodavatele.

## 3. Texty administrace

- **Nová poptávka:** Čeká na kontrolu a další zpracování.
- **Nová registrace:** Ověřte kontaktní a firemní údaje před schválením.
- **Ve zpracování:** Poptávka se právě řeší.
- **Dokončeno:** Zakázka byla administrativně označena jako dokončená.
- **Zamítnuto / uzavřeno:** Případ byl uzavřen. Důvod zaznamenejte interně, pokud to aplikace umožňuje.

Administrace musí zůstat přístupná pouze oprávněnému správci. Tajný token nikdy nevkládejte do veřejného HTML, repozitáře ani zpráv.

## 4. Kontrola před veřejným spuštěním

- [ ] Ověřit, že Pages projekt používá správný repozitář a větev `main`.
- [x] D1 binding `DB` v Production i Preview byl přepojen na databázi `zakazkomat-eu` s jurisdikcí `eu` (UUID `017ef746-7bfc-4870-badd-a91b60140b7c`).
- [x] Nová EU databáze obsahuje tabulky `leads` a `partner_applications` a potřebné indexy; obě tabulky byly ověřeny jako prázdné.
- [x] Původní databáze `zakazkomat` (UUID `5dc7a5e6-6dab-4abc-9e53-9b9cad46dde9`, jurisdikce bez omezení) zůstává zachována jako záloha pro návrat.
- [x] Schéma nové EU databáze bylo vytvořeno a ověřeno přes D1 API.
- [ ] Nastavit `ADMIN_TOKEN` jako Cloudflare secret, nikoli jako veřejnou proměnnou.
- [ ] Ověřit `/api/health` v produkci.
- [ ] Odeslat testovací poptávku a ověřit její uložení v administraci.
- [ ] Odeslat testovací registraci a ověřit její uložení.
- [ ] Otestovat chybné vstupy, spamovou ochranu a omezení četnosti.
- [ ] Ověřit mobilní zobrazení a českou diakritiku.
- [ ] Ověřit, že se osobní údaje nezobrazují veřejně ani nepředávají firmám bez odpovídajícího právního základu a jasného informování uživatele.
- [x] Provozovatel potvrdil identifikační údaje a stanovil maximální dobu uchování osobních údajů na jeden rok. [ ] Dokončit finální informační text a technicky ověřit automatický výmaz.
- [ ] Ověřit zálohování, postup obnovy a mazání dat ze záloh v limitu maximálně jednoho roku.
- [ ] Rozhodnout, zda bude spuštění nejprve neveřejný pilot s omezeným počtem firem.

## 5. Co podle README ještě není hotové

- Transakční e-mailové notifikace nejsou aktivní, dokud nebude nakonfigurována e-mailová služba.
- Ověřování firem není aktivní.
- Právní informace o zpracování osobních údajů vyžadují doplnění skutečných údajů provozovatele a právní kontrolu.

## 6. Doporučené pořadí

1. Ověřit nasazení nového D1 bindingu a produkční health check.
2. Otestovat poptávku, registraci a administraci.
3. Doplnit provozní a právní údaje.
4. Spustit malý pilot.
5. Teprve poté zapnout e-mailové notifikace a rozšiřovat automatizaci.

**Rozpočtové pravidlo:** nepřidávat placenou službu ani tarif bez výslovného rozhodnutí provozovatele. Nejprve využít bezplatné možnosti a limity ověřit přímo v aktuálním účtu poskytovatele.
