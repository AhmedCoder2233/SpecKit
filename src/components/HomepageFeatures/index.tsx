import React from 'react';
import { BookOpen, Cpu, Github, Sparkles, Zap, Brain, Bot, Rocket } from 'lucide-react';
import styles from './styles.module.css';

const HomepageFeatures = () => {
  const features = [
    {
      title: 'Master Physical AI',
      icon: Brain,
      description: 'Dive deep into embodied intelligence and learn how AI systems interact with the physical world through sensors, actuators, and real-time decision making.',
      gradientClass: 'gradientCyan'
    },
    {
      title: 'Build Humanoid Robots',
      icon: Bot,
      description: 'Design, simulate, and deploy humanoid robots using ROS 2, Gazebo, and NVIDIA Isaac. Learn bipedal locomotion, manipulation, and human-robot interaction.',
      gradientClass: 'gradientPurple'
    },
    {
      title: 'Hands-On Projects',
      icon: Rocket,
      description: 'Build real-world projects from voice-controlled robots to autonomous navigation systems. Deploy your AI models on edge devices and physical robots.',
      gradientClass: 'gradientOrange'
    },
  ];

  const techStack = [
    { name: 'ROS 2', colorClass: 'techBlue' },
    { name: 'NVIDIA Isaac', colorClass: 'techGreen' },
    { name: 'Gazebo', colorClass: 'techPurple' },
    { name: 'Unity', colorClass: 'techOrange' },
    { name: 'Python', colorClass: 'techYellow' },
    { name: 'GPT Models', colorClass: 'techPink' },
  ];

  return (
    <div className={styles.container}>
      {/* Animated Background Elements */}
      <div className={styles.bgOverlay}>
        <div className={styles.bgBlob1}></div>
        <div className={styles.bgBlob2}></div>
        <div className={styles.bgBlob3}></div>
      </div>

      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <div className={styles.badge}>
            <Sparkles className={styles.badgeIcon} />
            <span className={styles.badgeText}>The Future of AI is Physical</span>
          </div>
          
          <h1 className={styles.mainTitle}>
            Physical AI & Humanoid Robotics
          </h1>
          
          <p className={styles.subtitle}>
            Bridge the gap between digital intelligence and the physical world. Learn to build robots that see, think, and act.
          </p>

          <div className={styles.buttonGroup}>
            <button className={styles.primaryButton}>
              <BookOpen className={styles.buttonIcon} />
              Start Learning
              <Zap className={styles.zapIcon} />
            </button>
            <button className={styles.secondaryButton}>
              <Github className={styles.buttonIcon} />
              View on GitHub
            </button>
          </div>

          {/* Tech Stack Pills */}
          <div className={styles.techStack}>
            {techStack.map((tech, idx) => (
              <span 
                key={idx}
                className={`${styles.techPill} ${styles[tech.colorClass]}`}
              >
                {tech.name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className={styles.featuresSection}>
        <div className={styles.sectionContent}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>
              What You'll Master
            </h2>
            <p className={styles.sectionSubtitle}>
              From simulation to reality, learn the complete stack of physical AI development
            </p>
          </div>

          <div className={styles.featuresGrid}>
            {features.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <div 
                  key={idx}
                  className={styles.featureCard}
                >
                  <div className={styles.featureGlow}></div>
                  
                  <div className={`${styles.featureIcon} ${styles[feature.gradientClass]}`}>
                    <Icon className={styles.iconSvg} />
                  </div>
                  
                  <h3 className={styles.featureTitle}>
                    {feature.title}
                  </h3>
                  
                  <p className={styles.featureDesc}>
                    {feature.description}
                  </p>

                  <div className={`${styles.cornerAccent} ${styles[feature.gradientClass]}`}></div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Learning Path Section */}
      <section className={styles.learningSection}>
        <div className={styles.sectionContent}>
          <div className={styles.learningCard}>
            <div className={styles.learningGrid}>
              <div className={styles.learningContent}>
                <h2 className={styles.learningTitle}>
                  Your Learning Journey
                </h2>
                <div className={styles.learningList}>
                  {[
                    'ROS 2 Architecture & Robot Control',
                    'Physics Simulation with Gazebo & Unity',
                    'NVIDIA Isaac AI Platform',
                    'Vision-Language-Action Models',
                    'Autonomous Humanoid Capstone'
                  ].map((item, idx) => (
                    <div key={idx} className={styles.learningItem}>
                      <div className={styles.learningNumber}>
                        {idx + 1}
                      </div>
                      <span className={styles.learningText}>
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className={styles.learningVisual}>
                <div className={styles.visualBox}>
                  <Cpu className={styles.cpuIcon} />
                </div>
                <div className={styles.visualBlob1}></div>
                <div className={styles.visualBlob2}></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={styles.ctaSection}>
        <div className={styles.ctaContent}>
          <h2 className={styles.ctaTitle}>
            Ready to Build the Future?
          </h2>
          <p className={styles.ctaSubtitle}>
            Join the next generation of AI engineers working at the intersection of intelligence and embodiment
          </p>
          <button className={styles.ctaButton}>
            <Rocket className={styles.rocketIcon} />
            Start Your Journey
            <Sparkles className={styles.sparkleIcon} />
          </button>
        </div>
      </section>
    </div>
  );
};

export default HomepageFeatures;