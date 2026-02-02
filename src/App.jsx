import { useState } from 'react'
import './App.css'

function App() {
  const [isEnvelopeOpen, setIsEnvelopeOpen] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)
  const [noButtonEscaped, setNoButtonEscaped] = useState(false)
  const [noButtonPosition, setNoButtonPosition] = useState({ top: '60%', left: '35%' })

  const handleEnvelopeClick = () => {
    setIsEnvelopeOpen(true)
  }

  const handleYesClick = () => {
    setShowSuccess(true)
  }

  const handleNoHover = () => {
    setNoButtonEscaped(true)
    const randomTop = Math.random() * 70 + 10 // 10% to 80%
    const randomLeft = Math.random() * 70 + 10 // 10% to 80%
    setNoButtonPosition({
      top: `${randomTop}%`,
      left: `${randomLeft}%`
    })
  }

  if (showSuccess) {
    return (
      <div className="success-container">
        <div className="success-content">
          <h1 className="success-title">🎉 Yayyyy! 🎉</h1>
          <p className="success-message">Mai đi nhó vk vk</p>
          <div className="hearts">
            <span>❤️</span>
            <span>💖</span>
            <span>💗</span>
            <span>💕</span>
            <span>💝</span>
          </div>
        </div>
      </div>
    )
  }

  if (!isEnvelopeOpen) {
    return (
      <div className="app-container">
        <div className="envelope" onClick={handleEnvelopeClick}>
          <div className="envelope-flap"></div>
          <div className="envelope-body"></div>
          <div className="letter-peek">
            <div className="letter-top">💌</div>
          </div>
        </div>
        <p className="instruction">Nhấn vào bao thư để mở 💕</p>
      </div>
    )
  }

  return (
    <div className="app-container">
      <div className="letter-container">
        <div className="letter">
          <div className="letter-header">
            <span className="heart">💕</span>
            <span className="heart">💖</span>
            <span className="heart">💕</span>
          </div>
          <div className="letter-content">
            <p className="letter-text">
              Vk vk đi ăn cùng với anh nhá
            </p>
          </div>
          <div className="button-container">
            <button className="yes-button" onClick={handleYesClick}>
              Có ❤️
            </button>
            <button
              className="no-button"
              style={noButtonEscaped ? {
                position: 'absolute',
                top: noButtonPosition.top,
                left: noButtonPosition.left,
                transition: 'all 0.3s ease'
              } : {}}
              onMouseEnter={handleNoHover}
              onClick={handleNoHover}
            >
              Không 😢
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
