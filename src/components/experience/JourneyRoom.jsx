import { memo, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, BusFront, ChevronDown, Globe2, MapPin, Plane } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useClientReady, useReducedMotion } from '../../useBrowserState';
import { journeyTimeline } from '../../data/chapters';
import { atlasStops, fieldNotes, mapHeight, mapPoint, mapWidth, photos, places, projection, views } from '../../data/journey-atlas';
import { getText, notableProjects } from '../../data/projects';
import departureGeography from '../../data/journey-departure-geography.json';
import ChibaNotebook from './ChibaNotebook';
import './journey-room.css';

const stops = atlasStops.map(stop => ({ ...journeyTimeline.find(step => step.id === stop.id), ...stop, location: places[stop.at] }));
const frames = Object.fromEntries(Object.entries(views).map(([id, view]) => [id, projection(view)]));
const limit = (value) => Math.max(0, Math.min(1, value));
const curve = (value) => value * value * (3 - 2 * value);
const departAt = .27;
const arriveAt = .73;
const compactAtlas = '(max-width: 720px)';
const shortMapHeight = 220;
const isCompact = () => matchMedia(compactAtlas).matches;

function subscribeToAtlasSize(update) {
  const media = matchMedia(compactAtlas);
  media.addEventListener('change', update);
  return () => media.removeEventListener('change', update);
}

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
    let activeFragment = location.hash;
    let fragmentProgress = 'waiting';
    let landingScroll = 0;
    const panels = Array.from(list.current.children);
    const anchors = new Map(panels.map((panel, index) => [`#${panel.id}`, index]));
    function measure() {
      frame = 0;
      const line = window.innerHeight * (window.innerWidth <= 720 ? .52 : .66);
      const fragment = location.hash;
      if (fragment !== activeFragment) {
        activeFragment = fragment;
        fragmentProgress = 'waiting';
      }
      let index = 0;
      let position = panels[0].getBoundingClientRect();
      for (let i = 1; i < panels.length; i++) {
        const next = panels[i].getBoundingClientRect();
        if (next.top > line) break;
        index = i;
        position = next;
      }
      const selected = anchors.get(fragment);
      if (selected !== undefined && fragmentProgress !== 'passed') {
        const anchor = panels[selected];
        const anchorPosition = anchor.getBoundingClientRect();
        const nearAnchor = Math.abs(anchorPosition.top - stopScrollOffset(anchor)) < 56;
        if (fragmentProgress !== 'arrived' && nearAnchor) {
          landingScroll = window.scrollY;
          fragmentProgress = 'arrived';
        }
        if (fragmentProgress === 'arrived') {
          if (nearAnchor || Math.abs(window.scrollY - landingScroll) < 56 || index === selected) {
            index = selected;
            position = anchorPosition;
          } else {
            fragmentProgress = 'passed';
          }
        }
      }
      const progress = index === 0 || fragmentProgress === 'arrived' ? 1
        : Math.round(100 * limit((line - position.top) / Math.min(position.height, window.innerHeight * .58))) / 100;
      setState(previous => previous.index === index && previous.progress === progress ? previous : { index, progress });
    }
    function schedule() { if (!frame) frame = requestAnimationFrame(measure); }
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    window.addEventListener('hashchange', schedule);
    schedule();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      window.removeEventListener('hashchange', schedule);
    };
  }, [list]);
  return state;
}

function stopScrollOffset(stop) {
  const padding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
  const margin = parseFloat(getComputedStyle(stop).scrollMarginTop) || 0;
  return padding + margin;
}

const AtlasLand = memo(function AtlasLand({ countries, region }) {
  const highlightedCountries = views[region].countries;
  return countries.map(country => <path key={country.id} d={country.d}
    className={highlightedCountries.includes(country.id) ? 'atlas-land atlas-land-current' : 'atlas-land'}
    vectorEffect="non-scaling-stroke" />);
});

function Atlas({ index, progress, overview, reducedMotion, countries, compact }) {
  const current = stops[index];
  const frame = getMapFrame(index, progress, overview, reducedMotion);
  const previous = stops[index - 1];
  const longHaul = previous && previous.location.region !== current.location.region;
  const travel = overview || reducedMotion ? 1 : longHaul ? limit((progress - departAt) / (arriveAt - departAt)) : limit(progress / .83);
  const route = previous && leg(previous.location, current.location, frame, travel);
  const routeOpacity = longHaul && !overview
    ? reducedMotion ? 0 : curve(limit(Math.min(progress / departAt, (1 - progress) / (1 - arriveAt))))
    : 1;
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
  const focusY = travelling ? route.y : mapPoint(current.location, frame)[1];
  const shortTop = Math.max(0, Math.min(mapHeight - shortMapHeight, (overview ? mapHeight / 2 : focusY) - shortMapHeight / 2));
  const viewBox = compact ? `0 ${shortTop} ${mapWidth} ${shortMapHeight}` : `0 0 ${mapWidth} ${mapHeight}`;
  return <svg className="journey-atlas-map" viewBox={viewBox} preserveAspectRatio={compact || overview ? 'xMidYMid meet' : 'xMidYMid slice'} aria-hidden="true">
    <defs>
      <radialGradient id="atlas-ocean-light" cx="70%" cy="35%" r="80%">
        <stop stopColor="#263858" />
        <stop offset="1" stopColor="#11192d" />
      </radialGradient>
    </defs>
    <rect width={mapWidth} height={mapHeight} className="atlas-sea" />
    <g className="atlas-grid">{grid}</g>
    <g transform={`translate(${frame.x} ${frame.y}) scale(${frame.xScale} ${frame.yScale})`}>
      <AtlasLand countries={countries} region={current.location.region} />
    </g>
    {overview && stops.slice(1).map((stop, step) => <path key={stop.id} d={leg(stops[step].location, stop.location, frame).path} className="atlas-travel atlas-travel-history" />)}
    {route && <g opacity={routeOpacity}>
      {!overview && travel < 1 && <path d={route.path} className="atlas-travel atlas-travel-ahead" />}
      {travel > 0 && <path d={route.segment} className="atlas-travel atlas-travel-past" />}
    </g>}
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

function StopPhoto({ photo, language }) {
  const { name, title, preserveFrame, width, height, author, license, source } = photos[photo];
  const caption = title?.[language] ?? name;
  return <figure className="journey-photo">
    <img src={`/assets/images/journey/${photo}.webp`} alt={caption} width={width} height={height}
      style={preserveFrame ? { aspectRatio: `${width} / ${height}` } : undefined} loading="lazy" decoding="async" />
    <figcaption>{caption} <span>· <a href={source}>{author}</a> · <a href={`https://creativecommons.org/licenses/by-sa/${license}/`}>CC BY-SA {license}</a></span></figcaption>
  </figure>;
}

function FieldNote({ note, language, siteHref }) {
  return <div className="journey-field-note">
    <p className="journey-field-date">{note.label[language]}</p>
    <p>{note.detail[language]}</p>
    <div>{note.links.map(({ href, label }) => <a key={href} href={siteHref(href)}>{label[language]}<ArrowUpRight size={14} aria-hidden="true" /></a>)}</div>
  </div>;
}

function ProjectInJourney({ slug, language, siteHref }) {
  const project = notableProjects.find(entry => entry.slug === slug);
  const { src, width, height, alt } = project.media;
  const title = getText(project.title, language);
  return <figure className="journey-project">
    <a href={siteHref(`/projets/${slug}/`)}>
      <img src={src} width={width} height={height} alt={getText(alt, language)} loading="lazy" decoding="async" />
      <span>{title}<ArrowUpRight size={17} aria-hidden="true" /></span>
    </a>
    <figcaption>{getText(project.media.caption, language)}</figcaption>
  </figure>;
}

export default function JourneyRoom({ onRead }) {
  const { language, siteHref } = useLanguage();
  const fr = language === 'fr';
  const list = useRef(null);
  const sequence = useRef(null);
  const atlas = useRef(null);
  const stopIndex = useRef(null);
  const { index, progress } = useStoryScroll(list);
  const [overview, setOverview] = useState(false);
  const [mapOpen, setMapOpen] = useState(true);
  const compact = useSyncExternalStore(subscribeToAtlasSize, isCompact, () => false);
  const ready = useClientReady();
  // Show the departure area while the complete Natural Earth atlas loads.
  const [countries, setCountries] = useState(departureGeography);
  const reducedMotion = useReducedMotion();
  const active = stops[index];
  const departure = stops[index - 1]?.location.name;
  useEffect(() => {
    const root = sequence.current;
    const card = atlas.current;
    function update() {
      root.style.setProperty('--journey-atlas-height', `${Math.ceil(card.getBoundingClientRect().height)}px`);
      root.style.setProperty('--journey-scroll-padding', getComputedStyle(document.documentElement).scrollPaddingTop);
    }
    update();
    const observer = new ResizeObserver(update);
    observer.observe(card);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    let active = true;
    import('../../data/journey-geography.json').then(geography => {
      if (active) setCountries(geography.default);
    }).catch(() => { /* The stops and simplified route remain visible. */ });
    return () => { active = false; };
  }, []);
  function jumpToStop(event, id) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const target = document.getElementById(`escale-${id}`);
    if (!target) return;
    event.preventDefault();
    const hash = `#${target.id}`;
    if (location.hash !== hash) {
      const oldURL = location.href;
      history.pushState(null, '', hash);
      window.dispatchEvent(new HashChangeEvent('hashchange', { oldURL, newURL: location.href }));
    }
    stopIndex.current.open = false;
    target.focus({ preventScroll: true });
    window.scrollTo({ top: window.scrollY + target.getBoundingClientRect().top - stopScrollOffset(target), behavior: 'instant' });
  }

  return <section id="chapitres" className="journey-room" aria-labelledby="journey-room-title">
    <header className="journey-room-intro">
      <div className="journey-title-block">
        <p className="journey-room-kicker">{fr ? 'Parcours' : 'Journey'} <span aria-hidden="true">/</span> {fr ? 'Depuis 2016' : 'Since 2016'}</p>
        <h1 id="journey-room-title">{fr ? <>De Toussiana<br />à <em>l’ingénierie.</em></> : <>From Toussiana<br />to <em>engineering.</em></>}</h1>
        <p>{fr ? 'Je pars de l’internat de Toussiana, en 2016. Les maths me conduisent jusqu’à Chiba. Plus tard, à Télécom Nancy, je découvre le plaisir de construire des logiciels en équipe.' : 'My story starts at boarding school in Toussiana in 2016. Mathematics takes me to Chiba. Later, at Télécom Nancy, I discover how much I enjoy building software with a team.'}</p>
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
    <div id="voyage" className="journey-sequence" ref={sequence}>
      <aside className="journey-atlas" ref={atlas} data-stop={active.id} data-overview={overview} data-expanded={mapOpen} aria-label={fr ? 'Carte du parcours' : 'Journey map'}>
        <div className="journey-atlas-heading">
          <div><p>{fr ? 'Sur la carte' : 'On the map'}</p><strong>{active.location.name}</strong></div>
          <div className="journey-map-controls">
            <button type="button" className="journey-map-toggle" aria-expanded={mapOpen} aria-controls="journey-map-panel" disabled={!ready} onClick={() => setMapOpen(value => !value)}>
              {fr ? 'Carte' : 'Map'}<ChevronDown size={14} aria-hidden="true" />
            </button>
            <details className="journey-atlas-index" ref={stopIndex}>
              <summary aria-label={fr ? 'Aller à une étape' : 'Jump to a stop'}>{fr ? 'Étapes' : 'Stops'}</summary>
              <nav aria-label={fr ? 'Étapes du voyage' : 'Travel stops'}>{stops.map(stop => <a key={stop.id} href={`#escale-${stop.id}`}
                onClick={event => jumpToStop(event, stop.id)}
                aria-current={stop.id === active.id ? 'location' : undefined}>{stop.location.name} · {stop.period[language]}</a>)}</nav>
            </details>
          </div>
        </div>
        <div className="journey-map-progress">
          <progress value={index + (overview || reducedMotion ? 1 : Math.max(.02, progress))} max={stops.length}
            aria-label={fr ? 'Progression dans le parcours' : 'Journey progress'}
            aria-valuetext={fr ? `Étape ${index + 1} sur ${stops.length}` : `Stop ${index + 1} of ${stops.length}`} />
          <span aria-hidden="true">{index + 1} / {stops.length}</span>
        </div>
        <div id="journey-map-panel">
          <Atlas index={index} progress={progress} overview={overview} reducedMotion={reducedMotion} countries={countries} compact={compact} />
          <div className="journey-atlas-footer">
            <p className="journey-map-leg">
              {departure ? <><span>{departure}</span><ArrowRight size={14} aria-hidden="true" /><strong>{active.location.name}</strong></>
                : <span>{fr ? 'Burkina Faso · Départ du récit' : 'Burkina Faso · The journey begins'}</span>}
            </p>
            <button type="button" className="journey-map-overview" aria-pressed={overview} disabled={!ready} onClick={() => setOverview(value => !value)}>
              <Globe2 size={16} aria-hidden="true" /><span>{fr ? 'Vue d’ensemble' : 'Overview'}</span>
            </button>
          </div>
        </div>
      </aside>
      <ol className="journey-travel-stops" ref={list}>
        {stops.map((stop, position) => <li key={stop.id} id={`escale-${stop.id}`} className="journey-travel-stop" tabIndex={-1} data-current={position === index}>
          <header>
            <p className="journey-stop-location"><MapPin size={16} aria-hidden="true" />{stop.location.name} <span>{stop.period[language]}</span></p>
            <h2>{stop.title[language]}</h2>
          </header>
          <p>{stop.summary[language]}</p>
          {stop.photo && <StopPhoto photo={stop.photo} language={language} />}
          {stop.project && <ProjectInJourney slug={stop.project} language={language} siteHref={siteHref} />}
          {fieldNotes[stop.id] && <FieldNote note={fieldNotes[stop.id]} language={language} siteHref={siteHref} />}
          <details className="journey-stop-detail">
            <summary>{fr ? 'Lire cette étape' : 'Read this milestone'}<ChevronDown size={16} aria-hidden="true" /></summary>
            <p>{stop.detail[language]}</p>
            <div className="journey-stop-links">
              {stop.links?.filter(link => !fieldNotes[stop.id]?.links.some(note => note.href === link.href)).map(link =>
                <a className="journey-stop-more" key={link.href} href={siteHref(link.href)}>{link.label[language]} <ArrowUpRight size={16} aria-hidden="true" /></a>)}
              <a className="journey-stop-more" href={`#${stop.id}`} onClick={() => onRead(stop.id)}>
                {fr ? 'Voir dans la chronologie' : 'Find it in the timeline'} <ArrowDownRight size={16} aria-hidden="true" />
              </a>
            </div>
          </details>
          {stop.id === 'imo-2023' && <ChibaNotebook language={language} />}
        </li>)}
      </ol>
    </div>
    <footer className="journey-map-credits">
      <p>{fr ? 'Les tracés relient les lieux du récit.' : 'The lines connect places in the story.'}</p>
      <div><a href="https://www.naturalearthdata.com/">Natural Earth</a><a href="https://www.geonames.org/">GeoNames</a>
        <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap</a></div>
    </footer>
  </section>;
}
