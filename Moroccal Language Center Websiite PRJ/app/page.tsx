'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, BookOpen, Users, Award, Star, Play, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const features = [
  {
    icon: BookOpen,
    title: 'Expert Curriculum',
    description: 'Comprehensive language programs designed by certified professionals with proven results.'
  },
  {
    icon: Users,
    title: 'Small Class Sizes',
    description: 'Maximum 15 students per class ensuring personalized attention and faster progress.'
  },
  {
    icon: Award,
    title: 'Certified Teachers',
    description: 'Native and certified instructors with years of experience in language education.'
  }
];

const courses = [
  {
    language: 'English',
    flag: '🇺🇸',
    levels: ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'],
    price: 'From 1,200 MAD',
    duration: '12 weeks',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop&q=80'
  },
  {
    language: 'French',
    flag: '🇫🇷',
    levels: ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'],
    price: 'From 1,500 MAD',
    duration: '16 weeks',
    image: 'https://images.unsplash.com/photo-1493770348161-369560ae357d?w=400&h=300&fit=crop&q=80'
  },
  {
    language: 'Spanish',
    flag: '🇪🇸',
    levels: ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'],
    price: 'From 1,500 MAD',
    duration: '16 weeks',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&h=300&fit=crop&q=80'
  },
  {
    language: 'German',
    flag: '🇩🇪',
    levels: ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'],
    price: 'From 1,800 MAD',
    duration: '18 weeks',
    image: 'https://images.unsplash.com/photo-1426604966848-d7adac402bff?w=400&h=300&fit=crop&q=80'
  }
];

const testimonials = [
  {
    name: 'Aicha Benali',
    course: 'English B2',
    rating: 5,
    text: 'The teaching quality is exceptional. I improved my English significantly in just 6 months and got my dream job!',
    image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&q=80'
  },
  {
    name: 'Omar Fassi',
    course: 'German A2',
    rating: 5,
    text: 'Professional teachers and excellent learning environment. I highly recommend this center to anyone serious about learning languages.',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&q=80'
  },
  {
    name: 'Fatima El Amrani',
    course: 'Spanish B1',
    rating: 5,
    text: 'Amazing experience! The small class sizes allowed for personalized attention. Now I can speak Spanish confidently.',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&q=80'
  }
];

const stats = [
  { number: '5000+', label: 'Students Graduated' },
  { number: '15+', label: 'Expert Teachers' },
  { number: '4', label: 'Languages Offered' },
  { number: '98%', label: 'Success Rate' }
];

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center gradient-bg overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative z-10 container-padding text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance">
              Master New Languages with <span className="text-yellow-300">Expert Teachers</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto text-balance">
              Join Morocco's premier language center and unlock global opportunities through our innovative teaching methods
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-morocco-600 hover:bg-gray-100">
                <Link href="/courses" className="flex items-center">
                  Start Learning Today
                  <ArrowRight className="ml-2" size={20} />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-morocco-600">
                <Play className="mr-2" size={20} />
                Watch Video Tour
              </Button>
            </div>
          </motion.div>
        </div>
        
        {/* Floating Elements */}
        <div className="absolute top-20 left-10 animate-float">
          <div className="w-20 h-20 bg-white/10 rounded-full backdrop-blur-sm"></div>
        </div>
        <div className="absolute bottom-20 right-10 animate-float" style={{ animationDelay: '1s' }}>
          <div className="w-32 h-32 bg-white/10 rounded-full backdrop-blur-sm"></div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section-padding bg-white">
        <div className="container-padding">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-3xl md:text-4xl font-bold text-morocco-600 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-padding">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose Our Language Center?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Experience the difference with our proven teaching methods, expert instructors, and personalized approach to language learning.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="h-full hover:shadow-lg transition-shadow">
                  <CardHeader className="text-center">
                    <div className="w-16 h-16 bg-morocco-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <feature.icon className="w-8 h-8 text-morocco-600" />
                    </div>
                    <CardTitle>{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-center text-gray-600">
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section className="section-padding bg-white">
        <div className="container-padding">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Language Courses
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Choose from our comprehensive language programs designed to take you from beginner to advanced proficiency.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {courses.map((course, index) => (
              <motion.div
                key={course.language}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="overflow-hidden hover:shadow-xl transition-shadow group">
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={course.image}
                      alt={`${course.language} course`}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="text-4xl">{course.flag}</span>
                    </div>
                  </div>
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      {course.language}
                      <span className="text-sm font-normal text-morocco-600">{course.price}</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div>
                        <span className="text-sm text-gray-600">Duration: </span>
                        <span className="font-medium">{course.duration}</span>
                      </div>
                      <div>
                        <span className="text-sm text-gray-600">Levels Available:</span>
                        <div className="flex flex-wrap gap-1 mt-2">
                          {course.levels.map((level) => (
                            <span
                              key={level}
                              className="px-2 py-1 bg-morocco-100 text-morocco-700 rounded text-xs font-medium"
                            >
                              {level}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                    <Button className="w-full mt-4">
                      <Link href="/courses">Learn More</Link>
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-padding">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              What Our Students Say
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Hear from our successful students who have achieved their language goals with us.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="h-full">
                  <CardContent className="p-6">
                    <div className="flex items-center mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                      ))}
                    </div>
                    <blockquote className="text-gray-600 mb-6">
                      "{testimonial.text}"
                    </blockquote>
                    <div className="flex items-center">
                      <Image
                        src={testimonial.image}
                        alt={testimonial.name}
                        width={50}
                        height={50}
                        className="rounded-full mr-4"
                      />
                      <div>
                        <div className="font-semibold text-gray-900">{testimonial.name}</div>
                        <div className="text-sm text-gray-600">{testimonial.course}</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding gradient-bg">
        <div className="container-padding text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Start Your Language Journey?
            </h2>
            <p className="text-xl mb-8 max-w-3xl mx-auto">
              Join thousands of successful students who have achieved fluency with our expert guidance. 
              Your global future starts today!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-morocco-600 hover:bg-gray-100">
                <Link href="/contact" className="flex items-center">
                  Enroll Now
                  <CheckCircle className="ml-2" size={20} />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-morocco-600">
                <Link href="/contact">Schedule Free Consultation</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}