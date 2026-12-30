import Hero from './components/Hero'
import Header from './components/Header'
import Story from './components/Story'

import { dishes } from './data/dishes'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero background="bg-green" />
        {dishes.map((dish, index) => (
          <Story
            id={dish.id}
            background={index % 2 === 0 ? 'bg-white' : 'bg-green'}
          />
        ))}
      </main>
    </>
  )
}
