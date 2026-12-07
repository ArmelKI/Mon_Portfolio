import { memo, useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, BusFront, Globe2, MapPin, Plane } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { journeyTimeline } from '../../data/chapters';
import { atlasStops, mapHeight, mapPoint, mapWidth, photos, places, projection, views } from '../../data/journey-atlas';
import './journey-room.css';

const stops = atlasStops.map(stop => ({ ...journeyTimeline.find(step => step.id === stop.id), ...stop, location: places[stop.at] }));
const frames = Object.fromEntries(Object.entries(views).map(([id, view]) => [id, projection(view)]));
const limit = (value) => Math.max(0, Math.min(1, value));
const curve = (value) => value * value * (3 - 2 * value);
const departAt = .27;
const arriveAt = .73;

function blendFrames(start, end, position) {
  return Object.fromEntries(Object.keys(start).map(key => [key, start[key] + (end[key] - start[key]) * curve(position)]));
}

function getMapFrame(index, progress, overview, reducedMotion) {
  if (overview) return frames.world;
  const destination = stops[index].location.region;
  const origin = stops[index - 1]?.location.region ?? destination;
  if (origin === destination || reducedMotion) return frames[destination];
  if (progress < departAt) return blendFrames(frames[origin], frames.world, progress / departAt);
  if (progress < arriveAt) return frames.world;
  return blendFrames(frames.world, frames[destination], (progress - arriveAt) / (1 - arriveAt));
}

function leg(from, to, frame, progress = 1) {
  const [x1, y1] = mapPoint(from, frame);
  const [x2, y2] = mapPoint(to, frame);
  const local = from.region === to.region;
  const peak = local ? (from.lat + to.lat) / 2 : Math.min(66, Math.max(from.lat, to.lat) + 13);
  const [middleX, middleY] = mapPoint({ lon: (from.lon + to.lon) / 2, lat: peak }, frame);
  const controlX = x1 + (middleX - x1) * progress;
  const controlY = y1 + (middleY - y1) * progress;
  const tailX = middleX + (x2 - middleX) * progress;
  const tailY = middleY + (y2 - middleY) * progress;
  const x = controlX + (tailX - controlX) * progress;
  const y = controlY + (tailY - controlY) * progress;
  return {
    path: `M${x1} ${y1}Q${middleX} ${middleY} ${x2} ${y2}`,
    segment: `M${x1} ${y1}Q${controlX} ${controlY} ${x} ${y}`,
    x, y,
    angle: Math.atan2(tailY - controlY, tailX - controlX) * 180 / Math.PI,
  };
}

function useStoryScroll(list) {
  const [state, setState] = useState({ index: 0, progress: 1 });
  useEffect(() => {
    let frame = 0;
    const panels = Array.from(list.current.children);
    function measure() {
      frame = 0;
      const line = window.innerHeight * (window.innerWidth <= 720 ? .52 : .66);
      let index = 0;
      let position = panels[0].getBoundingClientRect();
      for (let i = 1; i < panels.length; i++) {
        const next = panels[i].getBoundingClientRect();
        if (next.top > line) break;
        index = i;
        position = next;
      }
      const progress = index === 0 ? 1 : Math.round(100 * limit((line - position.top) / Math.min(position.height, window.innerHeight * .58))) / 100;
      setState(previous => previous.index === index && previous.progress === progress ? previous : { index, progress });
    }
    function schedule() { if (!frame) frame = requestAnimationFrame(measure); }
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    schedule();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [list]);
  return state;
}

const AtlasLand = memo(function AtlasLand({ countries, region }) {
  const highlightedCountries = views[region].countries;
  return countries.map(country => <path key={country.id} d={country.d}
    className={highlightedCountries.includes(country.id) ? 'atlas-land atlas-land-current' : 'atlas-land'}
    vectorEffect="non-scaling-stroke" />);
});

function Atlas({ index, progress, overview, reducedMotion, countries }) {
  const current = stops[index];
  const frame = getMapFrame(index, progress, overview, reducedMotion);
  const previous = stops[index - 1];
  const longHaul = previous && previous.location.region !== current.location.region;
  const travel = overview || reducedMotion ? 1 : longHaul ? limit((progress - departAt) / (arriveAt - departAt)) : limit(progress / .83);
  const route = previous && leg(previous.location, current.location, frame, travel);
  const viewScale = frame.xScale;
  const gridStep = viewScale < 8 ? 20 : viewScale < 30 ? 5 : 1;
  const grid = [];
  const longitude = -frame.x / viewScale;
  const latitude = frame.y / frame.yScale;
  const firstLongitude = Math.floor(longitude / gridStep) * gridStep;
  const firstLatitude = Math.ceil(latitude / gridStep) * gridStep;
  for (let lon = firstLongitude; lon < longitude + mapWidth / viewScale; lon += gridStep) {
    const x = mapPoint({ lon, lat: 0 }, frame)[0];
    grid.push(<path key={'lon' + lon} d={`M${x} 0v${mapHeight}`} />);
  }
  for (let lat = firstLatitude; lat > latitude - mapHeight / frame.yScale; lat -= gridStep) {
    const y = mapPoint({ lon: 0, lat }, frame)[1];
    grid.push(<path key={'lat' + lat} d={`M0 ${y}h${mapWidth}`} />);
  }
  const isWide = viewScale < 9;
  const visiblePlaces = Object.entries(places).filter(([id, place]) => isWide
    ? id === current.at || ['chiba', 'bobo', 'nancy'].includes(id)
    : place.region === current.location.region || place.region === previous?.location.region);
  const labelPositions = [];
  const pins = visiblePlaces.sort(([first], [second]) => Number(second === current.at) - Number(first === current.at));
  const travelling = route && travel > 0 && travel < 1;
  return <svg className="journey-atlas-map" viewBox={`0 0 ${mapWidth} ${mapHeight}`} preserveAspectRatio={overview ? 'xMidYMid meet' : 'xMidYMid slice'} aria-hidden="true">
    <rect width={mapWidth} height={mapHeight} className="atlas-sea" />
    <g className="atlas-grid">{grid}</g>
    <g transform={`translate(${frame.x} ${frame.y}) scale(${frame.xScale} ${frame.yScale})`}>
      <AtlasLand countries={countries} region={current.location.region} />
    </g>
    {overview && stops.slice(1).map((stop, step) => <path key={stop.id} d={leg(stops[step].location, stop.location, frame).path} className="atlas-travel atlas-travel-history" />)}
    {route && !overview && travel < 1 && <path d={route.path} className="atlas-travel atlas-travel-ahead" />}
    {route && travel > 0 && <path d={route.segment} className="atlas-travel atlas-travel-past" />}
    {pins.map(([id, place]) => {
      const [x, y] = mapPoint(place, frame);
      const active = id === current.at;
      if (x < 10 || x > mapWidth - 10 || y < 15 || y > mapHeight - 15) return null;
      const labelWidth = place.name.length * 12;
      const dx = x > mapWidth - labelWidth - 15 ? -12 : x < labelWidth + 15 ? 12 : place.dx;
      const left = dx < 0 ? x + dx - labelWidth : x + dx;
      const top = y + place.dy - 21;
      const showLabel = active || !labelPositions.some(other => left < other.right + 8 && left + labelWidth + 8 > other.left && top < other.bottom + 5 && top + 25 > other.top);
      if (showLabel) labelPositions.push({ left, right: left + labelWidth, top, bottom: top + 24 });
      return <g className={active ? 'atlas-pin atlas-pin-current' : 'atlas-pin'} key={id} transform={`translate(${x} ${y})`}>
        {active && <circle r={10} className="atlas-pin-halo" />}
        <circle r={active ? 4.5 : 3.2} />
        {showLabel && <text x={dx} y={place.dy} textAnchor={dx < 0 ? 'end' : 'start'}>{place.name}</text>}
      </g>;
    })}
    {travelling && <g className="atlas-traveller" transform={`translate(${route.x} ${route.y})`}>
      <circle r={15} />
      {longHaul
        ? <g transform={`rotate(${route.angle + 45})`}><Plane x={-10} y={-10} width={20} height={20} /></g>
        : <BusFront x={-10} y={-10} width={20} height={20} />}
    </g>}
  </svg>;
}

function StopPhoto({ photo }) {
  const { name, width, height, author, license, source } = photos[photo];
  return <figure className="journey-photo">
    <img src={`/assets/images/journey/${photo}.webp`} alt={name} width={width} height={height} loading="lazy" decoding="async" />
    <figcaption>{name} <span>· <a href={source}>{author}</a> · <a href={`https://creativecommons.org/licenses/by-sa/${license}/`}>CC BY-SA {license}</a></span></figcaption>
  </figure>;
}

export default function JourneyRoom({ onRead }) {
  const { language } = useLanguage();
  const fr = language === 'fr';
  const list = useRef(null);
  const stopIndex = useRef(null);
  const { index, progress } = useStoryScroll(list);
  const [overview, setOverview] = useState(false);
  const [mapOpen, setMapOpen] = useState(true);
  const [countries, setCountries] = useState([]);
  const [reducedMotion, setReducedMotion] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
  const active = stops[index];
  const departure = stops[index - 1]?.location.name;
  useEffect(() => {
    let active = true;
    import('../../data/journey-geography.json').then(geography => {
      if (active) setCountries(geography.default);
    }).catch(() => { /* The stops and simplified route remain visible. */ });
    return () => { active = false; };
  }, []);
  useEffect(() => {
    const motionSetting = matchMedia('(prefers-reduced-motion: reduce)');
    const update = event => setReducedMotion(event.matches);
    motionSetting.addEventListener('change', update);
    return () => motionSetting.removeEventListener('change', update);
  }, []);

  function jumpToStop(id) {
    stopIndex.current.open = false;
    document.getElementById(`escale-${id}`)?.focus({ preventScroll: true });
  }

  return <section id="chapitres" className="journey-room" aria-labelledby="journey-room-title">
    <header className="journey-room-intro">
      <div className="journey-title-block">
        <p className="journey-room-kicker">{fr ? 'Parcours' : 'Journey'} <span aria-hidden="true">/</span> {fr ? 'Depuis 2016' : 'Since 2016'}</p>
        <h1 id="journey-room-title">{fr ? <>De Toussiana<br />à <em>l’ingénierie.</em></> : <>From Toussiana<br />to <em>engineering.</em></>}</h1>
        <p>{fr ? 'De l’internat au Burkina Faso aux olympiades de Chiba, puis aux projets et à l’IA.' : 'From boarding school in Burkina Faso to the olympiad in Chiba, then software and AI.'}</p>
        <div className="journey-entry-links">
          <a className="journey-start" href="#voyage">{fr ? 'Suivre le parcours' : 'Follow the journey'} <ArrowDown size={18} aria-hidden="true" /></a>
          <a href="#chronologie">{fr ? 'Voir la chronologie' : 'View the timeline'} <ArrowDownRight size={16} aria-hidden="true" /></a>
        </div>
      </div>
      <figure className="journey-cover-photo">
        <img src="/assets/images/armel-portrait.webp" alt="Armel Stéphane Novak KI" width="1200" height="1200" decoding="async" fetchPriority="high" />
        <figcaption>Armel Stéphane Novak KI</figcaption>
      </figure>
    </header>
    <div id="voyage" className="journey-sequence">
      <aside className="journey-atlas" data-stop={active.id} data-overview={overview} data-expanded={mapOpen} aria-label={fr ? 'Carte du parcours' : 'Journey map'}>
        <div className="journey-atlas-heading">
          <div><p>{fr ? 'Sur la carte' : 'On the map'}</p><strong>{active.location.name}</strong></div>
          <div className="journey-map-controls">
            <button type="button" className="journey-map-overview" aria-pressed={overview} onClick={() => setOverview(value => !value)}><Globe2 size={17} aria-hidden="true" />{fr ? 'Vue d’ensemble' : 'Overview'}</button>
            <button type="button" className="journey-map-toggle" aria-expanded={mapOpen} aria-controls="journey-map-panel" onClick={() => setMapOpen(value => !value)}>{mapOpen ? (fr ? 'Replier' : 'Collapse') : (fr ? 'Carte' : 'Map')}</button>
          </div>
        </div>
        <div className="journey-map-progress">
          <progress value={index + 1} max={stops.length} aria-label={fr ? 'Progression dans le parcours' : 'Journey progress'} />
          <span aria-hidden="true">{index + 1} / {stops.length}</span>
        </div>
        <div id="journey-map-panel">
          <Atlas index={index} progress={progress} overview={overview} reducedMotion={reducedMotion} countries={countries} />
          <p className="journey-map-leg">
            {departure ? <><span>{departure}</span><ArrowRight size={14} aria-hidden="true" /><strong>{active.location.name}</strong></>
              : <span>{fr ? 'Burkina Faso · Départ du récit' : 'Burkina Faso · The journey begins'}</span>}
          </p>
          <div className="journey-atlas-footer">
            <a href="https://www.naturalearthdata.com/">Natural Earth</a><a href="https://www.geonames.org/">GeoNames</a>
          </div>
        </div>
        <details className="journey-atlas-index" ref={stopIndex}>
          <summary>{fr ? 'Aller à une étape' : 'Jump to a stop'}</summary>
          <nav aria-label={fr ? 'Étapes du voyage' : 'Travel stops'}>{stops.map(stop => <a key={stop.id} href={`#escale-${stop.id}`}
            onClick={() => jumpToStop(stop.id)}
            aria-current={stop.id === active.id ? 'location' : undefined}>{stop.location.name} · {stop.period[language]}</a>)}</nav>
        </details>
      </aside>
      <ol className="journey-travel-stops" ref={list}>
        {stops.map((stop, position) => <li key={stop.id} id={`escale-${stop.id}`} className="journey-travel-stop" tabIndex={-1} data-current={position === index}>
          <header>
            <p className="journey-stop-location"><MapPin size={16} aria-hidden="true" />{stop.location.name} <span>{stop.period[language]}</span></p>
            <h2>{stop.title[language]}</h2>
          </header>
          {stop.photo && <StopPhoto photo={stop.photo} />}
          <p>{stop.summary[language]}</p>
          <div className="journey-stop-links">
            <a className="journey-stop-more" href={`#${stop.id}`} onClick={() => onRead(stop.id)}>{fr ? 'Lire cette étape' : 'Read this milestone'} <ArrowUpRight size={16} aria-hidden="true" /></a>
            {stop.id === 'imo-2023' && <a className="journey-stop-more" href="https://cmathburkina.org/nouvelles.html">{fr ? 'Photo de la délégation · CMath' : 'Delegation photo · CMath'} <ArrowUpRight size={16} aria-hidden="true" /></a>}
          </div>
        </li>)}
      </ol>
    </div>
  </section>;
}
