import { useState, useEffect } from 'react';

const NoteForm = ({ onSave, editingNote, onCancel }) => {
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');

    useEffect(() => {
        if (editingNote) {
            setTitle(editingNote.title);
            setContent(editingNote.content);
        } else {
            setTitle('');
            setContent('');
        }
    }, [editingNote]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!title.trim() || !content.trim()) return;
        onSave({ title, content });
        setTitle('');
        setContent('');
    };

    return (
        <form className="note-form" onSubmit={handleSubmit}>
            <h3>{editingNote ? 'Edit Note' : 'Add a New Note'}</h3>
            <div className="form-group">
                <input
                    type="text"
                    placeholder="Note Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                />
            </div>
            <div className="form-group">
                <textarea
                    placeholder="Note Content"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    required
                ></textarea>
            </div>
            <div className="form-actions">
                <button type="submit" className="btn btn-primary">
                    {editingNote ? 'Update Note' : 'Add Note'}
                </button>
                {editingNote && (
                    <button type="button" className="btn btn-secondary" onClick={onCancel}>
                        Cancel
                    </button>
                )}
            </div>
        </form>
    );
};

export default NoteForm;
