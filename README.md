# Shopping Cart App - Zadanie Rekrutacyjne

Aplikacja e-commerce z koszykiem zakupowym zbudowana w React + TypeScript z użyciem Redux Toolkit i React Query.

## Stack technologiczny

- React 18.3
- TypeScript 5.6
- Vite 5.4
- Redux Toolkit 2.2
- React Query (TanStack Query)
- React Router DOM 6.26
- Tailwind CSS 3
- Material UI Icons
- Fake Store API

## Instalacja i uruchomienie

```bash
git clone <URL_REPOZYTORIUM>
cd shopping-cart-app
npm install
npm run dev
```

aplikacja dostępna pod: http://localhost:5173

## Funkcjonalności Routing

### Home (/) – strona główna z losowym produktem

- Losowy produkt z API

- Możliwość dodania do koszyka

- Nawigacja

- Sticky navbar na górze

- Aktywny link podświetlony

### Products (/products) – lista wszystkich produktów

- Pobieranie produktów z API (https://fakestoreapi.com/)

- Wyświetlanie: zdjęcie, tytuł, cena, kategoria, ocena

- Sortowanie: domyślne, alfabetycznie, po cenie

- Stan ładowania z animacją spinnera

- Koszyk (Redux Toolkit + localStorage)

- Dodawanie/usuwanie produktów

- Zmiana ilości (+/-)

- Ikona koszyka w navbar z badge liczby produktów

- Persystencja po odświeżeniu strony
