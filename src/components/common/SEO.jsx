import React from 'react';
import { Helmet } from 'react-helmet-async';

/**
 * Per-page SEO tags. Used at the top of each page component.
 * Falls back to sensible defaults so pages never ship without meta.
 */
const SEO = ({
  title,
  description = 'SmartLink AI — shorten links, track analytics, generate QR codes, and manage everything from one premium dashboard.',
  noIndex = false,
}) => {
  const fullTitle = title ? `${title} — SmartLink AI` : 'SmartLink AI — The Future of Link Management';

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      {noIndex && <meta name="robots" content="noindex, nofollow" />}
    </Helmet>
  );
};

export default SEO;