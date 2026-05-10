import { Container, Paper, Typography } from "@mui/material"
import SentimentSatisfiedAltIcon from '@mui/icons-material/SentimentSatisfiedAlt';

const Header = () => {
  return (
    <div>
      <Container>
        <Paper elevation={3} 
        sx={{
          textAlign: "center",
          fontSize: "4rem",
          p: 2,
          m: 2,
          backgroundColor: "#656839",
          color: "#CBD0B9",
        }}>
          <Typography variant="h1">
            Fact of the day!
          </Typography>
          <SentimentSatisfiedAltIcon fontSize="large" />
        </Paper>
      </Container>
    </div>
  )
}

export default Header