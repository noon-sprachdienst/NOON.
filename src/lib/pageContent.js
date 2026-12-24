import { useEffect, useState } from 'react';

// Content of the SEO pages by path. The opened page brings its content in the HTML
// (scripts/prerender-seo.mjs); pages reached by a link in the app are fetched one by one.
const contentByPath = new Map();

const embedded = document.getElementById('page-content');
if (embedded) {
  const content = JSON.parse(embedded.textContent);
  contentByPath.set(content.path, content);
}

async function fetchContent(path) {
  const response = await fetch(`/page-content${path}.json`);
  if (!response.ok) throw new Error(`Page content ${path}: HTTP ${response.status}`);
  contentByPath.set(path, await response.json());
}

// While the next page loads, the previous one stays (so a half-filled form is kept); null only
// when there is nothing to show yet.
export function usePageContent(path) {
  const [content, setContent] = useState(() => contentByPath.get(path) || null);

  useEffect(() => {
    let active = true;
    const ready = contentByPath.has(path) ? Promise.resolve() : fetchContent(path);
    ready
      .then(() => { if (active) setContent(contentByPath.get(path)); })
      .catch((error) => {
        console.error(error);
        // The address is already the new page: open it from the server, whose HTML has the
        // content. Once only (the mark survives the reload), so it can never loop.
        if (!active || window.history.state?.contentReload) return;
        window.history.replaceState({ contentReload: true }, '');
        window.location.reload();
      });
    return () => { active = false; };
  }, [path]);

  return contentByPath.get(path) || content;
}
