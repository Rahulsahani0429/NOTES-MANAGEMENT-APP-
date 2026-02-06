import { useState, useEffect, useCallback } from 'react';
import * as noteService from '../services/noteService';

const useNotes = () => {
    const [notes, setNotes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchNotes = useCallback(async () => {
        try {
            setLoading(true);
            const data = await noteService.getNotes();
            setNotes(data);
            setError(null);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchNotes();
    }, [fetchNotes]);

    const addNote = async (noteData) => {
        try {
            const newNote = await noteService.createNote(noteData);
            setNotes((prevNotes) => [newNote, ...prevNotes]);
            return newNote;
        } catch (err) {
            setError(err.message);
            throw err;
        }
    };

    const updateNote = async (id, noteData) => {
        try {
            const updatedNote = await noteService.updateNote(id, noteData);
            setNotes((prevNotes) =>
                prevNotes.map((note) => (note._id === id ? updatedNote : note))
            );
            return updatedNote;
        } catch (err) {
            setError(err.message);
            throw err;
        }
    };

    const deleteNote = async (id) => {
        try {
            await noteService.deleteNote(id);
            setNotes((prevNotes) => prevNotes.filter((note) => note._id !== id));
        } catch (err) {
            setError(err.message);
            throw err;
        }
    };

    return {
        notes,
        loading,
        error,
        addNote,
        updateNote,
        deleteNote,
        refreshNotes: fetchNotes
    };
};

export default useNotes;
