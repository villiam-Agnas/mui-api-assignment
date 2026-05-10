import FactCard from "../FactCard"

const Daily = () => {
  return(
    <>
      <FactCard apiUrl="https://uselessfacts.jsph.pl/api/v2/facts/today" title="Fact of the day!" slug="daily" />
    </>
  )
}

export default Daily