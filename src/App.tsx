import { useEffect, useRef } from 'react'

const timelineData = [
  {
    image: '/artwork01.jpg',
    text: '플리옥션은 신진작가들과 함께하는 미술시장을 개척했습니다.',
  },
  {
    image: '/artwork02.jpg',
    text: '그 여정 속에서 우리는 수많은 재능 있는 작가님들을 만나게 되었습니다.',
  },
  {
    image: '/artwork03.jpg',
    text: '그분들과 함께 아이디어를 세심히 다듬어갔고',
  },
  {
    image: '/artwork04.jpg',
    text: '우리는 온라인 경매를 통해 작품을 만나는 새로운 방법을 시도했었습니다.',
  },
  {
    image: '/artwork05.jpg',
    text: '플리옥션에 참여했던 많은 작가님들의 작품이 여러분께 삶에 작은 영감이라도 전해졌길 바랍니다.',
  },
  {
    image: '/artwork06.jpg',
    text: '진심으로 감사드리며, 지금은 잠시 작별을 고합니다.',
  },
  {
    image: '/artwork07.jpg',
    text: '우리는 새로운 서비스의 시작을 다시 한번 준비하고 있습니다.',
  },
  { image: '/artwork08.jpg', text: '그때까지 잠시 기다려 주세요.' },
]

function App() {
  const itemsRef = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.15 },
    )

    itemsRef.current.forEach((el) => {
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <div className="page">
      <header className="header">
        <img src="/logo.png" alt="플리옥션 로고" className="logo" />
        <p className="subtitle">플리옥션이 여러분께 전하는 마지막 인사</p>
      </header>

      <main className="timeline">
        <div className="timeline-line" />
        {timelineData.map((item, index) => (
          <div
            key={index}
            className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}
            ref={(el) => {
              itemsRef.current[index] = el
            }}
          >
            <div className="timeline-dot" />
            <div className="timeline-content">
              <img
                src={item.image}
                alt={`작품 ${index + 1}`}
                className="artwork"
              />
              <p className="message">{item.text}</p>
            </div>
          </div>
        ))}
      </main>

      <footer className="footer">
        <a href="https://giftart.kr" className="cta-button">
          GiftArt 로 이동
        </a>
      </footer>
    </div>
  )
}

export default App
