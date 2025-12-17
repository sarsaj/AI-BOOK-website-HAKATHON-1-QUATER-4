import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Head from '@docusaurus/Head';
import useBaseUrl from '@docusaurus/useBaseUrl';

const ModuleCard = ({ title, description, image, to, delay }) => (
  <Link
    to={to}
    className="module-card"
    style={{ animation: `fadeIn 1s ease-out ${delay}s backwards` }}
  >
    <div className="card-image-wrapper">
      <img src={useBaseUrl(image)} alt={title} className="card-image" />
    </div>
    <div className="card-content">
      <h3 className="card-title">{title}</h3>
      <p className="card-desc">{description}</p>
    </div>
  </Link>
);

import Chatbot from '../components/Chatbot';

export default function Home(): JSX.Element {
  const { siteConfig } = useDocusaurusContext();
  return (
    <Layout
      title={`Welcome to ${siteConfig.title}`}
      description="Integrating AI with Humanoid Robotics">
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </Head>

      <main>
        {/* Hero Section */}
        <section className="custom-hero">
          <div className="hero-content">
            <h1 className="hero-title">AI Humanoid Robotics</h1>
            <p className="hero-subtitle">
              Master the future of embodied intelligence. From ROS 2 foundations to VLA models.
            </p>
            <Link to="/docs/module-1-ros2" className="cta-button">
              Start Reading
            </Link>
          </div>
        </section>

        {/* Modules Section */}
        <section className="modules-section">
          <div className="container">
            <h2 className="section-title">Explore the Book</h2>
            <div className="modules-grid">
              <ModuleCard
                title="Module 1: ROS 2"
                description="The Foundation. Learn the robot operating system that powers the world's most advanced machines."
                image="/img/module-ros2.png"
                to="/docs/module-1-ros2"
                delay={0.2}
              />
              <ModuleCard
                title="Module 2: Digital Twin"
                description="Simulation First. Master Isaac Sim and create high-fidelity environments for safe robot training."
                image="/img/module-digital-twin.png"
                to="/docs/module-2-digital-twin"
                delay={0.4}
              />
              <ModuleCard
                title="Module 3: AI Brain"
                description="The Cognitive Core. Integrate LLMs and VLM to give your robot reasoning capabilities."
                image="/img/module-brain.png"
                to="/docs/module-3-isaac-brain"
                delay={0.6}
              />
              <ModuleCard
                title="Module 4: VLA"
                description="Vision-Language-Action. The cutting edge of embodied AI, connecting perception to specific actions."
                image="/img/module-vla.png"
                to="/docs/module-4-vla"
                delay={0.8}
              />
            </div>
          </div>
        </section>
      </main>
      <Chatbot />
    </Layout>
  );
}
