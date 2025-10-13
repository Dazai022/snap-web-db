import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Pencil, Trash2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

interface NoteCardProps {
  id: string;
  title: string;
  content: string;
  color: string;
  onEdit: () => void;
  onDelete: () => void;
}

export function NoteCard({ id, title, content, color, onEdit, onDelete }: NoteCardProps) {
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      const { error } = await supabase
        .from('notes')
        .delete()
        .eq('id', id);

      if (error) throw error;
      
      toast.success("Note deleted successfully");
      onDelete();
    } catch (error) {
      console.error('Error deleting note:', error);
      toast.error("Failed to delete note");
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <Card 
      className="group relative overflow-hidden border-none shadow-card hover:shadow-glow transition-all duration-300 animate-fade-in"
      style={{ 
        background: `linear-gradient(135deg, ${color}15 0%, ${color}08 100%)`,
        borderLeft: `4px solid ${color}`
      }}
    >
      <div className="p-6">
        <div className="flex items-start justify-between gap-4 mb-3">
          <h3 className="text-xl font-bold text-foreground line-clamp-2">{title}</h3>
          <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={onEdit}
            >
              <Pencil className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-destructive"
              onClick={handleDelete}
              disabled={isDeleting}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
        {content && (
          <p className="text-muted-foreground line-clamp-4 text-sm leading-relaxed">
            {content}
          </p>
        )}
      </div>
    </Card>
  );
}
