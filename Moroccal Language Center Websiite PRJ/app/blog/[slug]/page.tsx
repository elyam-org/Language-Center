'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { Calendar, User, Clock, ArrowLeft, Share2, BookOpen, Tag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { formatDate } from '@/lib/utils';

interface BlogPost {
  id: number;
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  featured_image: string;
  language: string;
  created_at: string;
  author_name: string;
  tags: string[];
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const [post, setPost] = useState<BlogPost | null>(null);
  const [relatedPosts, setRelatedPosts] = useState<BlogPost[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchPost();
  }, [params.slug]);

  const fetchPost = async () => {
    try {
      // Simulate API call with sample data
      const samplePost: BlogPost = {
        id: 1,
        title: 'The Benefits of Learning Multiple Languages',
        slug: 'benefits-learning-multiple-languages',
        content: `
          <p>In today's interconnected world, the ability to speak multiple languages has become more valuable than ever. Whether you're looking to advance your career, expand your cultural horizons, or simply challenge yourself intellectually, learning multiple languages offers numerous benefits that extend far beyond basic communication.</p>

          <h2>Cognitive Benefits</h2>
          <p>Research has consistently shown that multilingual individuals enjoy enhanced cognitive abilities. When you learn multiple languages, your brain develops improved:</p>
          <ul>
            <li><strong>Executive function:</strong> Better ability to plan, focus attention, and multitask</li>
            <li><strong>Memory:</strong> Enhanced working memory and long-term retention</li>
            <li><strong>Problem-solving skills:</strong> Increased creativity and analytical thinking</li>
            <li><strong>Mental flexibility:</strong> Improved ability to switch between different concepts and tasks</li>
          </ul>

          <h2>Career Advantages</h2>
          <p>In the global marketplace, multilingual professionals have a significant competitive edge. Here's how multiple languages can boost your career:</p>
          <ul>
            <li><strong>Increased job opportunities:</strong> Many employers actively seek multilingual candidates</li>
            <li><strong>Higher salary potential:</strong> Bilingual employees often earn 5-20% more than monolingual counterparts</li>
            <li><strong>Global mobility:</strong> Language skills open doors to international assignments and opportunities</li>
            <li><strong>Better communication:</strong> Ability to connect with diverse clients and colleagues</li>
          </ul>

          <h2>Cultural Understanding</h2>
          <p>Learning multiple languages provides deep insights into different cultures and worldviews. This cultural competency is invaluable in our increasingly diverse society. When you speak someone's native language, you:</p>
          <ul>
            <li>Build stronger relationships and trust</li>
            <li>Gain nuanced understanding of cultural contexts</li>
            <li>Develop greater empathy and global awareness</li>
            <li>Experience literature, films, and media in their original form</li>
          </ul>

          <h2>Personal Growth</h2>
          <p>Beyond practical benefits, learning multiple languages contributes to personal development:</p>
          <ul>
            <li><strong>Confidence building:</strong> Mastering a new language boosts self-esteem</li>
            <li><strong>Travel experiences:</strong> More meaningful and authentic travel experiences</li>
            <li><strong>Lifelong learning:</strong> Develops a growth mindset and love for learning</li>
            <li><strong>Mental agility:</strong> Keeps the brain active and healthy as we age</li>
          </ul>

          <h2>Getting Started</h2>
          <p>If you're inspired to begin your multilingual journey, here are some tips:</p>
          <ul>
            <li>Choose languages that align with your goals and interests</li>
            <li>Start with one additional language before adding more</li>
            <li>Immerse yourself in the language through media and conversation</li>
            <li>Consider formal classes for structured learning</li>
            <li>Practice regularly, even if just for 15-20 minutes daily</li>
          </ul>

          <p>At Moroccan Language Center, we're committed to helping you unlock these benefits through our comprehensive language programs. Whether you're interested in English, French, Spanish, or German, our expert instructors will guide you on your multilingual journey.</p>
        `,
        excerpt: 'Discover how speaking multiple languages can boost your career prospects, enhance cognitive function, and open doors to new cultures and opportunities.',
        featured_image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&h=400&fit=crop&q=80',
        language: 'en',
        created_at: '2024-01-15',
        author_name: 'Dr. Amina Benali',
        tags: ['Language Learning', 'Career', 'Cognitive Benefits', 'Multilingual', 'Personal Development']
      };

      setPost(samplePost);

      // Sample related posts
      const related: BlogPost[] = [
        {
          id: 2,
          title: 'How to Choose the Right Language Course for You',
          slug: 'choose-right-language-course',
          content: '',
          excerpt: 'A comprehensive guide to selecting the perfect language course based on your goals.',
          featured_image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&h=300&fit=crop&q=80',
          language: 'en',
          created_at: '2024-01-10',
          author_name: 'Sarah Johnson',
          tags: ['Course Selection', 'Tips']
        },
        {
          id: 3,
          title: 'Study Tips: How to Practice Languages at Home',
          slug: 'study-tips-practice-languages-home',
          content: '',
          excerpt: 'Effective strategies for continuing your language practice outside the classroom.',
          featured_image: 'https://images.unsplash.com/photo-1426604966848-d7adac402bff?w=400&h=300&fit=crop&q=80',
          language: 'en',
          created_at: '2023-12-28',
          author_name: 'Carlos Rodriguez',
          tags: ['Study Tips', 'Self-Study']
        }
      ];

      setRelatedPosts(related);
    } catch (error) {
      console.error('Error fetching post:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: post?.title,
        text: post?.excerpt,
        url: window.location.href,
      });
    } else {
      // Fallback to copying URL
      navigator.clipboard.writeText(window.location.href);
      alert('URL copied to clipboard!');
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen pt-16">
        <div className="container-padding py-16">
          <div className="max-w-4xl mx-auto">
            <div className="h-8 bg-gray-200 rounded animate-pulse mb-4"></div>
            <div className="h-64 bg-gray-200 rounded animate-pulse mb-8"></div>
            <div className="space-y-4">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="h-4 bg-gray-200 rounded animate-pulse"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen pt-16 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Post Not Found</h1>
          <p className="text-gray-600 mb-6">The blog post you're looking for doesn't exist.</p>
          <Button>
            <Link href="/blog">Back to Blog</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-16">
      {/* Article Header */}
      <section className="py-16 bg-gray-50">
        <div className="container-padding">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Link href="/blog" className="inline-flex items-center text-morocco-600 hover:text-morocco-700 mb-6">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Blog
              </Link>

              <div className="flex flex-wrap gap-2 mb-4">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-morocco-100 text-morocco-700 rounded-full text-sm font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                {post.title}
              </h1>

              <div className="flex flex-wrap items-center gap-6 text-gray-600 mb-8">
                <div className="flex items-center space-x-2">
                  <User className="h-4 w-4" />
                  <span>{post.author_name}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Calendar className="h-4 w-4" />
                  <span>{formatDate(post.created_at)}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="h-4 w-4" />
                  <span>8 min read</span>
                </div>
                <Button variant="outline" size="sm" onClick={handleShare}>
                  <Share2 className="h-4 w-4 mr-2" />
                  Share
                </Button>
              </div>

              <div className="relative h-64 md:h-96 mb-8 rounded-lg overflow-hidden">
                <Image
                  src={post.featured_image}
                  alt={post.title}
                  fill
                  className="object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Article Content */}
      <section className="py-16 bg-white">
        <div className="container-padding">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="prose prose-lg max-w-none"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />
          </div>
        </div>
      </section>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <section className="py-16 bg-gray-50">
          <div className="container-padding">
            <div className="max-w-6xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-center mb-12"
              >
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  Related Articles
                </h2>
                <p className="text-gray-600">
                  Continue your language learning journey with these helpful articles.
                </p>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {relatedPosts.map((relatedPost, index) => (
                  <motion.div
                    key={relatedPost.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                  >
                    <Card className="h-full hover:shadow-lg transition-shadow">
                      <div className="relative h-48 overflow-hidden">
                        <Image
                          src={relatedPost.featured_image}
                          alt={relatedPost.title}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <CardHeader>
                        <CardTitle className="line-clamp-2">
                          <Link href={`/blog/${relatedPost.slug}`} className="hover:text-morocco-600 transition-colors">
                            {relatedPost.title}
                          </Link>
                        </CardTitle>
                        <CardDescription>
                          {relatedPost.excerpt}
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center text-sm text-gray-500">
                            <Calendar className="h-4 w-4 mr-1" />
                            {formatDate(relatedPost.created_at)}
                          </div>
                          <Button variant="outline" size="sm">
                            <Link href={`/blog/${relatedPost.slug}`}>Read More</Link>
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-16 gradient-bg text-white">
        <div className="container-padding">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h2 className="text-3xl font-bold mb-4">
              Ready to Start Your Language Journey?
            </h2>
            <p className="text-xl mb-8 max-w-3xl mx-auto">
              Join our language programs and experience the benefits of multilingual fluency firsthand.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-morocco-600 hover:bg-gray-100">
                <Link href="/courses" className="flex items-center">
                  <BookOpen className="mr-2 h-5 w-5" />
                  View Our Courses
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-morocco-600">
                <Link href="/contact">Get Free Consultation</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}