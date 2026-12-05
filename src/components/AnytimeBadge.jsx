import { translate } from '../data/translations.js';

// Green "requests 24/7, every day" badge: the offices keep fixed hours, but requests come in at any time.
export default function AnytimeBadge({ lang }) {
  return (
    <p className="anytime-badge">
      <i className="anytime-dot" aria-hidden="true" />
      {translate(lang, 'hours.anytime')}
    </p>
  );
}
