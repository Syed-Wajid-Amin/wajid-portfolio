import { createRoot } from 'react-dom/client';
import { MotionConfig } from 'motion/react';
import './styles/base.css';
import App from './App.jsx';
createRoot(document.getElementById('root')).render(<MotionConfig reducedMotion="user"><App /></MotionConfig>);
