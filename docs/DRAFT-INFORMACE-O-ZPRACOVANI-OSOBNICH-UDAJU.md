# PRACOVNÍ NÁVRH – Informace o zpracování osobních údajů (ZAKÁZKOMAT)

> **Stav: INTERNÍ NÁVRH. NENÍ URČEN K PUBLIKACI ANI K ZAPNUTÍ FORMULÁŘŮ.**
> Před zveřejněním je nutné vyplnit všechna pole označená **[DOPLNIT / OVĚŘIT]**, ověřit skutečné smluvní a technické nastavení Cloudflare a nechat text zkontrolovat právníkem. Tento dokument není právním stanoviskem.

**Verze návrhu:** 25. 12. 2026, revize po potvrzení provozovatelem  
**Provozovatel webu:** ZAKÁZKOMAT  
**Web:** https://tymcox-zakazkomat.pages.dev/

## 1. Kdo je správcem osobních údajů

Správcem osobních údajů je osoba, která určuje účely a prostředky jejich zpracování.

- Jméno: **Jan Šafrata** – provozovatel výslovně potvrdil, že jde o jeho údaje; právní forma podnikání musí být ještě doložena podle skutečného zápisu.
- IČO: **11771283** – provozovatel potvrdil, že aktuální zápis v živnostenském rejstříku osobně ověřil a údaje jsou v pořádku.
- Sídlo / místo podnikání: **Bělehradská 858/23, 120 00 Praha 2, Vinohrady** – provozovatel tuto přesnou adresu výslovně potvrdil a následně potvrdil, že ověřil aktuální zápis v živnostenském rejstříku.
- Kontaktní e-mail: **safry.jan@gmail.com** – provozovatel výslovně potvrdil použití pro GDPR a žádosti subjektů údajů.
- Telefon pro žádosti subjektů údajů: **[DOPLNIT, pokud má být používán]**

Provozovatel dne 25. 12. 2026 potvrdil, že aktuální zápis v živnostenském rejstříku ověřil a údaje jsou v pořádku. Přesnou právní formu je nutné převzít doslova z tohoto zápisu před zveřejněním finální identifikace správce.

## 2. Jaký je současný stav webu

Veřejné formuláře pro zákaznické poptávky a registrace realizačních firem jsou v současnosti vypnuté. Kontrola produkční konfigurace Cloudflare Pages dne 25. 12. 2026 potvrdila, že v produkčním prostředí není nastavena proměnná `INTAKE_ENABLED=true`; formuláře proto nemohou přijímat poptávky ani registrace. Projekt má připojenou databázi D1 `zakazkomat-eu`. V databázi jsou tabulky `leads` a `partner_applications`, při kontrole obě obsahovaly nula záznamů. Zákaznické poptávky se nyní nepředávají realizačním firmám.

Při samotné návštěvě webu může poskytovatel hostingu a infrastruktury zpracovávat technické údaje nezbytné pro doručení stránky, bezpečnost a provoz služby, například IP adresu, čas požadavku, požadovanou URL a technické údaje o prohlížeči. Cloudflare Pages Functions poskytují živé logy, které se podle aktuální dokumentace standardně neukládají jako trvalá historie. V účtu nebyla nalezena žádná aktivní úloha Logpush. To však samo o sobě neurčuje všechny retenční lhůty provozních metadat, bezpečnostních systémů a administrátorských auditních záznamů Cloudflare. **[PŘED ZVEŘEJNĚNÍM právně posoudit role správce a zpracovatele a ověřit účinné smluvní podmínky účtu.]**

## 3. Jaké údaje se budou zpracovávat po případném zapnutí formulářů

### A. Zákaznická poptávka

Plánovaná pole formuláře:
- jméno a příjmení,
- telefon,
- e-mail,
- město nebo PSČ realizace,
- obor zakázky,
- popis zakázky,
- potvrzení seznámení s informacemi a případný právní úkon podle konečného nastavení formuláře,
- technický hash IP adresy pro omezení zneužití služby.

**Účel:** přijmout a posoudit poptávku, kontaktovat zájemce, upřesnit požadované plnění a případně připravit propojení se vhodným dodavatelem.

**Navrhovaný právní základ:** čl. 6 odst. 1 písm. b) GDPR, pokud je zpracování nezbytné k provedení kroků na žádost subjektu údajů před uzavřením smlouvy. Bez právní kontroly nepoužívat obecný „souhlas“ jako náhradu za správně určený právní základ.

### B. Žádost realizační firmy o registraci

Plánovaná pole:
- název firmy,
- jméno kontaktní osoby,
- e-mail a telefon,
- obor činnosti,
- regiony působnosti,
- nepovinná poznámka,
- potvrzení seznámení s informacemi,
- technický hash IP adresy pro omezení zneužití služby.

**Účel:** posoudit žádost o zařazení mezi možné dodavatele, ověřit základní údaje a komunikovat se zájemcem.

**Navrhovaný právní základ:** podle konkrétního vztahu a obsahu žádosti zejména čl. 6 odst. 1 písm. b) GDPR pro kroky na žádost osoby před uzavřením smlouvy, případně čl. 6 odst. 1 písm. f) GDPR pro doložený oprávněný zájem na správě a zabezpečení partnerské databáze. **[PŘED SPUŠTĚNÍM URČIT PRO KAŽDOU KATEGORII ÚDAJŮ A SUBJEKTŮ.]**

## 4. Příjemci a zpracovatelé

- **Cloudflare** – webhosting, infrastruktura Cloudflare Pages / Functions a databázová služba D1. V produkční konfiguraci je připojena databáze `zakazkomat-eu` s jurisdikcí `eu`; při kontrolním dotazu byla obsloužena v regionu EEUR. Jurisdikce D1 omezuje umístění databáze, nikoli automaticky veškerá síťová metadata či další zpracování Cloudflare. Nastavení Cloudflare Pages Web Analytics je prázdné a v účtu nebyla nalezena aktivní úloha Logpush. Přesná role Cloudflare, účinnost DPA pro tento účet, aktuální subdodavatelé a případné mezinárodní přenosy: **[PŘED ZVEŘEJNĚNÍM OVĚŘIT v účtu, smluvní dokumentaci a aktuálním seznamu subdodavatelů]**. Zdroje: https://developers.cloudflare.com/d1/configuration/data-location/ a https://developers.cloudflare.com/pages/functions/debugging-and-logging/.



- **Vybraná realizační firma** – může obdržet údaje zákazníka pouze tehdy, až bude tato funkce skutečně zavedena, zákazník bude předem jasně informován o příjemci nebo kategorii příjemců a bude existovat odpovídající právní základ. V současném režimu se žádné zákaznické poptávky firmám nepředávají.
- Další příjemci: **[DOPLNIT pouze skutečně používané e-mailové, analytické, bezpečnostní nebo jiné služby. Pokud nejsou, výslovně uvést, že nejsou využívány.]**

Osobní údaje se nesmějí předávat neurčenému okruhu firem ani zveřejňovat v administraci či na webu.

## 5. Předávání mimo Evropský hospodářský prostor

**[OVĚŘIT]** Veřejný Cloudflare DPA v aktuální verzi uvádí, že při relevantních omezených přenosech z EHP mohou být použity standardní smluvní doložky EU a že Cloudflare uvádí také certifikaci EU–US Data Privacy Framework. To samo o sobě nepotvrzuje konkrétní konfiguraci účtu, rozsah služeb, subdodavatele ani skutečné přenosy u Zakázkomatu. Před zveřejněním ověřit, že DPA je součástí smluvního vztahu účtu, a zkontrolovat aktuální seznam subdodavatelů a nastavení služeb. Do té doby neslibovat, že k předávání mimo EHP nedochází. Zdroj: https://www.cloudflare.com/cloudflare-customer-dpa/ a https://www.cloudflare.com/trust-hub/gdpr/.

## 6. Doba uchování a výmaz

Provozovatel dne 25. 12. 2026 stanovil maximální dobu uchování na **jeden rok**. Návrh proto nesmí připustit běžné uchování osobních údajů déle než 12 měsíců. Lhůta se počítá od poslední relevantní aktivity, případně od uzavření či zamítnutí záznamu podle kategorie. Pokud zvláštní právní předpis vyžaduje delší uchování konkrétního dokumentu, musí být takový dokument oddělen, omezen na zákonný účel a tato výjimka musí být výslovně popsána. Před spuštěním je nutné lhůty technicky zajistit a ověřit:

| Kategorie | Navržená lhůta | Stav |
|---|---:|---|
| Nevyřízené zákaznické poptávky | **Nejvýše 12 měsíců od poslední aktivity** | Provozovatel schválil maximální dobu 1 rok; zavést automatický výmaz/anonymizaci |
| Uzavřené / odmítnuté poptávky | **Nejvýše 12 měsíců od uzavření** | Provozovatel schválil maximální dobu 1 rok; zavést automatický výmaz/anonymizaci |
| Žádosti firem, které nebyly přijaty | **Nejvýše 12 měsíců od zamítnutí / poslední komunikace** | Provozovatel schválil maximální dobu 1 rok; zavést automatický výmaz/anonymizaci |
| Aktivní partnerské profily | **Nejvýše 12 měsíců od posledního potvrzení zájmu / aktivity; poté výmaz nebo nové potvrzení** | Provozovatel schválil maximální dobu 1 rok |
| Bezpečnostní a provozní logy | **Nejvýše 12 měsíců, pokud poskytovatel umožňuje jejich řízení; skutečné lhůty ověřit** | Limit provozovatele; technická možnost a poskytovatelova retenční pravidla se musí ověřit |
| Zálohy | **Nejvýše 12 měsíců; výmaz v cyklu záloh ověřit** | Limit provozovatele; ověřit skutečnou politiku záloh |

Po uplynutí lhůty se údaje vymažou nebo anonymizují, pokud jejich další uchování nevyžaduje právní předpis nebo není nezbytné pro určení, výkon či obhajobu právních nároků. Samotná existence záznamu v databázi není důvodem k neomezenému uchování.

## 7. Práva fyzických osob

Za podmínek stanovených GDPR má subjekt údajů právo:
- požadovat přístup ke svým osobním údajům,
- požadovat opravu nepřesných údajů,
- požadovat výmaz, pokud jsou splněny zákonné podmínky,
- požadovat omezení zpracování,
- vznést námitku proti zpracování založenému na oprávněném zájmu,
- získat přenositelné údaje, pokud jsou splněny podmínky čl. 20 GDPR,
- odvolat souhlas, pokud je zpracování skutečně založeno na souhlasu; odvolání nemá vliv na zákonnost předchozího zpracování,
- podat stížnost u Úřadu pro ochranu osobních údajů.

Žádosti lze posílat na **[POTVRDIT kontaktní e-mail správce]**. Správce ověří totožnost žadatele přiměřeným způsobem a odpoví ve lhůtách GDPR.

Dozorový úřad v České republice: **Úřad pro ochranu osobních údajů**, Pplk. Sochora 27, 170 00 Praha 7, web https://uoou.gov.cz/.

## 8. Povinnost poskytnout údaje

U budoucích formulářů budou povinná pole označena. Bez údajů nezbytných pro vyřízení poptávky nebo posouzení žádosti nemusí být možné požadavek zpracovat. Poskytnutí nepovinných údajů bude dobrovolné. **[PŘED SPUŠTĚNÍM sladit s finální podobou formulářů.]**

## 9. Automatizované rozhodování a profilování

V aktuální verzi projektu není zavedeno rozhodování s právními nebo obdobně významnými účinky založené výhradně na automatizovaném zpracování ve smyslu čl. 22 GDPR. Interní návrh vhodné firmy podle oboru a lokality není automatickým předáním údajů. **[PŘI ZMĚNĚ algoritmu nebo automatickém výběru znovu posoudit a popsat.]**

## 10. Cookies a podobné technologie

Kontrola konfigurace Cloudflare Pages dne 25. 12. 2026 potvrdila, že pro projekt není nastaven Cloudflare Web Analytics. Kontrola zdrojového HTML rovněž neukázala vložené externí analytické ani reklamní skripty. To však není úplný audit všech cookies, úložišť prohlížeče, bezpečnostních mechanismů poskytovatele ani případných technologií aktivovaných na síťové vrstvě. **[PŘED ZVEŘEJNĚNÍM provést test cookies a úložišť v čistém prohlížeči a ověřit, zda Cloudflare pro tento hostname nasazuje bezpečnostní cookies.]** Nepovinné analytické nebo marketingové technologie nejsou v současné konfiguraci zapnuté; při jejich budoucím zavedení je nutné předem vyřešit odpovídající informování a souhlas.

## 11. Zabezpečení

Projekt používá řízení přístupu do administrace, serverovou validaci vstupů, ochranu proti automatizovanému zneužití a omezení četnosti požadavků. Přístupové tokeny musí zůstat neveřejné. Tato opatření snižují rizika, ale nezaručují absolutní bezpečnost. **[PŘED SPUŠTĚNÍM ověřit také řízení oprávnění, zálohy, audit přístupů, mazání a obnovu.]**

## 12. Změny informací

Tento text bude aktualizován, pokud se změní účely, právní základy, příjemci, poskytovatelé, doby uchování nebo technické fungování služby. Veřejná verze musí uvádět datum účinnosti a datum poslední aktualizace.

---

# Kontrolní seznam před zveřejněním

- [x] Provozovatel potvrdil, že aktuální zápis v živnostenském rejstříku podle IČO ověřil a údaje jsou v pořádku; před zveřejněním opsat přesnou právní formu ze zápisu.
- [x] Provozovatel potvrdil kontaktní e-mail safry.jan@gmail.com pro GDPR žádosti.
- [ ] Zmapovat přesné údaje zpracovávané při návštěvě webu a v každém formuláři.
- [ ] Potvrdit právní základ pro zákaznické poptávky a registrace firem.
- [ ] Rozhodnout, zda a jak se budou poptávky předávat vybraným firmám; upravit formulář a informování před předáním.
- [ ] Ověřit Cloudflare DPA, subdodavatele, umístění zpracování a mechanismus případných přenosů mimo EHP.
- [x] Provozovatel stanovil maximální dobu uchování jeden rok; [ ] ověřit a zavést automatický výmaz/anonymizaci v databázi, logách a zálohách.
- [ ] Provést audit cookies a externích skriptů.
- [ ] Připravit postup pro žádosti subjektů údajů, výmaz a bezpečnostní incidenty.
- [ ] Zkontrolovat veřejnou verzi právníkem.
- [ ] Teprve po dokončení výše uvedeného aktualizovat veřejnou stránku a samostatně schválit zapnutí příjmu formulářů.

**Technická poznámka:** V současném kódu formulář poptávky vyžaduje checkbox s textem „Souhlasím se zpracováním údajů“. Před spuštěním musí být text checkboxu upraven podle právně určeného základu a skutečného toku údajů. Pouhé zaškrtnutí políčka nenahrazuje informační povinnost správce.
