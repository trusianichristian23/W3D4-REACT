import React, { useState, useEffect } from 'react';
import { Form, Button } from 'react-bootstrap';
import { TOKEN } from './CommentArea'; // <--- Importante per la richiesta POST

const AddComment = ({ asin, onCommentAdded }) => {
    const [newComment, setNewComment] = useState({
        comment: '',
        rate: 1,
        elementId: asin
    });

    useEffect(() => {
        setNewComment(prev => ({ ...prev, elementId: asin }));
    }, [asin]);

    const handleSendComment = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch('https://striveschool-api.herokuapp.com/api/comments/', {
                method: 'POST',
                body: JSON.stringify(newComment),
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${TOKEN}`
                }
            });
            if (response.ok) {
                alert("Commento inviato!");
                setNewComment({ comment: '', rate: 1, elementId: asin });
                onCommentAdded();
            }
        } catch (err) { console.error(err); }
    };

    return (
        <Form onSubmit={handleSendComment} className="mt-3 pt-3 border-top">
            <h6>Aggiungi recensione</h6>
            <Form.Control
                className="mb-2"
                type="text"
                placeholder="Il tuo commento..."
                value={newComment.comment}
                onChange={(e) => setNewComment({ ...newComment, comment: e.target.value })}
                required
            />
            <Form.Control
                className="mb-2"
                type="number"
                min="1"
                max="5"
                value={newComment.rate}
                onChange={(e) => setNewComment({ ...newComment, rate: e.target.value })}
            />
            <Button type="submit" variant="success" className="w-100">Invia</Button>
        </Form>
    );
};

export default AddComment;
