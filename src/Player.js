// src/Player.js
import React from 'react';
import { Card } from 'react-bootstrap';

const cardStyle = {
  width: '18rem',
  margin: '15px',
  border: '2px solid #ddd',
  boxShadow: '0px 2px 10px rgba(0,0,0,0.1)'
};

const Player = ({
  name = "Unknown",
  team = "No Team",
  nationality = "Unknown",
  jerseyNumber = 0,
  age = 0,
  imageUrl = "https://www.google.com/url?sa=i&url=https%3A%2F%2Fwww.bbc.com%2Fsport%2Ffootball%2Farticles%2Fc9dej12zezno&psig=AOvVaw0rSv4PLcdONqO3Qy8Iac9g&ust=1754137999269000&source=images&cd=vfe&opi=89978449&ved=0CBQQjRxqFwoTCNjG9MrV6o4DFQAAAAAdAAAAABAE"
}) => {
  return (
    <Card style={cardStyle}>
      <Card.Img variant="top" src={imageUrl} alt={name} />
      <Card.Body>
        <Card.Title>{name}</Card.Title>
        <Card.Text>
          <strong>Team:</strong> {team} <br />
          <strong>Nationality:</strong> {nationality} <br />
          <strong>Jersey #:</strong> {jerseyNumber} <br />
          <strong>Age:</strong> {age}
        </Card.Text>
      </Card.Body>
    </Card>
  );
};

export default Player;
