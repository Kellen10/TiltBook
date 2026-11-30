import styles from '@elements/visuals/TiltBook.module.css';

import * as React from 'react';

import { getCoverURL, SINGULARITY_IS_NEAR } from '@common/open-library';

// Tilt behaviour is lifted from FlippableTiltCard: listen on the element, map the
// cursor position inside its bounding box to a rotation, drop the transition while
// tracking, then put it back for the ease-out on the way home. The difference is
// that a book is a solid, so the rotation is applied to a preserve-3d box with six
// faces instead of a flat card, and it rests at an angle where the spine is visible.
//
// FlippableTiltCard is from nextjs-css-agent-components,
// MIT © 2024 Internet Development Studio Company.
// https://github.com/internet-development/nextjs-css-agent-components

const TiltBook = (props) => {
  const sceneRef = React.useRef<HTMLDivElement>(null);
  const coverRef = React.useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = React.useState(false);
  const [failed, setFailed] = React.useState(false);

  const title = props.title || SINGULARITY_IS_NEAR.title;
  const author = props.author || SINGULARITY_IS_NEAR.author;
  const coverId = props.coverId || SINGULARITY_IS_NEAR.coverId;
  const coverSrc = props.coverSrc || getCoverURL('id', coverId, 'L');

  // The book's geometry lives in CSS custom properties so a shelf can shrink it
  // without a second stylesheet. Only the ones passed in are overridden.
  const sizing = {
    ...(props.width ? { '--book-width': props.width } : {}),
    ...(props.height ? { '--book-height': props.height } : {}),
    ...(props.depth ? { '--book-depth': props.depth } : {}),
    ...(props.padding ? { '--book-padding': props.padding } : {}),
    ...props.style,
  } as React.CSSProperties;

  const tilt = props.tilt || 20;
  const restingRotateX = props.restingRotateX || 4;
  const restingRotateY = props.restingRotateY || 18;
  const scale = props.scale || 1.06;

  // A cached cover can finish loading before React attaches onLoad, which would
  // leave the fade-in stuck at zero opacity. Settle that from the img itself.
  React.useEffect(() => {
    const cover = coverRef.current;

    if (!cover || !cover.complete) {
      return;
    }

    if (cover.naturalWidth === 0) {
      setFailed(true);
      return;
    }

    setLoaded(true);
  }, []);

  React.useEffect(() => {
    const scene = sceneRef.current;

    if (!scene) {
      return;
    }

    const rest = `perspective(2000px) rotateX(${restingRotateX}deg) rotateY(${restingRotateY}deg) scale(1)`;

    const handleMouseMove = (e) => {
      const { width, height, left, top } = scene.getBoundingClientRect();
      const x = e.clientX - left;
      const y = e.clientY - top;
      const centerX = width / 2;
      const centerY = height / 2;
      const rotateX = restingRotateX + ((y - centerY) / centerY) * -tilt;
      const rotateY = restingRotateY + ((x - centerX) / centerX) * tilt;

      scene.style.transition = 'none';
      scene.style.transform = `perspective(2000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(${scale})`;
    };

    const handleMouseLeave = () => {
      scene.style.transform = rest;
      scene.style.transition = '400ms ease all';
    };

    scene.style.transform = rest;

    scene.addEventListener('mousemove', handleMouseMove);
    scene.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      scene.removeEventListener('mousemove', handleMouseMove);
      scene.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [restingRotateX, restingRotateY, scale, tilt]);

  return (
    <div className={styles.spacing} style={sizing}>
      <div ref={sceneRef} className={styles.scene}>
        <div className={styles.book}>
          <div className={styles.front}>
            {failed ? (
              <div className={styles.fallback}>
                <span className={styles.fallbackTitle}>{title}</span>
                <span className={styles.fallbackAuthor}>{author}</span>
              </div>
            ) : (
              <img alt={`${title} by ${author}`} className={styles.cover} data-loaded={loaded} ref={coverRef} src={coverSrc} onLoad={() => setLoaded(true)} onError={() => setFailed(true)} />
            )}
          </div>

          <div className={styles.spine}>
            <span className={styles.spineText}>
              {title} <span className={styles.spineAuthor}>{author}</span>
            </span>
          </div>

          <div className={styles.back} />
          <div className={styles.foreEdge} />
          <div className={styles.headEdge} />
          <div className={styles.tailEdge} />
        </div>
      </div>

      <div className={styles.shadow} />
    </div>
  );
};

export default TiltBook;
