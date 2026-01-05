import type { PersonalInfo } from '../types';

export const personalInfo: PersonalInfo = {
  name: 'Nguyễn Văn An',
  title: 'QA Manager',
  tagline: {
    en: 'Building Quality Through Automation & Leadership',
    vi: 'Xây dựng Chất lượng qua Tự động hóa & Lãnh đạo',
  },
  profileImage: 'https://ui-avatars.com/api/?name=Nguyen+Van+An&size=200&background=6366f1&color=fff&bold=true',
  resumeUrl: '/resume.pdf',
  email: 'an.nguyen@example.com',
  location: 'Ho Chi Minh City, Vietnam',
  bio: {
    en: 'Experienced QA Manager with 8+ years in software quality assurance, specializing in test automation, team leadership, and quality process improvement. Passionate about building robust testing frameworks and mentoring QA engineers to deliver high-quality software products.',
    vi: 'QA Manager giàu kinh nghiệm với hơn 8 năm trong lĩnh vực đảm bảo chất lượng phần mềm, chuyên về test automation, lãnh đạo nhóm và cải tiến quy trình chất lượng. Đam mê xây dựng các testing framework mạnh mẽ và hướng dẫn các QA engineer để cung cấp sản phẩm phần mềm chất lượng cao.',
  },
  stats: {
    yearsExperience: 8,
    projectsCompleted: 45,
    teamSizeManaged: 12,
    certifications: 5,
  },
  socialLinks: {
    linkedin: 'https://linkedin.com/in/nguyen-van-an',
    github: 'https://github.com/nguyenvanan',
    email: 'an.nguyen@example.com',
    twitter: 'https://twitter.com/nguyenvanan_qa',
  },
};
