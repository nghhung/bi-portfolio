# Hướng dẫn Quản lý Nội dung Portfolio

Tài liệu này hướng dẫn cách thêm, sửa, xóa nội dung trong website portfolio.

## Cấu trúc thư mục Data

```
src/data/
├── personal.ts    # Thông tin cá nhân
├── skills.ts      # Kỹ năng
├── experience.ts  # Kinh nghiệm làm việc
├── projects.ts    # Dự án
├── articles.ts    # Bài viết blog
└── index.ts       # Export tất cả
```

---

## 1. Thông tin Cá nhân (`personal.ts`)

### Cấu trúc

```typescript
export const personalInfo: PersonalInfo = {
  name: 'Tên của bạn',
  title: 'Chức danh',  // Giữ tiếng Anh cho chức danh chuyên ngành
  tagline: {
    en: 'Tagline tiếng Anh',
    vi: 'Tagline tiếng Việt'
  },
  profileImage: 'URL ảnh đại diện',
  resumeUrl: '/resume.pdf',  // Đặt file trong thư mục public/
  email: 'email@example.com',
  location: 'Thành phố, Quốc gia',
  bio: {
    en: 'Giới thiệu bản thân tiếng Anh...',
    vi: 'Giới thiệu bản thân tiếng Việt...'
  },
  stats: {
    yearsExperience: 8,
    projectsCompleted: 45,
    teamSizeManaged: 12,
    certifications: 5
  },
  socialLinks: {
    linkedin: 'https://linkedin.com/in/username',
    github: 'https://github.com/username',
    email: 'email@example.com',
    twitter: 'https://twitter.com/username'  // Optional
  }
};
```

### Cập nhật CV

1. Thay file `public/resume.pdf` bằng CV mới
2. Hoặc đổi `resumeUrl` sang link khác (Google Drive, Dropbox...)

### Cập nhật ảnh đại diện

Có thể dùng:
- URL trực tiếp: `'https://example.com/photo.jpg'`
- UI Avatars: `'https://ui-avatars.com/api/?name=Ten+Cua+Ban&size=200&background=6366f1&color=fff'`
- File local: Đặt trong `public/images/` và dùng `'/images/photo.jpg'`

---

## 2. Kỹ năng (`skills.ts`)

### Cấu trúc một Skill

```typescript
{
  id: 'skill-unique-id',
  name: 'Tên kỹ năng',  // Giữ tiếng Anh cho technical skills
  icon: <IconComponent className="w-6 h-6" />,
  proficiency: 90,  // 0-100
  category: 'automation' | 'manual' | 'management' | 'training'
}
```

### Thêm Skill mới

1. Mở file `src/data/skills.ts`
2. Tìm category phù hợp (`automation`, `manual`, `management`, `training`)
3. Thêm object mới vào array:

```typescript
// Trong categories.automation:
{
  id: 'skill-playwright',
  name: 'Playwright',
  icon: <Code className="w-6 h-6" />,
  proficiency: 85,
  category: 'automation'
},
```

### Icons có sẵn

Import từ `lucide-react`:
```typescript
import { 
  Code, TestTube, Bug, FileSearch, Users, 
  BookOpen, Target, Workflow, Shield, Zap,
  Database, Globe, Smartphone, Terminal
} from 'lucide-react';
```

### Xóa Skill

Xóa object tương ứng khỏi array trong category.

---

## 3. Kinh nghiệm (`experience.ts`)

### Cấu trúc một Experience

```typescript
{
  id: 'exp-unique-id',
  company: 'Tên công ty',
  title: 'QA Manager',  // Giữ tiếng Anh cho chức danh
  duration: {
    en: 'Jan 2021 - Present',
    vi: 'Tháng 1/2021 - Hiện tại'
  },
  startDate: new Date('2021-01-01'),
  endDate: null,  // null nếu đang làm việc
  responsibilities: [
    {
      en: 'Responsibility in English',
      vi: 'Trách nhiệm tiếng Việt'
    },
    // Thêm nhiều responsibilities...
  ],
  achievements: [
    {
      en: 'Achievement in English',
      vi: 'Thành tựu tiếng Việt'
    },
    // Thêm nhiều achievements...
  ],
  technologies: ['Selenium', 'Cypress', 'Jira']  // Giữ tiếng Anh
}
```

### Thêm Experience mới

1. Mở `src/data/experience.ts`
2. Thêm object mới vào **đầu** array `experiences` (mới nhất trước):

```typescript
experiences: [
  {
    id: 'exp-new',
    company: 'New Company',
    title: 'Senior QA Engineer',
    // ... các field khác
  },
  // Các experience cũ...
]
```

### Lưu ý quan trọng

- **Sắp xếp**: Mới nhất ở đầu (theo `startDate`)
- **endDate**: Dùng `null` cho công việc hiện tại
- **Chức danh**: Giữ tiếng Anh (QA Manager, Senior QA Engineer...)

---

## 4. Dự án (`projects.ts`)

### Cấu trúc một Project

```typescript
{
  id: 'proj-unique-id',
  name: 'Tên dự án',  // Có thể giữ tiếng Anh
  description: {
    en: 'Mô tả tiếng Anh...',
    vi: 'Mô tả tiếng Việt...'
  },
  technologies: ['React', 'TypeScript', 'Selenium'],  // Giữ tiếng Anh
  outcomes: [
    {
      en: 'Outcome in English',
      vi: 'Kết quả tiếng Việt'
    },
    // Thêm nhiều outcomes...
  ],
  image: '/images/projects/project-name.jpg',  // Optional
  caseStudy: {  // Optional - thêm nếu muốn có Case Study
    challenge: {
      en: 'Challenge description...',
      vi: 'Mô tả thách thức...'
    },
    solution: {
      en: 'Solution description...',
      vi: 'Mô tả giải pháp...'
    },
    results: [
      {
        en: 'Result 1...',
        vi: 'Kết quả 1...'
      },
      // Thêm nhiều results...
    ]
  }
}
```

### Thêm Project mới

```typescript
// Thêm vào array projects:
{
  id: 'proj-7',
  name: 'Mobile App Testing Suite',
  description: {
    en: 'Comprehensive mobile testing solution...',
    vi: 'Giải pháp kiểm thử mobile toàn diện...'
  },
  technologies: ['Appium', 'XCUITest', 'Espresso'],
  outcomes: [
    { en: 'Tested 50+ devices', vi: 'Kiểm thử 50+ thiết bị' },
    { en: 'Reduced bugs by 60%', vi: 'Giảm 60% lỗi' }
  ],
  image: '/images/projects/mobile-testing.jpg'
}
```

### Thêm Case Study

Case Study hiển thị trong modal khi click vào project:

```typescript
caseStudy: {
  challenge: {
    en: 'The mobile app had frequent crashes on various devices...',
    vi: 'Ứng dụng mobile thường xuyên crash trên nhiều thiết bị...'
  },
  solution: {
    en: 'Implemented device farm testing with Appium...',
    vi: 'Triển khai kiểm thử device farm với Appium...'
  },
  results: [
    { en: 'Crash rate reduced from 5% to 0.5%', vi: 'Giảm tỷ lệ crash từ 5% xuống 0.5%' },
    { en: 'Test coverage increased to 85%', vi: 'Tăng độ phủ kiểm thử lên 85%' }
  ]
}
```

---

## 5. Bài viết Blog (`articles.ts`)

### Cấu trúc một Article

```typescript
{
  id: 'article-unique-id',
  slug: 'url-friendly-slug',  // Dùng cho URL: /blog/url-friendly-slug
  title: {
    en: 'Article Title in English',
    vi: 'Tiêu đề bài viết tiếng Việt'
  },
  excerpt: {
    en: 'Short description for preview...',
    vi: 'Mô tả ngắn để xem trước...'
  },
  content: `# Markdown content here...`,  // Nội dung Markdown
  featuredImage: '/images/articles/article-image.jpg',
  publishDate: new Date('2024-12-15'),
  category: 'automation-testing',  // Xem danh sách categories bên dưới
  readingTime: 10,  // Phút đọc (ước tính)
  tags: ['automation', 'selenium', 'best-practices']
}
```

### Categories có sẵn

```typescript
type ArticleCategory = 
  | 'automation-testing'   // Kiểm thử tự động
  | 'manual-testing'       // Kiểm thử thủ công
  | 'qa-best-practices'    // Best practices QA
  | 'team-management'      // Quản lý nhóm
  | 'career-tips';         // Mẹo nghề nghiệp
```

### Thêm Article mới

```typescript
{
  id: 'article-11',
  slug: 'mobile-testing-strategies',
  title: {
    en: 'Mobile Testing Strategies for 2025',
    vi: 'Chiến lược Mobile Testing cho năm 2025'
  },
  excerpt: {
    en: 'Learn the latest mobile testing approaches...',
    vi: 'Tìm hiểu các phương pháp mobile testing mới nhất...'
  },
  content: `# Mobile Testing Strategies for 2025

## Introduction

Mobile testing has evolved significantly...

## Key Strategies

### 1. Device Cloud Testing

Use cloud-based device farms for broader coverage...

### 2. AI-Powered Testing

Leverage AI for visual testing and test generation...

## Conclusion

Stay ahead with these modern approaches...`,
  featuredImage: '/images/articles/mobile-testing-2025.jpg',
  publishDate: new Date('2025-01-05'),
  category: 'automation-testing',
  readingTime: 8,
  tags: ['mobile-testing', 'appium', 'device-farm', 'ai-testing']
}
```

### Viết nội dung Markdown

Hỗ trợ:
- Headings: `# H1`, `## H2`, `### H3`
- Bold: `**text**`
- Italic: `*text*`
- Code inline: `` `code` ``
- Code blocks: ` ```language ... ``` `
- Lists: `- item` hoặc `1. item`
- Links: `[text](url)`
- Tables: `| col1 | col2 |`

---

## 6. Hình ảnh

### Thư mục lưu trữ

```
public/
├── images/
│   ├── articles/     # Ảnh cho bài viết
│   ├── projects/     # Ảnh cho dự án
│   └── profile/      # Ảnh cá nhân
├── resume.pdf        # CV
└── vite.svg          # Logo
```

### Thêm hình ảnh mới

1. Đặt file vào thư mục phù hợp trong `public/`
2. Sử dụng đường dẫn tương đối: `/images/articles/my-image.jpg`

### Kích thước khuyến nghị

- **Profile image**: 200x200px hoặc lớn hơn (square)
- **Article featured**: 800x400px (16:9 hoặc 2:1)
- **Project image**: 600x400px (3:2)

---

## 7. Quy tắc Song ngữ

### Giữ tiếng Anh

- Chức danh: QA Manager, Senior QA Engineer, Junior QA Engineer
- Kỹ năng technical: Selenium, Cypress, API Testing
- Technologies: React, TypeScript, Docker
- Tags: automation, testing, devops

### Dịch sang tiếng Việt

- Mô tả, giới thiệu
- Trách nhiệm, thành tựu
- Kết quả dự án
- Nội dung bài viết (excerpt)

### Format BilingualContent

```typescript
{
  en: 'English text',
  vi: 'Tiếng Việt'
}
```

---

## 8. Kiểm tra sau khi thay đổi

### Build và Test

```bash
cd qa-portfolio

# Kiểm tra lỗi TypeScript
npm run build

# Chạy tests
npx vitest --run

# Xem trước local
npm run dev
```

### Checklist

- [ ] Không có lỗi TypeScript
- [ ] Tất cả tests pass
- [ ] Hiển thị đúng trên cả 2 ngôn ngữ
- [ ] Responsive trên mobile/tablet/desktop
- [ ] Links hoạt động đúng

---

## 9. Deploy lên Vercel

Sau khi thay đổi:

```bash
# Commit changes
git add .
git commit -m "Update content: add new article/project/etc"

# Push to GitHub (auto deploy nếu đã connect Vercel)
git push origin main
```

Vercel sẽ tự động build và deploy.

---

## Ví dụ Workflow

### Thêm bài viết mới

1. Mở `src/data/articles.ts`
2. Copy template article
3. Điền thông tin mới
4. Thêm hình ảnh vào `public/images/articles/`
5. Chạy `npm run build` để kiểm tra
6. Chạy `npm run dev` để xem trước
7. Commit và push

### Cập nhật kinh nghiệm

1. Mở `src/data/experience.ts`
2. Thêm experience mới vào đầu array
3. Cập nhật `stats.yearsExperience` trong `personal.ts` nếu cần
4. Build và test
5. Deploy

---

## Hỗ trợ

Nếu gặp lỗi:

1. Kiểm tra console browser (F12)
2. Kiểm tra output của `npm run build`
3. Đảm bảo format đúng (dấu phẩy, ngoặc...)
4. Kiểm tra ID unique cho mỗi item
