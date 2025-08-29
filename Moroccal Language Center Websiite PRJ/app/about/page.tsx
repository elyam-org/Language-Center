'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Award, Users, BookOpen, Globe, Target, Heart } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const values = [
  {
    icon: Target,
    title: 'Excellence',
    description: 'We strive for the highest standards in language education, ensuring every student reaches their full potential.'
  },
  {
    icon: Heart,
    title: 'Passion',
    description: 'Our love for languages and teaching drives us to create inspiring and engaging learning experiences.'
  },
  {
    icon: Users,
    title: 'Community',
    description: 'We believe in building a supportive community where students feel comfortable to learn and grow.'
  },
  {
    icon: Globe,
    title: 'Global Perspective',
    description: 'We prepare students for a globalized world by fostering cultural understanding and communication skills.'
  }
];

const team = [
  {
    name: 'Dr. Amina Benali',
    role: 'Director & Founder',
    education: 'PhD in Applied Linguistics',
    experience: '15+ years',
    image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop&q=80',
    bio: 'Dr. Benali founded the center with a vision to make quality language education accessible to all Moroccans.'
  },
  {
    name: 'Sarah Johnson',
    role: 'English Department Head',
    education: 'MA in TESOL, Cambridge CELTA',
    experience: '8+ years',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&h=300&fit=crop&q=80',
    bio: 'Native English speaker from the UK, specializing in IELTS preparation and business English.'
  },
  {
    name: 'Marie Dubois',
    role: 'French Department Head',
    education: 'MA in French Literature',
    experience: '12+ years',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&q=80',
    bio: 'Native French speaker from Lyon, expert in DELF/DALF preparation and French culture.'
  },
  {
    name: 'Carlos Rodriguez',
    role: 'Spanish Instructor',
    education: 'BA in Hispanic Studies',
    experience: '6+ years',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&q=80',
    bio: 'Native Spanish speaker from Madrid, passionate about making Spanish learning fun and effective.'
  }
];

const achievements = [
  { icon: Award, number: '50+', label: 'Teaching Awards' },
  { icon: Users, number: '5,000+', label: 'Graduates' },
  { icon: BookOpen, number: '4', label: 'Languages' },
  { icon: Globe, number: '15+', label: 'Countries Represented' }
];

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="section-padding gradient-bg text-white">
        <div className="container-padding">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              About Our Language Center
            </h1>
            <p className="text-xl md:text-2xl max-w-4xl mx-auto">
              For over a decade, we've been Morocco's leading language education institution, 
              empowering students to achieve their global dreams through expert language instruction.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding bg-white">
        <div className="container-padding">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Our Mission
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                To provide world-class language education that empowers students to communicate 
                confidently in a globalized world. We believe that language learning opens doors 
                to new opportunities, cultures, and perspectives.
              </p>
              <p className="text-lg text-gray-600">
                Our comprehensive programs combine proven pedagogical methods with innovative 
                technology to create an immersive and effective learning experience for students 
                of all ages and backgrounds.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <Image
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&h=400&fit=crop&q=80"
                alt="Students learning"
                width={600}
                height={400}
                className="rounded-lg shadow-lg"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-gray-50">
        <div className="container-padding">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Core Values
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              These principles guide everything we do and shape the culture of our learning community.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="h-full text-center hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="w-16 h-16 bg-morocco-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <value.icon className="w-8 h-8 text-morocco-600" />
                    </div>
                    <CardTitle>{value.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-gray-600">
                      {value.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="section-padding bg-white">
        <div className="container-padding">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Achievements
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Numbers that reflect our commitment to excellence in language education.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-20 h-20 bg-morocco-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <achievement.icon className="w-10 h-10 text-morocco-600" />
                </div>
                <div className="text-3xl md:text-4xl font-bold text-morocco-600 mb-2">
                  {achievement.number}
                </div>
                <div className="text-gray-600">{achievement.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section-padding bg-gray-50">
        <div className="container-padding">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Meet Our Expert Team
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our dedicated team of native speakers and certified instructors brings years of experience 
              and passion to every class.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="relative h-64">
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <CardHeader>
                    <CardTitle className="text-lg">{member.name}</CardTitle>
                    <CardDescription className="text-morocco-600 font-medium">
                      {member.role}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2 text-sm">
                      <div>
                        <span className="font-medium">Education:</span> {member.education}
                      </div>
                      <div>
                        <span className="font-medium">Experience:</span> {member.experience}
                      </div>
                      <p className="text-gray-600 mt-3">{member.bio}</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* History Timeline */}
      <section className="section-padding bg-white">
        <div className="container-padding">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Journey
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A decade of growth, innovation, and success in language education.
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {[
                { year: '2014', title: 'Foundation', description: 'Moroccan Language Center was founded with a vision to provide world-class language education.' },
                { year: '2016', title: 'Expansion', description: 'Added Spanish and German programs to complement our English and French offerings.' },
                { year: '2018', title: 'Recognition', description: 'Received national recognition for excellence in language education and student outcomes.' },
                { year: '2020', title: 'Digital Innovation', description: 'Successfully transitioned to hybrid learning during the pandemic, maintaining quality education.' },
                { year: '2022', title: 'New Campus', description: 'Opened our state-of-the-art facility with modern classrooms and language labs.' },
                { year: '2024', title: 'Milestone', description: 'Celebrated our 10th anniversary with over 5,000 successful graduates worldwide.' }
              ].map((milestone, index) => (
                <motion.div
                  key={milestone.year}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className={`flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
                >
                  <div className={`flex-1 ${index % 2 === 0 ? 'text-right pr-8' : 'text-left pl-8'}`}>
                    <div className="bg-white p-6 rounded-lg shadow-md">
                      <div className="text-2xl font-bold text-morocco-600 mb-2">{milestone.year}</div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">{milestone.title}</h3>
                      <p className="text-gray-600">{milestone.description}</p>
                    </div>
                  </div>
                  <div className="flex-shrink-0 w-4 h-4 bg-morocco-600 rounded-full border-4 border-white shadow-lg"></div>
                  <div className="flex-1"></div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}