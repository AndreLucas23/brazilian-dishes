import Header from './components/Header'
import Hero from './components/Hero'
import Story from './components/Story'
import Footer from './components/Footer'

import { dishes } from './data/dishes'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero background="bg-green" />
        {dishes.map((dish, index) => (
          <Story
            key={dish.id}
            id={dish.id}
            background={index % 2 === 0 ? 'bg-white' : 'bg-green'}
          />
        ))}
      </main>
      <Footer background="bg-white" />
    </>
  )
}
