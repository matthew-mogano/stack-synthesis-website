import { useLayoutEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { seoFor } from '../data/seo.js';

// Adds, updates or removes one tag in the head.
function tag(name, key, id, attr, value) {
  let el = document.head.querySelector(`${name}[${key}="${id}"]`);
  if (!value) { el?.remove(); return; }
  if (!el) {
    el = document.createElement(name);
    el.setAttribute(key, id);
    document.head.append(el);
  }
  el.setAttribute(attr, value);
}

// Keeps the head right as visitors move between pages. The first load is written by the build.
export default function Seo() {
  const { pathname } = useLocation();
  useLayoutEffect(() => {
    const page = seoFor(pathname);
    document.title = page.title;
    tag('meta', 'name', 'description', 'content', page.description);
    tag('link', 'rel', 'canonical', 'href', page.canonical);
    tag('meta', 'name', 'robots', 'content', page.hidden ? 'noindex' : null);
  }, [pathname]);
  return null;
}
