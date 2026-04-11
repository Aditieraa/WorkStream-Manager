import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Plus,
  Search,
  Trash2,
  Edit,
  Save,
  X,
  BookOpen,
  Calendar,
  Tag,
  Heart,
  Star,
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { toast } from "sonner";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";

interface Note {
  id: string;
  title: string;
  content: string;
  category: string;
  tags: string[];
  favorite: boolean;
  createdAt: string;
  updatedAt: string;
}

const initialNotes: Note[] = [
  {
    id: "1",
    title: "Project Ideas for Q2",
    content:
      "Brainstorming session notes:\n\n1. Mobile app redesign - Focus on user experience and modern UI patterns\n2. API optimization - Improve response times by 40%\n3. Analytics dashboard - Real-time data visualization\n4. Customer portal - Self-service features\n\nPriority: Start with mobile app redesign, team is excited about it!",
    category: "Work",
    tags: ["ideas", "planning", "Q2"],
    favorite: true,
    createdAt: "2026-03-20T10:30:00",
    updatedAt: "2026-03-22T14:20:00",
  },
  {
    id: "2",
    title: "React Best Practices",
    content:
      "Key takeaways from the React conference:\n\n• Use React Server Components for better performance\n• Implement proper error boundaries\n• Optimize re-renders with useMemo and useCallback\n• Keep components small and focused\n• Use TypeScript for better type safety\n\nRemember: Premature optimization is the root of all evil. Measure first!",
    category: "Learning",
    tags: ["react", "javascript", "development"],
    favorite: true,
    createdAt: "2026-03-19T09:15:00",
    updatedAt: "2026-03-19T09:15:00",
  },
  {
    id: "3",
    title: "Daily Journal - March 23",
    content:
      "Today was productive! Completed the authentication feature and helped Sarah with the database migration.\n\nGrateful for:\n- Supportive team\n- Learning new things\n- Work-life balance\n\nTomorrow's focus: Code review and documentation updates.",
    category: "Journal",
    tags: ["daily", "reflection"],
    favorite: false,
    createdAt: "2026-03-23T20:00:00",
    updatedAt: "2026-03-23T20:00:00",
  },
  {
    id: "4",
    title: "Book Summary: Atomic Habits",
    content:
      "Key insights:\n\n1. Small changes compound over time\n2. Focus on systems, not goals\n3. Make good habits obvious, attractive, easy, and satisfying\n4. Break bad habits by making them invisible, unattractive, difficult, and unsatisfying\n\nFavorite quote: 'You do not rise to the level of your goals. You fall to the level of your systems.'",
    category: "Reading",
    tags: ["books", "habits", "productivity"],
    favorite: false,
    createdAt: "2026-03-18T15:45:00",
    updatedAt: "2026-03-21T11:30:00",
  },
  {
    id: "5",
    title: "Meeting Notes - Team Sync",
    content:
      "Attendees: Team leads and project managers\n\nAction items:\n- John: Update project timeline\n- Sarah: Review design mockups\n- Mike: Deploy staging environment\n- Me: Documentation for API endpoints\n\nNext meeting: March 30",
    category: "Work",
    tags: ["meeting", "action-items"],
    favorite: false,
    createdAt: "2026-03-22T14:00:00",
    updatedAt: "2026-03-22T14:00:00",
  },
];

const categories = ["All", "Work", "Personal", "Learning", "Journal", "Reading"];

const categoryColors: Record<string, string> = {
  Work: "bg-blue-100 text-blue-700",
  Personal: "bg-purple-100 text-purple-700",
  Learning: "bg-emerald-100 text-emerald-700",
  Journal: "bg-pink-100 text-pink-700",
  Reading: "bg-orange-100 text-orange-700",
};

export function Notes() {
  const [notes, setNotes] = useState<Note[]>(initialNotes);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterCategory, setFilterCategory] = useState("All");
  const [selectedNote, setSelectedNote] = useState<Note | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [showNewNote, setShowNewNote] = useState(false);
  const [editedNote, setEditedNote] = useState<Partial<Note>>({});

  const filteredNotes = notes
    .filter((note) => {
      const matchesSearch =
        note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        note.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
        note.tags.some((tag) =>
          tag.toLowerCase().includes(searchQuery.toLowerCase())
        );
      const matchesCategory =
        filterCategory === "All" || note.category === filterCategory;
      return matchesSearch && matchesCategory;
    })
    .sort(
      (a, b) =>
        new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    );

  const deleteNote = (id: string) => {
    setNotes(notes.filter((note) => note.id !== id));
    if (selectedNote?.id === id) {
      setSelectedNote(null);
    }
    toast.success("Note deleted!");
  };

  const toggleFavorite = (id: string) => {
    setNotes(
      notes.map((note) =>
        note.id === id ? { ...note, favorite: !note.favorite } : note
      )
    );
  };

  const saveNote = () => {
    if (!editedNote.title || !editedNote.content) {
      toast.error("Please fill in title and content");
      return;
    }

    if (isEditing && selectedNote) {
      setNotes(
        notes.map((note) =>
          note.id === selectedNote.id
            ? {
                ...note,
                ...editedNote,
                updatedAt: new Date().toISOString(),
              }
            : note
        )
      );
      setSelectedNote({
        ...selectedNote,
        ...editedNote,
        updatedAt: new Date().toISOString(),
      } as Note);
      setIsEditing(false);
      toast.success("Note updated!");
    } else {
      const newNote: Note = {
        id: Date.now().toString(),
        title: editedNote.title || "",
        content: editedNote.content || "",
        category: editedNote.category || "Personal",
        tags: editedNote.tags || [],
        favorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      setNotes([newNote, ...notes]);
      setSelectedNote(newNote);
      setShowNewNote(false);
      toast.success("Note created!");
    }

    setEditedNote({});
  };

  const startNewNote = () => {
    setShowNewNote(true);
    setSelectedNote(null);
    setIsEditing(true);
    setEditedNote({
      title: "",
      content: "",
      category: "Personal",
      tags: [],
    });
  };

  const stats = {
    total: notes.length,
    favorites: notes.filter((n) => n.favorite).length,
    categories: new Set(notes.map((n) => n.category)).size,
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            Notes & Journal
          </h1>
          <p className="text-gray-600 mt-1">
            Capture your thoughts and ideas
          </p>
        </div>
        <Button
          onClick={startNewNote}
          className="bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600"
        >
          <Plus className="w-4 h-4 mr-2" />
          New Note
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <motion.div whileHover={{ scale: 1.02 }}>
          <Card className="bg-white/80 backdrop-blur-sm border-white/20 shadow-lg">
            <CardContent className="p-4 text-center">
              <BookOpen className="w-8 h-8 mx-auto mb-2 text-indigo-600" />
              <p className="text-2xl font-bold">{stats.total}</p>
              <p className="text-sm text-gray-600">Total Notes</p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div whileHover={{ scale: 1.02 }}>
          <Card className="bg-white/80 backdrop-blur-sm border-white/20 shadow-lg">
            <CardContent className="p-4 text-center">
              <Star className="w-8 h-8 mx-auto mb-2 text-amber-500" />
              <p className="text-2xl font-bold">{stats.favorites}</p>
              <p className="text-sm text-gray-600">Favorites</p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div whileHover={{ scale: 1.02 }}>
          <Card className="bg-white/80 backdrop-blur-sm border-white/20 shadow-lg">
            <CardContent className="p-4 text-center">
              <Tag className="w-8 h-8 mx-auto mb-2 text-purple-600" />
              <p className="text-2xl font-bold">{stats.categories}</p>
              <p className="text-sm text-gray-600">Categories</p>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Search & Filter */}
      <Card className="bg-white/80 backdrop-blur-sm border-white/20 shadow-lg">
        <CardContent className="p-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Search notes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>

            <Select value={filterCategory} onValueChange={setFilterCategory}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {categories.map((cat) => (
                  <SelectItem key={cat} value={cat}>
                    {cat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Notes List */}
        <div className="lg:col-span-1 space-y-3 max-h-[600px] overflow-y-auto pr-2">
          <AnimatePresence>
            {filteredNotes.map((note, index) => (
              <motion.div
                key={note.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.02 }}
              >
                <Card
                  className={`cursor-pointer bg-white/80 backdrop-blur-sm border-white/20 shadow-lg transition-all ${
                    selectedNote?.id === note.id
                      ? "ring-2 ring-indigo-500"
                      : ""
                  }`}
                  onClick={() => {
                    setSelectedNote(note);
                    setIsEditing(false);
                    setShowNewNote(false);
                  }}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-semibold line-clamp-1">
                        {note.title}
                      </h3>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleFavorite(note.id);
                        }}
                      >
                        {note.favorite ? (
                          <Heart className="w-4 h-4 fill-red-500 text-red-500" />
                        ) : (
                          <Heart className="w-4 h-4 text-gray-400" />
                        )}
                      </button>
                    </div>

                    <p className="text-sm text-gray-600 line-clamp-2 mb-3">
                      {note.content}
                    </p>

                    <div className="flex items-center gap-2 flex-wrap">
                      <Badge
                        variant="outline"
                        className={categoryColors[note.category]}
                      >
                        {note.category}
                      </Badge>
                      <span className="text-xs text-gray-500">
                        {new Date(note.updatedAt).toLocaleDateString()}
                      </span>
                    </div>

                    {note.tags.length > 0 && (
                      <div className="flex gap-1 mt-2 flex-wrap">
                        {note.tags.map((tag) => (
                          <Badge
                            key={tag}
                            variant="secondary"
                            className="text-xs"
                          >
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>

          {filteredNotes.length === 0 && (
            <div className="text-center py-12">
              <BookOpen className="w-16 h-16 mx-auto text-gray-300 mb-4" />
              <p className="text-gray-600">No notes found</p>
            </div>
          )}
        </div>

        {/* Note Details/Editor */}
        <div className="lg:col-span-2">
          <AnimatePresence mode="wait">
            {(selectedNote || showNewNote) && (
              <motion.div
                key={selectedNote?.id || "new"}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                <Card className="bg-white/80 backdrop-blur-sm border-white/20 shadow-lg">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle>
                        {isEditing ? "Edit Note" : selectedNote?.title}
                      </CardTitle>
                      <div className="flex gap-2">
                        {!isEditing && selectedNote && (
                          <>
                            <Button
                              variant="outline"
                              size="icon"
                              onClick={() => {
                                setIsEditing(true);
                                setEditedNote(selectedNote);
                              }}
                            >
                              <Edit className="w-4 h-4" />
                            </Button>
                            <Button
                              variant="outline"
                              size="icon"
                              onClick={() => deleteNote(selectedNote.id)}
                              className="hover:bg-red-50 hover:text-red-600"
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </>
                        )}
                        {isEditing && (
                          <>
                            <Button size="icon" onClick={saveNote}>
                              <Save className="w-4 h-4" />
                            </Button>
                            <Button
                              variant="outline"
                              size="icon"
                              onClick={() => {
                                setIsEditing(false);
                                setShowNewNote(false);
                                setEditedNote({});
                              }}
                            >
                              <X className="w-4 h-4" />
                            </Button>
                          </>
                        )}
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {isEditing ? (
                      <>
                        <div>
                          <label className="text-sm font-medium mb-2 block">
                            Title
                          </label>
                          <Input
                            value={editedNote.title || ""}
                            onChange={(e) =>
                              setEditedNote({
                                ...editedNote,
                                title: e.target.value,
                              })
                            }
                            placeholder="Note title"
                          />
                        </div>

                        <div>
                          <label className="text-sm font-medium mb-2 block">
                            Category
                          </label>
                          <Select
                            value={editedNote.category || "Personal"}
                            onValueChange={(value) =>
                              setEditedNote({ ...editedNote, category: value })
                            }
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {categories.slice(1).map((cat) => (
                                <SelectItem key={cat} value={cat}>
                                  {cat}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>

                        <div>
                          <label className="text-sm font-medium mb-2 block">
                            Content
                          </label>
                          <Textarea
                            value={editedNote.content || ""}
                            onChange={(e) =>
                              setEditedNote({
                                ...editedNote,
                                content: e.target.value,
                              })
                            }
                            placeholder="Write your note here..."
                            className="min-h-[400px] font-mono"
                          />
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="flex items-center gap-2">
                          <Badge
                            variant="outline"
                            className={
                              categoryColors[selectedNote?.category || ""]
                            }
                          >
                            {selectedNote?.category}
                          </Badge>
                          <span className="text-sm text-gray-500 flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            {new Date(
                              selectedNote?.updatedAt || ""
                            ).toLocaleString()}
                          </span>
                        </div>

                        <div className="prose prose-sm max-w-none">
                          <pre className="whitespace-pre-wrap font-sans text-gray-700">
                            {selectedNote?.content}
                          </pre>
                        </div>

                        {selectedNote?.tags && selectedNote.tags.length > 0 && (
                          <div>
                            <p className="text-sm font-medium mb-2">Tags:</p>
                            <div className="flex gap-2 flex-wrap">
                              {selectedNote.tags.map((tag) => (
                                <Badge key={tag} variant="secondary">
                                  <Tag className="w-3 h-3 mr-1" />
                                  {tag}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        )}
                      </>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>

          {!selectedNote && !showNewNote && (
            <Card className="bg-white/80 backdrop-blur-sm border-white/20 shadow-lg h-full">
              <CardContent className="flex items-center justify-center h-full min-h-[400px]">
                <div className="text-center">
                  <BookOpen className="w-24 h-24 mx-auto text-gray-300 mb-4" />
                  <p className="text-gray-600 text-lg mb-2">
                    Select a note to view
                  </p>
                  <p className="text-gray-500 text-sm">
                    or create a new one to get started
                  </p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </motion.div>
  );
}
