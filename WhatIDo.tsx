import { useEffect, useRef } from "react";
import "./styles/WhatIDo.css";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const WhatIDo = () => {
  const containerRef = useRef<(HTMLDivElement | null)[]>([]);
  const setRef = (el: HTMLDivElement | null, index: number) => {
    containerRef.current[index] = el;
  };

  useEffect(() => {
    if (ScrollTrigger.isTouch) {
      containerRef.current.forEach((container) => {
        if (container) {
          container.classList.remove("what-noTouch");
          container.addEventListener("click", () => handleClick(container));
        }
      });
    }
    return () => {
      containerRef.current.forEach((container) => {
        if (container) {
          container.removeEventListener("click", () => handleClick(container));
        }
      });
    };
  }, []);

  return (
    <div className="whatIDO">
      <div className="what-box">
        <h2 className="title">
          W<span className="hat-h2">HAT</span>
          <div>
            I<span className="do-h2"> DO</span>
          </div>
        </h2>
      </div>
      <div className="what-box">
        <div className="what-box-in">
          <div className="what-border2">
            <svg width="100%">
              <line
                x1="0" y1="0" x2="0" y2="100%"
                stroke="var(--accentColor)" strokeWidth="2" strokeDasharray="7,7"
              />
              <line
                x1="100%" y1="0" x2="100%" y2="100%"
                stroke="var(--accentColor)" strokeWidth="2" strokeDasharray="7,7"
              />
            </svg>
          </div>

          {/* BOX 1: AI/ML Research */}
          <div className="what-content what-noTouch" ref={(el) => setRef(el, 0)}>
            <div className="what-border1">
              <svg height="100%">
                <line
                  x1="0" y1="0" x2="100%" y2="0"
                  stroke="var(--accentColor)" strokeWidth="2" strokeDasharray="6,6"
                />
                <line
                  x1="0" y1="100%" x2="100%" y2="100%"
                  stroke="var(--accentColor)" strokeWidth="2" strokeDasharray="6,6"
                />
              </svg>
            </div>
            <div className="what-corner"></div>
            <div className="what-content-in">
              <h3>AI / ML RESEARCH</h3>
              <h4>Graph Neural Networks · Diffusion Models · Multimodal Learning</h4>
              <p>
                Building Curexa Labs — an AI Drug Discovery platform leveraging
                PyTorch Geometric and diffusion-based generative models to
                increase novel compound discovery by 35%. Published research on
                multimodal deepfake detection at Google Code Vipassana.
              </p>
              <h5>Skillset & Tools</h5>
              <div className="what-content-flex">
                <div className="what-tags">PyTorch & GNNs</div>
                <div className="what-tags">Diffusion Models</div>
                <div className="what-tags">Vertex AI</div>
                <div className="what-tags">TensorRT / ONNX</div>
                <div className="what-tags">FastAPI</div>
                <div className="what-tags">Research Publication</div>
              </div>
              <div className="what-arrow"></div>
            </div>
          </div>

          {/* BOX 2: Full-Stack Engineering */}
          <div className="what-content what-noTouch" ref={(el) => setRef(el, 1)}>
            <div className="what-border1">
              <svg height="100%">
                <line
                  x1="0" y1="100%" x2="100%" y2="100%"
                  stroke="var(--accentColor)" strokeWidth="2" strokeDasharray="6,6"
                />
              </svg>
            </div>
            <div className="what-corner"></div>
            <div className="what-content-in">
              <h3>FULL-STACK ENGINEERING</h3>
              <h4>MERN Stack · AI-Powered Web Apps</h4>
              <p>
                Deployed full-stack MERN applications with integrated AI chatbots,
                improving user experience by 60%. Built automated financial pipelines
                using n8n and multimodal transformers (Optima-X), enabling 3× faster
                quantitative decision generation.
              </p>
              <h5>Focus Areas</h5>
              <div className="what-content-flex">
                <div className="what-tags">React & Node.js</div>
                <div className="what-tags">MongoDB & PostgreSQL</div>
                <div className="what-tags">n8n Automation</div>
                <div className="what-tags">Docker & GCP</div>
                <div className="what-tags">REST APIs</div>
                <div className="what-tags">LLM Orchestration</div>
              </div>
              <div className="what-arrow"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhatIDo;

function handleClick(container: HTMLDivElement) {
  container.classList.toggle("what-content-active");
  container.classList.remove("what-sibling");
  if (container.parentElement) {
    Array.from(container.parentElement.children).forEach((sibling) => {
      if (sibling !== container) {
        sibling.classList.remove("what-content-active");
        sibling.classList.toggle("what-sibling");
      }
    });
  }
}
