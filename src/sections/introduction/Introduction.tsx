
import styles from './Introduction.module.css';
import clsx from 'clsx';
import { preload } from 'react-dom';
import mage1xAvif from '@/assets/images/mage-400.avif';
import mage2xAvif from '@/assets/images/mage-800.avif';
import mage3xAvif from '@/assets/images/mage-1200.avif';
import mage1xWebp from '@/assets/images/mage-400.webp';
import mage2xWebp from '@/assets/images/mage-800.webp';
import mage3xWebp from '@/assets/images/mage-1200.webp';

// The illustration is always shown at 283x400 CSS pixels, so each format comes
// in 1x, 2x and 3x versions for the screen's pixel density. They're generated
// from the artist's original and imported here, so their URLs get a content
// hash and are cached for good. AVIF is the smallest; WebP is the fallback.
const avifSrcSet = `${mage1xAvif.src} 1x, ${mage2xAvif.src} 2x, ${mage3xAvif.src} 3x`;
const webpSrcSet = `${mage1xWebp.src} 1x, ${mage2xWebp.src} 2x, ${mage3xWebp.src} 3x`;

export const Introduction = () => {
  // Largest Contentful Paint element: start downloading it from the <head>.
  // React only does this by itself for images outside a <picture>. Browsers
  // without AVIF skip this preload and use the WebP from the <picture>.
  preload(mage1xAvif.src, {
    as: 'image',
    type: 'image/avif',
    imageSrcSet: avifSrcSet,
    fetchPriority: 'high',
  });

  return (
    <section id="Introduction" aria-labelledby="introduction-heading" className={styles.introduction}>
      <div className={clsx(styles.introduction__scrollBorder, styles.introduction__topScroll)} />

      <div className={clsx("container", styles.introduction__content)}>
        {/* The hidden label tells screen reader users what the section is
            about, like the visible labels of the other sections do */}
        <h2 id="introduction-heading" className={styles.introduction__title}>
          Once upon a time...<span className="visuallyHidden"> About me</span>
        </h2>

        <div className={styles.introduction__text}>
          <p>We all have a hero inside of us and stories about the paths we have chosen and what we have learned from them.</p>
          <p>Our hero was born in the lands of Rio de Janeiro, where he began his journey for knowledge under great masters. Always searching for new quests, life led him to a new land for him to explore: São Paulo. He has always dreamt big.</p>
          <p>No job is too big or too hard for him, no matter what lies ahead. He is always thirsty for knowledge and is a very quick learner. Passionate about his craft, he learns from others and shares what he knows, for even the wisest sage still has something to learn.</p>
          <p>But there is one foe he cannot stand: the status quo. So he keeps seeking new adventures, be it new projects, learning new skills or going faraway places. Once he sets his mind on something, he sees it through to the end; some would say stubborn, others persistent... Maybe both?</p>
        </div>

        <picture className={styles.introduction__picture}>
          <source type="image/avif" srcSet={avifSrcSet} />
          <img
            className={styles.introduction__image}
            // Largest Contentful Paint element: fetch it ahead of other images.
            fetchPriority="high"
            alt="Illustration of Leo as a mage in a blue robe and red cape, holding a spellbook and casting a spell, with a white cat familiar beside him."
            src={mage1xWebp.src}
            srcSet={webpSrcSet}
            height="400"
            width="283"
          />
        </picture>
      </div>

      <div className={clsx(styles.introduction__scrollBorder, styles.introduction__bottomScroll)} />
    </section>
  );
};
