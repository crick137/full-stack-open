import { useState, useEffect } from 'react'
import axios from 'axios'

const Country = ({ country }) => {
  return (
    <div>
      <h1>{country.name.common}</h1>
      <p>capital {country.capital?.[0]}</p>
      <p>area {country.area}</p>
      <h2>languages</h2>
      <ul>
        {Object.values(country.languages || {}).map(language => (
          <li key={language}>{language}</li>
        ))}
      </ul>
      <img src={country.flags.png} alt={`flag of ${country.name.common}`} />
    </div>
  )
}

const App = () => {
  const [countries, setCountries] = useState([])
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(null)

  useEffect(() => {
    axios
      .get('https://studies.cs.helsinki.fi/restcountries/api/all')
      .then(response => {
        setCountries(response.data)
      })
  }, [])

  const handleQueryChange = (event) => {
    setQuery(event.target.value)
    setSelected(null)
  }

  const filtered = query
    ? countries.filter(country =>
        country.name.common.toLowerCase().includes(query.toLowerCase())
      )
    : []

  if (selected) {
    return (
      <div>
        find countries <input value={query} onChange={handleQueryChange} />
        <Country country={selected} />
      </div>
    )
  }

  if (query && filtered.length > 10) {
    return (
      <div>
        find countries <input value={query} onChange={handleQueryChange} />
        <p>Too many matches, specify another filter</p>
      </div>
    )
  }

  if (filtered.length === 1) {
    return (
      <div>
        find countries <input value={query} onChange={handleQueryChange} />
        <Country country={filtered[0]} />
      </div>
    )
  }

  return (
    <div>
      find countries <input value={query} onChange={handleQueryChange} />
      {filtered.map(country => (
        <p key={country.cca3}>
          {country.name.common}{' '}
          <button onClick={() => setSelected(country)}>show</button>
        </p>
      ))}
    </div>
  )
}

export default App
