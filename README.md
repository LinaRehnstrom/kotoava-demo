# Kotoava — Vuorojen toiminnanohjaus ja poikkeustilanteiden hallinta (Demo)

 Kevyt toiminnanohjausnäkymä kotisiivousvuorojen hallintaan ja nopeaan reagointiin äkillisissä poikkeustilanteissa (esim. työntekijän sairastuminen kesken työpäivän).

**Live-demo:** https://kotoava-demo.vercel.app/

## Käynnistysohje (paikallinen ajo)

Vaatimukset: **Node.js** (v18 tai uudempi) ja **npm**.

1. Kloonaa repositorio tai pura ZIP-paketti ja siirry projektikansioon:
   ```bash
   git clone [https://github.com/LinaRehnstrom/kotoava-demo.git](https://github.com/LinaRehnstrom/kotoava-demo.git)
   cd kotoava-demo

2. Asenna riippuvuudet:
  npm install

3. Käynnistä kehityspalvelin:
  npm run dev

4. Avaa selaimessa osoite http://localhost:5173.
  Tuotantoversio rakennetaan komennolla npm run build.

Mitä sovelluksessa voi testata?

  * Sairaustapauksen simulointi: Merkitse siivooja sairaaksi (Sairas) sivupalkista -> järjestelmä vapauttaa hänen avoimet vuoronsa uudelleenjaettaviksi (Tarvitsee sijaisen).

  * Sijaisen valinta ja validointi: Valitse vapaa työntekijä avoimeen vuoroon -> sovellus tarkistaa päällekkäisyydet aikataulussa ja estää tuplabuukkaukset.

  * Asiakasviestintä: Jos sijaista ei löydy, vuoron voi merkitä tilaan Asiakkaaseen otettu yhteys (Ilmoita asiakkaalle).