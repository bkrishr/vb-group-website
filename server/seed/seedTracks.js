import 'dotenv/config';
import mongoose from 'mongoose';
import { TrainingTrack } from '../models/TrainingTrack.js';

const tracks = [
  {
    code: 'T1', order: 1, title: 'Aptitude & Verbal Ability',
    description: 'The screening-round foundation: quantitative aptitude, logical reasoning, and verbal ability drilled through timed mock tests modelled on real company patterns.',
    tags: ['Quant', 'Logical Reasoning', 'Verbal Ability', 'Mock Tests'],
  },
  {
    code: 'T2', order: 2, title: 'Data Structures & Algorithms',
    description: 'The core of every product-company interview: DSA taught hands-on in both Java and Python, with pattern-based problem solving and live coding practice.',
    tags: ['Java', 'Python', 'DSA Patterns', 'Coding Rounds'],
  },
  {
    code: 'T3', order: 3, title: 'Full-Stack Development',
    description: 'Industry-standard web stacks built project-first: students ship deployed, portfolio-ready applications, not tutorial clones.',
    tags: ['MERN', 'MEAN', 'REST APIs', 'Git & Deployment'],
  },
  {
    code: 'T4', order: 4, title: 'Data Science & Machine Learning',
    description: 'From statistics and data wrangling to model building and evaluation, with real datasets and end-to-end ML project work.',
    tags: ['Python / Pandas', 'ML Models', 'Model Evaluation', 'Capstone Project'],
  },
  {
    code: 'T5', order: 5, title: 'Agentic AI',
    description: 'The frontier skillset: building AI agents that use tools, plan multi-step tasks, and integrate LLMs into real applications.',
    tags: ['LLM Integration', 'AI Agents', 'Tool Use / RAG', 'Prompt Engineering'],
  },
  {
    code: 'T6', order: 6, title: 'CUDA & GPU Programming',
    description: 'Rare, high-value skills for AI infrastructure roles: parallel programming on NVIDIA GPUs, kernel optimisation, and accelerating ML workloads.',
    tags: ['CUDA C/C++', 'Parallel Computing', 'GPU Optimisation', 'AI Acceleration'],
  },
];

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);
  await TrainingTrack.deleteMany({});
  await TrainingTrack.insertMany(tracks);
  console.log(`Seeded ${tracks.length} training tracks.`);
  await mongoose.disconnect();
}

seed().catch((err) => { console.error(err); process.exit(1); });
