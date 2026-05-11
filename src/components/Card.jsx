import '../styles/Card.css';

// Reusable Card Component
const Card = ({ id, title, body, author, onDelete }) => {
  return (
    <div className="card">
      <div className="card-header">
        <h3 className="card-title">{title}</h3>
        <button
          className="btn-delete"
          onClick={() => onDelete(id)}
          title="Delete this post"
        >
          ✕
        </button>
      </div>
      <div className="card-body">
        <p>{body}</p>
        {author && (
          <small className="card-author">Author: <strong>{author}</strong></small>
        )}
      </div>
      <div className="card-footer">
        <span className="card-id">ID: {id}</span>
      </div>
    </div>
  );
};

export default Card;
