import './Country.css';
import { useState } from 'react';

const Country = ({ country, flag, handleVisitedCountries, handleVisitedFlags }) => {

    const [visited, setVisited] = useState(false);

    const handleVisit = () => {

        // setVisited(visited? false : true);


        // if (visited) {
        //     setVisited(false);
        // } else {
        //     setVisited(true);
        // }

        // toggle- shorter way to write above code
        setVisited(!visited);
        handleVisitedCountries(country);
        handleVisitedFlags(flag);
    }
    return (
        <div className={`country ${visited && 'toggle-button-effect'}`}>
            <img src={flag} alt={flag.alt} />
            <h2>Name: {country.name.common}</h2>
            <p>Capital: {country.capital.capital}</p>
            <p>Population: {country.population.population} {country.population.population > 3000000 ? '(Large Population)' : '(Normal Population)'}</p>
            <button onClick={handleVisit}>
                {visited ? 'Visited' : 'Mark as Visited'}
            </button>
        </div>
    );
};

export default Country;