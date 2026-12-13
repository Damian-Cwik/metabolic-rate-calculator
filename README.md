# Kalkulator BMI, BMR i TDEE

## Nazwa kursu

Testowanie i Jakość Oprogramowania

## Autor

Damian Ćwik

## Temat projektu

Aplikacja webowa do obliczania wskaźnika BMI, podstawowej przemiany materii (BMR) i całkowitego dziennego zapotrzebowania energetycznego (TDEE) wraz z historią pomiarów użytkownika.

## Opis projektu

Użytkownik podaje płeć, wagę, wzrost, wiek i poziom aktywności, a aplikacja zwraca:

- **BMI** (zaokrąglone do 1 miejsca po przecinku) wraz z kategorią: niedowaga (< 18,5), waga prawidłowa (< 25), nadwaga (< 30), otyłość (≥ 30),
- **BMR** według wzoru Mifflina-St Jeora: `10·waga + 6,25·wzrost − 5·wiek + 5` (mężczyzna) lub `− 161` (kobieta),
- **TDEE** jako BMR pomnożone przez współczynnik aktywności (od 1,2 do 1,9).

Aplikacja umożliwia też:

- rejestrację i logowanie (hasła haszowane algorytmem argon2, uwierzytelnianie tokenem JWT ważnym 1 godzinę),
- zapis wyników w historii, podgląd tabeli i wykresu zmian w czasie oraz usuwanie wpisów,
- uzupełnienie profilu (płeć, data urodzenia, wzrost, domyślna aktywność), który wstępnie wypełnia formularz kalkulatora.

Wyniki zawsze liczy backend, a każdy użytkownik widzi wyłącznie własne pomiary.

Struktura repozytorium:

- `backend/` - serwer REST API (Hono, SQLite),
- `frontend/` - aplikacja React,
- `docs/` - przypadki testowe dla testera manualnego.

## Uruchomienie projektu

Wymagania: Node.js oraz menedżer pakietów `pnpm`.

### Backend (http://localhost:3000)

```bash
cd backend
pnpm install
cp .env.example .env   # ustaw własny JWT_SECRET
pnpm dev
```

Zmienne środowiskowe (`backend/.env`):

| Zmienna        | Opis                                  | Przykład                  |
| -------------- | ------------------------------------- | ------------------------- |
| `DATABASE_URL` | ścieżka do pliku bazy SQLite          | `./src/db/sqlite.db`      |
| `JWT_SECRET`   | sekret do podpisywania tokenów JWT    | długi losowy ciąg znaków  |
| `PORT`         | port serwera (domyślnie 3000)         | `3000`                    |

Migracje bazy danych uruchamiają się automatycznie przy starcie serwera.

### Frontend (http://localhost:5173)

```bash
cd frontend
pnpm install
pnpm dev
```

Adres API można zmienić zmienną `VITE_API_URL` (domyślnie `http://localhost:3000/api`).

### Uruchomienie testów

```bash
cd backend && pnpm test
cd frontend && pnpm test
```

## Testy

Testy uruchamia `vitest`. Wszystkie testy mają układ Arrange / Act / Assert.

### Testy jednostkowe

Backend (10), bez mocków, na czystych funkcjach:

| Plik                                                                                                       | Co sprawdza                                                        |
| ---------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| [bmi.test.ts](backend/src/lib/calculators/bmi.test.ts)                                                     | obliczenie BMI oraz granice kategorii (18,5 / 25 / 30)             |
| [bmr.test.ts](backend/src/lib/calculators/bmr.test.ts)                                                     | BMR dla mężczyzny i kobiety                                        |
| [tdee.test.ts](backend/src/lib/calculators/tdee.test.ts)                                                   | mnożnik aktywności                                                 |
| [measurement.test.ts](backend/src/lib/calculators/measurement.test.ts)                                     | złożenie BMI, BMR i TDEE w jeden wynik                             |
| [password.test.ts](backend/src/lib/password.test.ts)                                                       | haszowanie i weryfikacja hasła                                     |
| [token.test.ts](backend/src/lib/token.test.ts)                                                             | podpisywanie i weryfikacja tokenu JWT                              |
| [auth.schema.test.ts](backend/src/modules/auth/auth.schema.test.ts)                                        | walidacja danych rejestracji i logowania                           |

Frontend (9):

| Plik                                                                 | Co sprawdza                                      |
| -------------------------------------------------------------------- | ------------------------------------------------ |
| [age.test.ts](frontend/src/lib/age.test.ts)                          | wyliczanie wieku z daty urodzenia                |
| [validation.test.ts](frontend/src/lib/validation.test.ts)            | walidacja formularza kalkulatora                 |
| [errors.test.ts](frontend/src/lib/errors.test.ts)                    | komunikaty błędów z odpowiedzi API               |
| [labels.test.ts](frontend/src/lib/labels.test.ts)                    | polskie etykiety kategorii i poziomów aktywności |
| [useAuth.test.ts](frontend/src/hooks/useAuth.test.ts)                | store logowania (zustand)                        |

### Testy integracyjne

Backend (10) - prawdziwa aplikacja i migracje na bazie SQLite w pamięci (`:memory:`), zapytania przez `app.request`, bez mocków. Pomocnik: [helpers.ts](backend/src/test/helpers.ts).

| Plik                                                                              | Scenariusze                                                                                                  |
| --------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| [auth.integration.test.ts](backend/src/test/auth.integration.test.ts)             | rejestracja, zajęty e-mail (bez względu na wielkość liter), logowanie, zły hasło, brak tokenu                |
| [measurements.integration.test.ts](backend/src/test/measurements.integration.test.ts) | zapis i historia, izolacja danych użytkowników (404), usuwanie, odrzucenie błędnej wagi (400)            |
| [profile.integration.test.ts](backend/src/test/profile.integration.test.ts)       | zapis i odczyt profilu                                                                                       |

Frontend (9) - komponenty i klient API testowane razem w środowisku `jsdom` (Testing Library):

| Plik                                                                                         | Co sprawdza                                  |
| -------------------------------------------------------------------------------------------- | -------------------------------------------- |
| [calculator.integration.test.tsx](frontend/src/test/calculator.integration.test.tsx)         | formularz kalkulatora i wyniki               |
| [history.integration.test.tsx](frontend/src/test/history.integration.test.tsx)               | strona historii                              |
| [profile.integration.test.tsx](frontend/src/test/profile.integration.test.tsx)               | formularz profilu                            |
| [measurements-hook.integration.test.ts](frontend/src/test/measurements-hook.integration.test.ts) | hook pomiarów                            |
| [api-client.integration.test.ts](frontend/src/test/api-client.integration.test.ts)           | klient API (nagłówek tokenu, obsługa 401)    |
| [route-guard.integration.test.tsx](frontend/src/test/route-guard.integration.test.tsx)       | ochrona stron przed niezalogowanym           |

## Dokumentacja API

Adres bazowy: `http://localhost:3000/api`. Endpointy oznaczone jako chronione wymagają nagłówka `Authorization: Bearer <token>`. Błędy mają postać `{ "message": "..." }`.

| Metoda   | Ścieżka             | Auth | Opis                                      | Odpowiedzi                     |
| -------- | ------------------- | ---- | ----------------------------------------- | ------------------------------ |
| `POST`   | `/auth/register`    | nie  | rejestracja, zwraca token i użytkownika   | 201, 400, 409                  |
| `POST`   | `/auth/login`       | nie  | logowanie, zwraca token i użytkownika     | 200, 400, 401                  |
| `POST`   | `/calculate`        | nie  | obliczenie wyniku bez zapisu              | 200, 400                       |
| `GET`    | `/users/me`         | tak  | dane i profil zalogowanego użytkownika    | 200, 401                       |
| `PUT`    | `/users/me`         | tak  | aktualizacja profilu                      | 200, 400, 401                  |
| `POST`   | `/measurements`     | tak  | obliczenie i zapis pomiaru                | 201, 400, 401                  |
| `GET`    | `/measurements`     | tak  | historia pomiarów użytkownika             | 200, 401                       |
| `GET`    | `/measurements/:id` | tak  | pojedynczy pomiar                         | 200, 401, 404                  |
| `DELETE` | `/measurements/:id` | tak  | usunięcie pomiaru                         | 204, 401, 404                  |

Przykładowe dane wejściowe:

```jsonc
// POST /auth/register, POST /auth/login
{ "email": "user@example.com", "password": "password123" }

// POST /calculate, POST /measurements
{ "sex": "male", "weightKg": 80, "heightCm": 180, "age": 30, "activityLevel": "moderate" }

// PUT /users/me
{ "sex": "female", "birthDate": "2000-01-01", "heightCm": 165, "activityLevel": "light" }
```

Przykładowa odpowiedź `POST /calculate`:

```json
{ "bmi": 24.7, "bmiCategory": "normal", "bmr": 1780, "tdee": 2759 }
```

Ograniczenia walidacji:

- `email` - poprawny adres (zapisywany małymi literami), `password` - 8-128 znaków,
- `sex` - `male` lub `female`,
- `weightKg` - 20-400, `heightCm` - 50-250, `age` - liczba całkowita 10-120,
- `activityLevel` - `sedentary`, `light`, `moderate`, `active`, `very_active`,
- `birthDate` - format `YYYY-MM-DD`.

Kody błędów: `400` - błędne dane, `401` - brak lub nieprawidłowy token albo dane logowania, `404` - nie znaleziono zasobu (także cudzego), `409` - e-mail już zarejestrowany.

## Przypadki testowe dla testera manualnego (TestCase)

Pełny opis kroków, warunków początkowych i oczekiwanych rezultatów: [docs/test-cases.md](docs/test-cases.md).

| ID    | Tytuł                                     |
| ----- | ----------------------------------------- |
| TC001 | Rejestracja nowego użytkownika            |
| TC002 | Rejestracja na zajęty adres e-mail        |
| TC003 | Logowanie poprawnymi danymi               |
| TC004 | Logowanie ze złym hasłem                  |
| TC005 | Obliczenie BMI, BMR i TDEE                |
| TC006 | Walidacja formularza kalkulatora          |
| TC007 | Zapis wyniku w historii                   |
| TC008 | Usunięcie wpisu z historii                |
| TC009 | Edycja profilu i uzupełnianie kalkulatora |
| TC010 | Wylogowanie i ochrona stron               |

## Technologie użyte w projekcie

Backend:

- TypeScript, Node.js
- [Hono](https://hono.dev) (serwer REST, JWT) z `@hono/node-server`
- [Drizzle ORM](https://orm.drizzle.team) + SQLite (`better-sqlite3`)
- [Zod](https://zod.dev) (walidacja)
- `@node-rs/argon2` (haszowanie haseł)
- Vitest (testy)

Frontend:

- TypeScript, [React](https://react.dev) 19, [Vite](https://vite.dev)
- [TanStack Router](https://tanstack.com/router) (routing)
- [Zustand](https://zustand.docs.pmnd.rs) (stan logowania), [Axios](https://axios-http.com) (klient API)
- Tailwind CSS, shadcn/ui, Recharts (wykresy)
- Vitest, Testing Library, jsdom (testy)
