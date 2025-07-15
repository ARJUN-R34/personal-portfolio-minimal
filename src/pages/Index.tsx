
import React from 'react';
import ThemeToggle from '../components/ThemeToggle';

const Index = () => {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors">
      <ThemeToggle />
      
      <div className="max-w-4xl mx-auto px-8 py-16">
        <header className="mb-16">
          <h1 className="text-4xl font-bold mb-4">John Doe</h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">Full Stack Developer</p>
        </header>

        <section className="mb-16">
          <h2 className="text-2xl font-semibold mb-6">About</h2>
          <div className="space-y-4">
            <p>
              I am a passionate full stack developer with over 5 years of experience building web applications. 
              I enjoy solving complex problems and creating efficient, scalable solutions that make a real impact.
            </p>
            <p>
              My journey in software development began during my computer science studies, where I discovered 
              my love for both front-end user experiences and back-end system architecture. Since then, I've 
              worked with startups and established companies to deliver high-quality software solutions.
            </p>
            <p>
              When I'm not coding, you can find me exploring new technologies, contributing to open source 
              projects, or enjoying the outdoors. I believe in continuous learning and staying up-to-date 
              with the latest industry trends and best practices.
            </p>
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-2xl font-semibold mb-6">Experience</h2>
          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-medium mb-2">Senior Full Stack Developer</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-3">Tech Innovations Inc. | 2021 - Present</p>
              <p>
                Leading the development of a cloud-based SaaS platform serving over 10,000 users. 
                Responsible for architecture decisions, code reviews, and mentoring junior developers. 
                Implemented microservices architecture that improved system scalability by 300%.
              </p>
            </div>
            
            <div>
              <h3 className="text-xl font-medium mb-2">Full Stack Developer</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-3">Digital Solutions Co. | 2019 - 2021</p>
              <p>
                Developed and maintained multiple client-facing web applications using React, Node.js, 
                and PostgreSQL. Collaborated with design teams to implement responsive user interfaces 
                and worked closely with DevOps to establish CI/CD pipelines.
              </p>
            </div>
            
            <div>
              <h3 className="text-xl font-medium mb-2">Frontend Developer</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-3">StartupXYZ | 2018 - 2019</p>
              <p>
                Built responsive web applications from scratch using modern JavaScript frameworks. 
                Focused on performance optimization and user experience improvements. Worked in an 
                agile environment with cross-functional teams to deliver features on tight deadlines.
              </p>
            </div>
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-2xl font-semibold mb-6">Skills</h2>
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-medium mb-2">Programming Languages</h3>
              <p>JavaScript, TypeScript, Python, Java, Go, SQL</p>
            </div>
            
            <div>
              <h3 className="text-lg font-medium mb-2">Frontend Technologies</h3>
              <p>React, Vue.js, Angular, HTML5, CSS3, Tailwind CSS, Next.js, Webpack</p>
            </div>
            
            <div>
              <h3 className="text-lg font-medium mb-2">Backend Technologies</h3>
              <p>Node.js, Express, Django, Spring Boot, GraphQL, REST APIs, Microservices</p>
            </div>
            
            <div>
              <h3 className="text-lg font-medium mb-2">Databases & Tools</h3>
              <p>PostgreSQL, MongoDB, Redis, Docker, Kubernetes, AWS, Git, Jenkins</p>
            </div>
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-2xl font-semibold mb-6">Projects</h2>
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-medium mb-2">E-commerce Platform</h3>
              <p>
                Built a full-stack e-commerce solution with React frontend and Node.js backend. 
                Features include user authentication, payment processing, inventory management, 
                and admin dashboard. Handles thousands of transactions daily.
              </p>
            </div>
            
            <div>
              <h3 className="text-lg font-medium mb-2">Task Management App</h3>
              <p>
                Developed a collaborative task management application with real-time updates 
                using WebSockets. Implemented drag-and-drop functionality, team collaboration 
                features, and automated reporting systems.
              </p>
            </div>
            
            <div>
              <h3 className="text-lg font-medium mb-2">Data Analytics Dashboard</h3>
              <p>
                Created an interactive dashboard for business intelligence using React and D3.js. 
                Processes large datasets and provides real-time visualizations for key business 
                metrics and KPIs.
              </p>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-6">Contact</h2>
          <div className="space-y-2">
            <p>Email: john.doe@email.com</p>
            <p>LinkedIn: linkedin.com/in/johndoe</p>
            <p>GitHub: github.com/johndoe</p>
            <p>Location: San Francisco, CA</p>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Index;
