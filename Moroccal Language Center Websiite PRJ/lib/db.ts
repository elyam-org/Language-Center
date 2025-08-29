import Database from 'better-sqlite3';
import path from 'path';

const db = new Database(path.join(process.cwd(), 'database.db'));

// Enable foreign keys
db.pragma('foreign_keys = ON');

// Create tables
const createTables = () => {
  // Users table (admin/staff)
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      name TEXT NOT NULL,
      role TEXT DEFAULT 'admin',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Students table
  db.exec(`
    CREATE TABLE IF NOT EXISTS students (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT UNIQUE,
      phone TEXT,
      whatsapp TEXT,
      address TEXT,
      birth_date DATE,
      course_id INTEGER,
      teacher_id INTEGER,
      start_date DATE,
      payment_status TEXT DEFAULT 'pending',
      total_amount REAL DEFAULT 0,
      paid_amount REAL DEFAULT 0,
      next_payment_date DATE,
      attendance_rate REAL DEFAULT 0,
      notes TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (course_id) REFERENCES courses (id),
      FOREIGN KEY (teacher_id) REFERENCES teachers (id)
    )
  `);

  // Courses table
  db.exec(`
    CREATE TABLE IF NOT EXISTS courses (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      language TEXT NOT NULL,
      level TEXT NOT NULL,
      description TEXT,
      price REAL NOT NULL,
      duration_weeks INTEGER,
      schedule TEXT,
      max_students INTEGER DEFAULT 15,
      current_students INTEGER DEFAULT 0,
      active BOOLEAN DEFAULT 1,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Teachers table
  db.exec(`
    CREATE TABLE IF NOT EXISTS teachers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT UNIQUE,
      phone TEXT,
      languages TEXT,
      specialization TEXT,
      experience_years INTEGER,
      hourly_rate REAL,
      bio TEXT,
      photo_url TEXT,
      active BOOLEAN DEFAULT 1,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Payments table
  db.exec(`
    CREATE TABLE IF NOT EXISTS payments (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      student_id INTEGER NOT NULL,
      amount REAL NOT NULL,
      payment_method TEXT,
      payment_date DATETIME DEFAULT CURRENT_TIMESTAMP,
      description TEXT,
      stripe_payment_id TEXT,
      status TEXT DEFAULT 'completed',
      FOREIGN KEY (student_id) REFERENCES students (id)
    )
  `);

  // Analytics table
  db.exec(`
    CREATE TABLE IF NOT EXISTS analytics (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      date DATE DEFAULT CURRENT_DATE,
      page_views INTEGER DEFAULT 0,
      unique_visitors INTEGER DEFAULT 0,
      course_inquiries INTEGER DEFAULT 0,
      contact_forms INTEGER DEFAULT 0,
      revenue REAL DEFAULT 0,
      new_students INTEGER DEFAULT 0
    )
  `);

  // Blog posts table
  db.exec(`
    CREATE TABLE IF NOT EXISTS blog_posts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      slug TEXT UNIQUE NOT NULL,
      content TEXT NOT NULL,
      excerpt TEXT,
      featured_image TEXT,
      language TEXT DEFAULT 'en',
      published BOOLEAN DEFAULT 0,
      author_id INTEGER,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (author_id) REFERENCES users (id)
    )
  `);

  // Site content table
  db.exec(`
    CREATE TABLE IF NOT EXISTS site_content (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      page TEXT NOT NULL,
      section TEXT NOT NULL,
      key TEXT NOT NULL,
      value TEXT NOT NULL,
      language TEXT DEFAULT 'en',
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      UNIQUE(page, section, key, language)
    )
  `);

  // Settings table
  db.exec(`
    CREATE TABLE IF NOT EXISTS settings (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      key TEXT UNIQUE NOT NULL,
      value TEXT NOT NULL,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);
};

// Insert default data
const insertDefaultData = () => {
  // Check if admin user exists
  const adminExists = db.prepare('SELECT id FROM users WHERE email = ?').get('admin@languagecenter.ma');
  
  if (!adminExists) {
    const bcrypt = require('bcryptjs');
    const hashedPassword = bcrypt.hashSync('admin123', 10);
    
    db.prepare(`
      INSERT INTO users (email, password, name, role)
      VALUES (?, ?, ?, ?)
    `).run('admin@languagecenter.ma', hashedPassword, 'Administrator', 'admin');
  }

  // Insert sample courses
  const courseExists = db.prepare('SELECT id FROM courses LIMIT 1').get();
  if (!courseExists) {
    const courses = [
      { name: 'Beginner English', language: 'English', level: 'A1', description: 'Basic English for beginners', price: 1200, duration_weeks: 12, schedule: 'Mon/Wed/Fri 9:00-11:00' },
      { name: 'Intermediate Spanish', language: 'Spanish', level: 'B1', description: 'Intermediate Spanish conversation', price: 1500, duration_weeks: 16, schedule: 'Tue/Thu 14:00-16:00' },
      { name: 'Advanced French', language: 'French', level: 'C1', description: 'Advanced French literature and culture', price: 1800, duration_weeks: 20, schedule: 'Mon/Wed/Fri 16:00-18:00' },
      { name: 'Business German', language: 'German', level: 'B2', description: 'German for business professionals', price: 2000, duration_weeks: 18, schedule: 'Sat/Sun 10:00-13:00' }
    ];

    const insertCourse = db.prepare(`
      INSERT INTO courses (name, language, level, description, price, duration_weeks, schedule)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `);

    courses.forEach(course => {
      insertCourse.run(course.name, course.language, course.level, course.description, course.price, course.duration_weeks, course.schedule);
    });
  }

  // Insert sample teachers
  const teacherExists = db.prepare('SELECT id FROM teachers LIMIT 1').get();
  if (!teacherExists) {
    const teachers = [
      { name: 'Sarah Johnson', email: 'sarah@languagecenter.ma', phone: '+212-123-456-789', languages: 'English, French', specialization: 'IELTS Preparation', experience_years: 8, hourly_rate: 150 },
      { name: 'Carlos Rodriguez', email: 'carlos@languagecenter.ma', phone: '+212-123-456-790', languages: 'Spanish, English', specialization: 'Business Spanish', experience_years: 6, hourly_rate: 140 },
      { name: 'Marie Dubois', email: 'marie@languagecenter.ma', phone: '+212-123-456-791', languages: 'French, Arabic', specialization: 'French Literature', experience_years: 12, hourly_rate: 160 },
      { name: 'Hans Mueller', email: 'hans@languagecenter.ma', phone: '+212-123-456-792', languages: 'German, English', specialization: 'Technical German', experience_years: 10, hourly_rate: 170 }
    ];

    const insertTeacher = db.prepare(`
      INSERT INTO teachers (name, email, phone, languages, specialization, experience_years, hourly_rate)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `);

    teachers.forEach(teacher => {
      insertTeacher.run(teacher.name, teacher.email, teacher.phone, teacher.languages, teacher.specialization, teacher.experience_years, teacher.hourly_rate);
    });
  }

  // Insert default site content
  const contentExists = db.prepare('SELECT id FROM site_content LIMIT 1').get();
  if (!contentExists) {
    const defaultContent = [
      { page: 'home', section: 'hero', key: 'title', value: 'Master New Languages with Expert Teachers', language: 'en' },
      { page: 'home', section: 'hero', key: 'subtitle', value: 'Join Morocco\'s premier language center and unlock global opportunities', language: 'en' },
      { page: 'home', section: 'about', key: 'title', value: 'About Our Language Center', language: 'en' },
      { page: 'home', section: 'about', key: 'description', value: 'With over 10 years of experience, we have helped thousands of students achieve their language goals through innovative teaching methods and personalized attention.', language: 'en' }
    ];

    const insertContent = db.prepare(`
      INSERT INTO site_content (page, section, key, value, language)
      VALUES (?, ?, ?, ?, ?)
    `);

    defaultContent.forEach(content => {
      insertContent.run(content.page, content.section, content.key, content.value, content.language);
    });
  }

  // Insert settings
  const settingsExist = db.prepare('SELECT id FROM settings LIMIT 1').get();
  if (!settingsExist) {
    const defaultSettings = [
      { key: 'site_name', value: 'Moroccan Language Center' },
      { key: 'contact_email', value: 'info@languagecenter.ma' },
      { key: 'contact_phone', value: '+212-522-123-456' },
      { key: 'whatsapp_number', value: '+212-661-123-456' },
      { key: 'address', value: 'Avenue Hassan II, Casablanca, Morocco' },
      { key: 'stripe_publishable_key', value: '' },
      { key: 'stripe_secret_key', value: '' }
    ];

    const insertSetting = db.prepare(`
      INSERT INTO settings (key, value)
      VALUES (?, ?)
    `);

    defaultSettings.forEach(setting => {
      insertSetting.run(setting.key, setting.value);
    });
  }
};

// Initialize database
createTables();
insertDefaultData();

export default db;