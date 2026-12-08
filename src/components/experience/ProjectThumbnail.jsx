import { getText } from '../../data/projects';
import { projectName } from '../../data/traversees';

export default function ProjectThumbnail({ project, language, card = false }) {
  const media = (card && project.cover) || project.media;
  return media ? (
    <img src={media.src} alt={getText(media.alt, language)} width={media.width} height={media.height} loading="lazy" decoding="async" />
  ) : (
    <span className="project-empty-cover" aria-hidden="true">{projectName(project, language)}</span>
  );
}
