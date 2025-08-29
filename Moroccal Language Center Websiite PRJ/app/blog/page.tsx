'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { Calendar, User, Tag, ArrowRight, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { formatDate } from '@/lib/utils';

interface BlogPost {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  featured_image: string;
  author: string;
  created_at: string;
  tags: string[];
  reading_time: number;
}

export default function BlogPage() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTag, setSelectedTag] = useState('all');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      // Sample blog posts
      const samplePosts: BlogPost[] = [
        {
          id: 1,
          title: 'The Benefits of Learning Multiple Languages',
          slug: 'benefits-learning-multiple-languages',
          excerpt: 'Discover how speaking multiple languages can boost your career, enhance cognitive function, and open doors to new cultures.',
          content: 'Full article content here...',
          featured_image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&h=400&fit=crop&q=80',
          author: 'Dr. Amina Benali',
          created_at: '2024-01-15',
          tags: ['Language Learning', 'Career', 'Cognitive Science'],
          reading_time: 5
        },
        {
          id: 2,
          title: 'Top 10 English Phrases for Business Meetings',
          slug: 'top-english-phrases-business-meetings',
          excerpt: 'Master these essential English phrases to communicate effectively in professional business meetings and presentations.',
          content: 'Full article content here...',
          featured_image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&h=400&fit=crop&q=80',
          author: 'Sarah Johnson',
          created_at: '2024-01-12',
          tags: ['English', 'Business', 'Professional'],
          reading_time: 7
        },
        {
          id: 3,
          title: 'French Culture: Understanding the Art of Conversation',
          slug: 'french-culture-art-of-conversation',
          excerpt: 'Learn about French conversational customs, etiquette, and cultural nuances that will help you connect with native speakers.',
          content: 'Full article content here...',
          featured_image: 'https://images.unsplash.com/photo-1493770348161-369560ae357d?w=600&h=400&fit=crop&q=80',
          author: 'Marie Dubois',
          created_at: '2024-01-10',
          tags: ['French', 'Culture', 'Conversation'],
          reading_time: 6
        },
        {
          id: 4,
          title: 'Spanish vs Portuguese: Understanding the Differences',
          slug: 'spanish-vs-portuguese-differences',
          excerpt: 'Explore the similarities and differences between Spanish and Portuguese languages, and why learning one helps with the other.',
          content: 'Full article content here...',
          featured_image: 'https://images.unsplash.com/photo-1426604966848-d7adac402bff?w=600&h=400&fit=crop&q=80',
          author: 'Carlos Rodriguez',
          created_at: '2024-01-08',
          tags: ['Spanish', 'Portuguese', 'Comparison'],
          reading_time: 8
        },
        {
          id: 5,
          title: 'Study Tips for Faster Language Learning',
          slug: 'study-tips-faster-language-learning',
          excerpt: 'Proven study techniques and methods to accelerate your language learning journey and achieve fluency faster.',
          content: 'Full article content here...',
          featured_image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&h=400&fit=crop&q=80',
          author: 'Dr. Amina Benali',
          created_at: '2024-01-05',
          tags: ['Study Tips', 'Learning Methods', 'Motivation'],
          reading_time: 4
        },
        {
          id: 6,
          title: 'German Grammar Made Simple: Articles and Cases',
          slug: 'german-grammar-articles-cases',
          excerpt: 'Demystify German grammar with our simple guide to articles, cases, and how to use them correctly in everyday conversation.',
          content: 'Full article content here...',
          featured_image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&h=400&fit=crop&q=80',
          author: 'Hans Mueller',
          created_at: '2024-01-03',
          tags: ['German', 'Grammar', 'Tutorial'],
          reading_time: 9
        }
      ];
      
      setPosts(samplePosts);
    } catch (error) {
      console.error('Error fetching posts:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const filteredPosts = posts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTag = selectedTag === 'all' || post.tags.some(tag => 
      tag.toLowerCase() === selectedTag.toLowerCase()
    );
    return matchesSearch && matchesTag;
  });

  const allTags = Array.from(new Set(posts.flatMap(post => post.tags)));

  if (isLoading) {
    return (
      <div className="min-h-screen pt-16">
        <div className="container-padding section-padding">
          <div className="h-8 bg-gray-200 rounded animate-pulse mb-8"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="h-96 bg-gray-200 rounded-lg animate-pulse"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="gradient-bg text-white py-16">
        <div className="container-padding">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Language Learning Blog
            </h1>
            <p className="text-xl md:text-2xl mb-8">
              Tips, insights, and resources to help you on your language learning journey
            </p>
          </motion.div>
        </div>
      </section>

      {/* Search and Filters */}
      <section className="bg-white py-8 border-b">
        <div className="container-padding">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            <div className="flex-1 max-w-md">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  type="text"
                  placeholder="Search articles..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex gap-2 flex-wrap">
              <button
                onClick={() => setSelectedTag('all')}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  selectedTag === 'all'
                    ? 'bg-morocco-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                All Topics
              </button>
              {allTags.slice(0, 6).map((tag) => (
                <button
                  key={tag}
                  onClick={() => setSelectedTag(tag)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    selectedTag === tag
                      ? 'bg-morocco-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="section-padding bg-gray-50">
        <div className="container-padding">
          {filteredPosts.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPosts.map((post, index) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                >
                  <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 group h-full">
                    <div className="relative h-48 overflow-hidden">
                      <Image
                        src={post.featured_image}
                        alt={post.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute top-4 right-4 bg-white rounded-full px-3 py-1">
                        <span className="text-sm font-medium text-gray-700">
                          {post.reading_time} min read
                        </span>
                      </div>
                    </div>

                    <CardHeader>
                      <div className="flex items-center space-x-4 text-sm text-gray-500 mb-2">
                        <div className="flex items-center space-x-1">
                          <Calendar className="h-4 w-4" />
                          <span>{formatDate(post.created_at)}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <User className="h-4 w-4" />
                          <span>{post.author}</span>
                        </div>
                      </div>
                      <CardTitle className="text-xl group-hover:text-morocco-600 transition-colors">
                        <Link href={`/blog/${post.slug}`}>
                          {post.title}
                        </Link>
                      </CardTitle>
                      <CardDescription className="line-clamp-3">
                        {post.excerpt}
                      </CardDescription>
                    </CardHeader>

                    <CardContent>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <Tag className="h-4 w-4 text-gray-400" />
                          <div className="flex flex-wrap gap-1">
                            {post.tags.slice(0, 2).map((tag, idx) => (
                              <span
                                key={idx}
                                className="px-2 py-1 bg-morocco-100 text-morocco-700 rounded text-xs font-medium"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                        <Button variant="ghost" size="sm" asChild>
                          <Link href={`/blog/${post.slug}`}>
                            <ArrowRight className="h-4 w-4" />
                          </Link>
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          )}

          {filteredPosts.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg mb-4">
                No articles found matching your criteria.
              </p>
              <Button 
                onClick={() => {
                  setSearchTerm('');
                  setSelectedTag('all');
                }}
              >
                Clear Filters
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="section-padding bg-white">
        <div className="container-padding">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-morocco-50 rounded-2xl p-8 md:p-12 text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Stay Updated
            </h2>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Subscribe to our newsletter and get the latest language learning tips, 
              course updates, and exclusive content delivered to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <Input
                type="email"
                placeholder="Enter your email"
                className="flex-1"
              />
              <Button>Subscribe</Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}