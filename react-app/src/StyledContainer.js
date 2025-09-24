import styled from 'styled-components'

const colors = {
    black: '#000000',
    white: '#FFFFFF',
    grey: '#c0c0c0',
    lightGrey: '#f0f0f0',
    darkGrey: '#808080',
    barColor: `linear-gradient(to right, #FF91A4, yellow)`,
}

const breakpoints = {
    xs: '600px',
    sm: '768px',
    md: '992px',
    lg: '1200px',
}
const windowWidths = {
    xlContainerWidth: 1000,
    lgContainerWidth: 800,
    mdContainerWidth: 600,
    smContainerWidth: 500,
    xsContainerWidth: 400,
  }

  const BackgroundDiv = styled.div`
  background-size: auto;
  background-repeat: repeat;
  width: 100vw;
  height: 100vh;
  overflow: auto;
  background-image: url('./images/pizza2.gif');
  `
  const BodyContainer = styled.div`
  display: flex;
  justify-content: center;
  width: 100%;
`

const WindowsDiv = styled.div`
  min-height: 700px;
  background-color: white;
  margin-top: 100px;
  margin-bottom: 80px;
  width: ${windowWidths.xlContainerWidth}px;

  @media (max-width: ${breakpoints.lg}) {
    width: ${windowWidths.lgContainerWidth}px;
  }

  @media (max-width: ${breakpoints.md}) {
    width: ${windowWidths.mdContainerWidth}px;
  }

  @media (max-width: ${breakpoints.sm}) {
    width: ${windowWidths.smContainerWidth}px;
  }
  @media (max-width: ${breakpoints.xs}) {
    width: ${windowWidths.xsContainerWidth}px;
  }
`

const TitleBar = styled.div`
  background: ${colors.barColor};
  color: ${colors.white};
  height: 20px;
  padding: 4px 10px;
  border: 4px solid ${colors.darkGrey};
`

const ChilContainerBorder = styled.div`
  background: ${colors.white};
  border: 4px solid ${colors.darkGrey};
  height: 100%;
`
const ChildContainer = styled.div`
  padding: 8px;
  height: 100%;
`

export default function StyledContainer({ children }) {
  return (
    <BackgroundDiv>
      <BodyContainer>
        <WindowsDiv>
        <TitleBar>  
          Test
        </TitleBar>
        <ChilContainerBorder>
          <ChildContainer>
            {children}
          </ChildContainer>
        </ChilContainerBorder>
        </WindowsDiv>
      </BodyContainer>
    </BackgroundDiv>
  )
}