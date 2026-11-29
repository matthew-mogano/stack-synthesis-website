import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { STORY } from '../data/content.js';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const words = (text) => text.split(' ').map((w, i) => <span key={i} className="story__word">{w} </span>);

export default function Story() {
  const root = useRef(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // The words arrive left to right, then the drawing develops out of them.
      gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: root.current, start: 'top 80%', end: 'top 5%', scrub: 0.6 } })
        .from('.story__word', { opacity: 0.08, duration: 0.5, stagger: 0.04 })
        .from('.story__picture', { opacity: 0, xPercent: 6, duration: 1.8 }, 0.5);
    });
  }, { scope: root });

  return (
    <section className="story" id="story" ref={root}>
      <div className="story__picture">
        <img src="/art/blueprint.webp" width="960" height="960" loading="lazy"
          alt="An aged engineering drawing of a machine, with a large wheel at its centre and its parts drawn around it" />
      </div>
      <div className="container">
        <div className="story__text">
          <h2>{words(STORY.title)}</h2>
          {STORY.body.map((p) => <p key={p}>{words(p)}</p>)}
        </div>
      </div>
    </section>
  );
}
