import { NextRequest, NextResponse } from 'next/server';
import db from '@/lib/db';
import { verifyToken } from '@/lib/auth';

export async function GET(request: NextRequest) {
  try {
    const token = request.cookies.get('auth-token')?.value;
    if (!token || !verifyToken(token)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const stmt = db.prepare(`
      SELECT p.*, s.name as student_name
      FROM payments p
      LEFT JOIN students s ON p.student_id = s.id
      ORDER BY p.payment_date DESC
    `);
    
    const payments = stmt.all();
    return NextResponse.json(payments);
  } catch (error) {
    console.error('Error fetching payments:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const token = request.cookies.get('auth-token')?.value;
    if (!token || !verifyToken(token)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const data = await request.json();
    
    const stmt = db.prepare(`
      INSERT INTO payments (student_id, amount, payment_method, description, status)
      VALUES (?, ?, ?, ?, ?)
    `);

    const result = stmt.run(
      data.student_id,
      data.amount,
      data.payment_method,
      data.description,
      data.status || 'completed'
    );

    // Update student paid amount
    const updateStudent = db.prepare(`
      UPDATE students 
      SET paid_amount = paid_amount + ?
      WHERE id = ?
    `);
    updateStudent.run(data.amount, data.student_id);

    return NextResponse.json({ id: result.lastInsertRowid, success: true });
  } catch (error) {
    console.error('Error creating payment:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}