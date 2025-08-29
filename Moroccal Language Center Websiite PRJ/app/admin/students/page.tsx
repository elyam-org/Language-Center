'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Plus, Search, Filter, Edit, Trash2, Eye, Phone, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { formatCurrency, formatDate } from '@/lib/utils';

interface Student {
  id: number;
  name: string;
  email: string;
  phone: string;
  whatsapp: string;
  course_name: string;
  teacher_name: string;
  start_date: string;
  payment_status: string;
  total_amount: number;
  paid_amount: number;
  next_payment_date: string;
}

export default function StudentsPage() {
  const [students, setStudents] = useState<Student[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      // Sample student data for demonstration
      const sampleStudents: Student[] = [
        {
          id: 1,
          name: 'Aicha Benali',
          email: 'aicha.benali@email.com',
          phone: '+212-661-123-456',
          whatsapp: '+212-661-123-456',
          course_name: 'English B2',
          teacher_name: 'Sarah Johnson',
          start_date: '2024-01-15',
          payment_status: 'paid',
          total_amount: 1200,
          paid_amount: 1200,
          next_payment_date: '2024-02-15'
        },
        {
          id: 2,
          name: 'Omar Fassi',
          email: 'omar.fassi@email.com',
          phone: '+212-662-123-456',
          whatsapp: '+212-662-123-456',
          course_name: 'German A2',
          teacher_name: 'Hans Mueller',
          start_date: '2024-01-10',
          payment_status: 'partial',
          total_amount: 1800,
          paid_amount: 900,
          next_payment_date: '2024-02-10'
        },
        {
          id: 3,
          name: 'Fatima El Amrani',
          email: 'fatima.elamrani@email.com',
          phone: '+212-663-123-456',
          whatsapp: '+212-663-123-456',
          course_name: 'Spanish B1',
          teacher_name: 'Carlos Rodriguez',
          start_date: '2024-01-08',
          payment_status: 'paid',
          total_amount: 1500,
          paid_amount: 1500,
          next_payment_date: '2024-02-08'
        },
        {
          id: 4,
          name: 'Youssef Alami',
          email: 'youssef.alami@email.com',
          phone: '+212-664-123-456',
          whatsapp: '+212-664-123-456',
          course_name: 'French C1',
          teacher_name: 'Marie Dubois',
          start_date: '2024-01-05',
          payment_status: 'pending',
          total_amount: 2000,
          paid_amount: 0,
          next_payment_date: '2024-01-20'
        },
        {
          id: 5,
          name: 'Khadija Zerouali',
          email: 'khadija.zerouali@email.com',
          phone: '+212-665-123-456',
          whatsapp: '+212-665-123-456',
          course_name: 'English A2',
          teacher_name: 'Sarah Johnson',
          start_date: '2024-01-03',
          payment_status: 'paid',
          total_amount: 1200,
          paid_amount: 1200,
          next_payment_date: '2024-02-03'
        }
      ];
      
      setStudents(sampleStudents);
    } catch (error) {
      console.error('Error fetching students:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const filteredStudents = students.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         student.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         student.course_name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || student.payment_status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid': return 'bg-green-100 text-green-800';
      case 'partial': return 'bg-yellow-100 text-yellow-800';
      case 'pending': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleAddStudent = () => {
    // In a real app, this would open a modal or navigate to a form
    alert('Add Student functionality would open here');
  };

  const handleEditStudent = (id: number) => {
    // In a real app, this would open an edit modal
    alert(`Edit student ${id} functionality would open here`);
  };

  const handleDeleteStudent = (id: number) => {
    if (confirm('Are you sure you want to delete this student?')) {
      setStudents(prev => prev.filter(s => s.id !== id));
    }
  };

  const handleViewStudent = (id: number) => {
    // In a real app, this would open a detailed view
    alert(`View student ${id} details would open here`);
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="h-8 bg-gray-200 rounded animate-pulse"></div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-32 bg-gray-200 rounded-lg animate-pulse"></div>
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
          <h1 className="text-3xl font-bold text-gray-900">Students</h1>
          <p className="text-gray-600">Manage your language center students</p>
        </div>
        <Button onClick={handleAddStudent}>
          <Plus className="mr-2 h-4 w-4" />
          Add Student
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-blue-600">{students.length}</div>
            <p className="text-sm text-gray-600">Total Students</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-green-600">
              {students.filter(s => s.payment_status === 'paid').length}
            </div>
            <p className="text-sm text-gray-600">Paid Students</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-yellow-600">
              {students.filter(s => s.payment_status === 'partial').length}
            </div>
            <p className="text-sm text-gray-600">Partial Payments</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-red-600">
              {students.filter(s => s.payment_status === 'pending').length}
            </div>
            <p className="text-sm text-gray-600">Pending Payments</p>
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
                  placeholder="Search students..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-morocco-500"
              >
                <option value="all">All Status</option>
                <option value="paid">Paid</option>
                <option value="partial">Partial</option>
                <option value="pending">Pending</option>
              </select>
              <Button variant="outline" size="sm">
                <Filter className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Students Table */}
      <Card>
        <CardHeader>
          <CardTitle>Student List</CardTitle>
          <CardDescription>Manage your enrolled students and their information</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4">Student</th>
                  <th className="text-left py-3 px-4">Course</th>
                  <th className="text-left py-3 px-4">Teacher</th>
                  <th className="text-left py-3 px-4">Payment</th>
                  <th className="text-left py-3 px-4">Status</th>
                  <th className="text-left py-3 px-4">Next Payment</th>
                  <th className="text-left py-3 px-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredStudents.map((student, index) => (
                  <motion.tr
                    key={student.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    className="border-b hover:bg-gray-50"
                  >
                    <td className="py-3 px-4">
                      <div>
                        <div className="font-medium">{student.name}</div>
                        <div className="text-sm text-gray-600 flex items-center space-x-2">
                          <Mail className="h-3 w-3" />
                          <span>{student.email}</span>
                        </div>
                        <div className="text-sm text-gray-600 flex items-center space-x-2">
                          <Phone className="h-3 w-3" />
                          <span>{student.phone}</span>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="font-medium">{student.course_name}</div>
                      <div className="text-sm text-gray-600">
                        Started: {formatDate(student.start_date)}
                      </div>
                    </td>
                    <td className="py-3 px-4">{student.teacher_name}</td>
                    <td className="py-3 px-4">
                      <div className="font-medium">
                        {formatCurrency(student.paid_amount)} / {formatCurrency(student.total_amount)}
                      </div>
                      <div className="text-sm text-gray-600">
                        Remaining: {formatCurrency(student.total_amount - student.paid_amount)}
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(student.payment_status)}`}>
                        {student.payment_status}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      {student.payment_status !== 'paid' && (
                        <div className="text-sm">
                          {formatDate(student.next_payment_date)}
                        </div>
                      )}
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex space-x-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleViewStudent(student.id)}
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleEditStudent(student.id)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleDeleteStudent(student.id)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {filteredStudents.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center">
            <p className="text-gray-500 text-lg">No students found matching your criteria.</p>
            <Button 
              onClick={() => {
                setSearchTerm('');
                setFilterStatus('all');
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