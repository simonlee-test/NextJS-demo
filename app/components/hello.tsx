'use client'; //Make it a client side component
//Anything that does not require interactive OR not dependent on the browser
//is still being pre-rendered on the initial page load
//For things that need interactivity or dependent on the browser will be left
//as a placeholder during server rendering, and being filled in later by the browser rendering (hydration)
//this is what we call a server-side pre-rendering

/* 
HMR primarily updates and rerenders the client without triggering a new server render, although the Next.js dev server may still recompile the affected code.

HMR asks the server to rebuild the changed code, then asks the browser to rerender it. It does not normally ask the server to rerender the whole page.

Meaning to say that HMR trigger the server to compile the changed code into javascript, and send it to the browser
then and only then the browser receive the compiled javascript code, and execute it (render), hence the re-rendering and the relevant console log message in the browser.
*/

const Hello = () => {
    console.log("I am a client component")
  return (
    <div>Hello1</div>
  )
};

export default Hello;