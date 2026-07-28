import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../models/User.js';
import Course from '../models/Course.js';
import Quiz from '../models/Quiz.js';
import Review from '../models/Review.js';
import Enrollment from '../models/Enrollment.js';

dotenv.config();

const sampleCourses = [
  // Web Development (4)
  {
    title: 'Full-Stack Web Development Bootcamp',
    subtitle: 'React, Node.js, Express & MongoDB',
    description: 'Build modern web applications using React, Express and MongoDB with real-world projects.',
    category: 'Web Development',
    level: 'Beginner',
    price: 79,
    rating: 4.8,
    thumbnail: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop&q=80',
    modules: [{ title: 'Getting Started', lessons: [{ title: 'Welcome', duration: '8 min' }] }]
  },
  {
    title: 'Modern React with Hooks and Context',
    subtitle: 'Advanced frontend patterns',
    description: 'Deep dive into React hooks, context, performance and testing.',
    category: 'Web Development',
    level: 'Intermediate',
    price: 59,
    rating: 4.7,
    thumbnail: 'https://images.unsplash.com/photo-1528874075400-c885f3b1680b?w=800&auto=format&fit=crop&q=80',
    modules: [{ title: 'React Patterns', lessons: [{ title: 'Hooks overview', duration: '18 min' }] }]
  },
  {
    title: 'Backend APIs with Node & Express',
    subtitle: 'RESTful API design and security',
    description: 'Design and secure REST APIs with Node, Express, and JWT authentication.',
    category: 'Web Development',
    level: 'Intermediate',
    price: 69,
    rating: 4.6,
    thumbnail: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&auto=format&fit=crop&q=80',
    modules: [{ title: 'API Basics', lessons: [{ title: 'Routing & Middleware', duration: '22 min' }] }]
  },
  {
    title: 'Full-Stack Project: Deploying Apps',
    subtitle: 'CI/CD, Docker & Deployment',
    description: 'Take a full-stack app from local to production using Docker and CI pipelines.',
    category: 'Web Development',
    level: 'Advanced',
    price: 99,
    rating: 4.9,
    thumbnail: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&auto=format&fit=crop&q=80',
    modules: [{ title: 'Deployment', lessons: [{ title: 'Dockerizing', duration: '35 min' }] }]
  },

  // Design (4)
  {
    title: 'UI/UX Design Fundamentals',
    subtitle: 'Figma, Prototyping & Design Thinking',
    description: 'Learn the principles of user-centered design and prototyping in Figma.',
    category: 'Design',
    level: 'Beginner',
    price: 49,
    rating: 4.7,
    thumbnail: 'https://images.unsplash.com/photo-1581291519195-ef11498d1cf1?w=800&auto=format&fit=crop&q=80',
    modules: [{ title: 'Design Basics', lessons: [{ title: 'Wireframing', duration: '16 min' }] }]
  },
  {
    title: 'Advanced Interaction Design',
    subtitle: 'Microinteractions & Motion',
    description: 'Implement polished microinteractions and motion design for web interfaces.',
    category: 'Design',
    level: 'Intermediate',
    price: 59,
    rating: 4.6,
    thumbnail: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&auto=format&fit=crop&q=80',
    modules: [{ title: 'Microinteractions', lessons: [{ title: 'Animation Principles', duration: '20 min' }] }]
  },
  {
    title: 'Design Systems: Scale UI',
    subtitle: 'Tokens, Components, & Accessibility',
    description: 'Build reusable design systems with accessibility best practices.',
    category: 'Design',
    level: 'Advanced',
    price: 79,
    rating: 4.8,
    thumbnail: 'https://images.unsplash.com/photo-1545235617-9465d7e4b1c6?w=800&auto=format&fit=crop&q=80',
    modules: [{ title: 'Design Systems', lessons: [{ title: 'Token Strategy', duration: '28 min' }] }]
  },
  {
    title: 'Product Design Case Studies',
    subtitle: 'From research to validated prototypes',
    description: 'Work through real product design case studies and portfolio projects.',
    category: 'Design',
    level: 'Beginner',
    price: 69,
    rating: 4.7,
    thumbnail: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&auto=format&fit=crop&q=80',
    modules: [{ title: 'Case Studies', lessons: [{ title: 'Research Methods', duration: '24 min' }] }]
  },

  // Data Science (4)
  {
    title: 'Data Science with Python',
    subtitle: 'Pandas, NumPy & Visualization',
    description: 'Analyze and visualize data using Python libraries and real datasets.',
    category: 'Data Science',
    level: 'Beginner',
    price: 59,
    rating: 4.6,
    thumbnail: 'https://images.unsplash.com/photo-1551882547-ffef703aef5b?w=800&auto=format&fit=crop&q=80',
    modules: [{ title: 'Data Basics', lessons: [{ title: 'Pandas intro', duration: '20 min' }] }]
  },
  {
    title: 'Machine Learning Essentials',
    subtitle: 'Supervised & Unsupervised Learning',
    description: 'Key ML algorithms, model evaluation, and feature engineering.',
    category: 'Data Science',
    level: 'Intermediate',
    price: 89,
    rating: 4.7,
    thumbnail: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&auto=format&fit=crop&q=80',
    modules: [{ title: 'ML Models', lessons: [{ title: 'Regression & Classification', duration: '30 min' }] }]
  },
  {
    title: 'Deep Learning Foundations',
    subtitle: 'Neural Networks & TensorFlow',
    description: 'Build and train neural networks for vision and text tasks.',
    category: 'Data Science',
    level: 'Advanced',
    price: 119,
    rating: 4.8,
    thumbnail: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&auto=format&fit=crop&q=80',
    modules: [{ title: 'Deep Learning', lessons: [{ title: 'Neural Nets', duration: '40 min' }] }]
  },
  {
    title: 'Data Engineering Fundamentals',
    subtitle: 'ETL, Data Pipelines & Warehouses',
    description: 'Design reliable data pipelines and batch/stream processing systems.',
    category: 'Data Science',
    level: 'Beginner',
    price: 99,
    rating: 4.6,
    thumbnail: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&auto=format&fit=crop&q=80',
    modules: [{ title: 'Pipelines', lessons: [{ title: 'ETL Patterns', duration: '26 min' }] }]
  },

  // Mobile Development (4)
  {
    title: 'React Native: Build Cross-Platform Apps',
    subtitle: 'iOS & Android with one codebase',
    description: 'Create performant mobile apps using React Native and native modules.',
    category: 'Mobile Development',
    level: 'Intermediate',
    price: 79,
    rating: 4.7,
    thumbnail: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&auto=format&fit=crop&q=80',
    modules: [{ title: 'Mobile Basics', lessons: [{ title: 'RN setup', duration: '22 min' }] }]
  },
  {
    title: 'Kotlin for Android Developers',
    subtitle: 'Modern Android with Kotlin',
    description: 'Build robust Android apps using Kotlin and Jetpack components.',
    category: 'Mobile Development',
    level: 'Advanced',
    price: 89,
    rating: 4.6,
    thumbnail: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&auto=format&fit=crop&q=80',
    modules: [{ title: 'Android', lessons: [{ title: 'Kotlin Basics', duration: '28 min' }] }]
  },
  {
    title: 'iOS Development with SwiftUI',
    subtitle: 'Declarative UI for modern iOS',
    description: 'Learn SwiftUI to create declarative, adaptive interfaces for iOS.',
    category: 'Mobile Development',
    level: 'Intermediate',
    price: 79,
    rating: 4.7,
    thumbnail: 'https://images.unsplash.com/photo-1506765515384-028b60a970df?w=800&auto=format&fit=crop&q=80',
    modules: [{ title: 'SwiftUI', lessons: [{ title: 'Views & State', duration: '24 min' }] }]
  }
];

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/lms_db');
    console.log('Connected to MongoDB for Seeding...');

    await User.deleteMany();
    await Course.deleteMany();
    await Quiz.deleteMany();
    await Review.deleteMany();
    await Enrollment.deleteMany();

    // Create default accounts
    const adminUser = await User.create({
      name: 'Admin Supervisor',
      email: 'admin@lms.com',
      password: 'password123',
      role: 'admin',
      title: 'Head of Operations'
    });

    const instructorUser = await User.create({
      name: 'Alex Rivera',
      email: 'instructor@lms.com',
      password: 'password123',
      role: 'instructor',
      title: 'Senior Software Engineer & Lead Instructor',
      bio: 'Over 10 years of software engineering experience leading teams at top tech firms.'
    });

    const studentUser = await User.create({
      name: 'Jordan Lee',
      email: 'student@lms.com',
      password: 'password123',
      role: 'student',
      title: 'Aspiring Web Developer'
    });

    console.log('Created Users: Admin, Instructor, Student');

    // Create courses
    const createdCourses = [];
    for (const cData of sampleCourses) {
      const c = await Course.create({
        ...cData,
        instructor: instructorUser._id,
        instructorName: instructorUser.name
      });
      createdCourses.push(c);
    }

    console.log(`Created ${createdCourses.length} sample courses`);

    // Create Quiz for first course
    const quiz = await Quiz.create({
      course: createdCourses[0]._id,
      title: 'Full-Stack Web Development Mastery Quiz',
      timeLimitMinutes: 10,
      passingScorePercent: 70,
      questions: [
        {
          questionText: 'What is the primary role of the useEffect hook in React?',
          options: [
            'To directly mutate the browser DOM synchronously',
            'To execute side effects such as data fetching and subscriptions',
            'To convert HTML strings into JavaScript objects',
            'To store global application variables across renders'
          ],
          correctAnswer: 1,
          explanation: 'useEffect handles side effects after DOM mutations, such as fetching data, timer setups, or manual DOM operations.'
        },
        {
          questionText: 'Which HTTP header is commonly used to pass JWT tokens for API authentication?',
          options: [
            'Content-Type: application/jwt',
            'Accept-Encoding: gzip',
            'Authorization: Bearer <token>',
            'X-Access-Control: Allow-Origin'
          ],
          correctAnswer: 2,
          explanation: 'JWT tokens are standardly sent in the Authorization request header formatted as Bearer <token>.'
        },
        {
          questionText: 'What type of database is MongoDB?',
          options: [
            'Relational SQL Database',
            'Document-oriented NoSQL Database',
            'Key-Value Memory Cache',
            'Graph Network Database'
          ],
          correctAnswer: 1,
          explanation: 'MongoDB is a document-oriented NoSQL database that stores data in JSON-like BSON documents.'
        }
      ]
    });

    console.log('Created Sample Quiz for Course 1');

    // Create Enrollment for student
    await Enrollment.create({
      student: studentUser._id,
      course: createdCourses[0]._id,
      completedLessons: ['0-0', '0-1'],
      progressPercent: 33
    });

    console.log('Database Seeding Completed Successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Seeding Error:', error);
    process.exit(1);
  }
};

seedData();
