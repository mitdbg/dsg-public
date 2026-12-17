import * as React from "react"
import Layout from "../components/layout"
import Seo from "../components/seo"
import {
  GlobalStyle, PageWrapper, Header, HeaderContainer, BackLink, HeaderTitle,
  Container, HeroSection, EventTitle, EventInfo, InfoItem, InfoLabel, InfoValue,
  AgendaSection, SectionHeading, SessionBlock, SessionTitle, TalkItem,
  TalkTime, TalkContent, TalkTitle, TalkSpeaker, BreakItem,
} from "../components/everest-meeting-styles"

const title = "Everest Lab Annual Meeting 2026"
const recordings = "https://everest.csail.mit.edu/2026retreat/"

const agenda = [
  {
    title: "Opening Keynote",
    talks: [
      { time: "11:00–11:30 AM", title: "AI at the Last Mile", speaker: "Omar Khattab" },
    ],
  },
  {
    title: "Session 1 – Semantic Query Processing and Retrieval",
    talks: [
      { time: "11:30–11:45 AM", title: "WaggleHaus: a Data Management System and Query Engine for Unstructured Analytics", speaker: "Matthew Russo" },
      { time: "11:45 AM–12:00 PM", title: "An Eval to Rule them All", speaker: "Gerardo Vitagliano" },
      { time: "12:00–12:15 PM", title: "PEEK: Context Map as an Orientation Cache for Long-Context LLM Agents (NeurIPS 2026)", speaker: "Zhuohan (Joshua) Gu" },
      { time: "12:15–12:30 PM", title: "Recursive Language Models and Compositional Generalization (NeurIPS 2026)", speaker: "Alex Zhang" },
      { time: "12:30–1:00 PM", title: "Lunch", isBreak: true },
    ],
  },
  {
    title: "Session 2 – Verified System Synthesis",
    talks: [
      { time: "1:00–1:15 PM", title: "Tailwind: A Practical Framework for Query Accelerators", speaker: "Geoffrey X. Yu" },
      { time: "1:15–1:30 PM", title: "Verified from-Scratch Database Synthesis", speaker: "Paul Kotys" },
      { time: "1:30–1:45 PM", title: "Break", isBreak: true },
      { time: "1:45–2:00 PM", title: "JetStream: Generating Verified Query Accelerators for Existing Database Systems", speaker: "Akhilesh Balasingam" },
      { time: "2:00–2:15 PM", title: "Activation Context: Harness/Model Co-Design at the Architectural Level", speaker: "Amadou Ngom" },
      { time: "2:15–2:30 PM", title: "Break", isBreak: true },
    ],
  },
  {
    title: "Session 3 – LLM Applications and Planning",
    talks: [
      { time: "2:30–2:45 PM", title: "Resilient Semantic Summarization with LLMs", speaker: "Darryl Ho" },
      { time: "2:45–3:00 PM", title: "Conflict Detection and Resolution in Enterprise Data", speaker: "Jason Mohoney" },
      { time: "3:00–3:15 PM", title: "Optimized LLM Planning", speaker: "Peter Baile Chen" },
      { time: "3:15–3:30 PM", title: "Break", isBreak: true },
    ],
  },
  {
    title: "Session 4 – LLM Systems and Efficiency",
    talks: [
      { time: "3:30–3:45 PM", title: "Weight-Space Programming", speaker: "Rikiya Takehi" },
      { time: "3:45–4:00 PM", title: "Semantic Indexes supporting Speculative Query-Document Interaction", speaker: "Sylvia Zhang" },
      { time: "4:00–4:15 PM", title: "Efficient Database Branching and Versioning for LLM Agents", speaker: "Xinjing Zhou" },
      { time: "4:15–4:30 PM", title: "Wrap-up" },
    ],
  },
]

export default function EverestAnnualMeeting2026() {
  return (
    <Layout everest>
      <GlobalStyle />
      <PageWrapper>
        <Header>
          <HeaderContainer>
            <BackLink href="https://dsg.csail.mit.edu/everest/">
              <span aria-hidden="true">←</span>
              <span>Back to Everest</span>
            </BackLink>
            <HeaderTitle>Annual Meeting 2026</HeaderTitle>
          </HeaderContainer>
        </Header>

        <Container>
          <HeroSection>
            <EventTitle>{title}</EventTitle>
            <EventInfo>
              <InfoItem>
                <InfoLabel>Date</InfoLabel>
                <InfoValue as="time" dateTime="2026-12-14">Monday, December 14, 2026</InfoValue>
              </InfoItem>
              <InfoItem>
                <InfoLabel>Time</InfoLabel>
                <InfoValue>11:00 AM – 4:30 PM ET</InfoValue>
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
                <InfoValue>Virtual Event</InfoValue>
              </InfoItem>
              <InfoItem>
                <InfoLabel>Recordings</InfoLabel>
                <InfoValue><a href={recordings}>Watch videos (password required)</a></InfoValue>
              </InfoItem>
            </EventInfo>
          </HeroSection>

          <AgendaSection>
            <SectionHeading>Agenda</SectionHeading>
            {agenda.map(session => (
              <SessionBlock key={session.title}>
                <SessionTitle>{session.title}</SessionTitle>
                {session.talks.map(talk => {
                  const Item = talk.isBreak ? BreakItem : TalkItem
                  return (
                    <Item key={talk.time}>
                      <TalkTime>{talk.time}</TalkTime>
                      <TalkContent>
                        <TalkTitle>{talk.title}</TalkTitle>
                        {talk.speaker && <TalkSpeaker>{talk.speaker}</TalkSpeaker>}
                      </TalkContent>
                    </Item>
                  )
                })}
              </SessionBlock>
            ))}
          </AgendaSection>
        </Container>
      </PageWrapper>
    </Layout>
  )
}

export const Head = () => (
  <Seo
    title="Everest Lab Annual Meeting 2026 | MIT CSAIL"
    description="Agenda and recordings from the Everest Lab Annual Meeting on December 14, 2026."
    ogTitle={title}
    ogImage="https://dsg.csail.mit.edu/images/everest-social.png"
  >
    <link rel="canonical" href="https://dsg.csail.mit.edu/everest-annual-meeting-2026/" />
  </Seo>
)
