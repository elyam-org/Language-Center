'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Save, Edit, Eye, Globe, Image, Type, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

interface ContentItem {
  id: number;
  page: string;
  section: string;
  key: string;
  value: string;
  language: string;
}

export default function ContentPage() {
  const [content, setContent] = useState<ContentItem[]>([]);
  const [selectedPage, setSelectedPage] = useState('home');
  const [selectedLanguage, setSelectedLanguage] = useState('en');
  const [isLoading, setIsLoading] = useState(true);
  const [editingItem, setEditingItem] = useState<number | null>(null);
  const [editValue, setEditValue] = useState('');

  useEffect(() => {
    fetchContent();
  }, []);

  const fetchContent = async () => {
    try {
      // Sample content data
      const sampleContent: ContentItem[] = [
        {
          id: 1,
          page: 'home',
          section: 'hero',
          key: 'title',
          value: 'Master New Languages with Expert Teachers',
          language: 'en'
        },
        {
          id: 2,
          page: 'home',
          section: 'hero',
          key: 'subtitle',
          value: 'Join Morocco\'s premier language center and unlock global opportunities',
          language: 'en'
        },
        {
          id: 3,
          page: 'home',
          section: 'about',
          key: 'title',
          value: 'About Our Language Center',
          language: 'en'
        },
        {
          id: 4,
          page: 'home',
          section: 'about',
          key: 'description',
          value: 'With over 10 years of experience, we have helped thousands of students achieve their language goals.',
          language: 'en'
        },
        {
          id: 5,
          page: 'about',
          section: 'mission',
          key: 'title',
          value: 'Our Mission',
          language: 'en'
        },
        {
          id: 6,
          page: 'about',
          section: 'mission',
          key: 'description',
          value: 'To provide world-class language education that empowers students to communicate confidently.',
          language: 'en'
        },
        {
          id: 7,
          page: 'contact',
          section: 'info',
          key: 'address',
          value: 'Avenue Hassan II, Casablanca, Morocco',
          language: 'en'
        },
        {
          id: 8,
          page: 'contact',
          section: 'info',
          key: 'phone',
          value: '+212-522-123-456',
          language: 'en'
        }
      ];

      setContent(sampleContent);
    } catch (error) {
      console.error('Error fetching content:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleEdit = (item: ContentItem) => {
    setEditingItem(item.id);
    setEditValue(item.value);
  };

  const handleSave = async (id: number) => {
    try {
      // Update the content in the state
      setContent(prev => prev.map(item => 
        item.id === id ? { ...item, value: editValue } : item
      ));
      
      setEditingItem(null);
      setEditValue('');
      
      // In a real app, this would make an API call
      console.log('Content updated successfully');
    } catch (error) {
      console.error('Error updating content:', error);
    }
  };

  const handleCancel = () => {
    setEditingItem(null);
    setEditValue('');
  };

  const filteredContent = content.filter(item => 
    item.page === selectedPage && item.language === selectedLanguage
  );

  const pages = ['home', 'about', 'courses', 'contact', 'blog'];
  const languages = [
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'ar', name: 'العربية', flag: '🇲🇦' },
    { code: 'fr', name: 'Français', flag: '🇫🇷' },
    { code: 'es', name: 'Español', flag: '🇪🇸' },
    { code: 'de', name: 'Deutsch', flag: '🇩🇪' }
  ];

  const getSectionIcon = (section: string) => {
    switch (section) {
      case 'hero': return <Type className="h-4 w-4" />;
      case 'about': return <FileText className="h-4 w-4" />;
      case 'mission': return <FileText className="h-4 w-4" />;
      case 'info': return <Globe className="h-4 w-4" />;
      default: return <Edit className="h-4 w-4" />;
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="h-8 bg-gray-200 rounded animate-pulse"></div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="h-48 bg-gray-200 rounded-lg animate-pulse"></div>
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
          <h1 className="text-3xl font-bold text-gray-900">Content Management</h1>
          <p className="text-gray-600">Edit your website content and translations</p>
        </div>
        <Button>
          <Save className="mr-2 h-4 w-4" />
          Save All Changes
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Select Page
              </label>
              <select
                value={selectedPage}
                onChange={(e) => setSelectedPage(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-morocco-500"
              >
                {pages.map((page) => (
                  <option key={page} value={page}>
                    {page.charAt(0).toUpperCase() + page.slice(1)}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Select Language
              </label>
              <select
                value={selectedLanguage}
                onChange={(e) => setSelectedLanguage(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-morocco-500"
              >
                {languages.map((lang) => (
                  <option key={lang.code} value={lang.code}>
                    {lang.flag} {lang.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Content Items */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredContent.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
          >
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    {getSectionIcon(item.section)}
                    <div>
                      <CardTitle className="text-lg">{item.section}</CardTitle>
                      <CardDescription>{item.key}</CardDescription>
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleEdit(item)}
                    disabled={editingItem === item.id}
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                {editingItem === item.id ? (
                  <div className="space-y-4">
                    <textarea
                      value={editValue}
                      onChange={(e) => setEditValue(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-morocco-500"
                      rows={4}
                      placeholder="Enter content..."
                    />
                    <div className="flex space-x-2">
                      <Button
                        size="sm"
                        onClick={() => handleSave(item.id)}
                        className="flex-1"
                      >
                        <Save className="h-4 w-4 mr-1" />
                        Save
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={handleCancel}
                        className="flex-1"
                      >
                        Cancel
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div>
                    <p className="text-gray-700 mb-4 min-h-[100px]">
                      {item.value}
                    </p>
                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <span>Page: {item.page}</span>
                      <span>Lang: {item.language}</span>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {filteredContent.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center">
            <p className="text-gray-500 text-lg">
              No content found for {selectedPage} page in {selectedLanguage} language.
            </p>
            <Button className="mt-4">
              Add New Content
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Globe className="mr-2 h-5 w-5" />
              Translation Status
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {languages.map((lang) => {
                const translatedCount = content.filter(c => c.language === lang.code).length;
                const totalCount = content.filter(c => c.language === 'en').length;
                const percentage = totalCount > 0 ? (translatedCount / totalCount) * 100 : 0;
                
                return (
                  <div key={lang.code}>
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-sm font-medium">
                        {lang.flag} {lang.name}
                      </span>
                      <span className="text-sm text-gray-600">
                        {Math.round(percentage)}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-morocco-600 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <FileText className="mr-2 h-5 w-5" />
              Recent Changes
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { page: 'Home', section: 'Hero', time: '2 hours ago' },
                { page: 'About', section: 'Mission', time: '1 day ago' },
                { page: 'Contact', section: 'Info', time: '3 days ago' }
              ].map((change, index) => (
                <div key={index} className="flex justify-between items-center">
                  <div>
                    <p className="text-sm font-medium">{change.page} - {change.section}</p>
                    <p className="text-xs text-gray-500">{change.time}</p>
                  </div>
                  <Button variant="outline" size="sm">
                    <Eye className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Image className="mr-2 h-5 w-5" />
              Media Library
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">48</div>
                <p className="text-sm text-gray-600">Total Images</p>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">12</div>
                <p className="text-sm text-gray-600">Videos</p>
              </div>
              <Button className="w-full" variant="outline">
                <Image className="mr-2 h-4 w-4" />
                Manage Media
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}