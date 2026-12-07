import { Head, Html, Main, NextScript } from "next/document";

const FONT =
  "https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css";

const boot = `(function(){try{var l=localStorage.getItem("ys-lang");if(l==="en"||l==="uz"||l==="ko")document.documentElement.lang=l;}catch(e){}try{var f=document.createElement("link");f.rel="stylesheet";f.href=${JSON.stringify(FONT)};f.media="print";f.onload=function(){this.media="all"};document.head.appendChild(f);}catch(e){}})();`;

export default function Document() {
  return (
    <Html lang="ko">
      <Head>
        <meta charSet="UTF-8" />
        <meta name="theme-color" content="#070708" />
        <link rel="icon" type="image/png" href="/image.png" />
        <script dangerouslySetInnerHTML={{ __html: boot }} />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
