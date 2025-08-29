import { NextRequest, NextResponse } from 'next/server';
import db from '@/lib/db';
import { verifyToken } from '@/lib/auth';

export async function GET(request: NextRequest) {
  try {
    const token = request.cookies.get('auth-token')?.value;
    if (!token || !verifyToken(token)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Get current stats
    const totalStudents = db.prepare('SELECT COUNT(*) as count FROM students').get() as { count: number };
    const totalCourses = db.prepare('SELECT COUNT(*) as count FROM courses WHERE active = 1').get() as { count: number };
    const totalTeachers = db.prepare('SELECT COUNT(*) as count FROM teachers WHERE active = 1').get() as { count: number };
    
    // Get revenue this month
    const currentMonth = new Date().toISOString().slice(0, 7);
    const monthlyRevenue = db.prepare(`
      SELECT COALESCE(SUM(amount), 0) as total 
      FROM payments 
      WHERE strftime('%Y-%m', payment_date) = ?
    `).get(currentMonth) as { total: number };

    // Get recent analytics data
    const analytics = db.prepare(`
      SELECT * FROM analytics 
      ORDER BY date DESC 
      LIMIT 30
    `).all();

    // Get monthly revenue data
    const revenueData = db.prepare(`
      SELECT 
        strftime('%Y-%m', payment_date) as month,
        SUM(amount) as revenue
      FROM payments 
      WHERE payment_date >= date('now', '-12 months')
      GROUP BY strftime('%Y-%m', payment_date)
      ORDER BY month
    `).all();

    return NextResponse.json({
      stats: {
        totalStudents: totalStudents.count,
        totalCourses: totalCourses.count,
        totalTeachers: totalTeachers.count,
        monthlyRevenue: monthlyRevenue.total,
      },
      analytics,
      revenueData,
    });
  } catch (error) {
    console.error('Error fetching analytics:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}