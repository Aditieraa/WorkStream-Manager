import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ChevronDown,
  ChevronUp,
  Calendar,
  Clock,
  Tag,
  TrendingUp,
  Heart,
  Share2,
  Bookmark,
  Search,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

interface Article {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  tags: string[];
  author: string;
  date: string;
  readTime: string;
  coverUrl: string;
  likes: number;
}

const articles: Article[] = [
  {
    id: "1",
    title: "10 Productivity Hacks That Actually Work",
    excerpt:
      "Discover proven strategies to boost your productivity and achieve more in less time.",
    content: `In today's fast-paced world, productivity isn't just about working harder—it's about working smarter. Here are 10 proven strategies that can transform your workflow:

1. **The Two-Minute Rule**: If something takes less than two minutes, do it immediately. This prevents small tasks from piling up and overwhelming you later.

2. **Time Blocking**: Dedicate specific time blocks to different types of work. This helps maintain focus and reduces context switching.

3. **The Pomodoro Technique**: Work in 25-minute focused sessions followed by 5-minute breaks. This maintains mental freshness throughout the day.

4. **Single-Tasking**: Contrary to popular belief, multitasking reduces productivity. Focus on one task at a time for better results.

5. **Batch Similar Tasks**: Group similar activities together to minimize mental switching costs and increase efficiency.

6. **Digital Minimalism**: Remove unnecessary apps and notifications. Your attention is your most valuable resource.

7. **The 80/20 Rule**: Focus on the 20% of tasks that produce 80% of results. Identify and prioritize high-impact activities.

8. **Morning Routines**: Start your day with intention. A consistent morning routine sets a positive tone for the entire day.

9. **Regular Reviews**: Weekly reviews help you stay aligned with your goals and adjust your strategies as needed.

10. **Rest and Recovery**: Productivity requires adequate rest. Schedule downtime as seriously as you schedule work.

Remember, the key is consistency. Start with one or two techniques and gradually incorporate more as they become habits.`,
    category: "Productivity",
    tags: ["productivity", "tips", "workflow"],
    author: "Sarah Johnson",
    date: "2026-03-20",
    readTime: "5 min",
    coverUrl:
      "https://images.unsplash.com/photo-1617294891800-30497d3cbee7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9kdWN0aXZpdHklMjB3b3Jrc3BhY2UlMjBtaW5pbWFsfGVufDF8fHx8MTc3NDIzMDYyMHww&ixlib=rb-4.1.0&q=80&w=1080",
    likes: 342,
  },
  {
    id: "2",
    title: "The Science of Time Management",
    excerpt:
      "Learn how neuroscience and psychology can help you make better use of your time.",
    content: `Time management isn't just about calendars and to-do lists—it's deeply rooted in how our brains work. Understanding the science behind time perception and decision-making can revolutionize how you manage your day.

**The Neuroscience of Focus**

Our brains aren't designed for sustained focus. Research shows that the prefrontal cortex, responsible for executive function, can only maintain peak performance for about 90-120 minutes before needing a break. This is why techniques like the Pomodoro method work so well—they align with our natural attention cycles.

**Decision Fatigue is Real**

Every decision we make depletes our mental energy. Steve Jobs and Mark Zuckerberg famously wore the same outfit daily to eliminate one decision from their day. While you don't need to go that far, reducing trivial decisions can preserve mental energy for what matters.

**The Planning Fallacy**

We consistently underestimate how long tasks will take. This cognitive bias, known as the planning fallacy, is why we often feel overwhelmed. Combat this by adding buffer time to your estimates and tracking how long tasks actually take.

**Chronotypes Matter**

Your biological clock affects when you're most productive. Some people are morning larks, others are night owls. Instead of fighting your chronotype, work with it. Schedule demanding tasks during your peak hours.

**Implementation Intentions**

Simply saying "I'll exercise more" rarely works. Research shows that specific implementation intentions—"I'll exercise at 7 AM on Monday, Wednesday, and Friday"—dramatically increase follow-through.

By understanding these scientific principles, you can create systems that work with your brain, not against it.`,
    category: "Learning",
    tags: ["science", "time-management", "psychology"],
    author: "Dr. Michael Chen",
    date: "2026-03-18",
    readTime: "7 min",
    coverUrl:
      "https://images.unsplash.com/photo-1661626753732-f9f5dfd1fc16?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0aW1lJTIwbWFuYWdlbWVudCUyMGNsb2NrfGVufDF8fHx8MTc3NDI1MzUyMXww&ixlib=rb-4.1.0&q=80&w=1080",
    likes: 567,
  },
  {
    id: "3",
    title: "Deep Work: The Ultimate Guide to Focus",
    excerpt:
      "Master the art of deep work and accomplish more meaningful work in less time.",
    content: `In an age of constant distraction, the ability to focus deeply has become a superpower. Deep work—coined by Cal Newport—refers to professional activities performed in a state of distraction-free concentration that push your cognitive capabilities to their limit.

**Why Deep Work Matters**

Deep work produces outcomes that are:
- High quality
- Difficult to replicate
- Valuable in the knowledge economy

The ability to quickly master hard things and produce at an elite level are increasingly valuable in our economy.

**The Four Rules of Deep Work**

**1. Work Deeply**
Create rituals and routines that minimize the willpower needed to transition into deep work. This might mean:
- A specific location for deep work
- A set time each day
- A shutdown ritual to end work

**2. Embrace Boredom**
Don't constantly stimulate yourself during downtime. Your brain needs to learn to resist distracting stimuli. Practice being comfortable with boredom.

**3. Quit Social Media**
Not everyone needs to completely quit, but be intentional about tool use. Ask: Does this tool substantially help me achieve something I deeply value?

**4. Drain the Shallows**
Minimize shallow work—tasks that don't require deep thinking. Batch these activities and schedule them strategically.

**Practical Implementation**

Start small. Begin with one hour of deep work daily and gradually increase. Track your deep work hours to build awareness and accountability.

Remember: Deep work is a skill that requires practice. The more you do it, the better you become at it.`,
    category: "Productivity",
    tags: ["focus", "deep-work", "concentration"],
    author: "Emma Williams",
    date: "2026-03-15",
    readTime: "6 min",
    coverUrl:
      "https://images.unsplash.com/photo-1763336341838-99560632db54?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb2N1cyUyMGNvbmNlbnRyYXRpb24lMjB3b3JrfGVufDF8fHx8MTc3NDI1MzUyMnww&ixlib=rb-4.1.0&q=80&w=1080",
    likes: 891,
  },
  {
    id: "4",
    title: "Building a Morning Routine That Sticks",
    excerpt:
      "Create a morning routine that energizes you and sets you up for success.",
    content: `Your morning sets the tone for your entire day. A well-designed morning routine can be the difference between a productive day and a chaotic one.

**The Components of a Great Morning Routine**

**1. Wake Up Consistently**
Your body thrives on routine. Waking up at the same time every day (including weekends) regulates your circadian rhythm and improves sleep quality.

**2. Hydrate First**
Before coffee, drink water. Your body is dehydrated after 7-8 hours of sleep. A glass of water kickstarts your metabolism and helps you feel more alert.

**3. Move Your Body**
Exercise doesn't have to be intense. Even 10 minutes of stretching, yoga, or a short walk can:
- Increase energy levels
- Improve mood
- Enhance mental clarity

**4. Practice Mindfulness**
Whether through meditation, journaling, or simply sitting quietly, starting your day with mindfulness helps you approach the day with intention rather than reaction.

**5. Eat a Nutritious Breakfast**
Fuel your body and brain. A balanced breakfast with protein, healthy fats, and complex carbs provides sustained energy.

**6. Review Your Goals**
Spend 5 minutes reviewing your goals and priorities. This keeps you aligned with what truly matters.

**Making It Stick**

Start small. Don't try to implement a two-hour morning routine overnight. Begin with one habit and gradually add more. The key is consistency over perfection.

**Common Pitfalls to Avoid**

- Checking your phone immediately
- Rushing through your routine
- Making it too complicated
- Not preparing the night before

Remember, your morning routine should energize you, not stress you out. Customize it to fit your life and preferences.`,
    category: "Wellness",
    tags: ["morning-routine", "habits", "wellness"],
    author: "Alex Martinez",
    date: "2026-03-12",
    readTime: "5 min",
    coverUrl:
      "https://images.unsplash.com/photo-1763530054691-bc8769be4090?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3JuaW5nJTIwcm91dGluZSUyMGNvZmZlZXxlbnwxfHx8fDE3NzQyNTM1MjJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    likes: 423,
  },
  {
    id: "5",
    title: "Goal Setting: From Vision to Reality",
    excerpt:
      "Transform your dreams into achievable goals with this comprehensive framework.",
    content: `Goals without a system are just wishes. Here's how to turn your aspirations into concrete achievements.

**The SMART Framework**

Make your goals:
- **Specific**: Clearly define what you want to achieve
- **Measurable**: Establish concrete criteria for tracking progress
- **Achievable**: Set realistic targets that challenge you but are attainable
- **Relevant**: Ensure goals align with your values and long-term vision
- **Time-bound**: Set deadlines to create urgency

**Breaking Down Big Goals**

Large goals can be overwhelming. Break them into:
1. Yearly goals
2. Quarterly milestones
3. Monthly objectives
4. Weekly actions
5. Daily habits

**The OKR Method**

Objectives and Key Results (OKRs) have transformed how companies like Google set goals:
- **Objective**: What you want to achieve (qualitative)
- **Key Results**: How you'll measure success (quantitative)

Example:
- Objective: Improve fitness
- Key Results: Run 5K in under 30 minutes, exercise 4x/week, lose 10 pounds

**Tracking Progress**

What gets measured gets managed. Use:
- Weekly reviews to assess progress
- Monthly reflections to adjust strategies
- Quarterly evaluations to realign with vision

**The Role of Accountability**

Share your goals with someone who will hold you accountable. This could be:
- An accountability partner
- A mentor or coach
- A public commitment on social media

**Celebrating Wins**

Don't wait until you achieve the final goal to celebrate. Acknowledge small wins along the way. This maintains motivation and reinforces positive behaviors.

Remember: The goal is important, but who you become in the process matters more. Focus on systems and identity, not just outcomes.`,
    category: "Personal Growth",
    tags: ["goals", "planning", "achievement"],
    author: "Jordan Lee",
    date: "2026-03-10",
    readTime: "8 min",
    coverUrl:
      "https://images.unsplash.com/photo-1712697236422-cf48f06547f1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb2FsJTIwc2V0dGluZyUyMHBsYW5uaW5nfGVufDF8fHx8MTc3NDI1MzUyM3ww&ixlib=rb-4.1.0&q=80&w=1080",
    likes: 712,
  },
];

const categories = [
  "All",
  "Productivity",
  "Learning",
  "Wellness",
  "Personal Growth",
];

export function Blog() {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterCategory, setFilterCategory] = useState("All");
  const [likedArticles, setLikedArticles] = useState<Set<string>>(new Set());

  const filteredArticles = articles.filter((article) => {
    const matchesSearch =
      article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.tags.some((tag) =>
        tag.toLowerCase().includes(searchQuery.toLowerCase())
      );
    const matchesCategory =
      filterCategory === "All" || article.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const toggleLike = (id: string) => {
    setLikedArticles((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* Header */}
      <div>
        <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-2">
          Blog & Articles
        </h1>
        <p className="text-gray-600">
          Insights and tips for productivity and personal growth
        </p>
      </div>

      {/* Featured Stats */}
      <Card className="bg-gradient-to-br from-indigo-500 to-purple-600 text-white border-0 shadow-2xl">
        <CardContent className="p-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <TrendingUp className="w-12 h-12 mx-auto mb-2" />
              <p className="text-3xl font-bold">{articles.length}</p>
              <p className="opacity-90">Articles Published</p>
            </div>
            <div className="text-center">
              <Heart className="w-12 h-12 mx-auto mb-2" />
              <p className="text-3xl font-bold">
                {articles.reduce((sum, a) => sum + a.likes, 0)}
              </p>
              <p className="opacity-90">Total Likes</p>
            </div>
            <div className="text-center">
              <Bookmark className="w-12 h-12 mx-auto mb-2" />
              <p className="text-3xl font-bold">
                {new Set(articles.flatMap((a) => a.tags)).size}
              </p>
              <p className="opacity-90">Topics Covered</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Search & Filter */}
      <Card className="bg-white/80 backdrop-blur-sm border-white/20 shadow-lg">
        <CardContent className="p-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Search articles..."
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

      {/* Articles */}
      <div className="space-y-4">
        <AnimatePresence>
          {filteredArticles.map((article, index) => (
            <motion.div
              key={article.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ delay: index * 0.05 }}
            >
              <Card className="bg-white/80 backdrop-blur-sm border-white/20 shadow-lg hover:shadow-xl transition-shadow overflow-hidden">
                <div className="grid grid-cols-1 md:grid-cols-4">
                  <div className="md:col-span-1">
                    <ImageWithFallback
                      src={article.coverUrl}
                      alt={article.title}
                      className="w-full h-48 md:h-full object-cover"
                    />
                  </div>

                  <div className="md:col-span-3">
                    <CardHeader>
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <CardTitle className="text-xl md:text-2xl mb-2">
                            {article.title}
                          </CardTitle>
                          <div className="flex flex-wrap items-center gap-3 text-sm text-gray-600">
                            <span className="flex items-center gap-1">
                              <Calendar className="w-4 h-4" />
                              {new Date(article.date).toLocaleDateString()}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="w-4 h-4" />
                              {article.readTime}
                            </span>
                            <span>by {article.author}</span>
                          </div>
                        </div>
                        <Badge variant="outline">{article.category}</Badge>
                      </div>
                    </CardHeader>

                    <CardContent className="space-y-4">
                      <p className="text-gray-700">{article.excerpt}</p>

                      <AnimatePresence>
                        {expandedId === article.id && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="prose prose-sm max-w-none"
                          >
                            <div className="pt-4 border-t border-gray-200">
                              <pre className="whitespace-pre-wrap font-sans text-gray-700 leading-relaxed">
                                {article.content}
                              </pre>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                        <div className="flex gap-2 flex-wrap">
                          {article.tags.map((tag) => (
                            <Badge key={tag} variant="secondary">
                              <Tag className="w-3 h-3 mr-1" />
                              {tag}
                            </Badge>
                          ))}
                        </div>

                        <div className="flex items-center gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => toggleLike(article.id)}
                            className={
                              likedArticles.has(article.id)
                                ? "text-red-500"
                                : ""
                            }
                          >
                            <Heart
                              className={`w-4 h-4 mr-1 ${
                                likedArticles.has(article.id)
                                  ? "fill-red-500"
                                  : ""
                              }`}
                            />
                            {article.likes +
                              (likedArticles.has(article.id) ? 1 : 0)}
                          </Button>

                          <Button variant="ghost" size="sm">
                            <Share2 className="w-4 h-4 mr-1" />
                            Share
                          </Button>

                          <Button
                            variant="default"
                            size="sm"
                            onClick={() => toggleExpand(article.id)}
                            className="bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600"
                          >
                            {expandedId === article.id ? (
                              <>
                                <ChevronUp className="w-4 h-4 mr-1" />
                                Show Less
                              </>
                            ) : (
                              <>
                                <ChevronDown className="w-4 h-4 mr-1" />
                                Read More
                              </>
                            )}
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {filteredArticles.length === 0 && (
        <div className="text-center py-12">
          <Search className="w-16 h-16 mx-auto text-gray-300 mb-4" />
          <p className="text-gray-600">No articles found</p>
        </div>
      )}
    </motion.div>
  );
}
