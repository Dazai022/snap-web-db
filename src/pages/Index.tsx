import { useState, useEffect } from "react";
import { NoteCard } from "@/components/NoteCard";
import { AddNoteDialog } from "@/components/AddNoteDialog";
import { EditNoteDialog } from "@/components/EditNoteDialog";
import { supabase } from "@/integrations/supabase/client";
import { StickyNote } from "lucide-react";

interface Note {
  id: string;
  title: string;
  content: string;
  color: string;
  created_at: string;
}

const Index = () => {
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingNote, setEditingNote] = useState<Note | null>(null);
  const [editDialogOpen, setEditDialogOpen] = useState(false);

  const fetchNotes = async () => {
    try {
      const { data, error } = await supabase
        .from('notes')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setNotes(data || []);
    } catch (error) {
      console.error('Error fetching notes:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const handleEdit = (note: Note) => {
    setEditingNote(note);
    setEditDialogOpen(true);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border/50 backdrop-blur-sm sticky top-0 z-40 bg-background/80">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg gradient-primary">
              <StickyNote className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Notes Board
              </h1>
              <p className="text-sm text-muted-foreground">
                Your ideas, beautifully organized
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent"></div>
          </div>
        ) : notes.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center animate-fade-in">
            <div className="p-6 rounded-full bg-secondary mb-6">
              <StickyNote className="h-16 w-16 text-primary" />
            </div>
            <h2 className="text-2xl font-bold mb-2">No notes yet</h2>
            <p className="text-muted-foreground mb-8 max-w-md">
              Start capturing your ideas by creating your first note. Click the plus button below to get started!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {notes.map((note) => (
              <NoteCard
                key={note.id}
                id={note.id}
                title={note.title}
                content={note.content}
                color={note.color}
                onEdit={() => handleEdit(note)}
                onDelete={fetchNotes}
              />
            ))}
          </div>
        )}
      </main>

      {/* Add Note FAB */}
      <AddNoteDialog onNoteAdded={fetchNotes} />

      {/* Edit Dialog */}
      <EditNoteDialog
        note={editingNote}
        open={editDialogOpen}
        onOpenChange={setEditDialogOpen}
        onNoteUpdated={fetchNotes}
      />
    </div>
  );
};

export default Index;
