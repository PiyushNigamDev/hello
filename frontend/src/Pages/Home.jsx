import { useLocation } from 'react-router-dom'
import Hero, { FlightDestinationExplorer } from '../Components/Hero'
import Offers from './Offers'
import FlagshipHotels from '../Components/Flagship'
import TravelBenefits from '../Components/TravelBenefits'
import WhyChooseUs from '../Components/WhyChooseUs'
import TrendingDestinations from '../Components/TrendingDestinations'
import BrowsePropertyType from "../Components/BrowsePropertyType";
import ExploreIndia from "../Components/ExploreIndia";
import WeekendDeals from "../Components/WeekendDeals";
import SearchResults from "../Components/SearchResults";

function Home() {
  const { pathname, search } = useLocation()
  const params = new URLSearchParams(search)
  const mode = pathname === '/' ? (params.get('mode') || 'all') : 'all'
  const isSearchPage = pathname === '/search'

  if (isSearchPage) return <SearchResults initialType={mode} />

  if (mode !== 'all') {
    return <>
      <Hero />
      {mode === 'flight' && (
        <div className="mx-auto max-w-[1200px] px-3 py-6 sm:px-6 lg:px-8">
          <FlightDestinationExplorer
            onCitySelect={(city) => window.dispatchEvent(new CustomEvent("flight-city-selected", { detail: city }))}
          />
        </div>
      )}
      <SearchResults initialType={mode} />
    </>
  }

  return (
    <>
      <Hero />
      <SearchResults initialType="all" />
      <Offers mode={mode} />
      {(mode === 'all' || mode === 'stay' || mode === 'villa' || mode === 'flight-hotel') && <BrowsePropertyType mode={mode} />}
      {(mode === 'all' || mode === 'stay' || mode === 'villa' || mode === 'flight-hotel') && <FlagshipHotels mode={mode} />}
      <TrendingDestinations mode={mode} />
      <TravelBenefits mode={mode} />
      <ExploreIndia mode={mode} />
      {(mode === 'all' || mode === 'stay' || mode === 'villa' || mode === 'flight-hotel') && <WeekendDeals mode={mode} />}
      <WhyChooseUs />
    </>
  )
}

export default Home;
