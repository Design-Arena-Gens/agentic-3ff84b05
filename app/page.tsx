const trendingShows = [
  {
    title: "서울 소울 메이트",
    type: "K-Drama • Romance",
    difficulty: "초급",
    vibe: "따뜻한 일상 대화",
    thumbnail:
      "linear-gradient(135deg, rgba(255, 142, 164, 0.6), rgba(40, 30, 86, 0.65)), url('https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=800&q=80')",
    keywords: ["데이트", "친구", "감정 표현"]
  },
  {
    title: "나 혼자 산다",
    type: "Variety • Slice of life",
    difficulty: "중급",
    vibe: "실제 생활 표현",
    thumbnail:
      "linear-gradient(135deg, rgba(123, 210, 255, 0.55), rgba(6, 15, 45, 0.7)), url('https://images.unsplash.com/photo-1485963631004-f2f00b1d6606?auto=format&fit=crop&w=800&q=80')",
    keywords: ["자기 소개", "취미", "자연스러운 말투"]
  },
  {
    title: "아이돌 실전 한국어",
    type: "Music • Variety",
    difficulty: "중상급",
    vibe: "빠른 리듬과 에너지",
    thumbnail:
      "linear-gradient(135deg, rgba(255, 56, 92, 0.6), rgba(24, 24, 72, 0.68)), url('https://images.unsplash.com/photo-1522771930-78848d9293e8?auto=format&fit=crop&w=800&q=80')",
    keywords: ["무대", "팬 문화", "슬랭"]
  },
  {
    title: "맛있는 한국",
    type: "Food • Travel",
    difficulty: "초중급",
    vibe: "감각적인 묘사",
    thumbnail:
      "linear-gradient(135deg, rgba(255, 194, 111, 0.55), rgba(33, 18, 11, 0.72)), url('https://images.unsplash.com/photo-1528716314634-94f76450d92f?auto=format&fit=crop&w=800&q=80')",
    keywords: ["맛 표현", "지역 문화", "식당 대화"]
  }
];

const learningMissions = [
  {
    title: "Episode 5: 감정 표현 마스터",
    duration: "24분",
    focus: "로맨틱 드라마 속 미묘한 감정 표현 듣고 따라하기"
  },
  {
    title: "싱크 스크립트: 서울 소울 메이트",
    duration: "15분",
    focus: "스크립트와 자막 자동 싱크"
  },
  {
    title: "Live Speaking: K-뮤직 팬 토크",
    duration: "12분",
    focus: "AI 파트너와 역할극"
  }
];

const curatedCollections = [
  {
    title: "Beginner Warm-up",
    description: "쉬운 표정과 제스처로 배우는 생생한 표현",
    tags: ["기초 문법", "필수 표현", "발음 연습"],
    thumbnail:
      "linear-gradient(135deg, rgba(255, 153, 102, 0.45), rgba(38, 20, 10, 0.82))"
  },
  {
    title: "Drama Dialogue Deep Dive",
    description: "심장 두근두근, 내 마음을 전하는 대사 집중 분석",
    tags: ["감정 표현", "문화 이해", "자막 비교"],
    thumbnail:
      "linear-gradient(135deg, rgba(98, 113, 255, 0.5), rgba(18, 21, 52, 0.85))"
  },
  {
    title: "K-Variety Live Talk",
    description: "예능 감성으로 배우는 생생한 일상 회화",
    tags: ["반말/존댓말", "속도 조절", "유머 코드"],
    thumbnail:
      "linear-gradient(135deg, rgba(0, 194, 255, 0.5), rgba(11, 37, 58, 0.82))"
  }
];

const musicSpotlight = [
  {
    title: "Rising Seoul Beats",
    subtitle: "요즘 대세 아이돌 무대 위 생생한 어휘",
    thumbnail:
      "linear-gradient(135deg, rgba(255, 56, 92, 0.5), rgba(45, 26, 78, 0.7)), url('https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=900&q=80')"
  },
  {
    title: "Indie Night Lyrics Lab",
    subtitle: "감성 폭발 인디 가사로 공감 표현 배우기",
    thumbnail:
      "linear-gradient(135deg, rgba(120, 125, 255, 0.48), rgba(15, 10, 45, 0.74)), url('https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=900&q=80')"
  }
];

export default function Home() {
  return (
    <div className="page">
      <div className="gradient-overlay" />
      <div className="content">
        <nav className="nav">
          <div className="nav-left">
            <div className="brand">
              <span className="brand-dot" />
              HANSTREAM
            </div>
            <div className="nav-links">
              <span className="nav-link-active">홈</span>
              <span>카테고리</span>
              <span>학습 플랜</span>
              <span>라이브 클래스</span>
              <span>내 코스</span>
            </div>
          </div>
          <div className="nav-right">
            <span className="badge">AI 튜터 ON</span>
            <button className="cta-button">무료로 시작하기</button>
          </div>
        </nav>

        <section className="hero">
          <article className="hero-card" style={{ position: "relative" }}>
            <div className="floating-bubble bubble-large" />
            <div className="floating-bubble bubble-medium" />
            <div className="floating-bubble bubble-small" />
            <span className="hero-tag">
              <span className="hero-tag-dot" /> 오늘의 오리지널
            </span>
            <h1 className="hero-title">
              Seoul Soulmate
              <br />
              Episode 5
            </h1>
            <p className="hero-subtitle">
              감정선 깊은 로맨틱 드라마로 노련한 말투와 자연스러운 리액션을 배워보세요. 2배속 리스닝과
              따라 말하기 기능으로 발음까지 탄탄하게!
            </p>
            <div className="pill-tray">
              <span className="pill">AI 감정 분석 자막</span>
              <span className="pill">스크립트 캐치</span>
              <span className="pill">듣기 → 말하기 루프</span>
            </div>
            <div className="hero-actions">
              <button className="cta-button">바로 시청</button>
              <button className="button-secondary">학습 미션 보기</button>
            </div>
          </article>

          <aside className="hero-learning-card">
            <div className="learning-header">
              <h2 className="learning-title">오늘의 러닝 트랙</h2>
              <div className="progress-ring" />
            </div>
            <p className="section-subtitle">
              AI가 맞춤 추천한 3단계 학습 플로우. <span className="accent-text">입문 65%</span> 달성 중!
            </p>
            <div className="pill-row">
              <span className="pill">문장 쉐도잉</span>
              <span className="pill">문화 인사이트</span>
              <span className="pill">라이브 스피킹</span>
            </div>
            {learningMissions.map((mission) => (
              <div className="episode-card" key={mission.title}>
                <div className="episode-thumb">EP</div>
                <div className="episode-content">
                  <h4>{mission.title}</h4>
                  <div className="episode-meta">
                    {mission.duration} · {mission.focus}
                  </div>
                </div>
                <span className="episode-cta">계속</span>
              </div>
            ))}
          </aside>
        </section>

        <section className="section">
          <div className="section-header">
            <div>
              <h2 className="section-title">Trending for Learners</h2>
              <p className="section-subtitle">외국인 학습자들이 지금 가장 사랑하는 K-콘텐츠</p>
            </div>
            <span className="see-all">전체 보기</span>
          </div>
          <div className="card-row">
            {trendingShows.map((show) => (
              <article
                className="content-card"
                style={{ backgroundImage: show.thumbnail }}
                key={show.title}
              >
                <span className="floating-chip">{show.difficulty}</span>
                <div className="card-content">
                  <div className="tag">{show.type}</div>
                  <h3 className="card-title">{show.title}</h3>
                  <span className="card-meta">{show.vibe}</span>
                  <div className="pill-row">
                    {show.keywords.map((keyword) => (
                      <span className="pill" key={keyword}>
                        #{keyword}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section">
          <div className="section-header">
            <div>
              <h2 className="section-title">Curated Missions</h2>
              <p className="section-subtitle">주제별 학습 루틴으로 한국어 감각을 빠르게 끌어올리기</p>
            </div>
            <span className="see-all">러닝 플랜</span>
          </div>
          <div className="card-row">
            {curatedCollections.map((collection) => (
              <article
                className="content-card"
                style={{ backgroundImage: collection.thumbnail }}
                key={collection.title}
              >
                <div className="card-content">
                  <div className="tag">Learning Mix</div>
                  <h3 className="card-title">{collection.title}</h3>
                  <p className="hero-subtitle">{collection.description}</p>
                  <div className="pill-row">
                    {collection.tags.map((tag) => (
                      <span className="pill" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section">
          <div className="section-header">
            <div>
              <h2 className="section-title">K-Pop Spotlight</h2>
              <p className="section-subtitle">무대 위 표현과 가사 속 감정까지 통째로 흡수하기</p>
            </div>
            <span className="see-all">뮤직 스테이션</span>
          </div>
          <div className="card-row">
            {musicSpotlight.map((item) => (
              <article
                className="content-card"
                style={{ backgroundImage: item.thumbnail }}
                key={item.title}
              >
                <div className="card-content">
                  <div className="tag">Music Lab</div>
                  <h3 className="card-title">{item.title}</h3>
                  <p className="hero-subtitle">{item.subtitle}</p>
                  <div className="pill-row">
                    <span className="pill">라이브 발음 교정</span>
                    <span className="pill">감정 라벨링</span>
                    <span className="pill">팬덤 표현</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section">
          <div className="section-header">
            <div>
              <h2 className="section-title">Language Tools</h2>
              <p className="section-subtitle">AI와 함께 한국어를 더 자연스럽게</p>
            </div>
          </div>
          <div className="pill-row language-badges">
            <span className="language-badge">
              <span className="language-badge-dot" />
              실시간 자막 비교
            </span>
            <span className="language-badge">
              <span className="language-badge-dot" />
              속도 조절 & 쉐도잉
            </span>
            <span className="language-badge">
              <span className="language-badge-dot" />
              문화 인사이트 카드
            </span>
            <span className="language-badge">
              <span className="language-badge-dot" />
              AI 발음 피드백
            </span>
            <span className="language-badge">
              <span className="language-badge-dot" />
              라이브 퀴즈
            </span>
          </div>
        </section>

        <footer className="footer">
          HANSTREAM • Learn Korean through stories you love.
          <div className="footer-links">
            <span>이용 약관</span>
            <span>개인정보 처리방침</span>
            <span>고객센터</span>
            <span>한국어 학습 커뮤니티</span>
          </div>
        </footer>
      </div>
    </div>
  );
}
