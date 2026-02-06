const NoteItem = ({ note, onDelete, onEdit }) => {
    return (
        <div className="note-item">
            <div className="note-content">
                <h4>{note.title}</h4>
                <p>{note.content}</p>
                <small>{new Date(note.createdAt).toLocaleString()}</small>
            </div>
            <div className="note-actions">
                <button className="btn btn-edit" onClick={() => onEdit(note)}>
                    Edit
                </button>
                <button className="btn btn-delete" onClick={() => onDelete(note._id)}>
                    Delete
                </button>
            </div>
        </div>
    );
};

export default NoteItem;
