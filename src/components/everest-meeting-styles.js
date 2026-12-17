import styled, { createGlobalStyle } from "styled-components"

// Global styles
export const GlobalStyle = createGlobalStyle`
  html,
  body,
  #___gatsby,
  #gatsby-focus-wrapper {
    margin: 0 !important;
    padding: 0 !important;
  }

  main {
    margin: 0 !important;
    padding: 0 !important;
  }

  body > div,
  body > div > div {
    margin: 0 !important;
    padding: 0 !important;
  }

  body,
  h1, h2, h3, h4, h5, h6,
  p, span, a, button, li {
    font-family: 'Avenir Next', 'Avenir', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Helvetica Neue', Arial, sans-serif !important;
  }
`

// MIT Red color scheme
const COLOR_PRIMARY = '#A31F34'
const COLOR_GRAY_100 = '#F5F5F5'
const COLOR_GRAY_300 = '#D1D1D1'
const COLOR_BORDER = '#D1D1D1'
const COLOR_TEXT = '#1A1A1A'
const COLOR_TEXT_SECONDARY = '#3A3A3A'
const COLOR_WHITE = '#FFFFFF'

// Styled Components
export const PageWrapper = styled.div`
  min-height: 100vh;
  background-color: ${COLOR_GRAY_100};
  padding-top: 70px;
`

export const Header = styled.header`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  width: 100%;
  background-color: ${COLOR_WHITE};
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  z-index: 999;
`

export const HeaderContainer = styled.div`
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 1.5rem;
  display: flex;
  align-items: center;
  height: 70px;
  gap: 1rem;
`

export const BackLink = styled.a`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: ${COLOR_PRIMARY};
  text-decoration: none;
  font-weight: 500;
  font-size: 0.9rem;
  transition: opacity 0.2s ease;

  &:hover {
    opacity: 0.7;
  }
`

export const HeaderTitle = styled.h1`
  font-size: 1.25rem;
  font-weight: 700;
  color: ${COLOR_TEXT};
  margin: 0;
  flex: 1;

  @media (max-width: 640px) {
    font-size: 1rem;
  }
`

export const Container = styled.div`
  max-width: 1000px;
  margin: 0 auto;
  padding: 3rem 1.5rem;
`

export const HeroSection = styled.div`
  background-color: ${COLOR_WHITE};
  border-radius: 12px;
  padding: 3rem;
  margin-bottom: 2rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);

  @media (max-width: 640px) {
    padding: 2rem 1.5rem;
  }
`

export const EventTitle = styled.h1`
  font-size: 2.5rem;
  font-weight: 700;
  color: ${COLOR_PRIMARY};
  margin: 0 0 1rem 0;
  line-height: 1.2;

  @media (max-width: 640px) {
    font-size: 2rem;
  }
`

export const EventInfo = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
  margin-top: 1.5rem;

  @media (min-width: 640px) {
    grid-template-columns: repeat(2, 1fr);
  }
`

export const InfoItem = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
`

export const InfoLabel = styled.div`
  font-size: 0.875rem;
  font-weight: 600;
  color: ${COLOR_TEXT_SECONDARY};
  text-transform: uppercase;
  letter-spacing: 0.05em;
`

export const InfoValue = styled.div`
  font-size: 1.125rem;
  color: ${COLOR_TEXT};
  line-height: 1.5;
`

export const AgendaSection = styled.div`
  background-color: ${COLOR_WHITE};
  border-radius: 12px;
  padding: 3rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);

  @media (max-width: 640px) {
    padding: 2rem 1.5rem;
  }
`

export const SectionHeading = styled.h2`
  font-size: 2rem;
  font-weight: 700;
  color: ${COLOR_TEXT};
  margin: 0 0 2rem 0;
  padding-bottom: 0.75rem;
  border-bottom: 2px solid ${COLOR_BORDER};
`

export const SessionBlock = styled.div`
  margin-bottom: 2.5rem;

  &:last-child {
    margin-bottom: 0;
  }
`

export const SessionTitle = styled.h3`
  font-size: 1.5rem;
  font-weight: 600;
  color: ${COLOR_PRIMARY};
  margin: 0 0 1rem 0;
  line-height: 1.2;
`

export const TalkItem = styled.div`
  display: flex;
  gap: 1.5rem;
  padding: 1rem 0;
  border-bottom: 1px solid ${COLOR_GRAY_300};

  &:last-child {
    border-bottom: none;
  }

  @media (max-width: 640px) {
    flex-direction: column;
    gap: 0.5rem;
  }
`

export const TalkTime = styled.div`
  font-size: 0.875rem;
  font-weight: 600;
  color: ${COLOR_PRIMARY};
  min-width: 120px;
  flex-shrink: 0;
  padding-top: 0.125rem;

  @media (max-width: 640px) {
    min-width: auto;
  }
`

export const TalkContent = styled.div`
  flex: 1;
`

export const TalkTitle = styled.div`
  font-size: 1rem;
  font-weight: 600;
  color: ${COLOR_TEXT};
  margin-bottom: 0.25rem;
  line-height: 1.4;
`

export const TalkSpeaker = styled.div`
  font-size: 0.875rem;
  color: ${COLOR_TEXT_SECONDARY};
  line-height: 1.4;
`

export const BreakItem = styled(TalkItem)`
  background-color: ${COLOR_GRAY_100};
  padding: 1rem;
  margin: 0.5rem 0;
  border-radius: 8px;
  border-bottom: none;
`
