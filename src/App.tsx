
import { Container } from '@mui/material'
import './App.css'
import Header from './components/Header'
import Intro from './components/Intro'
import Daily from './components/Daily'
import Random from './components/Random'

function App() {


  return (
    <>
    <Header />
    <Intro />
    <Container sx={{
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: "32px",
      flexDirection: "column",
    }}>
      <Daily />
      <Random />
    </Container>
      
    </>
  )
}

export default App
