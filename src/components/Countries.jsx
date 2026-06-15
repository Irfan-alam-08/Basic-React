import { use } from "react";
import Country from "./Country/Country";
import './countries.css';
import { useState } from "react";

const Countries = ({ CountriesPromise }) => {

    const [visitedCountries, setVisitedCountries]= useState([]);

    const [visitedFlags, setVisitedFlags] = useState([]);

    const handleVisitedCountries = (country) => {
        setVisitedCountries([...visitedCountries, country]);
        // setVisitedCountries(visitedCountries.concat(country));
        if (visitedCountries.includes(country)) {
            setVisitedCountries(visitedCountries.filter(c => c.ccn3.ccn3 !== country.ccn3.ccn3));
        }
    }
    
    const handleVisitedFlags = (flag) => {
        setVisitedFlags([...visitedFlags, flag]);
        if (visitedFlags.includes(flag)) {
            setVisitedFlags(visitedFlags.filter(f => f !== flag));
        }
    };

    const allCountriesData = use(CountriesPromise);
    const countries = allCountriesData.countries;

    return (
        <div>
            <h1>Countries are here : {countries.length + ' countries'}</h1>
            <p>Countries I visited:{visitedCountries.length}</p>
            <ol>
                {visitedCountries.map(country => <li key={country.ccn3.ccn3}>{country.name.common}</li>)}
            </ol>
            
            <div className="visited-flags">
                <p>Visited Flags:</p>
                {visitedFlags.map((flag, index) => (
                    <img className="visited-flag" key={index} src={flag} alt="Visited Flag"/>
                    
                ))}
                
            </div>

            <div className="countries">
                {
                    countries.map(country => <Country key={country.ccn3.ccn3} country={country} flag={country.flags.flags.png}
                    handleVisitedCountries={handleVisitedCountries} handleVisitedFlags={handleVisitedFlags}/>)
                }
            </div>
        </div>
    );
};

export default Countries;