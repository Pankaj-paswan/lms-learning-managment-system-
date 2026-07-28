import mongoose from 'mongoose';

const lessonSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  videoUrl: {
    type: String,
    default: ''
  },
  duration: {
    type: String,
    default: '10 min'
  },
  content: {
    type: String,
    default: ''
  },
  isFreePreview: {
    type: Boolean,
    default: false
  },
  resources: [{
    title: String,
    fileUrl: String
  }]
});

const moduleSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  lessons: [lessonSchema]
});

const courseSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please add a course title'],
      trim: true
    },
    subtitle: {
      type: String,
      default: ''
    },
    description: {
      type: String,
      required: [true, 'Please add a course description']
    },
    instructor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    instructorName: {
      type: String,
      default: 'LMS Instructor'
    },
    category: {
      type: String,
      required: [true, 'Please select a category'],
      enum: ['Web Development', 'Mobile Development', 'Data Science', 'Design', 'Business', 'Cybersecurity', 'AI & Machine Learning']
    },
    level: {
      type: String,
      enum: ['Beginner', 'Intermediate', 'Advanced'],
      default: 'Beginner'
    },
    price: {
      type: Number,
      required: [true, 'Please add a price'],
      default: 0
    },
    thumbnail: {
      type: String,
      default: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&auto=format&fit=crop&q=80'
    },
    modules: [moduleSchema],
    isPublished: {
      type: Boolean,
      default: true
    },
    rating: {
      type: Number,
      default: 5.0
    },
    numReviews: {
      type: Number,
      default: 0
    },
    studentsEnrolled: {
      type: Number,
      default: 0
    }
  },
  {
    timestamps: true
  }
);

const Course = mongoose.model('Course', courseSchema);
export default Course;
