
import React, { useState } from "react";
import styled from "styled-components";

const Container = styled.section`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 80px 20px;
  position: relative;
`;

const Wrapper = styled.div`
  width: 100%;
  max-width: 1000px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
`;

const Subtitle = styled.span`
  color: #A78BFA;
  font-size: 17px;
  font-weight: 600;
  letter-spacing: 5px;
  text-transform: uppercase;
`;

const Title = styled.h2`
  font-size: 64px;
  font-weight: 800;
  text-align: center;
  color: ${({ theme }) => theme.text_primary};
  margin: 0;
  letter-spacing: -1.5px;
  line-height: 1.2;

  @media (max-width: 768px) {
    font-size: 38px;
  }
`;

const Description = styled.p`
  font-size: 17px;
  line-height: 1.9;
  text-align: center;
  max-width: 850px;
  color: ${({ theme }) => theme.text_secondary};
`;

const DiagramTitle = styled.h3`
  font-size: 28px;
  color: #854CE6;
  text-align: center;
  margin-top: 30px;
`;

const Diagram = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  max-width: 800px;
`;

const Step = styled.button`
  width: 100%;
  font-family: inherit;
  text-align: left;
  background: ${({ theme }) => theme.card};
  border: 1px solid
    ${({ $active }) => ($active ? "#A78BFA" : "#854CE650")};
  border-radius: 14px;
  padding: 22px;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: ${({ $active }) =>
    $active ? "0 0 25px #854CE630" : "none"};

  &:hover {
    transform: translateY(-4px);
    border-color: #854CE6;
    box-shadow: 0 8px 30px #854CE620;
  }

  &:focus-visible {
    outline: 2px solid #A78BFA;
    outline-offset: 4px;
  }
`;

const StepHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 20px;
`;

const Number = styled.div`
  min-width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 12px;
  background: #854CE620;
  color: #A78BFA;
  font-size: 19px;
  font-weight: 700;
`;

const StepContent = styled.div`
  flex: 1;
`;

const StepTitle = styled.h4`
  color: ${({ theme }) => theme.text_primary};
  font-size: 20px;
  margin: 0 0 5px;
`;

const StepSubtitle = styled.span`
  color: ${({ theme }) => theme.text_secondary};
  font-size: 14px;
`;

const Toggle = styled.span`
  color: #A78BFA;
  font-size: 25px;
`;

const Explanation = styled.p`
  color: ${({ theme }) => theme.text_secondary};
  font-size: 15px;
  line-height: 1.8;
  border-top: 1px solid #854CE630;
  padding-top: 16px;
  margin: 18px 0 0;

  animation: appear 0.4s ease;

  @keyframes appear {
    from {
      opacity: 0;
      transform: translateY(-5px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`;

const Connection = styled.div`
  width: 2px;
  height: 35px;
  background: linear-gradient(#854CE6, #A78BFA);
  position: relative;

  &::after {
    content: "";
    position: absolute;
    bottom: 0;
    left: -4px;
    width: 8px;
    height: 8px;
    border-right: 2px solid #A78BFA;
    border-bottom: 2px solid #A78BFA;
    transform: rotate(45deg);
  }
`;

const Quote = styled.div`
  max-width: 850px;
  margin-top: 35px;
  padding: 30px 20px;
  text-align: center;
  border-top: 1px solid #854CE650;
  font-size: 25px;
  font-weight: 600;
  line-height: 1.6;
  background: linear-gradient(90deg, #854CE6, #C4B5FD);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;

  @media (max-width: 768px) {
    font-size: 20px;
  }
`;

const steps = [
  {
    title: "Understand",
    subtitle: "Business needs & problem analysis",
    description:
      "Every meaningful solution begins with understanding the real problem. Asking the right questions prevents unnecessary complexity and gives technology a clear purpose."
  },
  {
    title: "Design",
    subtitle: "Software architecture & design patterns",
    description:
      "Architecture connects business requirements to technical decisions. A well-designed system anticipates change, reduces technical debt and makes future development easier."
  },
  {
    title: "Build",
    subtitle: "Full-Stack development & artificial intelligence",
    description:
      "Development transforms ideas into functional solutions. Frontend, backend, databases and AI must work together to create coherent, intelligent and maintainable applications."
  },
  {
    title: "Validate",
    subtitle: "Testing, security & performance",
    description:
      "Software is not valuable simply because it works. Testing, security and performance optimization help ensure that it remains reliable under real-world conditions."
  },
  {
    title: "Deliver",
    subtitle: "DevOps, automation & continuous integration",
    description:
      "DevOps connects development to production. Automation, continuous integration and monitoring help transform technical improvements into reliable deliveries."
  },
  {
    title: "Create Impact",
    subtitle: "Business value & human experience",
    description:
      "The ultimate purpose of technology is not technical complexity, but meaningful impact. A successful solution improves processes, supports users and creates sustainable value."
  }
];

const EngineeringMindset = () => {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <Container id="engineering">
      <Wrapper>

        <Subtitle>Beyond the code</Subtitle>

        <Title>Engineering Mindset</Title>

        <Description>
          Engineering is the art of understanding connections.
          A line of code is never an isolated decision. It influences
          architecture, performance, security, maintainability and,
          ultimately, the experience of someone who depends on it.
          I see software engineering as an interconnected ecosystem
          where every discipline contributes to a common purpose:
          transforming complexity into meaningful solutions.
        </Description>

        <DiagramTitle>The Domino Effect</DiagramTitle>

        <Description>
          In software engineering, no decision exists in isolation.
          Every technical choice influences what comes next.
        </Description>

        <Diagram>
          {steps.map((step, index) => (
            <React.Fragment key={index}>

              <Step
                type="button"
                $active={activeStep === index}
                aria-expanded={activeStep === index}
                onClick={() =>
                  setActiveStep(
                    activeStep === index ? null : index
                  )
                }
              >
                <StepHeader>

                  <Number>
                    {String(index + 1).padStart(2, "0")}
                  </Number>

                  <StepContent>
                    <StepTitle>{step.title}</StepTitle>
                    <StepSubtitle>
                      {step.subtitle}
                    </StepSubtitle>
                  </StepContent>

                  <Toggle>
                    {activeStep === index ? "−" : "+"}
                  </Toggle>

                </StepHeader>

                {activeStep === index && (
                  <Explanation>
                    {step.description}
                  </Explanation>
                )}

              </Step>

              {index < steps.length - 1 && <Connection />}

            </React.Fragment>
          ))}
        </Diagram>

        <Quote>
          “The true value of an engineer lies not only in solving
          problems, but in understanding the consequences of
          every solution.”
        </Quote>

      </Wrapper>
    </Container>
  );
};

export default EngineeringMindset;
