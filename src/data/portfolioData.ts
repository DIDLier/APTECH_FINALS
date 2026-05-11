import type { Skill, Project } from '../types'

export const skills: Skill[] = [
  { name: 'React', level: 'Intermediate', icon: '⚛️' },
  { name: 'TypeScript', level: 'Intermediate', icon: '🔷' },
  { name: 'Java', level: 'Intermediate', icon: '☕' },
  { name: 'HTML & CSS', level: 'Advanced', icon: '🎨' },
  { name: 'Bootstrap', level: 'Advanced', icon: '🅱️' },
  { name: 'Git & GitHub', level: 'Intermediate', icon: '🐙' },
  { name: 'SQL', level: 'Beginner', icon: '🗄️' },
  { name: 'Node.js', level: 'Beginner', icon: '🟩' },
]

export const projects: Project[] = [
  {
    title: 'Personal Portfolio',
    description: 'A responsive portfolio built with React, TypeScript, and Bootstrap deployed via GitHub Pages.',
    tech: ['React', 'TypeScript', 'Bootstrap', 'EmailJS'],
  },
  {
    title: 'Java OOP Console App',
    description: 'A Java application demonstrating abstract classes, interfaces, and object-oriented principles.',
    tech: ['Java', 'OOP', 'Abstract Classes'],
  },
  {
    title: 'IT Ethics Study App',
    description: 'A web-based study tool covering Data Governance, AI Ethics, and Sustainable Computing.',
    tech: ['HTML', 'CSS', 'JavaScript'],
  },
]
