import { useState } from "react";
import ActorList from "./ActorList.jsx";
import ActorsToolbar from "./ActorsToolbar.jsx";
import { actors } from "../data/actors.js";

function ActorsPage() {
  const [search, setSearch] = useState("");
  const [onlyOscarWinners, setOnlyOscarWinners] = useState(false);
  const [country, setCountry] = useState("all");

  const countries = [...new Set(actors.map((actor) => actor.country))];
  const popular = actors.filter((actor) => actor.popularity >= 90);
  const query = search.trim().toLowerCase();

  const visibleActors = actors.filter((actor) => {
    const matchesName = actor.name.toLowerCase().includes(query);
    const matchesOscar = !onlyOscarWinners || actor.oscars > 0;
    const matchesCountry = country === "all" || actor.country === country;

    return matchesName && matchesOscar && matchesCountry;
  });

  return (
    <>
      <section className="page__intro">
        <h1>השחקנים</h1>
        <p>מי משחק בסרטים שבקטלוג שלנו.</p>
      </section>

      <ActorList title="שחקנים פופולריים" actors={popular} />

      <div className="toolbar">
        <ActorsToolbar
          search={search}
          onSearchChange={setSearch}
          country={country}
          countries={countries}
          onCountryChange={setCountry}
        />

        <button
          type="button"
          className={onlyOscarWinners ? "btn btn--active" : "btn"}
          onClick={() => setOnlyOscarWinners((current) => !current)}
        >
          רק זוכי אוסקר
        </button>
      </div>

      <ActorList title="כל השחקנים" actors={visibleActors} />
    </>
  );
}

export default ActorsPage;