import { Controller } from "@hotwired/stimulus"

// Connects to data-controller="page-transitions"
export default class extends Controller {
  connect() {
    this.setupTurboTransitions()
    this.animateInitialLoad()
  }

  setupTurboTransitions() {
    // Handle page transitions with Turbo
    document.addEventListener("turbo:before-visit", this.beforeVisit.bind(this))
    document.addEventListener("turbo:visit", this.visit.bind(this))
    document.addEventListener("turbo:load", this.load.bind(this))
    document.addEventListener("turbo:before-render", this.beforeRender.bind(this))
  }

  beforeVisit(event) {
    // Fade out current page smoothly
    document.body.style.transition = "opacity 0.2s ease-out"
    document.body.style.opacity = "0.7"

    // Add loading class
    document.body.classList.add("page-loading")
  }

  visit(event) {
    // Show loading state
    document.body.classList.add("turbo-loading")
  }

  beforeRender(event) {
    // Prepare for new page render
    const main = document.querySelector('main')
    if (main) {
      main.classList.add('page-enter')
    }
  }

  load(event) {
    // Clean up loading states
    document.body.classList.remove("turbo-loading", "page-loading")

    // Ensure main is visible and animate in
    const main = document.querySelector('main')
    if (main) {
      main.classList.remove('page-enter')
      main.classList.add('page-enter-active')

      // Remove animation class after animation completes
      setTimeout(() => {
        main.classList.remove('page-enter-active')
      }, 300)
    }

    // Trigger animations for new content
    setTimeout(() => {
      this.animateNewContent()
    }, 100)
  }

  animateInitialLoad() {
    // Main element uses CSS transitions now, no need to override styles

    // Animate content on initial page load
    this.animateNewContent()
  }

  animateNewContent() {
    // Main element now uses CSS transitions, no need to animate here

    // Animate forms (but not .contents forms)
    const forms = document.querySelectorAll('form:not(.contents)')
    forms.forEach((form, index) => {
      this.animateElement(form, (index + 1) * 100)
    })

    // Animate timer cards
    const timers = document.querySelectorAll('[id^="timer_"]')
    timers.forEach((timer, index) => {
      this.animateElement(timer, (index + 2) * 100)
    })

    // Animate notifications
    const notifications = document.querySelectorAll('[id="notice"], [id="alert"], .notification')
    notifications.forEach((notification, index) => {
      this.animateElement(notification, (index + 3) * 100, 'slideFromRight')
    })
  }

  animateElement(element, delay = 0, animation = 'fadeUp') {
    // Skip if reduced motion is preferred
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }

    // Set initial state
    element.style.opacity = "0"

    if (animation === 'fadeUp') {
      element.style.transform = "translateY(20px)"
    } else if (animation === 'slideFromRight') {
      element.style.transform = "translateX(50px)"
    }

    // Animate in
    setTimeout(() => {
      element.style.transition = "opacity 0.4s cubic-bezier(0.4, 0, 0.2, 1), transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)"
      element.style.opacity = "1"
      element.style.transform = "translateY(0) translateX(0)"
    }, delay)
  }

  disconnect() {
    // Clean up event listeners
    document.removeEventListener("turbo:before-visit", this.beforeVisit)
    document.removeEventListener("turbo:visit", this.visit)
    document.removeEventListener("turbo:load", this.load)
    document.removeEventListener("turbo:before-render", this.beforeRender)
  }
}
