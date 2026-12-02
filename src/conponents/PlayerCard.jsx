
import Card from 'react-bootstrap/Card';



const PlayerCard = ({player}) => {
  return (
    <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" style={{objectFit: 'cover', objectPosition: 'top', height: '180px'}}
       src={player.imageUrl} />
      <Card.Body>
        <Card.Title>{player.name}</Card.Title>
        <Card.Text>
          Team:  <strong> {player.team} </strong>
        </Card.Text>
        <Card.Text>
          Nationality:  <strong> {player.nationality} </strong>
        </Card.Text>
        <Card.Text>
          JerseyNumber:  <strong> {player.jerseyNumber} </strong>
        </Card.Text>
        <Card.Text>
          Age:  <strong> {player.age} </strong>
        </Card.Text>
        
      </Card.Body>
    </Card>
  )
}

export default PlayerCard