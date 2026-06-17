import React, { useContext } from 'react';
import { Card, Col } from 'react-bootstrap';
import { ThemeContext } from './ThemeContext';

const SingleBook = ({ book, selectedAsin, changeSelectedBook }) => {
  // Recuperiamo il tema dal Context
  const { theme } = useContext(ThemeContext);

  // Verifichiamo se l'ASIN di questo libro è quello selezionato a livello globale
  const isSelected = selectedAsin === book.asin;

  return (
    <Col xs={12} sm={6} md={4} className="mb-4">
      <Card
        // Al click invochiamo la funzione passata come prop per aggiornare lo stato in AllTheBooks
        onClick={() => changeSelectedBook(book.asin)}
        style={{
          // Regola 3: il bordo cambia se selezionato
          border: isSelected ? '3px solid red' : '1px solid #ddd',
          // Manteniamo i stili per il tema
          backgroundColor: theme === 'dark' ? '#333' : '#fff',
          color: theme === 'dark' ? '#fff' : '#000',
          cursor: 'pointer'
        }}
      >
        <Card.Img variant="top" src={book.img} />
        <Card.Body>
          <Card.Title className="text-truncate">{book.title}</Card.Title>
        </Card.Body>
      </Card>
    </Col>
  );
};

export default SingleBook;