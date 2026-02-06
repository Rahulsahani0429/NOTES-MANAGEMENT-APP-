import { useState } from 'react';
import useNotes from '../hooks/useNotes';
import NoteForm from '../components/NoteForm';
import NoteList from '../components/NoteList';

const NotesPage = () => {
    const { notes, loading, error, addNote, updateNote, deleteNote } = useNotes();
    const [editingNote, setEditingNote] = useState(null);

    const handleSaveNote = async (noteData) => {
        try {
            if (editingNote) {
                await updateNote(editingNote._id, noteData);
            } else {
                await addNote(noteData);
            }
            setEditingNote(null);
        } catch (err) {
            console.error('Error saving note:', err);
        }
    };

    const handleEditNote = (note) => {
        setEditingNote(note);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleDeleteNote = async (id) => {
        if (window.confirm('Are you sure you want to delete this note?')) {
            try {
                await deleteNote(id);
                if (editingNote && editingNote._id === id) {
                    setEditingNote(null);
                }
            } catch (err) {
                console.error('Error deleting note:', err);
            }
        }
    };

    return (
        <div className="notes-page">
            <header>
                <h1>My Notes</h1>
            </header>
            
            <main>
                <NoteForm
                    onSave={handleSaveNote}
                    editingNote={editingNote}
                    onCancel={() => setEditingNote(null)}
                />

                <hr />

                {loading ? (
                    <p className="loading">Loading notes...</p>
                ) : error ? (
                    <p className="error">Error: {error}</p>
                ) : (
                    <NoteList
                        notes={notes}
                        onDelete={handleDeleteNote}
                        onEdit={handleEditNote}
                    />
                )}
            </main>
        </div>
    );
};

export default NotesPage;
