//A component is by default a server component, means that it is rendered on server before being sent
// as a whole HTML files to the client
//Benefits of using a server component
//1. Direct access to server resources such as databases, files
//2. Faster client side rendering, less JS files sent over
//3. Faster FCP (first contentful paint), Data already populated in the server side before sending over to client
//4. Secure, all the secrets stay at the server side by keeping all the api calls on the server
//5. Better SEO, as the content is already provided in server with HTML format
//6. Better maintainability, data loading logic stay closer to the data source and faster data loading, (since db is closer to server than to client)
//7. auto request deduplication in NextJS, multiple same requests would only be processed once
//8. Reduced Network Waterfall - client side fetching oftern results in sequential API fetching while server side fetching can do some parallelization to execute multiple API calls concurrently.

//Cons: restricted interactivity and navigation, form submission, button clicking,
//all these still require client side component.

import Hello from "../components/hello"

const Home = () => {
  console.log("What kind of component am I?")
  return (
    <main>

      <div className="text-5xl underline">Welcome to Next.JS!</div>
      <Hello />
    </main>
  )
}

export default Home