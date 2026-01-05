import type { ProjectsData } from '../types';

export const projectsData: ProjectsData = {
  projects: [
    {
      id: 'proj-1',
      name: 'E-Commerce Test Automation Framework',
      description: {
        en: 'Built a comprehensive test automation framework for a large-scale e-commerce platform using Selenium WebDriver and Page Object Model design pattern. The framework supports parallel execution, cross-browser testing, and detailed reporting.',
        vi: 'Xây dựng framework tự động hóa kiểm thử toàn diện cho nền tảng thương mại điện tử quy mô lớn sử dụng Selenium WebDriver và mẫu thiết kế Page Object Model. Framework hỗ trợ thực thi song song, kiểm thử đa trình duyệt và báo cáo chi tiết.',
      },
      technologies: ['Selenium WebDriver', 'Java', 'TestNG', 'Maven', 'Jenkins', 'Allure Reports'],
      outcomes: [
        {
          en: 'Reduced regression testing time from 5 days to 8 hours',
          vi: 'Giảm thời gian kiểm thử hồi quy từ 5 ngày xuống 8 giờ',
        },
        {
          en: 'Achieved 80% test automation coverage',
          vi: 'Đạt 80% độ phủ tự động hóa kiểm thử',
        },
        {
          en: 'Enabled parallel execution across 5 browsers',
          vi: 'Cho phép thực thi song song trên 5 trình duyệt',
        },
        {
          en: 'Integrated with CI/CD pipeline for automated testing',
          vi: 'Tích hợp với CI/CD pipeline cho kiểm thử tự động',
        },
      ],
      image: '/images/projects/ecommerce-framework.jpg',
      caseStudy: {
        challenge: {
          en: 'The e-commerce platform had over 500 test cases that were executed manually, taking 5 days per regression cycle. This caused delays in releases and increased the risk of bugs reaching production.',
          vi: 'Nền tảng thương mại điện tử có hơn 500 test cases được thực hiện thủ công, mất 5 ngày cho mỗi chu kỳ hồi quy. Điều này gây ra chậm trễ trong việc release và tăng nguy cơ lỗi đến production.',
        },
        solution: {
          en: 'Designed and implemented a modular test automation framework using Page Object Model pattern. Integrated with Jenkins for CI/CD, implemented parallel execution using Selenium Grid, and created comprehensive Allure reports for better visibility.',
          vi: 'Thiết kế và triển khai framework tự động hóa kiểm thử theo module sử dụng mẫu Page Object Model. Tích hợp với Jenkins cho CI/CD, triển khai thực thi song song sử dụng Selenium Grid, và tạo báo cáo Allure toàn diện để có tầm nhìn tốt hơn.',
        },
        results: [
          {
            en: 'Reduced regression testing time by 84% (from 5 days to 8 hours)',
            vi: 'Giảm 84% thời gian kiểm thử hồi quy (từ 5 ngày xuống 8 giờ)',
          },
          {
            en: 'Achieved 80% automation coverage of critical test cases',
            vi: 'Đạt 80% độ phủ tự động hóa cho các test cases quan trọng',
          },
          {
            en: 'Enabled 5x faster feedback through parallel execution',
            vi: 'Cho phép phản hồi nhanh hơn 5 lần thông qua thực thi song song',
          },
          {
            en: 'Zero critical bugs escaped to production in 6 months',
            vi: 'Không có lỗi nghiêm trọng nào lọt ra production trong 6 tháng',
          },
        ],
      },
    },
    {
      id: 'proj-2',
      name: 'API Testing Suite for Microservices',
      description: {
        en: 'Developed a robust API testing suite for a microservices architecture with 20+ services. Implemented contract testing, performance testing, and automated API documentation validation.',
        vi: 'Phát triển bộ kiểm thử API mạnh mẽ cho kiến trúc microservices với 20+ services. Triển khai contract testing, performance testing và xác thực tài liệu API tự động.',
      },
      technologies: ['REST Assured', 'Postman', 'Newman', 'JMeter', 'Docker', 'Swagger'],
      outcomes: [
        {
          en: 'Validated 150+ API endpoints automatically',
          vi: 'Xác thực tự động 150+ API endpoints',
        },
        {
          en: 'Detected 45 critical API contract violations before production',
          vi: 'Phát hiện 45 vi phạm contract API nghiêm trọng trước production',
        },
        {
          en: 'Reduced API testing time by 85%',
          vi: 'Giảm 85% thời gian kiểm thử API',
        },
        {
          en: 'Established API testing standards for the organization',
          vi: 'Thiết lập tiêu chuẩn kiểm thử API cho tổ chức',
        },
      ],
      image: '/images/projects/api-testing.jpg',
      caseStudy: {
        challenge: {
          en: 'With 20+ microservices communicating via APIs, manual testing was inefficient and contract violations between services caused frequent production issues.',
          vi: 'Với 20+ microservices giao tiếp qua APIs, kiểm thử thủ công không hiệu quả và vi phạm contract giữa các services gây ra các vấn đề production thường xuyên.',
        },
        solution: {
          en: 'Built a comprehensive API testing suite with REST Assured for functional testing, implemented contract testing using Pact, and integrated JMeter for performance testing. All tests run automatically in CI/CD pipeline.',
          vi: 'Xây dựng bộ kiểm thử API toàn diện với REST Assured cho kiểm thử chức năng, triển khai contract testing sử dụng Pact, và tích hợp JMeter cho performance testing. Tất cả tests chạy tự động trong CI/CD pipeline.',
        },
        results: [
          {
            en: 'Automated testing of 150+ API endpoints',
            vi: 'Tự động hóa kiểm thử 150+ API endpoints',
          },
          {
            en: 'Caught 45 contract violations before they reached production',
            vi: 'Phát hiện 45 vi phạm contract trước khi đến production',
          },
          {
            en: 'Reduced API testing effort by 85%',
            vi: 'Giảm 85% công sức kiểm thử API',
          },
          {
            en: 'Established reusable API testing patterns for the organization',
            vi: 'Thiết lập các mẫu kiểm thử API tái sử dụng cho tổ chức',
          },
        ],
      },
    },
    {
      id: 'proj-3',
      name: 'Mobile App Testing Strategy',
      description: {
        en: 'Designed and implemented comprehensive testing strategy for iOS and Android mobile applications, including functional, usability, and performance testing across multiple devices.',
        vi: 'Thiết kế và triển khai chiến lược kiểm thử toàn diện cho ứng dụng mobile iOS và Android, bao gồm kiểm thử chức năng, khả năng sử dụng và hiệu suất trên nhiều thiết bị.',
      },
      technologies: ['Appium', 'XCUITest', 'Espresso', 'BrowserStack', 'Firebase Test Lab'],
      outcomes: [
        {
          en: 'Tested across 25+ device configurations',
          vi: 'Kiểm thử trên 25+ cấu hình thiết bị',
        },
        {
          en: 'Improved app crash rate from 2.5% to 0.3%',
          vi: 'Cải thiện tỷ lệ crash app từ 2.5% xuống 0.3%',
        },
        {
          en: 'Reduced mobile testing cycle by 60%',
          vi: 'Giảm 60% chu kỳ kiểm thử mobile',
        },
        {
          en: 'Achieved 4.7+ star rating on app stores',
          vi: 'Đạt đánh giá 4.7+ sao trên app stores',
        },
      ],
      image: '/images/projects/mobile-testing.jpg',
    },
    {
      id: 'proj-4',
      name: 'QA Team Training Program',
      description: {
        en: 'Created and delivered a comprehensive training program for QA engineers covering test automation, best practices, and modern testing tools. Program includes hands-on workshops, code reviews, and mentorship.',
        vi: 'Tạo và triển khai chương trình đào tạo toàn diện cho QA engineers bao gồm test automation, best practices và công cụ testing hiện đại. Chương trình bao gồm workshop thực hành, code review và mentorship.',
      },
      technologies: ['Selenium', 'Cypress', 'Playwright', 'Git', 'CI/CD', 'Agile Methodologies'],
      outcomes: [
        {
          en: 'Trained 25+ QA engineers across 3 cohorts',
          vi: 'Đào tạo 25+ QA engineers qua 3 khóa',
        },
        {
          en: 'Improved team automation skills by 70%',
          vi: 'Cải thiện 70% kỹ năng tự động hóa của nhóm',
        },
        {
          en: 'Reduced onboarding time for new hires by 50%',
          vi: 'Giảm 50% thời gian onboarding cho nhân viên mới',
        },
        {
          en: 'Created reusable training materials and documentation',
          vi: 'Tạo tài liệu đào tạo và documentation tái sử dụng',
        },
      ],
      image: '/images/projects/training-program.jpg',
    },
    {
      id: 'proj-5',
      name: 'Performance Testing Infrastructure',
      description: {
        en: 'Established performance testing infrastructure and processes for load testing, stress testing, and scalability testing. Implemented monitoring and alerting for performance regressions.',
        vi: 'Thiết lập hạ tầng và quy trình performance testing cho load testing, stress testing và scalability testing. Triển khai monitoring và alerting cho performance regressions.',
      },
      technologies: ['JMeter', 'K6', 'Grafana', 'InfluxDB', 'AWS CloudWatch', 'New Relic'],
      outcomes: [
        {
          en: 'Identified and resolved 15+ performance bottlenecks',
          vi: 'Phát hiện và xử lý 15+ performance bottlenecks',
        },
        {
          en: 'Improved application response time by 40%',
          vi: 'Cải thiện 40% thời gian phản hồi ứng dụng',
        },
        {
          en: 'Established performance benchmarks and SLAs',
          vi: 'Thiết lập performance benchmarks và SLAs',
        },
        {
          en: 'Prevented 3 major production incidents through proactive testing',
          vi: 'Ngăn chặn 3 sự cố production lớn thông qua kiểm thử chủ động',
        },
      ],
      image: '/images/projects/performance-testing.jpg',
      caseStudy: {
        challenge: {
          en: 'The application experienced frequent performance issues during peak traffic, causing user complaints and revenue loss. There was no systematic approach to performance testing.',
          vi: 'Ứng dụng gặp các vấn đề hiệu suất thường xuyên trong giờ cao điểm, gây ra khiếu nại từ người dùng và mất doanh thu. Không có phương pháp tiếp cận có hệ thống cho performance testing.',
        },
        solution: {
          en: 'Built a complete performance testing infrastructure using K6 and JMeter. Integrated with Grafana for real-time monitoring and established performance baselines. Automated performance tests run nightly and before each release.',
          vi: 'Xây dựng hạ tầng performance testing hoàn chỉnh sử dụng K6 và JMeter. Tích hợp với Grafana cho monitoring real-time và thiết lập performance baselines. Tự động hóa performance tests chạy hàng đêm và trước mỗi release.',
        },
        results: [
          {
            en: 'Identified and fixed 15+ critical performance bottlenecks',
            vi: 'Phát hiện và sửa 15+ performance bottlenecks nghiêm trọng',
          },
          {
            en: 'Improved average response time by 40%',
            vi: 'Cải thiện 40% thời gian phản hồi trung bình',
          },
          {
            en: 'Prevented 3 potential production outages',
            vi: 'Ngăn chặn 3 sự cố production tiềm ẩn',
          },
          {
            en: 'Established clear performance SLAs and monitoring',
            vi: 'Thiết lập SLAs hiệu suất rõ ràng và monitoring',
          },
        ],
      },
    },
    {
      id: 'proj-6',
      name: 'Quality Metrics Dashboard',
      description: {
        en: 'Built a real-time quality metrics dashboard to track test execution, bug trends, test coverage, and team productivity. Provides actionable insights for continuous improvement.',
        vi: 'Xây dựng dashboard metrics chất lượng real-time để theo dõi thực thi kiểm thử, xu hướng lỗi, độ phủ kiểm thử và năng suất nhóm. Cung cấp insights có thể hành động cho cải tiến liên tục.',
      },
      technologies: ['React', 'TypeScript', 'Chart.js', 'Node.js', 'PostgreSQL', 'Jira API'],
      outcomes: [
        {
          en: 'Centralized quality metrics across 10+ projects',
          vi: 'Tập trung metrics chất lượng trên 10+ dự án',
        },
        {
          en: 'Improved visibility into testing progress and quality trends',
          vi: 'Cải thiện tầm nhìn vào tiến độ kiểm thử và xu hướng chất lượng',
        },
        {
          en: 'Reduced time spent on manual reporting by 90%',
          vi: 'Giảm 90% thời gian báo cáo thủ công',
        },
        {
          en: 'Enabled data-driven decision making for QA processes',
          vi: 'Cho phép ra quyết định dựa trên dữ liệu cho quy trình QA',
        },
      ],
      image: '/images/projects/metrics-dashboard.jpg',
    },
  ],
};
