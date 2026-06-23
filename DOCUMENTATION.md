# Dokumentacja Techniczna: Drift Park Extreme (MariaDB & Drizzle ORM)

Dokumentacja techniczna wdrożenia serwisu internetowego **Drift Park Extreme** z wbudowanym autorskim panelem administracyjnym (CMS), modułem sprzedaży voucherów online, automatycznym generowaniem PDF/QR oraz mobilnym panelem weryfikacyjnym dla pracowników.

---

## 1. Architektura Systemu

Serwis jest zaprojektowany jako lekka, wysoce zoptymalizowana aplikacja webowa w technologii **Next.js Full-Stack** (App Router). Wszystkie moduły działają w ramach jednego procesu Node.js, eliminując potrzebę utrzymywania oddzielnego serwera backendowego.

* **Frontend:** Next.js 16 z obsługą React Server Components (RSC) i Server Actions.
* **Stylistyka:** Tailwind CSS v4 z customowym motywem racing (Dark Mode, neonowy grafit `#1a1a1a`, jaskrawa żółć `#ffcc00`, pomarańcz `#ff4500`, ukośne linie ostrzegawcze oraz szklany design kart `glass-card`).
* **Baza danych:** MariaDB (lub w pełni kompatybilny MySQL) łączona za pomocą **Drizzle ORM** (narzędzie typu Object-Relational Mapping dla TypeScript). Połączenie z bazą wykorzystuje pulę połączeń (`mysql2/promise`) w celu maksymalnej wydajności i odporności na piki ruchu.
* **Autorski CMS:** Dedykowany panel administracyjny `/admin` zaprojektowany z zachowaniem stylistyki telemetrycznej toru wyścigowego (wykresy sprzedaży, kołowe wskaźniki realizacji voucherów, dynamiczne listy).
* **Generowanie PDF:** `pdfkit` (tworzenie dokumentów w locie w pamięci RAM jako bufor binarny).
* **Kody QR:** `qrcode` (generowanie kodów 2D PNG osadzanych w plikach PDF).
* **Poczta:** `nodemailer` z wirtualną skrzynką **Ethereal Email** do testów lokalnych oraz możliwością konfiguracji SMTP.
* **Płatności:** Stripe API z deweloperskim bypass'em testowym (Mock Checkout).

---

## 2. Struktura Folderów i Plików

```
/ (Główny folder projektu)
├── src/
│   ├── app/ (Katalog Routera Next.js)
│   │   ├── (frontend)/ (Publiczne trasy serwisu i panele)
│   │   │   ├── admin/
│   │   │   │   ├── login/page.tsx (Ekran logowania administratora)
│   │   │   │   └── page.tsx (Server Component ładujący statystyki z MariaDB)
│   │   │   ├── kup-voucher/
│   │   │   │   ├── success/page.tsx (Potwierdzenie zakupu z podglądem e-mail)
│   │   │   │   └── page.tsx (Katalog voucherów i koszyk w szufladzie)
│   │   │   ├── staff/
│   │   │   │   ├── login/page.tsx (Ekran logowania dla pracowników toru)
│   │   │   │   └── scan/page.tsx (Mobilny skaner kodów QR)
│   │   │   ├── layout.tsx (Główny layout z czcionkami Montserrat i Inter)
│   │   │   └── page.tsx (Strona główna - Hero, O nas, Cennik)
│   │   │
│   │   └── api/ (Bramki API serwisu)
│   │       ├── admin/
│   │       │   ├── content/route.ts (Zapisywanie cennika i godzin otwarcia)
│   │       │   ├── login/route.ts (Uwierzytelnianie administratora)
│   │       │   ├── logout/route.ts (Wylogowanie administratora)
│   │       │   ├── news/route.ts (Zarządzanie ogłoszeniami promocyjnymi)
│   │       │   └── vouchers/route.ts (Ręczne generowanie voucherów w bazie)
│   │       ├── checkout/
│   │       │   ├── mock-success/route.ts (Symulacja płatności)
│   │       │   └── route.ts (Sesje płatności Stripe Checkout)
│   │       ├── staff/
│   │       │   ├── login/route.ts (Logowanie pracownika)
│   │       │   └── logout/route.ts (Wylogowanie pracownika)
│   │       ├── vouchers/
│   │       │   └── [code]/
│   │       │       ├── realize/route.ts (Realizacja vouchera)
│   │       │       └── route.ts (Wyszukiwanie kodu w bazie danych)
│   │       └── webhook/route.ts (Odbiór wpłat z bramki Stripe)
│   │
│   ├── db/ (Drizzle ORM & MariaDB Connection)
│   │   ├── index.ts (Eksport instancji bazy danych z pulą połączeń)
│   │   ├── schema.ts (Struktura tabel bazodanowych w TypeScript)
│   │   └── settings.ts (Moduł klucz-wartość dla cenników i O nas)
│   │
│   ├── components/ (Komponenty wizualne React)
│   │   ├── Navbar.tsx (Górna nawigacja z przyciskiem CTA)
│   │   ├── Footer.tsx (Stopka z godzinami otwarcia)
│   │   ├── QrScanner.tsx (Skaner kodów QR na bazie html5-qrcode)
│   │   └── AdminDashboard.tsx (Główny panel telemetryczny admina)
│   │
│   ├── lib/
│   │   └── voucherService.ts (Zapis bazy, generowanie PDF, wysyłka e-mail)
│   │
│   └── globals.css (Konfiguracja stylów Tailwind v4)
│
├── drizzle/ (Wygenerowane pliki migracji SQL Drizzle Kit)
├── drizzle.config.ts (Plik konfiguracyjny generatora Drizzle)
├── .env (Konfiguracja haseł i połączeń bazodanowych)
├── next.config.ts (Standardowa konfiguracja Next.js 16)
└── package.json (Zależności projektowe)
```

---

## 3. Struktura Tabel w Bazie MariaDB (drizzle/schema.ts)

### 3.1. Tabela: `vouchers` (Rejestr Voucherów)
Przechowuje wszystkie sprzedane oraz ręcznie wygenerowane vouchery.
* **`id`** (`int`, klucz główny, auto-inkrementacja).
* **`code`** (`varchar(50)`, unikalny, indeksowany): Kod vouchera, np. `DPE-A1B2-C3D4`.
* **`service_type`** (`varchar(100)`): Identyfikator pakietu jazdy (np. `co_drive_250`).
* **`amount`** (`decimal(10,2)`): Nominalna wartość vouchera w PLN.
* **`buyer_name`** (`varchar(255)`): Imię i nazwisko osoby kupującej.
* **`buyer_email`** (`varchar(255)`): E-mail do wysyłki PDF.
* **`recipient_name`** (`varchar(255)`, opcjonalnie): Imię osoby obdarowanej.
* **`message`** (`text`, opcjonalnie): Treść dedykacji.
* **`is_realized`** (`boolean`, domyślnie `false`): Status realizacji vouchera na torze.
* **`realized_at`** (`datetime`, opcjonalnie): Dokładny czas, kiedy pracownik zużył voucher.
* **`purchase_date`** (`datetime`, domyślnie `CURRENT_TIMESTAMP`): Data zakupu.
* **`expiry_date`** (`datetime`): Data wygaśnięcia (zakup + 12 miesięcy).

### 3.2. Tabela: `news` (Ogłoszenia i Promocje)
Zarządza banerami promocyjnymi publikowanymi na stronie głównej.
* **`id`** (`int`, klucz główny, auto-inkrementacja).
* **`title`** (`varchar(255)`): Nagłówek promocji.
* **`content`** (`text`): Treść ogłoszenia.
* **`is_active`** (`boolean`, domyślnie `true`): Widoczność na stronie.
* **`publish_date`** (`datetime`, domyślnie `CURRENT_TIMESTAMP`).

### 3.3. Tabela: `settings` (Konfiguracja Globalna)
Przechowuje statyczne i strukturyzowane treści witryny w formacie klucz-wartość.
* **`key`** (`varchar(255)`, klucz główny): Unikalny klucz ustawienia.
* **`value`** (`text`): Wartość tekstowa (dla O nas) lub zrzut JSON (dla godzin otwarcia i cennika).
  * `about_title`: Nagłówek sekcji o nas.
  * `about_description`: Treść sekcji o nas.
  * `opening_hours_json`: Tablica JSON z godzinami otwarcia.
  * `pricing_packages_json`: Tablica JSON z listą pakietów cenowych.

---

## 4. Schemat Przepływu Danych (Pipeline Zakupowy)

1. **Wybór i Personalizacja:** Klient klika "Kup teraz" na `/kup-voucher`, podaje swoje dane oraz dedykację w wysuwanej szufladzie koszyka.
2. **Płatność (Stripe):** Aplikacja tworzy sesję Stripe Checkout. Użytkownik płaci BLIK-iem lub kartą.
   * *Tryb testowy:* Jeśli w `.env` nie skonfigurowano kluczy Stripe (`mock`), system uruchamia deweloperski bypass, przekierowując do `/api/checkout/mock-success`.
3. **Rejestracja i Generowanie (lib/voucherService.ts):**
   * Serwer generuje unikalny kod, np. `DPE-F8D2-9AC4` i zapisuje go w tabeli `vouchers` w bazie MariaDB z flagą `is_realized = false`.
   * Tworzony jest kod QR linkujący bezpośrednio do: `https://[domena]/staff/scan?code=DPE-F8D2-9AC4`.
   * Biblioteka `pdfkit` generuje w pamięci ładną, oszczędną dla drukarki kartę PDF z logo, pakietem, dedykacją oraz kodem QR.
4. **Dostawa:** Za pomocą `nodemailer` i konta SMTP (lub testowego Ethereal.email) wysyłany jest e-mail z załącznikiem PDF.

---

## 5. Panel Weryfikacji Pracownika (QR Scanner)

* **Adres:** `/staff/scan`. Chroniony hasłem `STAFF_PASSWORD` z pliku `.env` (domyślnie `drift2026`). Ustawia ciasteczko sesyjne na 7 dni.
* **Skanowanie:** Uruchamia tylną kamerę telefonu przy użyciu biblioteki `html5-qrcode`.
* **Logika:**
  * Skanuje kod QR z vouchera (lub obsługuje ręczne wpisanie kodu w polu).
  * Wywołuje `/api/vouchers/[code]`. Pobiera dane z tabeli `vouchers` w bazie MariaDB.
  * Jeśli voucher jest **aktywny**: Wyświetla zielony ekran z pakietem i przyciskiem **Zrealizuj Voucher**. Kliknięcie wywołuje `/api/vouchers/[code]/realize`, który zmienia stan rekordu w bazie.
  * Jeśli voucher został **już zrealizowany**: Wyświetla czerwony ekran z informacją o dacie i godzinie wcześniejszego użycia vouchera, zapobiegając nadużyciom.

---

## 6. Konfiguracja Środowiska (`.env`)

```bash
# Połączenie do Twojej bazy MariaDB/MySQL
DATABASE_URL=mysql://uzytkownik:haslo@localhost:3306/driftpark_db

# Stripe (Pozostaw 'mock' do testów lokalnych lub wpisz klucze API)
STRIPE_SECRET_KEY=mock
STRIPE_WEBHOOK_SECRET=

# Hasła Dostępu do Paneli
ADMIN_PASSWORD=admin2026
STAFF_PASSWORD=drift2026

# E-mail (Opcjonalnie SMTP. Jeśli puste, system użyje testowego Ethereal.email)
SMTP_HOST=
SMTP_PORT=587
SMTP_USER=
SMTP_PASS=
SMTP_FROM=Drift Park Extreme <no-reply@driftparkextreme.pl>
```

---

## 7. Instrukcja Pierwszego Uruchomienia i Wdrożenia VPS

### 7.1. Uruchomienie lokalne z MariaDB
1. Stwórz pustą bazę danych w swojej instancji MariaDB (np. o nazwie `driftpark_db`).
2. Uzupełnij zmienną `DATABASE_URL` w pliku `.env`.
3. Uruchom polecenia w konsoli (PowerShell), aby automatycznie zsynchronizować strukturę bazy danych:
   ```powershell
   npx drizzle-kit generate
   npx drizzle-kit push
   ```
4. Uruchom aplikację:
   ```powershell
   npm.cmd run dev
   ```

### 7.2. Wdrożenie na serwerze produkcyjnym (Linux VPS)
1. Zainstaluj Node.js (wersja 20+), Nginx i serwer MariaDB na swoim VPS:
   ```bash
   sudo apt update
   sudo apt install nodejs mariadb-server nginx -y
   ```
2. Skonfiguruj bazę danych MariaDB i utwórz bazę `driftpark_db` wraz z użytkownikiem o pełnych uprawnieniach.
3. Pobierz kod projektu, uzupełnij `.env` danymi produkcyjnymi, zainstaluj zależności:
   ```bash
   npm install
   ```
4. Zbuduj i wypchnij schemat bazy oraz skompiluj projekt Next.js:
   ```bash
   npx drizzle-kit push
   npm run build
   ```
5. Uruchom proces aplikacji w tle przy użyciu managera procesów **PM2**:
   ```bash
   sudo npm install pm2 -g
   pm2 start npm --name "driftpark" -- run start
   pm2 save
   pm2 startup
   ```
6. Skonfiguruj Nginx jako Reverse Proxy na port `3000` i podepnij certyfikat SSL Certbot.
