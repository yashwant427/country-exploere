
import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [region, setRegion] = useState("");

  const [selectedCountry, setSelectedCountry] = useState(null);

  const [population, setPopulation] = useState(null);
  const [populationLoading, setPopulationLoading] = useState(false);

  const [area, setArea] = useState(null);
  const [areaLoading, setAreaLoading] = useState(false);

  // Fetch all countries
  useEffect(() => {
    fetch(
      "https://api.worldbank.org/v2/country?format=json&per_page=300"
    )
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch countries");
        }
        return response.json();
      })
      .then((result) => {
        setCountries(result[1] || []);
        setLoading(false);
      })
      .catch((error) => {
        console.log("Error:", error);
        setError("Failed to load countries. Please try again.");
        setLoading(false);
      });
  }, []);

  // Fetch population
  const getPopulation = (countryCode) => {
    setPopulationLoading(true);
    setPopulation(null);

    fetch(
      `https://api.worldbank.org/v2/country/${countryCode}/indicator/SP.POP.TOTL?format=json&mrnev=1`
    )
      .then((response) => {
        if (!response.ok) {
          throw new Error("Population request failed");
        }
        return response.json();
      })
      .then((result) => {
        setPopulation(result[1]?.[0]?.value || null);
        setPopulationLoading(false);
      })
      .catch((error) => {
        console.log("Population Error:", error);
        setPopulation(null);
        setPopulationLoading(false);
      });
  };

  // Fetch country area
  const getArea = (countryCode) => {
    setAreaLoading(true);
    setArea(null);

    fetch(
      `https://api.worldbank.org/v2/country/${countryCode}/indicator/AG.LND.TOTL.K2?format=json&mrnev=1`
    )
      .then((response) => {
        if (!response.ok) {
          throw new Error("Area request failed");
        }
        return response.json();
      })
      .then((result) => {
        setArea(result[1]?.[0]?.value || null);
        setAreaLoading(false);
      })
      .catch((error) => {
        console.log("Area Error:", error);
        setArea(null);
        setAreaLoading(false);
      });
  };

  // Search and region filter
  const filteredCounttries = countries.filter((country) => {
    const matchSearch = country.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchRegion =
      region === "" ||
      country.region.value.toLowerCase().includes(region.toLowerCase());

    return matchSearch && matchRegion;
  });

  // Clear filters
  const clearFilters = () => {
    setSearch("");
    setRegion("");
  };

  // Back to countries
  const goBack = () => {
    setSelectedCountry(null);
    setPopulation(null);
    setArea(null);
  };

  return (
    <div className="container">
      <h1>🌍 Country Explorer</h1>
      <p>Explore countries around the world</p>

      {/* Search */}
      <div className="search-box">
        <input
          type="text"
          placeholder="Search Country"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Region Filter */}
      <div className="filter">
        <select
          value={region}
          onChange={(e) => setRegion(e.target.value)}
        >
          <option value="">All Regions</option>
          <option value="South Asia">South Asia</option>
          <option value="East Asia & Pacific">East Asia & Pacific</option>
          <option value="Europe & Central Asia">Europe & Central Asia</option>
          <option value="Latin America & Caribbean">Latin America & Caribbean</option>
          <option value="Middle East & North Africa">Middle East & North Africa</option>
          <option value="North America">North America</option>
          <option value="Sub-Saharan Africa">Sub-Saharan Africa</option>
        </select>
      </div>

      {/* Clear Filters */}
      <button
        className="clear-filter-btn"
        onClick={clearFilters}
      >
        Clear Filters
      </button>

      {/* Error Message */}
      {error && <p className="error-message">{error}</p>}

      {/* Loading */}
      {loading && <p>Loading countries...</p>}

      {/* Countries */}
      {!loading && !error && (
        <div className="countries">
          {selectedCountry ? (
            <div className="country-details">
              <button onClick={goBack}>
                Back to Countries
              </button>

              <h2>{selectedCountry.name}</h2>

              <img
                src={`https://flagcdn.com/w320/${selectedCountry.iso2Code.toLowerCase()}.png`}
                alt={selectedCountry.name}
              />

              <p>Region: {selectedCountry.region.value}</p>

              <p>
                Capital: {selectedCountry.capitalCity || "Not available"}
              </p>

              <p>
                Population: {
                  populationLoading
                    ? "Loading..."
                    : population !== null
                      ? population.toLocaleString("en-IN")
                      : "Not available"
                }
              </p>

              <p>
                Country Code: {selectedCountry.iso2Code}
              </p>

              <p>
                Area: {
                  areaLoading
                    ? "Loading..."
                    : area !== null
                      ? `${area.toLocaleString("en-IN")} km²`
                      : "Not available"
                }
              </p>
            </div>
          ) : (
            filteredCounttries.length > 0 ? (
              filteredCounttries.map((country) => (
                <div
                  className="country-card"
                  key={country.id}
                  onClick={() => {
                    setSelectedCountry(country);
                    getPopulation(country.iso2Code);
                    getArea(country.iso2Code);
                  }}
                >
                  <img
                    src={`https://flagcdn.com/w320/${country.iso2Code.toLowerCase()}.png`}
                    alt={country.name}
                  />

                  <h2>{country.name}</h2>
                </div>
              ))
            ) : (
              <p>No countries found.</p>
            )
          )}
        </div>
      )}
    </div>
  );
}

export default App;
