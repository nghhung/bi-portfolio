import type { ExperienceData } from '../types';

export const experienceData: ExperienceData = {
  experiences: [
    {
      id: 'exp-1',
      company: 'TechViet Solutions',
      title: 'QA Manager',
      duration: {
        en: 'Jan 2021 - Present',
        vi: 'Tháng 1/2021 - Hiện tại',
      },
      startDate: new Date('2021-01-01'),
      endDate: null,
      responsibilities: [
        {
          en: 'Lead a team of 12 QA engineers across multiple projects',
          vi: 'Lãnh đạo đội ngũ 12 QA engineers trên nhiều dự án',
        },
        {
          en: 'Establish and maintain QA processes and best practices',
          vi: 'Xây dựng và duy trì quy trình QA và các phương pháp tốt nhất',
        },
        {
          en: 'Design and implement test automation frameworks using Selenium and Cypress',
          vi: 'Thiết kế và triển khai framework tự động hóa kiểm thử sử dụng Selenium và Cypress',
        },
        {
          en: 'Collaborate with product and development teams to ensure quality standards',
          vi: 'Phối hợp với đội ngũ sản phẩm và phát triển để đảm bảo tiêu chuẩn chất lượng',
        },
        {
          en: 'Conduct performance reviews and provide mentorship to team members',
          vi: 'Thực hiện đánh giá hiệu suất và hướng dẫn các thành viên trong nhóm',
        },
      ],
      achievements: [
        {
          en: 'Reduced regression testing time by 70% through automation',
          vi: 'Giảm 70% thời gian kiểm thử hồi quy thông qua tự động hóa',
        },
        {
          en: 'Improved bug detection rate by 45% through enhanced testing strategies',
          vi: 'Cải thiện 45% tỷ lệ phát hiện lỗi thông qua chiến lược kiểm thử nâng cao',
        },
        {
          en: 'Successfully delivered 15+ projects with zero critical bugs in production',
          vi: 'Hoàn thành thành công 15+ dự án với không có lỗi nghiêm trọng nào trên production',
        },
        {
          en: 'Trained and mentored 8 junior QA engineers to mid-level positions',
          vi: 'Đào tạo và hướng dẫn 8 junior QA engineers lên vị trí mid-level',
        },
      ],
      technologies: ['Selenium', 'Cypress', 'Playwright', 'Jira', 'Jenkins', 'Docker'],
    },
    {
      id: 'exp-2',
      company: 'Digital Innovation Corp',
      title: 'Senior QA Engineer',
      duration: {
        en: 'Mar 2019 - Dec 2020',
        vi: 'Tháng 3/2019 - Tháng 12/2020',
      },
      startDate: new Date('2019-03-01'),
      endDate: new Date('2020-12-31'),
      responsibilities: [
        {
          en: 'Designed and executed comprehensive test plans for web and mobile applications',
          vi: 'Thiết kế và thực hiện kế hoạch kiểm thử toàn diện cho ứng dụng web và mobile',
        },
        {
          en: 'Developed automated test suites using Selenium WebDriver and TestNG',
          vi: 'Phát triển bộ kiểm thử tự động sử dụng Selenium WebDriver và TestNG',
        },
        {
          en: 'Performed API testing using Postman and REST Assured',
          vi: 'Thực hiện kiểm thử API sử dụng Postman và REST Assured',
        },
        {
          en: 'Collaborated with developers to implement CI/CD pipelines',
          vi: 'Phối hợp với lập trình viên để triển khai CI/CD pipelines',
        },
        {
          en: 'Mentored junior team members on testing best practices',
          vi: 'Hướng dẫn các thành viên junior về các phương pháp kiểm thử tốt nhất',
        },
      ],
      achievements: [
        {
          en: 'Built automation framework that reduced testing cycle from 5 days to 1 day',
          vi: 'Xây dựng framework tự động hóa giảm chu kỳ kiểm thử từ 5 ngày xuống 1 ngày',
        },
        {
          en: 'Identified and resolved 200+ critical bugs before production release',
          vi: 'Phát hiện và xử lý 200+ lỗi nghiêm trọng trước khi release production',
        },
        {
          en: 'Achieved 85% test automation coverage for core features',
          vi: 'Đạt 85% độ phủ tự động hóa kiểm thử cho các tính năng cốt lõi',
        },
        {
          en: 'Led successful migration from manual to automated testing',
          vi: 'Dẫn dắt thành công việc chuyển đổi từ kiểm thử thủ công sang tự động',
        },
      ],
      technologies: ['Selenium', 'TestNG', 'Postman', 'REST Assured', 'Git', 'Jenkins'],
    },
    {
      id: 'exp-3',
      company: 'StartupHub Vietnam',
      title: 'QA Engineer',
      duration: {
        en: 'Jun 2017 - Feb 2019',
        vi: 'Tháng 6/2017 - Tháng 2/2019',
      },
      startDate: new Date('2017-06-01'),
      endDate: new Date('2019-02-28'),
      responsibilities: [
        {
          en: 'Executed manual and automated tests for e-commerce platform',
          vi: 'Thực hiện kiểm thử thủ công và tự động cho nền tảng thương mại điện tử',
        },
        {
          en: 'Created detailed test cases and test scenarios',
          vi: 'Tạo test cases và test scenarios chi tiết',
        },
        {
          en: 'Performed functional, regression, and integration testing',
          vi: 'Thực hiện kiểm thử chức năng, hồi quy và tích hợp',
        },
        {
          en: 'Tracked and reported bugs using Jira',
          vi: 'Theo dõi và báo cáo lỗi sử dụng Jira',
        },
        {
          en: 'Participated in Agile ceremonies and sprint planning',
          vi: 'Tham gia các buổi họp Agile và lập kế hoạch sprint',
        },
      ],
      achievements: [
        {
          en: 'Improved test coverage from 40% to 75% within first year',
          vi: 'Cải thiện độ phủ kiểm thử từ 40% lên 75% trong năm đầu tiên',
        },
        {
          en: 'Reduced critical bugs in production by 60%',
          vi: 'Giảm 60% lỗi nghiêm trọng trên production',
        },
        {
          en: 'Implemented first automated test suite for the company',
          vi: 'Triển khai bộ kiểm thử tự động đầu tiên cho công ty',
        },
        {
          en: 'Received "Employee of the Quarter" award twice',
          vi: 'Nhận giải "Nhân viên xuất sắc của Quý" hai lần',
        },
      ],
      technologies: ['Selenium', 'Java', 'Jira', 'TestRail', 'MySQL'],
    },
    {
      id: 'exp-4',
      company: 'QualityFirst Consulting',
      title: 'Junior QA Engineer',
      duration: {
        en: 'Jan 2016 - May 2017',
        vi: 'Tháng 1/2016 - Tháng 5/2017',
      },
      startDate: new Date('2016-01-01'),
      endDate: new Date('2017-05-31'),
      responsibilities: [
        {
          en: 'Executed test cases for various client projects',
          vi: 'Thực hiện test cases cho các dự án khách hàng khác nhau',
        },
        {
          en: 'Documented test results and reported defects',
          vi: 'Ghi chép kết quả kiểm thử và báo cáo lỗi',
        },
        {
          en: 'Assisted in creating test documentation',
          vi: 'Hỗ trợ tạo tài liệu kiểm thử',
        },
        {
          en: 'Performed smoke and sanity testing',
          vi: 'Thực hiện smoke testing và sanity testing',
        },
        {
          en: 'Learned automation testing fundamentals',
          vi: 'Học các kiến thức cơ bản về kiểm thử tự động',
        },
      ],
      achievements: [
        {
          en: 'Successfully completed testing for 10+ client projects',
          vi: 'Hoàn thành thành công kiểm thử cho 10+ dự án khách hàng',
        },
        {
          en: 'Developed strong foundation in QA methodologies',
          vi: 'Xây dựng nền tảng vững chắc về phương pháp QA',
        },
        {
          en: 'Earned ISTQB Foundation Level certification',
          vi: 'Đạt chứng chỉ ISTQB Foundation Level',
        },
        {
          en: 'Contributed to team knowledge base with testing guides',
          vi: 'Đóng góp vào kho kiến thức nhóm với các hướng dẫn kiểm thử',
        },
      ],
      technologies: ['Manual Testing', 'Jira', 'TestLink', 'SQL'],
    },
  ],
};
