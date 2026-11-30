import styles from '@pages/index.module.css';

import * as React from 'react';
import Head from 'next/head';

import TiltBook from '@elements/visuals/TiltBook';
import { SINGULARITY_IS_NEAR } from '@common/open-library';

export default function Home() {
  return (
    <>
      <Head>
        <title>TiltBook</title>
        <meta name="description" content="A 3D book that tilts toward your cursor." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <main className={styles.page}>
        <TiltBook />

        <p className={styles.caption}>
          {SINGULARITY_IS_NEAR.title} · {SINGULARITY_IS_NEAR.author} · {SINGULARITY_IS_NEAR.year}
        </p>
        <p className={styles.hint}>Move your cursor over the book.</p>
      </main>
    </>
  );
}
