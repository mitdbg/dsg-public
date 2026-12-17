import * as React from "react"
import Layout from "../components/layout"
import Seo from "../components/seo"
import {
  GlobalStyle,
  PageWrapper,
  Header,
  HeaderContainer,
  BackLink,
  HeaderTitle,
  Container,
  HeroSection,
  EventTitle,
  EventInfo,
  InfoItem,
  InfoLabel,
  InfoValue,
  AgendaSection,
  SectionHeading,
  SessionBlock,
  SessionTitle,
  TalkItem,
  TalkTime,
  TalkContent,
  TalkTitle,
  TalkSpeaker,
  BreakItem,
} from "../components/everest-meeting-styles"

// Absolute because everest.csail.mit.edu does not serve /everest/
const EVEREST_URL = 'https://dsg.csail.mit.edu/everest/'

const EverestAnnualMeeting2025 = () => {
  return (
    <Layout everest>
      <GlobalStyle />
      <PageWrapper>
        <Header>
          <HeaderContainer>
            <BackLink href={EVEREST_URL}>
              <span>←</span>
              <span>Back to Everest</span>
            </BackLink>
            <HeaderTitle>Annual Meeting 2025</HeaderTitle>
          </HeaderContainer>
        </Header>

        <Container>
          <HeroSection>
            <EventTitle>Everest Lab Annual Meeting 2025</EventTitle>

            <EventInfo>
              <InfoItem>
                <InfoLabel>Date</InfoLabel>
                <InfoValue>Friday, November 14, 2025</InfoValue>
              </InfoItem>
              <InfoItem>
                <InfoLabel>Time</InfoLabel>
                <InfoValue>8:30 AM – 6:00 PM EST</InfoValue>
              </InfoItem>
              <InfoItem>
                <InfoLabel>Location</InfoLabel>
                <InfoValue>
                  MIT Building 45, 8th Floor<br />
                  51 Vassar Street, Cambridge, MA
                </InfoValue>
              </InfoItem>
              <InfoItem>
                <InfoLabel>Format</InfoLabel>
                <InfoValue>In-Person Event</InfoValue>
              </InfoItem>
            </EventInfo>
          </HeroSection>

          <AgendaSection>
            <SectionHeading>Agenda</SectionHeading>

            <TalkItem>
              <TalkTime>8:30-9:00 AM</TalkTime>
              <TalkContent>
                <TalkTitle>Coffee and Light Breakfast</TalkTitle>
              </TalkContent>
            </TalkItem>

            <TalkItem>
              <TalkTime>9:00-9:10 AM</TalkTime>
              <TalkContent>
                <TalkTitle>Intros and Welcome</TalkTitle>
                <TalkSpeaker>Mike Cafarella, Tim Kraska, Sam Madden</TalkSpeaker>
              </TalkContent>
            </TalkItem>

            <SessionBlock>
              <SessionTitle>Session 1 – AI Infrastructure 1</SessionTitle>

              <TalkItem>
                <TalkTime>9:10–9:25 AM</TalkTime>
                <TalkContent>
                  <TalkTitle>Continual Learning in practice [and in theory]</TalkTitle>
                  <TalkSpeaker>Murali Narayanaswamy, Amazon</TalkSpeaker>
                </TalkContent>
              </TalkItem>

              <TalkItem>
                <TalkTime>9:25–9:40 AM</TalkTime>
                <TalkContent>
                  <TalkTitle>State of Palimpzest Project & Demo</TalkTitle>
                  <TalkSpeaker>PZ Team, Matthew Russo, Gerardo Vitagliano, Mike Cafarella, Sam Madden, Tim Kraska</TalkSpeaker>
                </TalkContent>
              </TalkItem>

              <TalkItem>
                <TalkTime>9:40–9:55 AM</TalkTime>
                <TalkContent>
                  <TalkTitle>Log Augmented Generation</TalkTitle>
                  <TalkSpeaker>Peter Baile Chen</TalkSpeaker>
                </TalkContent>
              </TalkItem>

              <TalkItem>
                <TalkTime>9:55–10:10 AM</TalkTime>
                <TalkContent>
                  <TalkTitle>State of DSPy Project</TalkTitle>
                  <TalkSpeaker>Omar Khattab</TalkSpeaker>
                </TalkContent>
              </TalkItem>
            </SessionBlock>

            <SessionBlock>
              <SessionTitle>Session 2 – AI Programming and D4</SessionTitle>

              <TalkItem>
                <TalkTime>10:10–10:25 AM</TalkTime>
                <TalkContent>
                  <TalkTitle>Project Overview and Demo</TalkTitle>
                  <TalkSpeaker>D4 Team, Jason Mohoney, James Moore, Amadou Ngom, Ziniu Wu, and Alex Zhang, Tim Kraska and Sam Madden</TalkSpeaker>
                </TalkContent>
              </TalkItem>

              <TalkItem>
                <TalkTime>10:25–10:50 AM</TalkTime>
                <TalkContent>
                  <TalkTitle>Uplift/Downlift</TalkTitle>
                  <TalkSpeaker>James Moore</TalkSpeaker>
                </TalkContent>
              </TalkItem>

              <TalkItem>
                <TalkTime>10:50–11:05 AM</TalkTime>
                <TalkContent>
                  <TalkTitle>Self-correcting code generation</TalkTitle>
                  <TalkSpeaker>Amadou Ngom</TalkSpeaker>
                </TalkContent>
              </TalkItem>
            </SessionBlock>

            <BreakItem>
              <TalkTime>11:05–11:20 AM</TalkTime>
              <TalkContent>
                <TalkTitle>Break</TalkTitle>
              </TalkContent>
            </BreakItem>

            <SessionBlock>
              <SessionTitle>Session 3 – ML For Systems</SessionTitle>

              <TalkItem>
                <TalkTime>11:20–11:35 AM</TalkTime>
                <TalkContent>
                  <TalkTitle>Scaling to Meet the Needs of Agentic AI</TalkTitle>
                  <TalkSpeaker>Pradeep Dubey, Intel</TalkSpeaker>
                </TalkContent>
              </TalkItem>

              <TalkItem>
                <TalkTime>11:35–11:50 AM</TalkTime>
                <TalkContent>
                  <TalkTitle>Automated Data Infrastructure Management with Brad</TalkTitle>
                  <TalkSpeaker>Geoffrey Yu</TalkSpeaker>
                </TalkContent>
              </TalkItem>

              <TalkItem>
                <TalkTime>11:50–12:05 PM</TalkTime>
                <TalkContent>
                  <TalkTitle>Robust Query Optimization</TalkTitle>
                  <TalkSpeaker>Ziniu Wu</TalkSpeaker>
                </TalkContent>
              </TalkItem>
            </SessionBlock>

            <BreakItem>
              <TalkTime>12:05-1:05 PM</TalkTime>
              <TalkContent>
                <TalkTitle>Lunch</TalkTitle>
              </TalkContent>
            </BreakItem>

            <SessionBlock>
              <SessionTitle>Session 4 – AI Infrastructure 2</SessionTitle>

              <TalkItem>
                <TalkTime>1:05-1:20 PM</TalkTime>
                <TalkContent>
                  <TalkTitle>Agentic Debugging</TalkTitle>
                  <TalkSpeaker>Sam Madden</TalkSpeaker>
                </TalkContent>
              </TalkItem>

              <TalkItem>
                <TalkTime>1:20-1:35 PM</TalkTime>
                <TalkContent>
                  <TalkTitle>Next Generation Vector Databases</TalkTitle>
                  <TalkSpeaker>Sylvia Zhang</TalkSpeaker>
                </TalkContent>
              </TalkItem>
            </SessionBlock>

            <SessionBlock>
              <SessionTitle>Session 5 - AI for Data Science</SessionTitle>

              <TalkItem>
                <TalkTime>1:35 - 1:50 PM</TalkTime>
                <TalkContent>
                  <TalkTitle>Disrupting Finance with AI</TalkTitle>
                  <TalkSpeaker>HP Bunaes, TWG</TalkSpeaker>
                </TalkContent>
              </TalkItem>

              <TalkItem>
                <TalkTime>1:50-2:05 PM</TalkTime>
                <TalkContent>
                  <TalkTitle>KramaBench</TalkTitle>
                  <TalkSpeaker>Gerardo Vitagliano</TalkSpeaker>
                </TalkContent>
              </TalkItem>

              <TalkItem>
                <TalkTime>2:05-2:20 PM</TalkTime>
                <TalkContent>
                  <TalkTitle>Optimizable AI Systems</TalkTitle>
                  <TalkSpeaker>Peter Baile Chen</TalkSpeaker>
                </TalkContent>
              </TalkItem>

              <TalkItem>
                <TalkTime>2:20-2:35 PM</TalkTime>
                <TalkContent>
                  <TalkTitle>Carnot: Deep Research w/Cost-Based Optimization</TalkTitle>
                  <TalkSpeaker>Matthew Russo</TalkSpeaker>
                </TalkContent>
              </TalkItem>

              <TalkItem>
                <TalkTime>2:35-2:50 PM</TalkTime>
                <TalkContent>
                  <TalkTitle>Causal Compression</TalkTitle>
                  <TalkSpeaker>Anna Zeng</TalkSpeaker>
                </TalkContent>
              </TalkItem>
            </SessionBlock>

            <BreakItem>
              <TalkTime>2:50-3:00 PM</TalkTime>
              <TalkContent>
                <TalkTitle>Break</TalkTitle>
              </TalkContent>
            </BreakItem>

            <SessionBlock>
              <SessionTitle>Session 6 - Multimodal AI</SessionTitle>

              <TalkItem>
                <TalkTime>3:00-3:15 PM</TalkTime>
                <TalkContent>
                  <TalkSpeaker>Anthony Karthik, Accenture</TalkSpeaker>
                </TalkContent>
              </TalkItem>

              <TalkItem>
                <TalkTime>3:15-3:30 PM</TalkTime>
                <TalkContent>
                  <TalkTitle>Learned Video Search</TalkTitle>
                  <TalkSpeaker>Darryl Ho</TalkSpeaker>
                </TalkContent>
              </TalkItem>

              <TalkItem>
                <TalkTime>3:30-3:45 PM</TalkTime>
                <TalkContent>
                  <TalkTitle>Materials Science Discovery</TalkTitle>
                  <TalkSpeaker>Eugenie Lai</TalkSpeaker>
                </TalkContent>
              </TalkItem>

              <TalkItem>
                <TalkTime>3:45-4:00 PM</TalkTime>
                <TalkContent>
                  <TalkTitle>AI for Manufacturing and Design</TalkTitle>
                  <TalkSpeaker>Mike Cafarella</TalkSpeaker>
                </TalkContent>
              </TalkItem>
            </SessionBlock>

            <TalkItem>
              <TalkTime>4:00-4:45 PM</TalkTime>
              <TalkContent>
                <TalkTitle>Brainstorming and next steps</TalkTitle>
              </TalkContent>
            </TalkItem>

            <TalkItem>
              <TalkTime>4:45-6:00 PM</TalkTime>
              <TalkContent>
                <TalkTitle>Reception and Poster Session</TalkTitle>
              </TalkContent>
            </TalkItem>

            <SessionBlock style={{ marginTop: '3rem' }}>
              <SessionTitle>Posters</SessionTitle>

              <TalkItem>
                <TalkTime></TalkTime>
                <TalkContent>
                  <TalkTitle>Deep Research is the New Analytics System: Towards Building the Runtime for AI Driven Analytics</TalkTitle>
                  <TalkSpeaker>Matthew Russo</TalkSpeaker>
                </TalkContent>
              </TalkItem>

              <TalkItem>
                <TalkTime></TalkTime>
                <TalkContent>
                  <TalkTitle>KramaBench: A Benchmark for AI Systems on Data-to-Insight Pipelines over Data Lakes</TalkTitle>
                  <TalkSpeaker>Gerardo Vitagliano</TalkSpeaker>
                </TalkContent>
              </TalkItem>

              <TalkItem>
                <TalkTime></TalkTime>
                <TalkContent>
                  <TalkTitle>Don't Repeat Yourself: A Lesson-Driven Agentic System for Error-Free Data Science</TalkTitle>
                  <TalkSpeaker>Sushrut Borkar</TalkSpeaker>
                </TalkContent>
              </TalkItem>

              <TalkItem>
                <TalkTime></TalkTime>
                <TalkContent>
                  <TalkTitle>D4X: Design-Doc Driven, Self-Designing Agentic Systems For Long-Horizon, Complex Tasks</TalkTitle>
                  <TalkSpeaker>Amadou Latyr Ngom</TalkSpeaker>
                </TalkContent>
              </TalkItem>

              <TalkItem>
                <TalkTime></TalkTime>
                <TalkContent>
                  <TalkTitle>From Logs to Causal Inference: Diagnosing Large Systems</TalkTitle>
                  <TalkSpeaker>Markos Markakis</TalkSpeaker>
                </TalkContent>
              </TalkItem>

              <TalkItem>
                <TalkTime></TalkTime>
                <TalkContent>
                  <TalkTitle>DejaVid: Encoder-Agnostic Learned Temporal Matching for Video Classification</TalkTitle>
                  <TalkSpeaker>Darryl Ho</TalkSpeaker>
                </TalkContent>
              </TalkItem>

              <TalkItem>
                <TalkTime></TalkTime>
                <TalkContent>
                  <TalkTitle>Blueprinting the Cloud: Unifying and Automatically Optimizing Cloud Data Infrastructures with BRAD</TalkTitle>
                  <TalkSpeaker>Geoffrey Yu</TalkSpeaker>
                </TalkContent>
              </TalkItem>

              <TalkItem>
                <TalkTime></TalkTime>
                <TalkContent>
                  <TalkTitle>Auto-Prep: Holistic Prediction of Data Preparation Steps for Business Intelligence</TalkTitle>
                  <TalkSpeaker>Eugenie Lai</TalkSpeaker>
                </TalkContent>
              </TalkItem>

              <TalkItem>
                <TalkTime></TalkTime>
                <TalkContent>
                  <TalkTitle>BackTranslation: Learning to Generate Code Repositories</TalkTitle>
                  <TalkSpeaker>James Moore</TalkSpeaker>
                </TalkContent>
              </TalkItem>

              <TalkItem>
                <TalkTime></TalkTime>
                <TalkContent>
                  <TalkTitle>Prism: Synchronized Views for Collaborative Software Development</TalkTitle>
                  <TalkSpeaker>Jason Mohoney</TalkSpeaker>
                </TalkContent>
              </TalkItem>

              <TalkItem>
                <TalkTime></TalkTime>
                <TalkContent>
                  <TalkTitle>Archi: Knowledge Discovery and Retrieval at CERN</TalkTitle>
                  <TalkSpeaker>Luca Lavezzo, Pietro Lugato</TalkSpeaker>
                </TalkContent>
              </TalkItem>

              <TalkItem>
                <TalkTime></TalkTime>
                <TalkContent>
                  <TalkTitle>SmartVSS: Towards A Unified System for Reasoning-intensive Retrieval Tasks</TalkTitle>
                  <TalkSpeaker>Sylvia Zhang</TalkSpeaker>
                </TalkContent>
              </TalkItem>

              <TalkItem>
                <TalkTime></TalkTime>
                <TalkContent>
                  <TalkTitle>Beyond Vector Search: Self-Designing Semantic Indexing for Natural Language Queries</TalkTitle>
                  <TalkSpeaker>Zhuohan Gu, Tianyu Li</TalkSpeaker>
                </TalkContent>
              </TalkItem>

              <TalkItem>
                <TalkTime></TalkTime>
                <TalkContent>
                  <TalkTitle>High Performance Buffer Management for Vector Search</TalkTitle>
                  <TalkSpeaker>Xinjing Zhou</TalkSpeaker>
                </TalkContent>
              </TalkItem>

              <TalkItem>
                <TalkTime></TalkTime>
                <TalkContent>
                  <TalkTitle>Causal DAG Summarization</TalkTitle>
                  <TalkSpeaker>Anna Zeng</TalkSpeaker>
                </TalkContent>
              </TalkItem>
            </SessionBlock>
          </AgendaSection>
        </Container>
      </PageWrapper>
    </Layout>
  )
}

export const Head = () => (
  <Seo
    title="Everest Lab Annual Meeting 2025 | MIT CSAIL"
    description="Agenda and posters from the Everest Lab Annual Meeting on November 14, 2025, at MIT."
    ogTitle="Everest Lab Annual Meeting 2025"
    ogImage="https://dsg.csail.mit.edu/images/everest-social.png"
  >
    <link rel="canonical" href="https://dsg.csail.mit.edu/everest-annual-meeting-2025/" />
  </Seo>
)

export default EverestAnnualMeeting2025