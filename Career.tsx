import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>

          {/* Undergraduate Research Assistant */}
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Undergraduate Research Assistant</h4>
                <h5>Vellore Institute of Technology</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Developed a REST API using FastAPI and PostgreSQL to collect and
              store data from learning management systems. Conducted deep
              research on AI and Machine Learning, published an AI/ML research
              paper on multimodal architectures.
            </p>
          </div>

          {/* MERN Stack Intern */}
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>MERN Stack Intern</h4>
                <h5>Bharatversity · BITS Hyderabad</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              Developed and deployed full-stack web applications using the MERN
              stack. Integrated AI-based chatbots and automation tools to
              enhance user experience by 60%. Built modular backend services
              and optimized database queries, improving API response latency.
            </p>
          </div>

          {/* Teaching Assistant */}
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Teaching Assistant</h4>
                <h5>SkoolOfCode</h5>
              </div>
              <h3>2024</h3>
            </div>
            <p>
              Guided students globally across the US, Nepal, and India through
              foundational Python programming from scratch, cultivating
              problem-solving skills and algorithmic thinking.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
