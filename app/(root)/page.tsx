//A component is by default a server component, means that it is rendered on server before being sent
// as a whole HTML files to the client
//Benefits of using a server component
//1. Direct access to server resources such as databases, files
//2. Faster client side rendering, less JS files sent over 
//3. Secure, all the secrets stay at the server side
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