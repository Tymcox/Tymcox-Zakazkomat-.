# Přístup do administrace ZAKÁZKOMAT

## Adresa
- Veřejný web: https://tymcox-zakazkomat.pages.dev/
- Administrace: https://tymcox-zakazkomat.pages.dev/admin.html

## Přístupový token
Administrace používá tajnou proměnnou Cloudflare Pages `ADMIN_TOKEN` typu `secret_text`. Token se zadává do přihlašovacího pole administrace a zůstává pouze v paměti otevřené stránky. Nevkládejte jej do repozitáře, dokumentace, e-mailu ani veřejných zpráv.

Token byl nastaven jako Cloudflare secret. Při jeho změně nastavte novou hodnotu v Cloudflare Pages → Settings → Variables and Secrets → Production a následně vytvořte nové produkční nasazení. Starý token považujte po rotaci za neplatný.

## Co administrace umí
- Načíst posledních 100 poptávek a registrací firem z D1.
- Měnit stavy poptávek a registrací.
- Navrhnout jednu schválenou firmu podle oboru a regionu.

## Bezpečnostní hranice
- Bez platného tokenu musí API vracet HTTP 401.
- Samotné označení poptávky jako `assigned` nic firmě neposílá.
- Předání kontaktních údajů zákazníka zůstává ručně kontrolované a vyžaduje odpovídající právní základ a informování zákazníka.
- Příjem formulářů zůstává vypnutý, dokud nejsou ověřeny identifikační údaje správce a dokončeny informace podle článku 13 GDPR.
