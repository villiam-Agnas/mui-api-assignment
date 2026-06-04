import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { useEffect, useState } from "react"

type BasicCardProps = {
  apiUrl: string
  title: string
  slug: string
}

export default function BasicCard({ apiUrl, title, slug }:BasicCardProps) {
  const [fact, setFact] = useState<string>("Loading...")
  const [source, setSource] = useState<string>("")

  const getFact = async (): Promise<void> => {
    const response = await fetch(apiUrl)
    const data = await response.json()

    setFact(data.text)
    setSource(data.source_url)
  }
  useEffect(() => {
    getFact()
  }, [apiUrl])

  return (
    <Card sx={{ 
      minWidth: 275, 
      width: "60%"
      }}>
      <CardContent>
        <Typography gutterBottom sx={{ color: 'text.secondary', fontSize: 14 }}>
          {title}
        </Typography>
        <Typography variant="h5" component="div" sx={{
          overflowWrap: "break-word"
        }}>
          {fact}
        </Typography>
      </CardContent>
      <CardActions>
        <Button href={source} size="small">Source</Button>
        {slug === "random" && (
          <Button onClick={() => getFact()}size="small">New Fact</Button>
        )}
      </CardActions>
    </Card>
  );
}