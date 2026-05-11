export interface Skill {
  name: string
  level: 'Beginner' | 'Intermediate' | 'Advanced'
  icon: string
}

export interface Project {
  title: string
  description: string
  tech: string[]
}

export interface ContactForm {
  name: string
  email: string
  message: string
}
