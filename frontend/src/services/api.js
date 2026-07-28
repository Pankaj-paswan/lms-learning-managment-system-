import axios from 'axios';

const API = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json'
  }
});

API.interceptors.request.use((config) => {
  const userInfo = localStorage.getItem('userInfo')
    ? JSON.parse(localStorage.getItem('userInfo'))
    : null;

  if (userInfo && userInfo.token) {
    config.headers.Authorization = `Bearer ${userInfo.token}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

// Mock Fallback Storage & Seeded Data for Seamless Client Preview
const MOCK_COURSES = [
  {
    _id: 'c1',
    title: 'Full-Stack Web Development Bootcamp 2026',
    subtitle: 'Master React, Node.js, Express, MongoDB, & Modern CSS Architecture',
    description: 'Learn modern full-stack web development from scratch. Build real-world applications with React 19, Node.js, REST APIs, authentication, state management, and deployment techniques.',
    category: 'Web Development',
    level: 'Beginner',
    price: 89,
    rating: 4.9,
    numReviews: 28,
    studentsEnrolled: 1420,
    thumbnail: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop&q=80',
    instructorName: 'Alex Rivera',
    instructor: { _id: 'u2', name: 'Alex Rivera', title: 'Senior Software Engineer' },
    modules: [
      {
        title: 'Module 1: Introduction to Web Architecture & HTML5/CSS3',
        lessons: [
          { _id: 'l1', title: '1. Welcome to Full-Stack Mastery', videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ', duration: '8 min', isFreePreview: true, content: 'Overview of web protocols, client-server models, HTTP requests, and project structure.' },
          { _id: 'l2', title: '2. Modern HTML5 & Accessibility Standards', videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ', duration: '15 min', isFreePreview: false, content: 'Semantic tags, ARIA attributes, form validation, and screen reader optimization.' },
          { _id: 'l3', title: '3. Responsive Design with CSS Grid & Flexbox', videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ', duration: '22 min', isFreePreview: false, content: 'Mastering flex containers, auto-fit CSS grid layouts, media queries, and design tokens.' }
        ]
      },
      {
        title: 'Module 2: React 19 Core Fundamentals & Hooks',
        lessons: [
          { _id: 'l4', title: '4. JSX Syntax, Components & Props', videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ', duration: '18 min', isFreePreview: false, content: 'Functional components, props destructuring, conditional rendering, and key props.' },
          { _id: 'l5', title: '5. State Management with useState & useEffect', videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ', duration: '25 min', isFreePreview: false, content: 'Handling asynchronous state, side effects, API fetching, and cleanup functions.' }
        ]
      }
    ]
  },
  {
    _id: 'c2',
    title: 'Advanced AI & Machine Learning with Python',
    subtitle: 'Neural Networks, TensorFlow, PyTorch, & LLM Fine-Tuning',
    description: 'Dive deep into Artificial Intelligence, Deep Learning models, Convolutional Neural Networks, Transformer architectures, and Large Language Model (LLM) fine-tuning.',
    category: 'AI & Machine Learning',
    level: 'Advanced',
    price: 129,
    rating: 4.8,
    numReviews: 19,
    studentsEnrolled: 890,
    thumbnail: 'https://images.unsplash.com/photo-1677442136019-21780efad99a?w=800&auto=format&fit=crop&q=80',
    instructorName: 'Dr. Sarah Connor',
    instructor: { _id: 'u4', name: 'Dr. Sarah Connor', title: 'AI Research Scientist' },
    modules: [
      {
        title: 'Module 1: Deep Neural Networks',
        lessons: [
          { _id: 'l6', title: '1. Neural Net Architectures', videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ', duration: '30 min', isFreePreview: true, content: 'Tensors, backpropagation, gradient descent algorithms.' }
        ]
      }
    ]
  },
  {
    _id: 'c3',
    title: 'UI/UX Design Masterclass: Figma to Code',
    subtitle: 'Design Thinking, Prototyping, Design Systems, and Developer Handoff',
    description: 'Learn to design sleek modern user experiences and interfaces. Build scalable design systems in Figma and seamlessly translate designs into pixel-perfect frontend code.',
    category: 'Design',
    level: 'Intermediate',
    price: 69,
    rating: 4.95,
    numReviews: 42,
    studentsEnrolled: 2150,
    thumbnail: 'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?w=800&auto=format&fit=crop&q=80',
    instructorName: 'Elena Rostova',
    instructor: { _id: 'u5', name: 'Elena Rostova', title: 'Principal UX Architect' },
    modules: [
      {
        title: 'Module 1: Figma Foundations',
        lessons: [
          { _id: 'l7', title: '1. Design Systems & Tokens', videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ', duration: '20 min', isFreePreview: true, content: 'Color palettes, typography scales, auto-layout variants.' }
        ]
      }
    ]
  }
];

export const mockState = {
  courses: [...MOCK_COURSES],
  enrollments: [],
  notifications: [
    { _id: 'n1', title: 'Welcome to EduPulse!', message: 'Explore top tech courses and start learning today.', type: 'info', isRead: false },
    { _id: 'n2', title: 'Certificate Earned', message: 'You have unlocked your full-stack developer badge.', type: 'certificate', isRead: false }
  ]
};

export default API;
