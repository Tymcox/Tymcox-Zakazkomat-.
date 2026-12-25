# Ověření údajů provozovatele – 25. 12. 2026

## Výsledek kontroly
- Pro projekt ZAKÁZKOMAT byl dříve uveden provozovatel Jan Šafrata, IČO 11771283 a adresa Bělehradská 858/23, 120 00 Praha 2.
- Aktuální veřejné vyhledávání neumožnilo potvrdit, že IČO 11771283 patří českému podnikateli Janu Šafratovi. Vyhledávání vrací také zahraniční společnost s tímto číslem jako britským company number; toto číslo proto nelze bez ověření použít jako české IČO.
- Vyhledávání jména Jan Šafrata vrací více různých osob. Žádný z nalezených záznamů nelze bezpečně přiřadit provozovateli ZAKÁZKOMATU jen podle shody jména.
- Oficiální Portál živnostenského podnikání umožňuje veřejné vyhledání podnikatele podle IČO nebo údajů osoby; pro doplnění údajů do formulářů uvádí u fyzické osoby IČO, případně jméno, příjmení a datum narození. Oficiální nápověda: https://rzp.gov.cz/jrf/cs/assets/help/web_zalozky/zl_podnikatel.html
- ARES/živnostenský rejstřík tedy neposkytl v této kontrole dostatečný podklad pro potvrzení IČO a adresy. Dříve uvedená pražská adresa zůstává nepotvrzená.

## Rozhodnutí pro bezpečný provoz
- Nezveřejňovat IČO 11771283 ani adresu Bělehradská 858/23 jako ověřené identifikační údaje správce, dokud nebudou porovnány s aktuálním oficiálním výpisem konkrétní osoby.
- Nezaměňovat osoby stejného jména.
- Příjem poptávek a registrací zůstává vypnutý. Cloudflare production konfigurace obsahuje vazbu na D1 a tajný ADMIN_TOKEN; proměnná INTAKE_ENABLED v produkční konfiguraci není nastavena.
- Samotný úspěšný deployment neznamená ověřené přihlášení do administrace ani připravený příjem osobních údajů.

## Co je nutné dokončit
1. Získat aktuální výpis konkrétního podnikatele z Portálu živnostenského podnikání (veřejný výpis, případně výpis přihlášeného uživatele přes Identitu občana).
2. Z výpisu převzít přesné jméno, IČO, sídlo/místo podnikání a aktivní předměty podnikání.
3. Podle skutečných údajů upravit identifikaci správce v patičce a v dokumentu ochrany osobních údajů.
4. Dopracovat čl. 13 GDPR pro zákaznické poptávky a registrace: účely, právní základy, kategorie údajů, příjemce, doby uchování, výmaz, práva subjektů a informace o zpracovatelích/předávání.
5. Ověřit administrátorské přihlášení a celý tok poptávky/registrace na testovacích datech.
6. Teprve po splnění předchozích kroků aktivovat příjem v produkci a ověřit jej.

## Oficiální zdroje
- Registr živnostenského podnikání – nápověda k identifikaci podnikatele: https://rzp.gov.cz/jrf/cs/assets/help/web_zalozky/zl_podnikatel.html
- Portál živnostenského podnikání – vyhledávání podnikatele: https://rzp.gov.cz/portal/cs/
- ARES: https://ares.gov.cz/

**Závěr:** Identita správce pro účely ostrého sběru zákaznických údajů není z veřejných podkladů této kontroly bezpečně potvrzena. Do vyřešení zůstává příjem vypnutý.
