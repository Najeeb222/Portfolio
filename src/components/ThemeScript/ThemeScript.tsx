"use client";

// Sets the saved theme and colours before the first paint, so the page never flashes. "fresh" is a visit that starts
// at the top of the page, not a reload or a link to a section. "loaded" switches smooth scrolling on (see index.css)
const code = `try{var d=document.documentElement.dataset;if(!location.hash&&performance.getEntriesByType("navigation")[0].type==="navigate")d.fresh="";addEventListener("load",function(){setTimeout(function(){d.loaded=""},300)});var t=localStorage.getItem("theme"),c=localStorage.getItem("colour");if(t)d.theme=t;if(["yellow","lime","pink","wine"].includes(c))d.colour=c}catch(e){}`;

// After a reload the browser goes back to where the visitor was, but the last sections appear a moment later, so it
// can end up too high. This goes to the right place as soon as the page is long enough, unless the visitor scrolls first
const place = `try{addEventListener("pagehide",function(){try{sessionStorage.setItem("place",scrollY)}catch(e){}});if(performance.getEntriesByType("navigation")[0].type!=="navigate"){var y=+sessionStorage.getItem("place"),busy=true,stop=function(){busy=false};["wheel","touchstart","pointerdown","keydown"].forEach(function(n){addEventListener(n,stop,{once:true,passive:true})});var go=function(){if(!busy||performance.now()>8000)return;if(document.readyState==="complete"&&document.documentElement.scrollHeight-innerHeight>=y-1)scrollTo({top:y,behavior:"instant"});else requestAnimationFrame(go)};if(y>0)go()}}catch(e){}`;

/**
 * The browser runs this script once, from the first HTML. When React draws the page again it must not be a
 * runnable script any more, or React complains, so there it is marked as plain text.
 */
const ThemeScript = () => (
  <script
    type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
    suppressHydrationWarning
    dangerouslySetInnerHTML={{ __html: `${code};${place}` }}
  />
);

export default ThemeScript;
