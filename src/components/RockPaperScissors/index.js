import {Component} from 'react'
import Popup from 'reactjs-popup'
import {RiCloseLine} from 'react-icons/ri'
import {
  AppContainer,
  GameInfoContainer,
  ScoreHeader,
  ScoreHeaderOptionsContainer,
  ScoreHeaderOptions,
  ScoreCardContainer,
  ScoreCardHead,
  ScoreCardScore,
  ResultContainer,
  GamesOptionsList,
  GamesOptionListItem,
  GameWonViewContainer,
  SelectedContainer,
  GameWonParticipantContainer,
  GameParticipantText,
  GameParticipantImage,
  ResultText,
  PlayAgainButton,
  OptionButton,
  OptionImage,
  PopupContainer,
  PopupButton,
  PopupBody,
  CloseButton,
  PopupImage,
} from './styledComponents'

const gameStatusConstants = {
  inProgress: 'IN_PROGRESS',
  win: 'WIN',
  lost: 'LOST',
  draw: 'DRAW',
}

class RockPaperScissors extends Component {
  state = {
    score: 0,
    gameStatus: gameStatusConstants.inProgress,
    userChoice: '',
    gameChoice: '',
  }

  onClickUserChoice = id => {
    this.setState(
      {userChoice: id, gameChoice: this.getGameChoice()},
      this.evaluateGame,
    )
  }

  getGameChoice = () => {
    const {choicesList} = this.props
    const gameChoiceList = choicesList.map(choice => choice.id)
    const randomIndex = Math.floor(Math.random() * choicesList.length)
    return gameChoiceList[randomIndex]
  }

  onClickGoToGameView = () => {
    this.setState({gameStatus: gameStatusConstants.inProgress})
  }

  evaluateGame = () => {
    const {userChoice, gameChoice} = this.state

    if (userChoice === gameChoice) {
      this.setState({gameStatus: gameStatusConstants.draw})
    } else if (userChoice === 'ROCK') {
      if (gameChoice === 'SCISSORS') {
        this.setState(prevState => ({
          gameStatus: gameStatusConstants.win,
          score: prevState.score + 1,
        }))
      } else {
        this.setState(prevState => ({
          gameStatus: gameStatusConstants.lost,
          score: prevState.score - 1,
        }))
      }
    } else if (userChoice === 'PAPER') {
      if (gameChoice === 'ROCK') {
        this.setState(prevState => ({
          gameStatus: gameStatusConstants.win,
          score: prevState.score + 1,
        }))
      } else {
        this.setState(prevState => ({
          gameStatus: gameStatusConstants.lost,
          score: prevState.score - 1,
        }))
      }
    } else if (userChoice === 'SCISSORS') {
      if (gameChoice === 'PAPER') {
        this.setState(prevState => ({
          gameStatus: gameStatusConstants.win,
          score: prevState.score + 1,
        }))
      } else {
        this.setState(prevState => ({
          gameStatus: gameStatusConstants.lost,
          score: prevState.score - 1,
        }))
      }
    }
  }

  renderGameInProgressView = () => {
    const {choicesList} = this.props

    return (
      <GamesOptionsList>
        {choicesList.map(eachListItem => (
          <GamesOptionListItem key={eachListItem.id}>
            <OptionButton
              type="button"
              onClick={() => this.onClickUserChoice(eachListItem.id)}
              data-testid={`${eachListItem.id.toLowerCase()}Button`}
            >
              <OptionImage src={eachListItem.imageUrl} alt={eachListItem.id} />
            </OptionButton>
          </GamesOptionListItem>
        ))}
      </GamesOptionsList>
    )
  }

  renderGameWonView = () => {
    const {choicesList} = this.props
    const {gameChoice, userChoice} = this.state
    const userChoiceList = choicesList.filter(
      eachData => eachData.id === userChoice,
    )
    const userChoiceObject = userChoiceList[0]

    const gameChoiceList = choicesList.filter(
      eachData => eachData.id === gameChoice,
    )
    const gameChoiceObject = gameChoiceList[0]

    return (
      <>
        <GameWonViewContainer>
          <SelectedContainer>
            <GameWonParticipantContainer>
              <GameParticipantText>YOU</GameParticipantText>
              <GameParticipantImage
                src={userChoiceObject.imageUrl}
                alt="your choice"
              />
            </GameWonParticipantContainer>
            <GameWonParticipantContainer>
              <GameParticipantText>OPPONENT</GameParticipantText>
              <GameParticipantImage
                src={gameChoiceObject.imageUrl}
                alt="opponent choice"
              />
            </GameWonParticipantContainer>
          </SelectedContainer>
          <ResultText>YOU WON</ResultText>
          <PlayAgainButton type="button" onClick={this.onClickGoToGameView}>
            PLAY AGAIN
          </PlayAgainButton>
        </GameWonViewContainer>
      </>
    )
  }

  renderGameView = () => {
    const {gameStatus} = this.state

    switch (gameStatus) {
      case gameStatusConstants.inProgress:
        return this.renderGameInProgressView()
      case gameStatusConstants.win:
        return this.renderGameWonView()
      case gameStatusConstants.lost:
        return this.renderGameLostView()
      case gameStatusConstants.draw:
        return this.renderGameDrawView()
      default:
        return null
    }
  }

  renderGameLostView = () => {
    const {choicesList} = this.props
    const {gameChoice, userChoice} = this.state
    const userChoiceList = choicesList.filter(
      eachData => eachData.id === userChoice,
    )
    const userChoiceObject = userChoiceList[0]

    const gameChoiceList = choicesList.filter(
      eachData => eachData.id === gameChoice,
    )
    const gameChoiceObject = gameChoiceList[0]

    return (
      <>
        <GameWonViewContainer>
          <SelectedContainer>
            <GameWonParticipantContainer>
              <GameParticipantText>YOU</GameParticipantText>
              <GameParticipantImage
                src={userChoiceObject.imageUrl}
                alt="your choice"
              />
            </GameWonParticipantContainer>
            <GameWonParticipantContainer>
              <GameParticipantText>OPPONENT</GameParticipantText>
              <GameParticipantImage
                src={gameChoiceObject.imageUrl}
                alt="opponent choice"
              />
            </GameWonParticipantContainer>
          </SelectedContainer>
          <ResultText>YOU LOSE</ResultText>
          <PlayAgainButton type="button" onClick={this.onClickGoToGameView}>
            PLAY AGAIN
          </PlayAgainButton>
        </GameWonViewContainer>
      </>
    )
  }

  renderGameDrawView = () => {
    const {choicesList} = this.props
    const {gameChoice, userChoice} = this.state
    const userChoiceList = choicesList.filter(
      eachData => eachData.id === userChoice,
    )
    const userChoiceObject = userChoiceList[0]

    const gameChoiceList = choicesList.filter(
      eachData => eachData.id === gameChoice,
    )
    const gameChoiceObject = gameChoiceList[0]

    return (
      <>
        <GameWonViewContainer>
          <SelectedContainer>
            <GameWonParticipantContainer>
              <GameParticipantText>YOU</GameParticipantText>
              <GameParticipantImage
                src={userChoiceObject.imageUrl}
                alt="your choice"
              />
            </GameWonParticipantContainer>
            <GameWonParticipantContainer>
              <GameParticipantText>OPPONENT</GameParticipantText>
              <GameParticipantImage
                src={gameChoiceObject.imageUrl}
                alt="opponent choice"
              />
            </GameWonParticipantContainer>
          </SelectedContainer>
          <ResultText>IT IS DRAW</ResultText>
          <PlayAgainButton type="button" onClick={this.onClickGoToGameView}>
            PLAY AGAIN
          </PlayAgainButton>
        </GameWonViewContainer>
      </>
    )
  }

  render() {
    const {score} = this.state

    return (
      <AppContainer>
        <GameInfoContainer>
          <ScoreHeader>
            <ScoreHeaderOptionsContainer>
              <ScoreHeaderOptions>
                ROCK
                <br />
                PAPER
                <br />
                SCISSORS
              </ScoreHeaderOptions>
            </ScoreHeaderOptionsContainer>
            <ScoreCardContainer>
              <ScoreCardHead>Score</ScoreCardHead>
              <ScoreCardScore>{score}</ScoreCardScore>
            </ScoreCardContainer>
          </ScoreHeader>
          <ResultContainer>{this.renderGameView()}</ResultContainer>
        </GameInfoContainer>
        <PopupContainer>
          <Popup
            modal
            window
            trigger={<PopupButton type="button">RULES</PopupButton>}
          >
            {close => (
              <PopupBody>
                <CloseButton type="button" onClick={close}>
                  <RiCloseLine />
                </CloseButton>
                <PopupImage
                  src="https://assets.ccbp.in/frontend/react-js/rock-paper-scissor/rules-image.png"
                  alt="rules"
                />
              </PopupBody>
            )}
          </Popup>
        </PopupContainer>
      </AppContainer>
    )
  }
}

export default RockPaperScissors
