'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { Clock, Users, DollarSign, Star, Calendar, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { formatCurrency } from '@/lib/utils';

interface Course {
  id: number;
  name: string;
  language: string;
  level: string;
  description: string;
  price: number;
  duration_weeks: number;
  schedule: string;
  max_students: number;
  current_students: number;
  rating: number;
  image: string;
  features: string[];
}

export default function CoursesPage() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [selectedLanguage, setSelectedLanguage] = useState('all');
  const [selectedLevel, setSelectedLevel] = useState('all');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      // Sample course data
      const sampleCourses: Course[] = [
        {
          id: 1,
          name: 'English for Beginners',
          language: 'English',
          level: 'A1',
          description: 'Perfect for complete beginners. Learn basic vocabulary, grammar, and conversation skills to communicate in everyday situations.',
          price: 1200,
          duration_weeks: 12,
          schedule: 'Mon/Wed/Fri 9:00-11:00',
          max_students: 15,
          current_students: 12,
          rating: 4.8,
          image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop&q=80',
          features: ['Interactive lessons', 'Native speaker instructor', 'Small class sizes', 'Free materials']
        },
        {
          id: 2,
          name: 'Business English',
          language: 'English',
          level: 'B2',
          description: 'Advance your career with professional English skills. Focus on business communication, presentations, and workplace vocabulary.',
          price: 1800,
          duration_weeks: 16,
          schedule: 'Tue/Thu 18:00-20:00',
          max_students: 12,
          current_students: 9,
          rating: 4.9,
          image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&h=300&fit=crop&q=80',
          features: ['Business vocabulary', 'Presentation skills', 'Email writing', 'Certificate included']
        },
        {
          id: 3,
          name: 'French Conversation',
          language: 'French',
          level: 'B1',
          description: 'Improve your French speaking skills through engaging conversations about culture, current events, and daily life topics.',
          price: 1500,
          duration_weeks: 14,
          schedule: 'Mon/Wed/Fri 16:00-18:00',
          max_students: 10,
          current_students: 7,
          rating: 4.7,
          image: 'https://images.unsplash.com/photo-1493770348161-369560ae357d?w=400&h=300&fit=crop&q=80',
          features: ['Conversation practice', 'Cultural insights', 'Native French teacher', 'Flexible schedule']
        },
        {
          id: 4,
          name: 'Spanish for Travel',
          language: 'Spanish',
          level: 'A2',
          description: 'Learn essential Spanish for your travels. Cover practical vocabulary for hotels, restaurants, transportation, and sightseeing.',
          price: 1400,
          duration_weeks: 10,
          schedule: 'Sat/Sun 10:00-12:00',
          max_students: 15,
          current_students: 11,
          rating: 4.6,
          image: 'https://images.unsplash.com/photo-1426604966848-d7adac402bff?w=400&h=300&fit=crop&q=80',
          features: ['Travel-focused content', 'Weekend classes', 'Cultural tips', 'Phrasebook included']
        },
        {
          id: 5,
          name: 'German Intensive',
          language: 'German',
          level: 'B2',
          description: 'Fast-track your German learning with this intensive course. Perfect for students planning to study or work in Germany.',
          price: 2200,
          duration_weeks: 20,
          schedule: 'Mon-Fri 14:00-16:00',
          max_students: 8,
          current_students: 6,
          rating: 4.8,
          image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&h=300&fit=crop&q=80',
          features: ['Intensive format', 'Exam preparation', 'Small groups', 'Study abroad prep']
        },
        {
          id: 6,
          name: 'French Literature',
          language: 'French',
          level: 'C1',
          description: 'Explore French literature and culture through classic and contemporary works. Perfect for advanced French learners.',
          price: 1900,
          duration_weeks: 18,
          schedule: 'Tue/Thu 16:00-18:00',
          max_students: 8,
          current_students: 5,
          rating: 4.9,
          image: 'https://images.unsplash.com/photo-1493770348161-369560ae357d?w=400&h=300&fit=crop&q=80',
          features: ['Literary analysis', 'Cultural immersion', 'Discussion groups', 'Academic writing']
        }
      ];
      
      setCourses(sampleCourses);
    } catch (error) {
      console.error('Error fetching courses:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const filteredCourses = courses.filter(course => {
    const matchesLanguage = selectedLanguage === 'all' || course.language === selectedLanguage;
    const matchesLevel = selectedLevel === 'all' || course.level.charAt(0) === selectedLevel;
    return matchesLanguage && matchesLevel;
  });

  const languages = ['English', 'French', 'Spanish', 'German'];
  const levels = ['A', 'B', 'C'];

  const getLevelColor = (level: string) => {
    switch (level.charAt(0)) {
      case 'A': return 'bg-green-100 text-green-800';
      case 'B': return 'bg-blue-100 text-blue-800';
      case 'C': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getLanguageFlag = (language: string) => {
    switch (language) {
      case 'English': return '🇺🇸';
      case 'French': return '🇫🇷';
      case 'Spanish': return '🇪🇸';
      case 'German': return '🇩🇪';
      default: return '🌍';
    }
  };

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
              Our Language Courses
            </h1>
            <p className="text-xl md:text-2xl mb-8">
              Choose from our comprehensive selection of language programs designed to help you achieve fluency
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters */}
      <section className="bg-white py-8 border-b">
        <div className="container-padding">
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Language
              </label>
              <select
                value={selectedLanguage}
                onChange={(e) => setSelectedLanguage(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-morocco-500 min-w-[150px]"
              >
                <option value="all">All Languages</option>
                {languages.map(lang => (
                  <option key={lang} value={lang}>
                    {getLanguageFlag(lang)} {lang}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Level
              </label>
              <select
                value={selectedLevel}
                onChange={(e) => setSelectedLevel(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-morocco-500 min-w-[150px]"
              >
                <option value="all">All Levels</option>
                <option value="A">Beginner (A1-A2)</option>
                <option value="B">Intermediate (B1-B2)</option>
                <option value="C">Advanced (C1-C2)</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Courses Grid */}
      <section className="section-padding bg-gray-50">
        <div className="container-padding">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCourses.map((course, index) => (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 group h-full">
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={course.image}
                      alt={course.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-4 left-4 flex space-x-2">
                      <span className="text-3xl">{getLanguageFlag(course.language)}</span>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getLevelColor(course.level)}`}>
                        {course.level}
                      </span>
                    </div>
                    <div className="absolute top-4 right-4 bg-white rounded-full px-2 py-1 flex items-center space-x-1">
                      <Star className="h-4 w-4 text-yellow-400 fill-current" />
                      <span className="text-sm font-medium">{course.rating}</span>
                    </div>
                  </div>

                  <CardHeader>
                    <CardTitle className="text-xl">{course.name}</CardTitle>
                    <CardDescription className="text-gray-600">
                      {course.description}
                    </CardDescription>
                  </CardHeader>

                  <CardContent className="flex-1 flex flex-col">
                    <div className="space-y-3 mb-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <DollarSign className="h-4 w-4 text-green-600" />
                          <span className="font-bold text-green-600 text-lg">
                            {formatCurrency(course.price)}
                          </span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Clock className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-600">
                            {course.duration_weeks} weeks
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <Users className="h-4 w-4 text-blue-600" />
                          <span className="text-sm text-gray-600">
                            {course.current_students}/{course.max_students} enrolled
                          </span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Calendar className="h-4 w-4 text-purple-600" />
                          <span className="text-sm text-gray-600">Flexible</span>
                        </div>
                      </div>

                      <div className="text-sm text-gray-600">
                        <strong>Schedule:</strong> {course.schedule}
                      </div>

                      <div className="space-y-2">
                        <p className="text-sm font-medium text-gray-700">Course Features:</p>
                        <div className="grid grid-cols-1 gap-1">
                          {course.features.slice(0, 3).map((feature, idx) => (
                            <div key={idx} className="flex items-center space-x-2">
                              <CheckCircle className="h-3 w-3 text-green-500" />
                              <span className="text-xs text-gray-600">{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-morocco-600 h-2 rounded-full transition-all duration-300"
                          style={{ width: `${(course.current_students / course.max_students) * 100}%` }}
                        ></div>
                      </div>
                    </div>

                    <div className="mt-auto space-y-2">
                      <Button className="w-full">
                        <Link href="/contact">Enroll Now</Link>
                      </Button>
                      <Button variant="outline" className="w-full">
                        Learn More
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {filteredCourses.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg mb-4">
                No courses found matching your criteria.
              </p>
              <Button 
                onClick={() => {
                  setSelectedLanguage('all');
                  setSelectedLevel('all');
                }}
              >
                Clear Filters
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding gradient-bg text-white">
        <div className="container-padding text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Can't Find the Right Course?
            </h2>
            <p className="text-xl mb-8 max-w-3xl mx-auto">
              Our team can create a customized learning plan tailored to your specific needs and goals.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-morocco-600 hover:bg-gray-100">
                <Link href="/contact">Contact Us</Link>
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-morocco-600">
                <Link href="/about">Learn About Us</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}