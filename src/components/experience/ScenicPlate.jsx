import { ArrowUpRight, FlaskConical, Mail, MapPin } from 'lucide-react';
import { scenicPlates } from '../../world/campusData';
const mapPins = { bobo: [44, 35], chiba: [84, 34], nancy: [42, 71], schiltigheim: [85, 72] };
const labPins = { agents: [68, 47], algorithm: [57, 48], matching: [79, 47], math: [76, 69], prototype: [93, 52] };
const showroomScreens = {
  'axiane-cabinets': [43.2, 70.7, 11.6, 14.5, 'desk-left'],
  'faso-pratique': [40.3, 52.3, 5.3, 7.5, 'gallery-left'],
  fasopport: [77.8, 52.4, 5.4, 7.4, 'gallery-right'],
  ankata: [77.5, 70.2, 12.2, 14.6, 'desk-right'],
};

function depth(event) {
  if (event.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const holder = event.currentTarget;
  const bounds = holder.getBoundingClientRect();
  holder.style.setProperty('--plate-x', ((event.clientX - bounds.left) / bounds.width - .5).toFixed(3));
  holder.style.setProperty('--plate-y', ((event.clientY - bounds.top) / bounds.height - .5).toFixed(3));
}

function resetDepth(event) {
  event.currentTarget.style.removeProperty('--plate-x');
  event.currentTarget.style.removeProperty('--plate-y');
}

export default function ScenicPlate({ area, home, entries, language, picked, onPick, images }) {
  const plate = scenicPlates[area];
  if (!plate) return null;
  const imageBase = `/assets/images/universe/scenes/${plate}`;
  const pins = area === 'world' ? mapPins : area === 'lab' ? labPins : { email: [75, 65] };
  const Icon = area === 'world' ? MapPin : area === 'lab' ? FlaskConical : Mail;
  return <div className={`scenic-plate scenic-plate--${area}`} onPointerMove={depth} onPointerLeave={resetDepth}>
    <div className="scenic-depth">
      <picture aria-hidden="true">
        <source media="(max-width: 700px)" srcSet={imageBase + '-mobile.webp'} />
        <img src={imageBase + '.webp'} alt="" decoding="async" fetchPriority="high" />
      </picture>
      <div className="scenic-atmosphere" aria-hidden="true" />
      {area === 'showroom' ? entries.filter(entry => showroomScreens[entry.id]).map(entry => {
        const [x, y, width, height, position] = showroomScreens[entry.id];
        return <a className={`scenic-screen scenic-screen--${position}`} href={entry.target} key={entry.id}
          style={{ '--site-x': x + '%', '--site-y': y + '%', '--screen-width': width + '%', '--screen-height': height + '%' }}
          aria-label={entry.label[language]}>
          <img src={images[entry.id]} alt="" decoding="async" />
          <span>{entry.label[language]} <ArrowUpRight size={12} aria-hidden="true" /></span>
        </a>;
      }) : entries.map(entry => {
        const [x, y] = pins[entry.id];
        const style = { '--site-x': x + '%', '--site-y': y + '%', '--site-mobile-x': ((x - 19) / .81) + '%', '--pin-accent': entry.tint };
        const body = <><Icon size={15} aria-hidden="true" />{entry.label[language]}</>;
        if (home || area !== 'world') return <a className="scenic-pin" href={home ? '/world/#' + entry.id : entry.target} key={entry.id} style={style}>{body}</a>;
        return <button type="button" className="scenic-pin" key={entry.id} style={style} onClick={() => onPick(entry.id)} aria-pressed={picked === entry.id}>{body}</button>;
      })}
    </div>
  </div>;
}
