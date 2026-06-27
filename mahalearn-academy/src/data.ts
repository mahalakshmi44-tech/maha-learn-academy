import { Course, Mentor, Testimonial, FAQItem, CampusPhoto } from './types';

export const coursesData: Course[] = [
  {
    id: 'course-1',
    title: 'Full Stack Web Development',
    category: 'Development',
    description: 'Master React, Node, and SQL to build enterprise-grade web applications. Learn system design, databases, API integration, and modern deployment pipelines.',
    price: 499,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBvObEXCUljHB7EI1rYwtNKpGH71J-J85C_r3XUgyNhbwxU8kVvPlZhkyzxOZSi7-pmcux-rZmIIGA98TKOjdjjFqTpxz55V5YqHA6LIRy_Pw5xwg5RKi1vxe50E5JK7lXNNtxekx1eFNn6ib7K6N-ydA8jQfUXfPEdbcJ0c1webxTFpbJ_maBNzHxDEZEe73if4BB5-JxkoHXOb9b2K_B_7uA3f8zwQzmFnPovPgWLZbKNtzFuPNMaYBwyrRXKL0Bjrzk-lghU6eY',
    rating: 4.8,
    studentsCount: 1240,
    duration: '6 Months',
    lessonsCount: 48,
    skills: ['React', 'Node.js', 'Express', 'SQL', 'Git', 'Tailwind CSS']
  },
  {
    id: 'course-2',
    title: 'UI/UX Design Masterclass',
    category: 'Design',
    description: 'User-centric design principles, Figma mastery, and professional prototyping. Deep dive into wireframing, high-fidelity mockups, and collaborative testing cycles.',
    price: 399,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAdlocDJy2MTgnV1tgRu1UdBOq7YbsNbHIKZtzlUN8W2q2EOv_uR2bp8iID5bNKD4owe2Q0nHKdVVXlb1RzgYOdOs7oXNMFKqxtLgrocLtPgPaAftY9zH6gnXREnp7Gks47cX1z28-Sy6pVcs-Us8hC2flMXJHesfsAtWK2a6Gr3wACfL0FfqIAE89VkSjhoWNkbnwrs6STL_Xil7yYsB2towXGbA7ii2qso3jBC0QFx92_rGI3XYCqh3MyTEdX6gY5AcTF8m-5HWU',
    rating: 4.9,
    studentsCount: 920,
    duration: '4 Months',
    lessonsCount: 32,
    skills: ['Figma', 'Wireframing', 'Prototyping', 'User Testing', 'Design Systems']
  },
  {
    id: 'course-3',
    title: 'Python for AI & Data Science',
    category: 'Data Science',
    description: 'Learn Python for machine learning, automation, and advanced data analysis. Explore libraries like Pandas, NumPy, Scikit-Learn, and build robust deep learning models.',
    price: 450,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDzsmAIWS-blr22rnwtNAv_dfXBy57gy0PJeQH609HFv0wys0DR5UQ2BvQO84nBlnkYCM3JBgH3frjigf_k-i11K9HBWncIRdGeer4NQX-lp68e1lQkdllD7Mb2yJMk6wno7-t9Jyjiv82dl9dYqE3g2c9CmM6vWhAvRvThm29Vpz0ZjSAQ23Bc8OvTH523xPrsX6m7eLj4qqfy5T1SVFRqD5hPOtvpKS50kkTK9YnLkBeyUDcD98U14HvbnLOOQIldkUqZU2H6P2A',
    rating: 4.7,
    studentsCount: 1580,
    duration: '5 Months',
    lessonsCount: 40,
    skills: ['Python', 'Pandas', 'NumPy', 'Scikit-Learn', 'TensorFlow', 'Data Viz']
  },
  {
    id: 'course-4',
    title: 'Java Enterprise Mastery',
    category: 'Enterprise',
    description: 'Deep dive into object-oriented programming with Spring Boot, Microservices, and cloud integration. Create highly scalable, fault-tolerant architectures.',
    price: 550,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAAtpizk4MUnzr0B9tzWFreBazrpxzKhTOZoBmRa5GX2L8qSye86zsz-0fXOYlzMKXjEgYxkLqVIervfUF4Bgb5r2tp3GpOj8UFQiggp8u05nDMNQdA0ZKrBVu17dpgOtkKMbQJa40fcKt3JtUJnJNclQAouHRSmYjbmGmiKpp-avuCyWu5UZS2uCHzlxeTOcMmB9h8mjB0wN_l9gt3LSck7I7tJqCvCXLtpMH6VVwrcg4iRN87YmlvY_vu5ELRSQ-8VWuH68_H_-w',
    rating: 4.9,
    studentsCount: 840,
    duration: '6 Months',
    lessonsCount: 50,
    skills: ['Java', 'Spring Boot', 'Microservices', 'Docker', 'Hibernate', 'AWS']
  }
];

export const mentorsData: Mentor[] = [
  {
    id: 'mentor-1',
    name: 'Mr. Arjun Kumar',
    role: 'Lead Full Stack Architect',
    bio: 'Arjun has 12+ years of experience engineering high-performance SaaS environments. He previously led web engineering at leading global tech corporations and loves mentoring students.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA-CpvDF3l8BE431ZXculNVGJXegjnhB8AdZDTGTLAX7Au4T8GoLygE1LAvaDKQ7Pw1jqjCWtMYzkdppXCYyMRmFoxHkfIWwezzrM__0TKsdGhwt3yxFbqUtDCncXN49DmyseoMDWgYjn1cjIXePDVSrX55Y692ADh79Mpz2A7pzpo7AlvkU8kQbS6yS1zIOfFjk7TZdJz76MfU8dhdDahQBut8cDZC_nP3SA6wjt-J2J8PGnGp2JkTvmvkM8nzrr9PouwLvx1yqO8',
    experience: '12+ Years',
    rating: 4.9
  },
  {
    id: 'mentor-2',
    name: 'Ms. Priya Nair',
    role: 'UI/UX Strategist & Researcher',
    bio: 'Priya is a design advocate with a focus on human-centered UI frameworks. She is dedicated to training students on master-level prototyping, user experience heuristics, and modern toolkits like Figma.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCg4XnT5rexUUq5c0Ywiti_a-9j-jAFp4jXj16wQ3iG6JwvPbdfIDSLJT_IuB2oCx_AdtlyDCdROILOy0JenQbHmtKfdZhBRsOi1HcOp_VsdX8QI_QMeEo7ef_mOLxXr9dLkCIFZmi4T-sy_FwSvJHjorctuGeHuQz3PEH8rH-jNNteJ-5iqWgnI4zdPcjH-29pcIIvywGc1X2AHiELZQL9J65rfMjoyUYgq6LTAe9sBkzgiMKQZ_qedVHN4qobfwImJiCHTV8DH7M',
    experience: '8+ Years',
    rating: 4.8
  },
  {
    id: 'mentor-3',
    name: 'Dr. Rahul Sharma',
    role: 'Head of AI & Data Science',
    bio: 'Rahul holds a PhD in Machine Learning. He spent 10 years building AI predictive engines for industrial systems, and now leads the Python and Data Science curricula at MahaLearn Academy.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB2tLXnjLUYtEvYO0d1AciTxUt14F674wccfZkKGI9Qgb2HJuDA7qknzpYUct5gaiDqPAMhLLXXoHqmPA7hqimYbHIpX9SudDbQBRSYcNrGI--lkx0De-YcwZ9-uMFmWl-WWZYidBLy8u0_8dW8Mb82WkQlMX_q95nueTCGtukWnyf_NyI-xso3GEb8GMCS5d8mlauez07ZfYt2w2yykpty7hxRTe807Duog9omMV4DtDrScHKKTRfzQdx1yHCW9GysuGkJUmtUwqE',
    experience: '15+ Years',
    rating: 5.0
  },
  {
    id: 'mentor-4',
    name: 'Ms. Anjali Rao',
    role: 'Cloud Architect & Specialist',
    bio: 'Anjali is an AWS and GCP Certified Cloud Solutions Architect. She teaches production deployment, serverless computing, Docker orchestration, and high-availability systems scaling.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB_eSTITgaBxjlVBHQlXQGQKb9I7gzT6REt-ReemIXJz2Vrai4pOA8rrmNpzEzfNOMEqKYXSAsSAAqwpocbxrxUPgL_peeC5q3aSL4HWDMPBHk7BWlun5-WjMSaKdBtNnZqGk3tFASaGCzAN2xC-0aDZfgIQB9n91dXtyDjPJXslnnsbqD-q6vb_gBuPdWeMNa9uZELF0i3QElLDfNb9XWJZepBASgRtxoV0S32fVyAqCWWN9RYqwECO-VaO6gC5AxujEoWKEeeCwI',
    experience: '9+ Years',
    rating: 4.9
  }
];

export const campusPhotos: CampusPhoto[] = [
  {
    id: 'photo-1',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB0MpAELA4Vy5hKN0QdSvW3-Dd8Btr0-KNVocHVNbkmecNAnZ-PahP5rQPINhyMcOcYRrwP6F005OTayDPvYdHP6Sea9mlORND3qaCNfcmGoA_GHRXwoE3sDf0Z2QyqfA7I8yLwP7B2z3B0VWc32zGRIISSTW0W24Oa8VxWDhb7dwB4z4OWmswpXyM4eVuFFt2LtsUOH2Cu9RbVER5xarEyUvG98_S7wVAZ7eYkua7eneBrMZsTzOwYWTm5srfT4FOCTYZPZxmcNSE',
    alt: 'High-tech lab coding session',
    caption: 'Interactive Hackathons inside our high-tech lab where collaborative sprints solve real-world problems.'
  },
  {
    id: 'photo-2',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDhdnG41sMyUWUzWXWaPkYuZa_1fI3ZJnbdxAQQrmuD9wLyM9i15fTJHGWCXWfwizV6ycGBtLOfoaHHsj7QDa4l1_QHkxzAdZkm-5tLMCvPAvn2egRlKt_E38LEqe23xT58unV-GquQoUZvVN4cxea4uP0h2MmGnhMCRqlvn869046K4-2KiOJ6HrEyMmczAWi9r19AXCHzYatqahliMvWLoOA-dBBML2GFP51I9h1Yv9gZ5KaEaKBC5XUxcWvPEx8k1k0Ob11FH2Y',
    alt: 'Graduation ceremony caps throwing',
    caption: 'Celebrating our graduates tossing caps high as they begin leading roles with global technology companies.'
  },
  {
    id: 'photo-3',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBmeqNZZTB-RZekvy_IGG6x4_N2Osnwhefon0Aep8ZCQFOFaXm3306cqVgMHjrNVhduJy6jw5asxMhnjFyJC9vbJSt2tx6qEygBrshWS0orAWcuGAPqxDzBxhKLw55OPvoN9P9lNQhxI05BRhgJpy7U1yI1iCSCOFno_y3xew42Il7cD68QfennuB7DPTVB7SKoqiQoS4zv0gJ9hlzcb1K6Q4M_swodjU7XD_Shm7td6qNHlKICDDU1Bo4KYMFaEFkOocfsWRE7QWk',
    alt: 'State-of-the-art computer workstations',
    caption: 'Highly optimized, dual-screen workstations designed to simulate high-level engineering workspaces.'
  },
  {
    id: 'photo-4',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDmA1Y2apAmQRC1F4A-82VnH0uIP_KFGlI_eBcPD1NG1xP-wp-sGEGK1ec-GMk2e5fMi2nWP-_w7V3OQkmtIk2GwzOdmi_6NMeAiWyXe2q_jQI2rKTBdWVyd0uDw-I51au0gPVicMSkz0RvqUABQkDqlJGRcp6z-FSDeH-0dSZhMFoPIfcbozenBeDjuBF6aFJ1-vNWD6HWY_1PHx3wIhLMRqHKOsnU97slrTOSQlZoJ-Iz-l6T7Jt_LcA9ZfwQr6MWD05ixoReN30',
    alt: 'Lounge collaboration area',
    caption: 'A vibrant campus lounge engineered for social engineering sessions and spontaneous code reviews.'
  }
];

export const faqData: FAQItem[] = [
  {
    question: 'Do you offer placement support or interview preparation?',
    answer: 'Absolutely. We host a dedicated Career Placement Cell that collaborates with 200+ global hiring partners. Students undergo comprehensive mock interviews, resume critiques, and live engineering challenge dry-runs to ensure high placement readiness.',
    category: 'Careers'
  },
  {
    question: 'Are the training classes conducted online or physically on campus?',
    answer: 'We offer an agile, hybrid system. You can attend our modern physical campus located at Chennai (T. Nagar) or opt for our live-instructor-led interactive virtual classroom format, complete with live pair-programming support.',
    category: 'Logistics'
  },
  {
    question: 'What is the duration of these professional courses?',
    answer: 'The duration varies from 3 months for short specialization bootcamps to 6 or 12 months for deep master programs. Check specific syllabus details on each program card for lessons and project milestones.',
    category: 'Academic'
  },
  {
    question: 'Do I get a certificate upon program completion?',
    answer: 'Yes! Upon completing the core curricula, passing final practical project reviews, and delivering your graduation demo, you receive a globally recognized, secure MahaLearn Certification badge.',
    category: 'Academic'
  },
  {
    question: 'Is there any prior coding or design experience required?',
    answer: 'No! Our foundational modules are crafted to build skills from absolute zero. If you are a beginner, our step-by-step guidance will ease you into advanced programming and core design aesthetics.',
    category: 'Admissions'
  }
];

export const testimonialsData: Testimonial[] = [
  {
    id: 't-1',
    name: 'Vivek Karthik',
    initials: 'VK',
    role: 'Full Stack Graduate',
    content: 'The hands-on projects were a absolute game changer. I transitioned from zero programming knowledge to an enterprise developer role in less than 6 months. Arjun\'s layout debugging sessions were phenomenal!',
    rating: 5,
    category: 'Development',
    date: '2 months ago'
  },
  {
    id: 't-2',
    name: 'Sneha Nair',
    initials: 'SN',
    role: 'UI/UX Student',
    content: 'The mentorship here is unmatched. Priya ma\'am provided deep layout feedback that completely shifted my design systems thinking. Figma prototyping feels like absolute second nature now.',
    rating: 5,
    category: 'Design',
    date: '1 month ago'
  },
  {
    id: 't-3',
    name: 'Ajith J.',
    initials: 'AJ',
    role: 'Data Science Analyst',
    content: 'Complex neural network parameters and predictive algorithms were broken down into incredibly digestible modules. I could implement ML models on real data with sheer ease.',
    rating: 5,
    category: 'Data Science',
    date: '3 weeks ago'
  }
];
