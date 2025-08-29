'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  Users, 
  DollarSign, 
  BookOpen, 
  Download,
  Calendar,
  BarChart3,
  PieChart
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { formatCurrency, formatDate } from '@/lib/utils';

interface AnalyticsData {
  totalStudents: number;
  totalCourses: number;
  totalTeachers: number;
  monthlyRevenue: number;
  growthRate: number;
  completionRate: number;
}

interface ChartData {
  month: string;
  revenue: number;
  students: number;
}

export default function AnalyticsPage() {
  const [analyticsData, setAnalyticsData] = useState<AnalyticsData>({
    totalStudents: 0,
    totalCourses: 0,
    totalTeachers: 0,
    monthlyRevenue: 0,
    growthRate: 0,
    completionRate: 0
  });
  const [chartData, setChartData] = useState<ChartData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedPeriod, setSelectedPeriod] = useState('6months');

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      // Sample analytics data
      const data: AnalyticsData = {
        totalStudents: 245,
        totalCourses: 16,
        totalTeachers: 12,
        monthlyRevenue: 368500,
        growthRate: 18.5,
        completionRate: 94.2
      };

      const revenueData: ChartData[] = [
        { month: 'Jul 2023', revenue: 285000, students: 198 },
        { month: 'Aug 2023', revenue: 312000, students: 215 },
        { month: 'Sep 2023', revenue: 298000, students: 203 },
        { month: 'Oct 2023', revenue: 345000, students: 228 },
        { month: 'Nov 2023', revenue: 367000, students: 238 },
        { month: 'Dec 2023', revenue: 389000, students: 245 },
        { month: 'Jan 2024', revenue: 368500, students: 245 }
      ];

      setAnalyticsData(data);
      setChartData(revenueData);
    } catch (error) {
      console.error('Error fetching analytics:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const exportReport = () => {
    // In a real app, this would generate and download a report
    alert('Analytics report exported successfully!');
  };

  const metricCards = [
    {
      title: 'Total Students',
      value: analyticsData.totalStudents.toString(),
      icon: Users,
      color: 'bg-blue-500',
      change: '+12%',
      changeType: 'positive'
    },
    {
      title: 'Monthly Revenue',
      value: formatCurrency(analyticsData.monthlyRevenue),
      icon: DollarSign,
      color: 'bg-green-500',
      change: `+${analyticsData.growthRate}%`,
      changeType: 'positive'
    },
    {
      title: 'Active Courses',
      value: analyticsData.totalCourses.toString(),
      icon: BookOpen,
      color: 'bg-purple-500',
      change: '+5%',
      changeType: 'positive'
    },
    {
      title: 'Completion Rate',
      value: `${analyticsData.completionRate}%`,
      icon: TrendingUp,
      color: 'bg-orange-500',
      change: '+2.3%',
      changeType: 'positive'
    }
  ];

  const languageDistribution = [
    { language: 'English', students: 98, percentage: 40 },
    { language: 'French', students: 74, percentage: 30 },
    { language: 'Spanish', students: 49, percentage: 20 },
    { language: 'German', students: 24, percentage: 10 }
  ];

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="h-8 bg-gray-200 rounded animate-pulse"></div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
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
          <h1 className="text-3xl font-bold text-gray-900">Analytics</h1>
          <p className="text-gray-600">Track your language center's performance and growth</p>
        </div>
        <div className="flex gap-2">
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-morocco-500"
          >
            <option value="1month">Last Month</option>
            <option value="3months">Last 3 Months</option>
            <option value="6months">Last 6 Months</option>
            <option value="1year">Last Year</option>
          </select>
          <Button onClick={exportReport}>
            <Download className="mr-2 h-4 w-4" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metricCards.map((card, index) => (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
          >
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">
                  {card.title}
                </CardTitle>
                <div className={`${card.color} p-2 rounded-full`}>
                  <card.icon className="h-4 w-4 text-white" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{card.value}</div>
                <p className={`text-xs flex items-center ${
                  card.changeType === 'positive' ? 'text-green-600' : 'text-red-600'
                }`}>
                  <TrendingUp className="h-3 w-3 mr-1" />
                  {card.change} from last month
                </p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <BarChart3 className="mr-2 h-5 w-5" />
              Revenue Trend
            </CardTitle>
            <CardDescription>Monthly revenue for the past 6 months</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64 flex items-end space-x-2">
              {chartData.map((data, index) => (
                <div key={data.month} className="flex-1 flex flex-col items-center">
                  <div 
                    className="bg-morocco-500 w-full rounded-t transition-all duration-500 ease-out"
                    style={{ 
                      height: `${(data.revenue / Math.max(...chartData.map(d => d.revenue))) * 200}px`,
                      animationDelay: `${index * 100}ms`
                    }}
                  ></div>
                  <div className="text-xs text-gray-600 mt-2 text-center">
                    {data.month.split(' ')[0]}
                  </div>
                  <div className="text-xs font-semibold text-center">
                    {formatCurrency(data.revenue)}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Language Distribution */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <PieChart className="mr-2 h-5 w-5" />
              Student Distribution by Language
            </CardTitle>
            <CardDescription>Current enrollment breakdown</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {languageDistribution.map((lang, index) => (
                <motion.div
                  key={lang.language}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className="flex items-center justify-between"
                >
                  <div className="flex items-center space-x-3">
                    <div 
                      className="w-4 h-4 rounded-full"
                      style={{ 
                        backgroundColor: ['#3B82F6', '#10B981', '#F59E0B', '#EF4444'][index] 
                      }}
                    ></div>
                    <span className="font-medium">{lang.language}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-gray-600">{lang.students} students</span>
                    <span className="text-sm text-gray-500">({lang.percentage}%)</span>
                  </div>
                </motion.div>
              ))}
            </div>
            <div className="mt-6 h-3 bg-gray-200 rounded-full overflow-hidden">
              <div className="h-full flex">
                {languageDistribution.map((lang, index) => (
                  <div
                    key={lang.language}
                    className="h-full transition-all duration-1000 ease-out"
                    style={{
                      width: `${lang.percentage}%`,
                      backgroundColor: ['#3B82F6', '#10B981', '#F59E0B', '#EF4444'][index],
                      animationDelay: `${index * 200}ms`
                    }}
                  ></div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Top Performing Courses</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { name: 'Business English B2', students: 28, satisfaction: 4.9 },
                { name: 'French Conversation A2', students: 25, satisfaction: 4.8 },
                { name: 'Spanish Grammar B1', students: 22, satisfaction: 4.7 },
                { name: 'German for Beginners A1', students: 20, satisfaction: 4.6 }
              ].map((course, index) => (
                <div key={course.name} className="flex justify-between items-center">
                  <div>
                    <p className="font-medium">{course.name}</p>
                    <p className="text-sm text-gray-600">{course.students} students</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-yellow-600">��� {course.satisfaction}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { action: 'New student enrolled', time: '2 hours ago', type: 'enrollment' },
                { action: 'Payment received', time: '4 hours ago', type: 'payment' },
                { action: 'Course completed', time: '6 hours ago', type: 'completion' },
                { action: 'New inquiry received', time: '8 hours ago', type: 'inquiry' }
              ].map((activity, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <div className={`w-2 h-2 rounded-full ${
                    activity.type === 'enrollment' ? 'bg-blue-500' :
                    activity.type === 'payment' ? 'bg-green-500' :
                    activity.type === 'completion' ? 'bg-purple-500' :
                    'bg-orange-500'
                  }`}></div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{activity.action}</p>
                    <p className="text-xs text-gray-500">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Goals Progress</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { goal: 'Monthly Revenue', current: 368500, target: 400000, unit: 'MAD' },
                { goal: 'New Students', current: 45, target: 50, unit: 'students' },
                { goal: 'Course Completion', current: 94.2, target: 95, unit: '%' }
              ].map((goal, index) => (
                <div key={goal.goal}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium">{goal.goal}</span>
                    <span className="text-sm text-gray-600">
                      {goal.unit === 'MAD' ? formatCurrency(goal.current) : `${goal.current}${goal.unit}`} 
                      / {goal.unit === 'MAD' ? formatCurrency(goal.target) : `${goal.target}${goal.unit}`}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-morocco-600 h-2 rounded-full transition-all duration-1000 ease-out"
                      style={{ width: `${(goal.current / goal.target) * 100}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}