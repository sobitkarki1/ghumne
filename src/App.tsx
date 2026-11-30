import { useState, type FormEvent } from 'react'
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  Bus,
  CalendarDays,
  Check,
  ChevronDown,
  Clock3,
  Compass,
  Heart,
  MapPin,
  Minus,
  Plane,
  Plus,
  PlusCircle,
  Route,
  Sparkles,
  Trash2,
  UsersRound,
  Wallet,
  X,
} from 'lucide-react'
import './App.css'

type TravelMode = 'Bus' | 'Flight'
type RouteFilter = 'All' | TravelMode

type Destination = {
  name: string
  region: string
  tagline: string
  time: string
  fare: number
  flightFare?: number
  flightTime?: string
  scene: string
  badge: string
}

type RouteOption = {
  mode: TravelMode
  time: string
  price: number
  detail: string
}

type PlanItem = {
  id: string
  title: string
  detail: string
  amount: number
  mode: TravelMode
}

const destinations: Destination[] = [
  {
    name: 'Pokhara',
    region: 'Gandaki Province',
    tagline: 'Lakeside mornings & mountain air',
    time: '7–9 hrs',
    fare: 1400,
    flightFare: 5600,
    flightTime: '25 min',
    scene: 'pokhara',
    badge: 'MOST LOVED',
  },
  {
    name: 'Chitwan',
    region: 'Bagmati Province',
    tagline: 'Into the wild, at your own pace',
    time: '5–6 hrs',
    fare: 1800,
    flightFare: 5200,
    flightTime: '20 min',
    scene: 'chitwan',
    badge: 'WILD & WONDERFUL',
  },
  {
    name: 'Nagarkot',
    region: 'Bagmati Province',
    tagline: 'A sunrise worth waking up for',
    time: '1–2 hrs',
    fare: 700,
    scene: 'nagarkot',
    badge: 'CLOSE TO HOME',
  },
  {
    name: 'Bandipur',
    region: 'Gandaki Province',
    tagline: 'Slow days in a hilltop bazaar',
    time: '4–5 hrs',
    fare: 1200,
    scene: 'bandipur',
    badge: 'HIDDEN GEM',
  },
  {
    name: 'Lumbini',
    region: 'Lumbini Province',
    tagline: 'Quiet paths, centuries of stories',
    time: '7–9 hrs',
    fare: 2000,
    flightFare: 5900,
    flightTime: '40 min',
    scene: 'lumbini',
    badge: 'A DIFFERENT PACE',
  },
]

const formatNpr = (amount: number) => `NPR ${new Intl.NumberFormat('en-IN').format(amount)}`

function getLocalDateAfter(days: number) {
  const date = new Date()
  date.setDate(date.getDate() + days)
  date.setMinutes(date.getMinutes() - date.getTimezoneOffset())
  return date.toISOString().slice(0, 10)
}

function formatDate(value: string) {
  if (!value) return 'Choose a date'
  return new Date(`${value}T12:00:00`).toLocaleDateString('en', {
    day: 'numeric',
    month: 'short',
  })
}

function getRouteOptions(destination: Destination): RouteOption[] {
  const options: RouteOption[] = [
    {
      mode: 'Bus',
      time: destination.time,
      price: destination.fare,
      detail: 'Tourist bus · from Kathmandu',
    },
  ]

  if (destination.flightFare && destination.flightTime) {
    options.push({
      mode: 'Flight',
      time: destination.flightTime,
      price: destination.flightFare,
      detail: 'Domestic flight · one way',
    })
  }

  return options
}

function MountainScene() {
  return (
    <svg
      className="hero__landscape"
      viewBox="0 0 760 430"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="sky" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="#284f51" />
          <stop offset="100%" stopColor="#152f39" />
        </linearGradient>
        <linearGradient id="lake" x1="0" x2="0.8" y1="0" y2="1">
          <stop offset="0%" stopColor="#6d9d91" />
          <stop offset="100%" stopColor="#345c5a" />
        </linearGradient>
      </defs>
      <rect width="760" height="430" fill="url(#sky)" />
      <circle cx="542" cy="112" r="52" fill="#edc58b" opacity=".92" />
      <circle cx="542" cy="112" r="76" fill="#edc58b" opacity=".08" />
      <path d="M0 266 142 122l45 48 78-106 139 174 68-86 94 99 76-87 118 118v148H0Z" fill="#b4c9bd" opacity=".28" />
      <path d="m103 215 84-151 92 126-40-29-34 34-22-21-26 35Z" fill="#e5e8d9" opacity=".9" />
      <path d="M0 282 124 199l81 64 102-115 127 119 73-64 111 79 66-48 76 48v148H0Z" fill="#5c8076" />
      <path d="m257 223 50-75 64 72-33-19-24 19-17-13-20 18Z" fill="#dce0cf" opacity=".82" />
      <path d="M0 326 129 262l108 66 105-85 112 74 119-97 187 101v109H0Z" fill="#284c4b" />
      <path d="M0 332c146-24 254 26 380 3s238-15 380 12v83H0Z" fill="url(#lake)" />
      <path d="M362 360c91-14 189-11 275 1M420 382c56-7 121-4 178 1" stroke="#bfd3b7" strokeWidth="2" opacity=".3" fill="none" />
      <path d="M347 309c75 14 146-8 225-24" stroke="#edc58b" strokeWidth="2" strokeDasharray="4 9" opacity=".9" fill="none" />
      <circle cx="347" cy="309" r="5" fill="#f3d09a" />
      <circle cx="572" cy="285" r="5" fill="#f3d09a" />
    </svg>
  )
}

function DestinationArtwork({ scene }: { scene: string }) {
  return (
    <div className={`place-art place-art--${scene}`} aria-hidden="true">
      <span className="place-art__sun" />
      <span className="place-art__ridge place-art__ridge--back" />
      <span className="place-art__ridge place-art__ridge--front" />
      <span className="place-art__foreground" />
      <span className="place-art__grain" />
    </div>
  )
}

function App() {
  const [destinationName, setDestinationName] = useState('Pokhara')
  const [travelDate, setTravelDate] = useState(getLocalDateAfter(14))
  const [travellers, setTravellers] = useState(1)
  const [routeFilter, setRouteFilter] = useState<RouteFilter>('All')
  const [savedPlaces, setSavedPlaces] = useState<string[]>(['Bandipur'])
  const [showSavedOnly, setShowSavedOnly] = useState(false)
  const [plan, setPlan] = useState<PlanItem[]>([])
  const [searched, setSearched] = useState(false)
  const [notice, setNotice] = useState('')

  const selectedDestination =
    destinations.find((destination) => destination.name === destinationName) ?? destinations[0]
  const routeOptions = getRouteOptions(selectedDestination).filter(
    (option) => routeFilter === 'All' || option.mode === routeFilter,
  )
  const visibleDestinations = showSavedOnly
    ? destinations.filter((destination) => savedPlaces.includes(destination.name))
    : destinations
  const tripTotal = plan.reduce((total, item) => total + item.amount, 0)

  function scrollTo(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSearched(true)
    setShowSavedOnly(false)
    setNotice('')
    scrollTo('routes')
  }

  function chooseDestination(name: string) {
    setDestinationName(name)
    setRouteFilter('All')
    setSearched(true)
    setShowSavedOnly(false)
    scrollTo('planner')
  }

  function toggleSaved(name: string) {
    setSavedPlaces((current) =>
      current.includes(name) ? current.filter((place) => place !== name) : [...current, name],
    )
    setNotice(savedPlaces.includes(name) ? `${name} removed from your saved places.` : `${name} saved for later.`)
  }

  function addToPlan(option: RouteOption) {
    const id = `${selectedDestination.name}-${option.mode}`
    if (plan.some((item) => item.id === id)) return

    setPlan((current) => [
      ...current,
      {
        id,
        title: `${selectedDestination.name} by ${option.mode.toLowerCase()}`,
        detail: `${option.detail} · ${travellers} ${travellers === 1 ? 'traveller' : 'travellers'}`,
        amount: option.price * travellers,
        mode: option.mode,
      },
    ])
    setNotice(`${option.mode} fare added to your trip estimate.`)
  }

  function removeFromPlan(id: string) {
    setPlan((current) => current.filter((item) => item.id !== id))
    setNotice('Item removed from your trip.')
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <a
          className="brand"
          href="#top"
          aria-label="Ghumne home"
          onClick={(event) => {
            event.preventDefault()
            scrollTo('top')
          }}
        >
          <span className="brand__mark"><Compass size={21} strokeWidth={2.2} /></span>
          <span className="brand__word">ghumne<span>.</span></span>
          <span className="brand__origin">NEPAL, YOUR WAY</span>
        </a>

        <nav className="topnav" aria-label="Main navigation">
          <button className="topnav__link topnav__link--active" onClick={() => scrollTo('discover')}>
            Discover
          </button>
          <button className="topnav__link" onClick={() => scrollTo('planner')}>My trip</button>
          <button
            className={`topnav__link topnav__saved ${showSavedOnly ? 'topnav__link--active' : ''}`}
            onClick={() => {
              setShowSavedOnly((current) => !current)
              scrollTo('escapes')
            }}
            aria-pressed={showSavedOnly}
          >
            Saved <span className="saved-count">{savedPlaces.length}</span>
          </button>
        </nav>

        <button className="topbar__cta" onClick={() => scrollTo('planner')}>
          Plan a trip <ArrowUpRight size={15} />
        </button>
      </header>

      <main id="top">
        <div className="page-grid">
          <div className="main-column">
            <section className="welcome" id="discover">
              <div>
                <p className="eyebrow"><span className="eyebrow__dot" /> A LITTLE CLOSER TO SOMEWHERE</p>
                <h1>Out there is<br />closer than <em>you think.</em></h1>
                <p className="welcome__copy">
                  Find your way around Nepal — the good routes, the right pace, and room for the unexpected.
                </p>
              </div>
              <div className="welcome__note">
                <span className="welcome__note-icon"><Sparkles size={16} /></span>
                <span>Small trips.<br /><strong>Big feelings.</strong></span>
              </div>
            </section>

            <section className="hero" aria-label="Explore Nepal">
              <MountainScene />
              <div className="hero__veil" />
              <div className="hero__copy">
                <span className="hero__kicker"><span className="hero__kicker-dot" /> THE LONG WAY IS THE GOOD WAY</span>
                <h2>Make room<br />for <em>wonder.</em></h2>
                <p>One beautiful detour at a time.</p>
                <button className="hero__button" onClick={() => scrollTo('escapes')}>
                  Find your somewhere <ArrowRight size={15} />
                </button>
              </div>
              <div className="hero__caption">
                <span>28°12' N&nbsp; 83°59' E</span>
                <span className="hero__caption-divider" />
                <span>POKHARA, NEPAL</span>
              </div>
              <div className="hero__season">
                <span className="hero__season-icon"><Sparkles size={14} /></span>
                <span>Clear skies season<br /><strong>October – November</strong></span>
              </div>
            </section>

            <section className="route-search" id="planner">
              <div className="route-search__heading">
                <div>
                  <p className="eyebrow">START WITH THE GETTING THERE</p>
                  <h2>Where to next?</h2>
                </div>
                <span className="route-search__origin"><MapPin size={14} /> Kathmandu, Nepal</span>
              </div>

              <form className="search-form" onSubmit={handleSearch}>
                <label className="form-field form-field--destination">
                  <span className="form-field__label">I want to go to</span>
                  <span className="form-field__control">
                    <MapPin size={16} />
                    <select
                      aria-label="Destination"
                      value={destinationName}
                      onChange={(event) => {
                        setDestinationName(event.target.value)
                        setRouteFilter('All')
                      }}
                    >
                      {destinations.map((destination) => (
                        <option key={destination.name} value={destination.name}>{destination.name}</option>
                      ))}
                    </select>
                    <ChevronDown className="form-field__chevron" size={15} />
                  </span>
                </label>

                <span className="search-form__divider" />

                <label className="form-field form-field--date">
                  <span className="form-field__label">Leaving on</span>
                  <span className="form-field__control">
                    <CalendarDays size={16} />
                    <input
                      type="date"
                      aria-label="Leaving date"
                      min={getLocalDateAfter(0)}
                      value={travelDate}
                      onChange={(event) => setTravelDate(event.target.value)}
                    />
                  </span>
                </label>

                <span className="search-form__divider search-form__divider--second" />

                <div className="form-field form-field--travellers">
                  <span className="form-field__label">Who's going</span>
                  <div className="traveller-control">
                    <UsersRound size={16} />
                    <span className="traveller-control__count">{travellers} {travellers === 1 ? 'person' : 'people'}</span>
                    <button
                      className="traveller-control__button"
                      type="button"
                      aria-label="Remove one traveller"
                      disabled={travellers <= 1}
                      onClick={() => setTravellers((count) => Math.max(1, count - 1))}
                    >
                      <Minus size={13} />
                    </button>
                    <button
                      className="traveller-control__button"
                      type="button"
                      aria-label="Add one traveller"
                      disabled={travellers >= 9}
                      onClick={() => setTravellers((count) => Math.min(9, count + 1))}
                    >
                      <Plus size={13} />
                    </button>
                  </div>
                </div>

                <button className="search-form__submit" type="submit">
                  <span>Find routes</span><ArrowRight size={16} />
                </button>
              </form>
            </section>

            <section className="routes-section" id="routes">
              <div className="section-heading">
                <div>
                  <p className="eyebrow">{searched ? 'A FEW WAYS TO GET THERE' : 'YOUR ROUTE STARTS HERE'}</p>
                  <h2>{searched ? `Kathmandu to ${selectedDestination.name}` : 'A good way to get there'}</h2>
                  <p className="section-heading__sub">{selectedDestination.region} <span>·</span> {selectedDestination.tagline}</p>
                </div>
                <div className="route-filters" role="group" aria-label="Filter routes by transport">
                  {(['All', 'Bus', 'Flight'] as const).map((filter) => (
                    <button
                      key={filter}
                      className={`route-filter ${routeFilter === filter ? 'route-filter--active' : ''}`}
                      onClick={() => setRouteFilter(filter)}
                      aria-pressed={routeFilter === filter}
                    >
                      {filter === 'All' ? 'All' : filter === 'Bus' ? 'Road' : 'Air'}
                    </button>
                  ))}
                </div>
              </div>

              <div className="route-list">
                {routeOptions.length > 0 ? routeOptions.map((option, index) => {
                  const itemId = `${selectedDestination.name}-${option.mode}`
                  const isAdded = plan.some((item) => item.id === itemId)
                  const Icon = option.mode === 'Bus' ? Bus : Plane

                  return (
                    <article className={`route-card ${index === 0 ? 'route-card--recommended' : ''}`} key={option.mode}>
                      <span className={`route-card__icon route-card__icon--${option.mode.toLowerCase()}`}><Icon size={18} /></span>
                      <div className="route-card__main">
                        <div className="route-card__title-row">
                          <h3>{option.mode === 'Bus' ? 'Take the scenic road' : 'Take the quick way'}</h3>
                          {index === 0 && <span className="route-card__tag">LOCAL FAVOURITE</span>}
                        </div>
                        <p>{option.detail}</p>
                      </div>
                      <div className="route-card__duration">
                        <Clock3 size={14} /><span>{option.time}</span>
                      </div>
                      <div className="route-card__price">
                        <strong>{formatNpr(option.price * travellers)}</strong>
                        <span>{travellers > 1 ? `for ${travellers}` : 'per person'}</span>
                      </div>
                      <button
                        className={`route-card__add ${isAdded ? 'route-card__add--added' : ''}`}
                        onClick={() => addToPlan(option)}
                        disabled={isAdded}
                      >
                        {isAdded ? <><Check size={14} /> Added</> : <><Plus size={14} /> Add</>}
                      </button>
                    </article>
                  )
                }) : (
                  <div className="route-empty">
                    <Plane size={18} />
                    <span>No air routes in this comparison. Try the road option instead.</span>
                    <button onClick={() => setRouteFilter('All')}>Show all routes</button>
                  </div>
                )}
              </div>
              <p className="estimate-note"><span>i</span> Fares and travel times are indicative estimates, not live schedules. Confirm locally before booking.</p>
            </section>

            <section className="escapes-section" id="escapes">
              <div className="section-heading escapes-heading">
                <div>
                  <p className="eyebrow">{showSavedOnly ? 'YOUR LITTLE WISH LIST' : 'GOOD PLACES, GOOD TIMING'}</p>
                  <h2>{showSavedOnly ? 'Saved for a someday' : 'A few places to begin'}</h2>
                </div>
                {!showSavedOnly && (
                  <button
                    className="text-link"
                    onClick={() => {
                      setShowSavedOnly(true)
                      scrollTo('escapes')
                    }}
                  >
                    Your saved places <ArrowRight size={14} />
                  </button>
                )}
              </div>

              {visibleDestinations.length > 0 ? (
                <div className="destination-grid">
                  {visibleDestinations.map((destination) => {
                    const isSaved = savedPlaces.includes(destination.name)
                    return (
                      <article
                        className={`destination-card ${destinationName === destination.name ? 'destination-card--selected' : ''}`}
                        key={destination.name}
                      >
                        <button
                          className="destination-card__select"
                          aria-label={`Explore ${destination.name}`}
                          onClick={() => chooseDestination(destination.name)}
                        >
                          <DestinationArtwork scene={destination.scene} />
                          <span className="destination-card__badge">{destination.badge}</span>
                          <span className="destination-card__title">{destination.name}</span>
                          <span className="destination-card__region">{destination.region}</span>
                          <span className="destination-card__details">
                            <span><Clock3 size={12} /> {destination.time}</span>
                            <span>from {formatNpr(destination.fare)}</span>
                          </span>
                        </button>
                        <button
                          className={`destination-card__save ${isSaved ? 'destination-card__save--active' : ''}`}
                          aria-label={isSaved ? `Remove ${destination.name} from saved places` : `Save ${destination.name}`}
                          aria-pressed={isSaved}
                          onClick={() => toggleSaved(destination.name)}
                        >
                          <Heart size={16} fill={isSaved ? 'currentColor' : 'none'} />
                        </button>
                      </article>
                    )
                  })}
                </div>
              ) : (
                <div className="saved-empty">
                  <Bookmark size={18} />
                  <span>Nothing tucked away just yet. Save a place that catches your eye.</span>
                  <button onClick={() => setShowSavedOnly(false)}>See all places</button>
                </div>
              )}
            </section>
          </div>

          <aside className="side-column" aria-label="Trip planning tools">
            <section className="trip-card">
              <div className="trip-card__topline">
                <div>
                  <p className="eyebrow">YOUR LITTLE ESCAPE</p>
                  <h2>Trip sketch</h2>
                </div>
                <span className="trip-card__badge"><span /> IN THE MAKING</span>
              </div>

              <div className="trip-card__destination">
                <div className="trip-card__destination-icon"><MapPin size={16} /></div>
                <div>
                  <span>HEADING TO</span>
                  <strong>{selectedDestination.name}</strong>
                </div>
                <button
                  className="trip-card__change"
                  aria-label="Choose another destination"
                  onClick={() => scrollTo('planner')}
                >
                  <ArrowUpRight size={15} />
                </button>
              </div>

              <div className="trip-card__details">
                <div><CalendarDays size={14} /><span>{formatDate(travelDate)}</span></div>
                <span className="trip-card__detail-divider" />
                <div><UsersRound size={14} /><span>{travellers} {travellers === 1 ? 'traveller' : 'travellers'}</span></div>
              </div>

              <div className="trip-card__rule" />

              <div className="trip-card__items-heading">
                <span>YOUR PLAN <b>{plan.length}</b></span>
                {plan.length > 0 && (
                  <button className="clear-plan" onClick={() => {
                    setPlan([])
                    setNotice('Your trip sketch is clear and ready for a fresh start.')
                  }}>
                    <Trash2 size={12} /> Clear
                  </button>
                )}
              </div>

              {plan.length > 0 ? (
                <ul className="plan-list">
                  {plan.map((item) => {
                    const Icon = item.mode === 'Bus' ? Bus : Plane
                    return (
                      <li className="plan-item" key={item.id}>
                        <span className={`plan-item__icon plan-item__icon--${item.mode.toLowerCase()}`}><Icon size={15} /></span>
                        <span className="plan-item__copy">
                          <strong>{item.title}</strong>
                          <span>{item.detail}</span>
                        </span>
                        <span className="plan-item__amount">{formatNpr(item.amount)}</span>
                        <button
                          className="plan-item__remove"
                          aria-label={`Remove ${item.title}`}
                          onClick={() => removeFromPlan(item.id)}
                        ><X size={14} /></button>
                      </li>
                    )
                  })}
                </ul>
              ) : (
                <div className="trip-empty">
                  <div className="trip-empty__illustration">
                    <span /><span /><span />
                    <ArrowDownRight size={17} />
                  </div>
                  <strong>Good trips start somewhere.</strong>
                  <p>Add a route and we’ll keep a running estimate for you.</p>
                  <button onClick={() => scrollTo('routes')}><PlusCircle size={14} /> Add your first route</button>
                </div>
              )}

              <div className="trip-card__budget">
                <div className="budget-label"><span><Wallet size={14} /> Rough trip total</span><span>ESTIMATE</span></div>
                <div className="budget-total">{tripTotal > 0 ? formatNpr(tripTotal) : 'NPR —'}</div>
                <p>Transport estimate for {travellers} {travellers === 1 ? 'traveller' : 'travellers'}</p>
              </div>

              <p className="trip-card__footnote">
                A starting point, not a quote. Add your route first, then plan the little things.
              </p>
            </section>

            <section className="local-note">
              <span className="local-note__icon"><Sparkles size={16} /></span>
              <div>
                <p className="eyebrow">A NOTE FROM THE TRAIL</p>
                <strong>Leave a little room for detours.</strong>
                <span>The best bits rarely make the itinerary.</span>
              </div>
              <Route className="local-note__route" size={49} strokeWidth={1} />
            </section>

            <div className="side-meta">
              <span>Made for curious feet in Nepal</span>
              <span>All fares shown in NPR</span>
            </div>
          </aside>
        </div>
      </main>

      <footer className="footer">
        <a className="footer__brand" href="#top" onClick={(event) => {
          event.preventDefault()
          scrollTo('top')
        }}>ghumne<span>.</span></a>
        <span>A little more Nepal, one trip at a time.</span>
        <span>Indicative information · Verify locally before travelling</span>
      </footer>

      <div className={`notice ${notice ? 'notice--visible' : ''}`} role="status" aria-live="polite">
        <span className="notice__icon"><Check size={14} /></span>
        <span>{notice}</span>
        <button aria-label="Dismiss notification" onClick={() => setNotice('')}><X size={14} /></button>
      </div>
    </div>
  )
}

export default App
