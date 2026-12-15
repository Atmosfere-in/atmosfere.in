import Script from "next/script";

// Google tag (Google Ads), on every page from the root layout. This is the
// tag exactly as issued for the Atmosfere account: it sets up the data layer,
// then loads Google's script for this tag ID, which carries the Google Ads
// destination and its settings.
const TAG_ID = "GTM-WVSFMRX3";

export default function GoogleTag() {
  return (
    <>
      <Script
        id="google-tag-src"
        strategy="afterInteractive"
        src={`https://www.googletagmanager.com/gtm.js?id=${TAG_ID}`}
      />
      <Script id="google-tag" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`}
      </Script>
    </>
  );
}
