import { compositions } from '../../data/project-compositions';
import { getText } from '../../data/projects';
import './project-stage.css';

export default function ProjectStage({ project, language, compact = false }) {
  const { layout, media, labels } = compositions[project.slug] ?? { layout: 'window' };
  const frames = (media === 'gallery' ? project.gallery : [project.media, ...(project.gallery ?? [])])
    .filter(Boolean).slice(0, labels?.length ?? 1);
  return <div className={`project-stage project-stage--${layout}${compact ? ' project-stage--compact' : ''}`}>
    {frames.map((image, index) => <figure key={image.src}>
      <img src={image.src} width={image.width} height={image.height} alt={getText(image.alt, language)}
        loading={compact ? 'eager' : 'lazy'} decoding="async" />
      {!compact && (labels?.[index] || image.caption) && <figcaption>{getText(labels?.[index] ?? image.caption, language)}</figcaption>}
    </figure>)}
  </div>;
}
