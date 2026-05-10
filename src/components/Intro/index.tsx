import { Paper, Typography } from "@mui/material"

const Intro = () => {
  return (
    <>
      <Paper elevation={3}
      sx={{
        padding: 3,
        margin: 3,
      }}>
        <Typography variant="h5"
        sx={{
          textAlign: "center",
        }}>
          In need of a mildly interesting fact? then you have come to the right place. Impress you friends with you knowladge of everything unimportant!
        </Typography>
      </Paper>
    </>
  )
}

export default Intro