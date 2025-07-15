
import React from 'react';
import ThemeToggle from '../components/ThemeToggle';

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground transition-colors font-mono">
      <ThemeToggle />
      
      <div className="max-w-4xl mx-auto px-8 py-16">
        <div className="backdrop-blur-sm bg-background/60 border border-border/20 rounded-lg p-8 shadow-lg">
          <header className="mb-16">
            <h1 className="text-4xl font-bold mb-4">john doe</h1>
            <p className="text-xl text-muted-foreground">full stack developer</p>
          </header>

          <section className="mb-16">
            <h2 className="text-2xl font-semibold mb-6">about</h2>
            <div className="space-y-4">
              <p>
                i am a passionate full stack developer with over 5 years of experience building web applications. 
                i enjoy solving complex problems and creating efficient, scalable solutions that make a real impact.
              </p>
              <p>
                my journey in software development began during my computer science studies, where i discovered 
                my love for both front-end user experiences and back-end system architecture. since then, i've 
                worked with startups and established companies to deliver high-quality software solutions.
              </p>
              <p>
                when i'm not coding, you can find me exploring new technologies, contributing to open source 
                projects, or enjoying the outdoors. i believe in continuous learning and staying up-to-date 
                with the latest industry trends and best practices.
              </p>
            </div>
          </section>

          <section className="mb-16">
            <h2 className="text-2xl font-semibold mb-6">experience</h2>
            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-medium mb-2">senior full stack developer</h3>
                <p className="text-muted-foreground mb-3">tech innovations inc. | 2021 - present</p>
                <p>
                  leading the development of a cloud-based saas platform serving over 10,000 users. 
                  responsible for architecture decisions, code reviews, and mentoring junior developers. 
                  implemented microservices architecture that improved system scalability by 300%.
                </p>
              </div>
              
              <div>
                <h3 className="text-xl font-medium mb-2">full stack developer</h3>
                <p className="text-muted-foreground mb-3">digital solutions co. | 2019 - 2021</p>
                <p>
                  developed and maintained multiple client-facing web applications using react, node.js, 
                  and postgresql. collaborated with design teams to implement responsive user interfaces 
                  and worked closely with devops to establish ci/cd pipelines.
                </p>
              </div>
              
              <div>
                <h3 className="text-xl font-medium mb-2">frontend developer</h3>
                <p className="text-muted-foreground mb-3">startupxyz | 2018 - 2019</p>
                <p>
                  built responsive web applications from scratch using modern javascript frameworks. 
                  focused on performance optimization and user experience improvements. worked in an 
                  agile environment with cross-functional teams to deliver features on tight deadlines.
                </p>
              </div>
            </div>
          </section>

          <section className="mb-16">
            <h2 className="text-2xl font-semibold mb-6">skills</h2>
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-medium mb-2">programming languages</h3>
                <p>javascript, typescript, python, java, go, sql</p>
              </div>
              
              <div>
                <h3 className="text-lg font-medium mb-2">frontend technologies</h3>
                <p>react, vue.js, angular, html5, css3, tailwind css, next.js, webpack</p>
              </div>
              
              <div>
                <h3 className="text-lg font-medium mb-2">backend technologies</h3>
                <p>node.js, express, django, spring boot, graphql, rest apis, microservices</p>
              </div>
              
              <div>
                <h3 className="text-lg font-medium mb-2">databases & tools</h3>
                <p>postgresql, mongodb, redis, docker, kubernetes, aws, git, jenkins</p>
              </div>
            </div>
          </section>

          <section className="mb-16">
            <h2 className="text-2xl font-semibold mb-6">projects</h2>
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-medium mb-2">e-commerce platform</h3>
                <p>
                  built a full-stack e-commerce solution with react frontend and node.js backend. 
                  features include user authentication, payment processing, inventory management, 
                  and admin dashboard. handles thousands of transactions daily.
                </p>
              </div>
              
              <div>
                <h3 className="text-lg font-medium mb-2">task management app</h3>
                <p>
                  developed a collaborative task management application with real-time updates 
                  using websockets. implemented drag-and-drop functionality, team collaboration 
                  features, and automated reporting systems.
                </p>
              </div>
              
              <div>
                <h3 className="text-lg font-medium mb-2">data analytics dashboard</h3>
                <p>
                  created an interactive dashboard for business intelligence using react and d3.js. 
                  processes large datasets and provides real-time visualizations for key business 
                  metrics and kpis.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-6">contact</h2>
            <div className="space-y-2">
              <p>email: john.doe@email.com</p>
              <p>linkedin: linkedin.com/in/johndoe</p>
              <p>github: github.com/johndoe</p>
              <p>location: san francisco, ca</p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Index;
