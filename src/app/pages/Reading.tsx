import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Plus,
  Search,
  BookOpen,
  Star,
  Trash2,
  CheckCircle2,
  Clock,
  TrendingUp,
  Award,
  Bookmark,
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Progress } from "../components/ui/progress";
import { toast } from "sonner";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

interface Book {
  id: string;
  title: string;
  author: string;
  category: string;
  status: "reading" | "completed" | "want-to-read";
  rating?: number;
  currentPage: number;
  totalPages: number;
  coverUrl: string;
  notes: string;
  startedAt?: string;
  completedAt?: string;
}

const initialBooks: Book[] = [
  {
    id: "1",
    title: "Atomic Habits",
    author: "James Clear",
    category: "Self-Help",
    status: "reading",
    rating: 5,
    currentPage: 145,
    totalPages: 320,
    coverUrl:
      "https://images.unsplash.com/photo-1615253892603-719d2472c74c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdG9taWMlMjBoYWJpdHMlMjBib29rJTIwY292ZXJ8ZW58MXx8fHwxNzc0MjUzNDU4fDA&ixlib=rb-4.1.0&q=80&w=400",
    notes:
      "Excellent insights on habit formation. The 1% improvement concept is powerful.",
    startedAt: "2026-03-15",
  },
  {
    id: "2",
    title: "Deep Work",
    author: "Cal Newport",
    category: "Productivity",
    status: "completed",
    rating: 5,
    currentPage: 296,
    totalPages: 296,
    coverUrl:
      "https://images.unsplash.com/photo-1621948415096-db7be1f040bd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZWVwJTIwd29yayUyMGJvb2t8ZW58MXx8fHwxNzc0MjUzNDU4fDA&ixlib=rb-4.1.0&q=80&w=400",
    notes:
      "Changed my perspective on focused work. Implementing time blocking now.",
    startedAt: "2026-02-10",
    completedAt: "2026-03-05",
  },
  {
    id: "3",
    title: "Thinking, Fast and Slow",
    author: "Daniel Kahneman",
    category: "Psychology",
    status: "reading",
    currentPage: 220,
    totalPages: 499,
    coverUrl:
      "https://images.unsplash.com/photo-1558025623-2aafbebe8daf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0aGlua2luZyUyMGZhc3QlMjBzbG93JTIwYm9va3xlbnwxfHx8fDE3NzQyNTM0NTh8MA&ixlib=rb-4.1.0&q=80&w=400",
    notes: "Dense but rewarding. Understanding cognitive biases better.",
    startedAt: "2026-03-01",
  },
  {
    id: "4",
    title: "The Lean Startup",
    author: "Eric Ries",
    category: "Business",
    status: "want-to-read",
    currentPage: 0,
    totalPages: 336,
    coverUrl:
      "https://images.unsplash.com/photo-1512820790803-83ca734da794?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0aGUlMjBsZWFuJTIwc3RhcnR1cHxlbnwxfHx8fDE3NzQyNTM0NTh8MA&ixlib=rb-4.1.0&q=80&w=400",
    notes: "Recommended by colleagues. Looking forward to it!",
  },
  {
    id: "5",
    title: "The Power of Now",
    author: "Eckhart Tolle",
    category: "Spirituality",
    status: "completed",
    rating: 4,
    currentPage: 236,
    totalPages: 236,
    coverUrl:
      "https://images.unsplash.com/photo-1716654716572-7b13ad56ba63?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib29rJTIwcmVhZGluZyUyMGxpYnJhcnl8ZW58MXx8fHwxNzc0MjUzNDU3fDA&ixlib=rb-4.1.0&q=80&w=400",
    notes: "Profound insights on mindfulness and presence.",
    startedAt: "2026-01-20",
    completedAt: "2026-02-15",
  },
];

const categories = [
  "All",
  "Self-Help",
  "Productivity",
  "Psychology",
  "Business",
  "Technology",
  "Spirituality",
  "Fiction",
];

const statusColors = {
  reading: "bg-blue-100 text-blue-700",
  completed: "bg-emerald-100 text-emerald-700",
  "want-to-read": "bg-purple-100 text-purple-700",
};

export function Reading() {
  const [books, setBooks] = useState<Book[]>(initialBooks);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterCategory, setFilterCategory] = useState("All");
  const [filterStatus, setFilterStatus] = useState("all");

  const filteredBooks = books.filter((book) => {
    const matchesSearch =
      book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.author.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      filterCategory === "All" || book.category === filterCategory;
    const matchesStatus =
      filterStatus === "all" || book.status === filterStatus;
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const deleteBook = (id: string) => {
    setBooks(books.filter((book) => book.id !== id));
    toast.success("Book removed from library!");
  };

  const updateBookStatus = (id: string, status: Book["status"]) => {
    setBooks(
      books.map((book) =>
        book.id === id
          ? {
              ...book,
              status,
              completedAt:
                status === "completed"
                  ? new Date().toISOString().split("T")[0]
                  : undefined,
            }
          : book
      )
    );
    toast.success("Book status updated!");
  };

  const stats = {
    total: books.length,
    reading: books.filter((b) => b.status === "reading").length,
    completed: books.filter((b) => b.status === "completed").length,
    wantToRead: books.filter((b) => b.status === "want-to-read").length,
  };

  const totalPagesRead = books
    .filter((b) => b.status === "completed")
    .reduce((acc, book) => acc + book.totalPages, 0);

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
            Reading List
          </h1>
          <p className="text-gray-600 mt-1">Track your reading journey</p>
        </div>
        <Button className="bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600">
          <Plus className="w-4 h-4 mr-2" />
          Add Book
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <motion.div whileHover={{ scale: 1.02 }}>
          <Card className="bg-white/80 backdrop-blur-sm border-white/20 shadow-lg">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500">
                  <BookOpen className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{stats.total}</p>
                  <p className="text-sm text-gray-600">Total Books</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div whileHover={{ scale: 1.02 }}>
          <Card className="bg-white/80 backdrop-blur-sm border-white/20 shadow-lg">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500">
                  <Clock className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{stats.reading}</p>
                  <p className="text-sm text-gray-600">Reading</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div whileHover={{ scale: 1.02 }}>
          <Card className="bg-white/80 backdrop-blur-sm border-white/20 shadow-lg">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500">
                  <CheckCircle2 className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{stats.completed}</p>
                  <p className="text-sm text-gray-600">Completed</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div whileHover={{ scale: 1.02 }}>
          <Card className="bg-white/80 backdrop-blur-sm border-white/20 shadow-lg">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500">
                  <Bookmark className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{stats.wantToRead}</p>
                  <p className="text-sm text-gray-600">Want to Read</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Reading Progress */}
      <Card className="bg-gradient-to-br from-indigo-500 to-purple-600 text-white border-0 shadow-2xl">
        <CardContent className="p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-2xl font-bold mb-2 flex items-center gap-2">
                <TrendingUp className="w-6 h-6" />
                Reading Progress
              </h3>
              <p className="text-3xl font-bold mb-1">
                {totalPagesRead.toLocaleString()}
              </p>
              <p className="opacity-90">pages read this year</p>
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-2 flex items-center gap-2">
                <Award className="w-6 h-6" />
                Achievement
              </h3>
              <p className="text-3xl font-bold mb-1">
                {stats.completed} / 12
              </p>
              <p className="opacity-90">books completed (yearly goal)</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Search & Filter */}
      <Card className="bg-white/80 backdrop-blur-sm border-white/20 shadow-lg">
        <CardContent className="p-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Search books..."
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

            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger>
                <SelectValue placeholder="All Statuses" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="reading">Reading</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="want-to-read">Want to Read</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Books Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence>
          {filteredBooks.map((book, index) => {
            const progress = (book.currentPage / book.totalPages) * 100;

            return (
              <motion.div
                key={book.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ y: -8 }}
              >
                <Card className="bg-white/80 backdrop-blur-sm border-white/20 shadow-lg hover:shadow-2xl transition-shadow h-full">
                  <CardContent className="p-6">
                    <div className="flex gap-4 mb-4">
                      <div className="flex-shrink-0">
                        <ImageWithFallback
                          src={book.coverUrl}
                          alt={book.title}
                          className="w-24 h-32 object-cover rounded-lg shadow-md"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-bold text-lg mb-1 line-clamp-2">
                          {book.title}
                        </h3>
                        <p className="text-sm text-gray-600 mb-2">
                          {book.author}
                        </p>
                        <Badge variant="outline" className="text-xs">
                          {book.category}
                        </Badge>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium">Progress</span>
                          <span className="text-sm text-gray-600">
                            {book.currentPage} / {book.totalPages}
                          </span>
                        </div>
                        <Progress value={progress} className="h-2" />
                      </div>

                      {book.notes && (
                        <p className="text-sm text-gray-600 italic line-clamp-2">
                          "{book.notes}"
                        </p>
                      )}

                      {book.rating && (
                        <div className="flex items-center gap-1">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star
                              key={i}
                              className={`w-4 h-4 ${
                                i < book.rating!
                                  ? "fill-amber-400 text-amber-400"
                                  : "text-gray-300"
                              }`}
                            />
                          ))}
                        </div>
                      )}

                      <div className="flex items-center gap-2">
                        <Select
                          value={book.status}
                          onValueChange={(value: Book["status"]) =>
                            updateBookStatus(book.id, value)
                          }
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="want-to-read">
                              Want to Read
                            </SelectItem>
                            <SelectItem value="reading">Reading</SelectItem>
                            <SelectItem value="completed">Completed</SelectItem>
                          </SelectContent>
                        </Select>

                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => deleteBook(book.id)}
                          className="hover:bg-red-50 hover:text-red-600"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {filteredBooks.length === 0 && (
        <div className="text-center py-12">
          <BookOpen className="w-16 h-16 mx-auto text-gray-300 mb-4" />
          <p className="text-gray-600">No books found</p>
        </div>
      )}

      {/* Recommendations */}
      <Card className="bg-white/80 backdrop-blur-sm border-white/20 shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Star className="w-5 h-5 text-amber-500" />
            Recommended for You
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              {
                title: "The 4-Hour Work Week",
                author: "Timothy Ferriss",
                category: "Productivity",
              },
              {
                title: "Zero to One",
                author: "Peter Thiel",
                category: "Business",
              },
              {
                title: "Mindset",
                author: "Carol S. Dweck",
                category: "Psychology",
              },
            ].map((rec, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.02 }}
                className="p-4 rounded-xl bg-gradient-to-br from-indigo-50 to-purple-50 border border-indigo-100"
              >
                <h4 className="font-semibold mb-1">{rec.title}</h4>
                <p className="text-sm text-gray-600 mb-2">{rec.author}</p>
                <Badge variant="secondary" className="text-xs">
                  {rec.category}
                </Badge>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
