"use client";

// Sets the saved theme and colours before the first paint, so the page never flashes. "fresh" is a visit that starts
// at the top of the page, not a reload or a link to a section
const code = `try{var d=document.documentElement.dataset;if(!location.hash&&performance.getEntriesByType("navigation")[0].type==="navigate")d.fresh="";var t=localStorage.getItem("theme"),c=localStorage.getItem("colour");if(t)d.theme=t;if(["yellow","lime","pink","wine"].includes(c))d.colour=c}catch(e){}`;

/**
 * The browser runs this script once, from the first HTML. When React draws the page again it must not be a
 * runnable script any more, or React complains, so there it is marked as plain text.
 */
const ThemeScript = () => (
  <script
    type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
    suppressHydrationWarning
    dangerouslySetInnerHTML={{ __html: code }}
  />
);

export default ThemeScript;
