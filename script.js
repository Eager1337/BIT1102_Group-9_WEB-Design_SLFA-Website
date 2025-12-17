// ===== PLAYER FILTERING =====
document.addEventListener("DOMContentLoaded", () => {
  // Player page filtering
  const playerSearch = document.getElementById("playerSearch")
  const filterBtns = document.querySelectorAll(".filter-btn")
  const playersGrid = document.getElementById("playersGrid")

  if (playersGrid) {
    const playerCards = playersGrid.querySelectorAll(".player-card")

    // Filter by position
    filterBtns.forEach((btn) => {
      btn.addEventListener("click", function () {
        const filter = this.dataset.filter

        // Update active state
        filterBtns.forEach((b) => b.classList.remove("active"))
        this.classList.add("active")

        // Filter cards
        playerCards.forEach((card) => {
          const position = card.dataset.position
          if (filter === "all" || position === filter) {
            card.style.display = "block"
          } else {
            card.style.display = "none"
          }
        })
      })
    })

    // Search by name
    if (playerSearch) {
      playerSearch.addEventListener("input", function () {
        const searchTerm = this.value.toLowerCase()

        playerCards.forEach((card) => {
          const playerName = card.querySelector(".player-name").textContent.toLowerCase()
          if (playerName.includes(searchTerm)) {
            card.style.display = "block"
          } else {
            card.style.display = "none"
          }
        })
      })
    }
  }

  // Match page filtering
  const matchesList = document.getElementById("matchesList")

  if (matchesList) {
    const matchCards = matchesList.querySelectorAll(".match-card")

    filterBtns.forEach((btn) => {
      btn.addEventListener("click", function () {
        const filter = this.dataset.filter

        // Update active state
        filterBtns.forEach((b) => b.classList.remove("active"))
        this.classList.add("active")

        // Filter cards
        matchCards.forEach((card) => {
          const status = card.dataset.status
          if (filter === "all" || status === filter) {
            card.style.display = "block"
          } else {
            card.style.display = "none"
          }
        })
      })
    })
  }

  // Contact form handling
  const contactForm = document.getElementById("contactForm")

  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault()

      const formData = new FormData(this)
      const data = Object.fromEntries(formData)

      // Show success message
      alert("Thank you for your message! We will get back to you soon.")

      // Reset form
      this.reset()
    })
  }

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault()
      const target = document.querySelector(this.getAttribute("href"))
      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
        })
      }
    })
  })

  // Add fade-in animation on scroll
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("fade-in-up")
        observer.unobserve(entry.target)
      }
    })
  }, observerOptions)

  // Observe cards and sections
  const animateElements = document.querySelectorAll(
    ".explore-card, .news-card, .player-card, .match-card, .mission-card, .value-card, .timeline-item, .team-card, .contact-card",
  )

  animateElements.forEach((el) => {
    el.style.opacity = "0"
    observer.observe(el)
  })

  // ===== Video modal for matches =====
  const videoModal = document.getElementById("videoModal")
  const videoIframe = document.getElementById("videoIframe")
  const videoClose = document.getElementById("videoClose")
  const videoOverlay = document.getElementById("videoOverlay")

  if (videoModal) {
    document.querySelectorAll(".watch-btn").forEach((btn) => {
      btn.addEventListener("click", function () {
        const id = this.dataset.video
        if (id) {
          // Play embedded video in modal
          videoIframe.src = `https://www.youtube.com/embed/${id}?autoplay=1&rel=0`
          videoModal.classList.add("open")
          videoModal.setAttribute("aria-hidden", "false")
        } else {
          // Fallback: open YouTube search using teams/date as query
          const card = this.closest('.match-card')
          let teams = ''
          const teamEls = card ? card.querySelectorAll('.team-name') : null
          if (teamEls && teamEls.length) teams = Array.from(teamEls).map(el => el.textContent.trim()).join(' vs ')
          const dateEl = card ? card.querySelector('.match-details .match-detail span') : null
          const dateText = dateEl ? dateEl.textContent.trim() : ''
          const query = encodeURIComponent((teams ? teams + ' ' : '') + 'highlights ' + (dateText || ''))
          window.open(`https://www.youtube.com/results?search_query=${query}`, '_blank')
        }
      })
    })

    const closeVideo = () => {
      videoModal.classList.remove("open")
      videoModal.setAttribute("aria-hidden", "true")
      videoIframe.src = ""
    }

    videoClose && videoClose.addEventListener("click", closeVideo)
    videoOverlay && videoOverlay.addEventListener("click", closeVideo)
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeVideo()
    })
  }

  // ===== Favorites (players & matches) =====
  const getFavorites = (key) => JSON.parse(localStorage.getItem(key) || "[]")
  const saveFavorites = (key, arr) => localStorage.setItem(key, JSON.stringify(arr))

  const updateFavoriteButtons = () => {
    const favPlayers = getFavorites("favoritePlayers")
    const favMatches = getFavorites("favoriteMatches")

    document.querySelectorAll(".favorite-player-btn").forEach((btn) => {
      const name = btn.dataset.player
      if (favPlayers.includes(name)) {
        btn.classList.add("favorited")
        btn.textContent = "★ Favorited"
      } else {
        btn.classList.remove("favorited")
        btn.textContent = "☆ Favorite"
      }
    })

    document.querySelectorAll(".favorite-match-btn").forEach((btn) => {
      const name = btn.dataset.match
      if (favMatches.includes(name)) {
        btn.classList.add("favorited")
        btn.textContent = "★ Favorited"
      } else {
        btn.classList.remove("favorited")
        btn.textContent = "☆ Favorite"
      }
    })
  }

  document.addEventListener("click", (e) => {
    if (e.target && e.target.classList.contains("favorite-player-btn")) {
      const name = e.target.dataset.player
      const favPlayers = getFavorites("favoritePlayers")
      const idx = favPlayers.indexOf(name)
      if (idx === -1) favPlayers.push(name)
      else favPlayers.splice(idx, 1)
      saveFavorites("favoritePlayers", favPlayers)
      updateFavoriteButtons()
    }

    if (e.target && e.target.classList.contains("favorite-match-btn")) {
      const name = e.target.dataset.match
      const favMatches = getFavorites("favoriteMatches")
      const idx = favMatches.indexOf(name)
      if (idx === -1) favMatches.push(name)
      else favMatches.splice(idx, 1)
      saveFavorites("favoriteMatches", favMatches)
      updateFavoriteButtons()
    }
  })

  updateFavoriteButtons()

  // ===== Dark mode toggle =====
  const darkToggle = document.getElementById("darkToggle")
  const darkPref = localStorage.getItem("darkMode") === "true"
  if (darkPref) document.documentElement.classList.add("dark-mode")
  if (darkToggle) {
    darkToggle.addEventListener("click", () => {
      const on = document.documentElement.classList.toggle("dark-mode")
      localStorage.setItem("darkMode", on)
    })
  }

  // ===== Newsletter signup =====
  const newsletterForm = document.getElementById("newsletterForm")
  if (newsletterForm) {
    newsletterForm.addEventListener("submit", function (e) {
      e.preventDefault()
      const email = document.getElementById("newsletterEmail").value.trim()
      const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!re.test(email)) {
        alert("Please enter a valid email address.")
        return
      }
      const subs = getFavorites("subscribers")
      if (!subs.includes(email)) subs.push(email)
      saveFavorites("subscribers", subs)
      alert("Thanks for subscribing!")
      this.reset()
    })
  }

  // ===== Contact form validation improvements =====
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault()

      const formData = new FormData(this)
      const data = Object.fromEntries(formData)

      const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!data.name || data.name.length < 2) {
        alert("Please enter your name (at least 2 characters).")
        return
      }
      if (!re.test(data.email)) {
        alert("Please enter a valid email address.")
        return
      }
      if (!data.message || data.message.length < 10) {
        alert("Please include a message of at least 10 characters.")
        return
      }

      // Show success message
      alert("Thank you for your message! We will get back to you soon.")

      // Reset form
      this.reset()
    })
  }

  // ===== Player detail modal =====
  const playerModal = document.getElementById('playerModal')
  const playerOverlay = document.getElementById('playerOverlay')
  const playerClose = document.getElementById('playerClose')
  const playerDetails = document.getElementById('playerDetails')

  if (playerModal) {
    document.querySelectorAll('.player-card').forEach((card) => {
      const nameEl = card.querySelector('.player-name')
      nameEl && nameEl.addEventListener('click', () => {
        const name = nameEl.textContent
        const position = card.querySelector('.player-position')?.textContent || ''
        const age = card.querySelector('.player-age')?.textContent || ''
        const height = card.querySelector('.player-height')?.textContent || ''
        const club = card.querySelector('.club-name')?.textContent || ''
        const wiki = card.querySelector('.wiki-link')?.href || `https://en.wikipedia.org/wiki/Special:Search?search=${encodeURIComponent(name)}`
        playerDetails.innerHTML = `<h3>${name}</h3><p><strong>Position:</strong> ${position}</p><p><strong>${age} • ${height}</strong></p><p><strong>Club:</strong> ${club}</p><p><a href="${wiki}" target="_blank" rel="noopener">Open Wikipedia</a></p>`
        playerModal.classList.add('open')
        playerModal.setAttribute('aria-hidden','false')
      })
    })

    const closePlayerModal = () => {
      playerModal.classList.remove('open')
      playerModal.setAttribute('aria-hidden','true')
      playerDetails.innerHTML = ''
    }
    playerClose && playerClose.addEventListener('click', closePlayerModal)
    playerOverlay && playerOverlay.addEventListener('click', closePlayerModal)
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closePlayerModal()
    })
  }


  // ===== Match video editor (store YouTube IDs in localStorage) =====
  const extractYouTubeId = (urlOrId) => {
    if (!urlOrId) return ''
    if (/^[A-Za-z0-9_-]{11}$/.test(urlOrId)) return urlOrId
    const m = urlOrId.match(/(?:v=|\/embed\/|youtu\.be\/)([A-Za-z0-9_-]{11})/)
    return m ? m[1] : ''
  }

  const videoMappings = JSON.parse(localStorage.getItem('videoMappings') || '{}')

  document.querySelectorAll('.match-card').forEach((card) => {
    const id = card.dataset.id
    if (!id) return
    const watchBtn = card.querySelector('.watch-btn')
    const vid = videoMappings[id]
    if (vid && watchBtn) {
      watchBtn.dataset.video = vid
      watchBtn.disabled = false
      watchBtn.style.opacity = '1'
    } else if (watchBtn) {
      watchBtn.dataset.video = ''
      watchBtn.disabled = true
      watchBtn.style.opacity = '0.6'
    }

    // Edit video UI removed — mappings will be set automatically or via CMS.

  })

  // Keep watch buttons clickable even when no video mapping exists — open a YouTube search instead
  document.querySelectorAll('.watch-btn').forEach((btn) => {
    if (!btn.dataset.video) {
      btn.classList.add('no-video')
      btn.style.opacity = '0.95'
      btn.title = 'Search YouTube for match highlights'
    } else {
      btn.classList.add('has-video')
    }
  })

})
