// require('dotenv').config();
// const express = require('express');
// const cors = require('cors');
// const path = require('path');
// const connectDB = require('./config/db');
// const { errorHandler } = require('./middleware/errorMiddleware');

// const authRoutes = require('./routes/authRoutes');
// const animalRoutes = require('./routes/animalRoutes');
// const breedRoutes = require('./routes/breedRoutes');
// const reportRoutes = require('./routes/reportRoutes');

// const app = express();
// connectDB();

// app.use(cors());
// app.use(express.json()); // body parser
// app.use(express.urlencoded({ extended: true }));

// // static uploads
// app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// // routes
// app.use('/api/auth', authRoutes);
// app.use('/api/animals', animalRoutes);
// app.use('/api/breed', breedRoutes);
// app.use('/api/reports', reportRoutes);

// // error handler
// app.use(errorHandler);

// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => {
//   console.log(`Server running on port ${PORT}`);
// });


require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const connectDB = require('./config/db');
const { errorHandler } = require('./middleware/errorMiddleware');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const mongoSanitize = require('express-mongo-sanitize');
const xss = require('xss-clean');
const hpp = require('hpp');
const compression = require('compression');
const morgan = require('morgan');
const cookieParser = require('cookie-parser'); // ✅ Added

// Routes
const authRoutes = require('./routes/authRoutes');
const animalRoutes = require('./routes/animalRoutes');
const breedRoutes = require('./routes/breedRoutes');
const reportRoutes = require('./routes/reportRoutes');

const app = express();
connectDB();

// Security & performance middlewares
app.use(helmet());
app.use(
  cors({
    origin: process.env.FRONTEND_ORIGIN || "http://localhost:3000", // ✅ set exact frontend URL
    credentials: true,
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser()); // ✅ Added for refresh token cookies
app.use(mongoSanitize());
app.use(xss());
app.use(hpp());
app.use(compression());

// Logging
app.use(morgan('combined'));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 200, // limit each IP to 200 requests per window
  message: { message: 'Too many requests, please try later.' },
});
app.use('/api', limiter);

// Static uploads
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// API routes
app.use('/api/auth', authRoutes);
app.use('/api/animals', animalRoutes);
app.use('/api/breed', breedRoutes);
app.use('/api/reports', reportRoutes);

// Health check
app.get('/health', (req, res) =>
  res.json({ status: 'ok', timestamp: Date.now() })
);

// Error handler
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`✅ Backend running securely on port ${PORT}`)
);
