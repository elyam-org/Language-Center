import { NextRequest, NextResponse } from 'next/server';
import db from '@/lib/db';
import { verifyToken } from '@/lib/auth';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const stmt = db.prepare('SELECT * FROM courses WHERE id = ?');
    const course = stmt.get(params.id);
    
    if (!course) {
      return NextResponse.json({ error: 'Course not found' }, { status: 404 });
    }

    return NextResponse.json(course);
  } catch (error) {
    console.error('Error fetching course:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const token = request.cookies.get('auth-token')?.value;
    if (!token || !verifyToken(token)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const data = await request.json();
    
    const stmt = db.prepare(`
      UPDATE courses 
      SET name = ?, language = ?, level = ?, description = ?, 
          price = ?, duration_weeks = ?, schedule = ?, max_students = ?
      WHERE id = ?
    `);

    const result = stmt.run(
      data.name,
      data.language,
      data.level,
      data.description,
      data.price,
      data.duration_weeks,
      data.schedule,
      data.max_students,
      params.id
    );

    if (result.changes === 0) {
      return NextResponse.json({ error: 'Course not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error updating course:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}