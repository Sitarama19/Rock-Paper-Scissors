import styled from 'styled-components'

export const AppContainer = styled.div`
  background-color: #223a5f;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
`
export const GameInfoContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
`

export const ScoreHeader = styled.div`
  padding: 20px;
  border: 2px solid #ffffff;
  border-radius: 10px;
  width: 70%;
  display: flex;
  justify-content: space-between;
  margin-top: 60px;
  align-items: center;
`

export const ScoreHeaderOptionsContainer = styled.div`
  display: flex;
  flex-direction: column;
`

export const ScoreHeaderOptions = styled.h1`
  font-size: 22px;
  font-family: 'Bree Serif';
  color: #ffffff;
`
export const ScoreCardContainer = styled.div`
  display: flex;
  flex-direction: column;
  border-radius: 10px;
  background-color: #ffffff;
  height: 80%;
  padding: 2px 45px;
`
export const ScoreCardHead = styled.p`
  font-size: 18px;
  font-family: 'Bree Serif';
  font-weight: 500;
  text-align: center;
  color: #223a5f;
  margin-top: 6px;
`
export const ScoreCardScore = styled.p`
  font-size: 32px;
  font-family: 'Roboto';
  font-weight: 700;
  text-align: center;
  color: #223a5f;
  margin-top: 1px;
`
export const ResultContainer = styled.div`
  width: 80%;
  height: 60vh;
  display: flex;
  justify-content: center;
  align-items: center;
`

export const GamesOptionsList = styled.ul`
  display: flex;
  justify-content: space-around;
  flex-wrap: wrap;
  max-width: 480px;
  margin-left: 0px;
  padding-left: 0px;
  list-style-type: none;
`

export const GamesOptionListItem = styled.li`
  list-style-type: none;
  display: flex;
`

export const OptionButton = styled.button`
  outline: none;
  cursor: pointer;
  background-color: transparent;
  border: none;
`

export const OptionImage = styled.img`
  width: 170px;
  height: 170px;
`

export const GameWonViewContainer = styled.div`
  width: 60%;
  display: flex;
  flex-direction: column;
`

export const SelectedContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`

export const GameWonParticipantContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`

export const GameParticipantText = styled.p`
  color: #ffffff;
  font-size: 20px;
  font-weight: 700;
  font-family: 'Roboto';
`

export const GameParticipantImage = styled.img`
  width: 170px;
  height: 170px;
`
export const ResultText = styled.p`
  color: #ffffff;
  font-size: 24px;
  font-weight: 700;
  font-family: 'Roboto';
  text-align: center;
  margin-bottom: 4px;
`

export const PlayAgainButton = styled.button`
  font-size: 16px;
  font-weight: 400;
  font-family: 'Roboto';
  color: #223a5f;
  padding: 8px 15px 8px 15px;
  margin: 8px;
  background-color: #ffffff;
  border: none;
  border-radius: 4px;
  outline: none;
  cursor: pointer;
  align-self: center;
`

export const PopupContainer = styled.div`
  display: flex;
  justify-content: flex-end;
`

export const PopupButton = styled.button`
  padding: 8px 16px;
  border: none;
  background-color: #ffffff;
  color: #223a5f;
  font-family: 'Bree Serif';
  font-size: 16px;
  outline: none;
  cursor: pointer;
  border-radius: 8px;
  margin: 20px;
`
export const PopupBody = styled.div`
  background-color: #ffffff;
  padding: 10px 20px 30px 24px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
`
export const CloseButton = styled.button`
  align-self: flex-end;
  margin-bottom: 20px;
  height: 40px;
  weight: 40px;
  padding: 8px 16px;
  outline: none;
  cursor: pointer;
  border: none;
  font-size: 15px;
`
export const PopupImage = styled.img`
  margin-right: 40px;
  width: 550px;
  height: 80%;
`
