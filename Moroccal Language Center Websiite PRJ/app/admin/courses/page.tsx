'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Plus, Search, Filter, Edit, Trash2, Users, Clock, DollarSign } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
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
  active: boolean;
}

export default function CoursesPage() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterLanguage, setFilterLanguage] = useState('all');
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
          name: 'Beginner English',
          language: 'English',
          level: 'A1',
          description: 'Basic English for beginners focusing on everyday communication',
          price: 1200,
          duration_weeks: 12,
          schedule: 'Mon/Wed/Fri 9:00-11:00',
          max_students: 15,
          current_students: 12,
          active: true
        },
        {
          id: 2,
          name: 'Intermediate Spanish',
          language: 'Spanish',
          level: 'B1',
          description: 'Intermediate Spanish conversation and grammar',
          price: 1500,
          duration_weeks: 16,
          schedule: 'Tue/Thu 14:00-16:00',
          max_students: 12,
          current_students: 8,
          active: true
        },
        {
          id: 3,
          name: 'Advanced French',
          language: 'French',
          level: 'C1',
          description: 'Advanced French literature and culture',
          price: 1800,
          duration_weeks: 20,
          schedule: 'Mon/Wed/Fri 16:00-18:00',
          max_students: 10,
          current_students: 7,
          active: true
        },
        {
          id: 4,
          name: 'Business German',
          language: 'German',
          level: 'B2',
          description: 'German for business professionals',
          price: 2000,
          duration_weeks: 18,
          schedule: 'Sat/Sun 10:00-13:00',
          max_students: 8,
          current_students: 5,
          active: true
        },
        {
          id: 5,
          name: 'English Conversation',
          language: 'English',
          level: 'B2',
          description: 'Focus on improving English speaking and listening skills',
          price: 1400,
          duration_weeks: 14,
          schedule: 'Tue/Thu 18:00-20:00',
          max_students: 15,
          current_students: 11,
          active: true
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
    const matchesSearch = course.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterLanguage === 'all' || course.language === filterLanguage;
    return matchesSearch && matchesFilter;
  });

  const languages = ['English', 'French', 'Spanish', 'German'];

  const getLevelColor = (level: string) => {
    switch (level.charAt(0)) {
      case 'A': return 'bg-green-100 text-green-800';
      case 'B': return 'bg-blue-100 text-blue-800';
      case 'C': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getOccupancyColor = (current: number, max: number) => {
    const percentage = (current / max) * 100;
    if (percentage >= 90) return 'text-red-600';
    if (percentage >= 70) return 'text-yellow-600';
    return 'text-green-600';
  };

  const handleAddCourse = () => {
    alert('Add Course functionality would open here');
  };

  const handleEditCourse = (id: number) => {
    alert(`Edit course ${id} functionality would open here`);
  };

  const handleDeleteCourse = (id: number) => {
    if (confirm('Are you sure you want to delete this course?')) {
      setCourses(prev => prev.filter(c => c.id !== id));
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="h-8 bg-gray-200 rounded animate-pulse"></div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="h-64 bg-gray-200 rounded-lg animate-pulse"></div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Courses</h1>
          <p className="text-gray-600">Manage your language courses and schedules</p>
        </div>
        <Button onClick={handleAddCourse}>
          <Plus className="mr-2 h-4 w-4" />
          Add Course
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-blue-600">{courses.length}</div>
            <p className="text-sm text-gray-600">Total Courses</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-green-600">
              {courses.reduce((sum, c) => sum + c.current_students, 0)}
            </div>
            <p className="text-sm text-gray-600">Enrolled Students</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-purple-600">
              {formatCurrency(courses.reduce((sum, c) => sum + (c.price * c.current_students), 0))}
            </div>
            <p className="text-sm text-gray-600">Monthly Revenue</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-orange-600">
              {Math.round((courses.reduce((sum, c) => sum + c.current_students, 0) / 
                         courses.reduce((sum, c) => sum + c.max_students, 0)) * 100)}%
            </div>
            <p className="text-sm text-gray-600">Capacity Used</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  type="text"
                  placeholder="Search courses..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <select
                value={filterLanguage}
                onChange={(e) => setFilterLanguage(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-morocco-500"
              >
                <option value="all">All Languages</option>
                {languages.map(lang => (
                  <option key={lang} value={lang}>{lang}</option>
                ))}
              </select>
              <Button variant="outline" size="sm">
                <Filter className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Courses Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCourses.map((course, index) => (
          <motion.div
            key={course.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
          >
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-lg">{course.name}</CardTitle>
                    <CardDescription>{course.language}</CardDescription>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getLevelColor(course.level)}`}>
                    {course.level}
                  </span>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  {course.description}
                </p>
                
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <DollarSign className="h-4 w-4 text-green-600" />
                      <span className="font-semibold text-green-600">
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
                      <span className={`text-sm font-medium ${getOccupancyColor(course.current_students, course.max_students)}`}>
                        {course.current_students}/{course.max_students} students
                      </span>
                    </div>
                  </div>

                  <div className="text-sm text-gray-600">
                    <strong>Schedule:</strong> {course.schedule}
                  </div>

                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-morocco-600 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${(course.current_students / course.max_students) * 100}%` }}
                    ></div>
                  </div>

                  <div className="flex space-x-2 mt-4">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleEditCourse(course.id)}
                      className="flex-1"
                    >
                      <Edit className="h-4 w-4 mr-1" />
                      Edit
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDeleteCourse(course.id)}
                      className="text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {filteredCourses.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center">
            <p className="text-gray-500 text-lg">No courses found matching your criteria.</p>
            <Button 
              onClick={() => {
                setSearchTerm('');
                setFilterLanguage('all');
              }}
              className="mt-4"
            >
              Clear Filters
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}