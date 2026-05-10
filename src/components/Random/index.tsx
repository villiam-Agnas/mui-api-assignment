import FactCard from "../FactCard"

const Random = () => {
  return(
    <>
      <FactCard apiUrl="https://uselessfacts.jsph.pl/api/v2/facts/random" title="Random Fact" slug="random"/>
    </>
  )
}

export default Random