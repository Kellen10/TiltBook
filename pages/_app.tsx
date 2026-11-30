import '@root/global.css';
import '@root/animations.css';

import * as React from 'react';

function MyApp({ Component, pageProps }) {
  return <Component {...pageProps} />;
}

export default MyApp;
