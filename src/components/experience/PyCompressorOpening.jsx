import { useState } from 'react';
import { ArrowDown, ArrowLeftRight, Download, FileImage, ScanLine } from 'lucide-react';
import { useClientReady } from '../../useBrowserState';
import evidence from '../../data/pycompressor-evidence.json';
import './pycompressor-opening.css';

const { assetPath, original, variants, width, height } = evidence;

export default function PyCompressorOpening({ language }) {
  const fr = language === 'fr';
  const ready = useClientReady();
  const [variant, setVariant] = useState(variants[0]);
  const [divider, setDivider] = useState(50);
  const [zoom, setZoom] = useState(false);
  const number = new Intl.NumberFormat(fr ? 'fr-FR' : 'en-GB');
  const percent = new Intl.NumberFormat(fr ? 'fr-FR' : 'en-GB', { style: 'percent', maximumFractionDigits: 1 });
  const units = fr ? 'o' : 'B';
  const savings = percent.format(1 - variant.bytes / original.bytes);

  return (
    <section className="case-opening compression-opening" aria-labelledby="compression-title">
      <div className="compression-copy">
        <p className="case-opening-label"><FileImage size={17} aria-hidden="true" />{fr ? 'Utilitaire de bureau' : 'Desktop utility'}</p>
        <h1 id="compression-title">PyCompressor</h1>
        <p>{fr ? 'À partir de quel réglage vois-tu l’image se dégrader ? Fais glisser la séparation, puis zoome sur les lignes fines pour vérifier.' : 'At what setting can you see the image degrade? Drag the divider and zoom in on the fine lines to check.'}</p>
        <fieldset className="compression-quality" disabled={!ready}>
          <legend>{fr ? 'Qualité JPEG' : 'JPEG quality'}</legend>
          <div>
            {variants.map(item => (
              <button key={item.quality} type="button" aria-pressed={variant === item} onClick={() => setVariant(item)}>
                {item.quality}
              </button>
            ))}
          </div>
        </fieldset>
      </div>
      <div className="compression-evidence" id="comparateur">
        <div className="compression-toolbar">
          <span>Original</span>
          <button type="button" disabled={!ready} aria-pressed={zoom} onClick={() => setZoom(value => !value)}>
            <ScanLine size={15} aria-hidden="true" />{fr ? 'Zoom sur les détails' : 'Zoom in on details'}
          </button>
          <span>{fr ? 'Compressé' : 'Compressed'}</span>
        </div>
        <figure>
          <div className="compression-view" data-zoom={zoom} style={{ '--compression-divider': `${divider}%` }}>
            <div className="compression-frame">
              <img src={assetPath + variant.name} width={width} height={height} alt="" decoding="async" />
            </div>
            <div className="compression-frame compression-frame--original">
              <img src={assetPath + original.name} width={width} height={height} alt="" decoding="async" />
            </div>
            <span className="compression-divider" aria-hidden="true"><ArrowLeftRight size={17} /></span>
            <input type="range" min="0" max="100" step="1" value={divider} disabled={!ready} onChange={event => setDivider(Number(event.target.value))}
              aria-label={fr ? 'Séparation entre le fichier original et le fichier compressé' : 'Divider between the original and compressed files'}
              aria-valuetext={fr ? `${divider} % de l’image originale visible` : `${divider}% of the original image visible`}
              aria-describedby="compression-caption" />
          </div>
          <figcaption id="compression-caption">
            {fr ? 'Mire de test synthétique de 960 × 540 px, compressée par le moteur Python sans redimensionnement.' : 'Synthetic 960 × 540 px test chart compressed by the Python engine with resizing disabled.'}
          </figcaption>
        </figure>
        <dl className="compression-weight" aria-live="polite">
          <div><dt>Original</dt><dd>{number.format(original.bytes)} {units}</dd></div>
          <div><dt>{fr ? 'Compressé' : 'Compressed'}</dt><dd>{number.format(variant.bytes)} {units}</dd></div>
          <div><dt>{fr ? 'Taille économisée' : 'Size saved'}</dt><dd>{savings}</dd></div>
        </dl>
        <div className="compression-downloads">
          <a href={assetPath + original.name} download><Download size={15} aria-hidden="true" />{fr ? 'JPEG original' : 'Original JPEG'}</a>
          <a href={assetPath + variant.name} download><Download size={15} aria-hidden="true" />{fr ? `JPEG compressé · Qualité ${variant.quality}` : `Compressed JPEG · Quality ${variant.quality}`}</a>
        </div>
        <a className="compression-jump" href="#captures">{fr ? 'Voir l’application de bureau' : 'See the desktop app'}<ArrowDown size={16} aria-hidden="true" /></a>
      </div>
    </section>
  );
}
