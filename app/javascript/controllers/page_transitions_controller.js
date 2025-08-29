import { Controller } from "@hotwired/stimulus"

// Connects to data-controller="page-transitions"
export default class extends Controller {
  connect() {
    console.log("Page transitions controller connected")
    this.setupTurboTransitions()
    this.isTransitioning = false
  }

  setupTurboTransitions() {
    document.addEventListener("turbo:before-visit", this.beforeVisit.bind(this))
    document.addEventListener("turbo:before-render", this.beforeRender.bind(this))
    document.addEventListener("turbo:render", this.render.bind(this))
    
    // Also listen for link clicks to ensure we catch navigation
    document.addEventListener("click", this.handleLinkClick.bind(this))
  }

  handleLinkClick(event) {
    const link = event.target.closest('a[href]')
    if (link && !link.hasAttribute('data-turbo-method') && !link.hasAttribute('target')) {
      console.log("Link clicked, preparing transition")
      this.prepareTransition()
    }
  }

  prepareTransition() {
    if (this.isTransitioning) return
    
    const main = document.querySelector('main')
    if (main) {
      console.log("Starting fade out transition")
      main.style.transition = 'opacity 500ms ease-out, transform 500ms ease-out'
      main.style.opacity = '0'
      main.style.transform = 'translateY(-30px) scale(0.95)'
    }
  }

  beforeVisit(event) {
    console.log("turbo:before-visit fired")
    if (this.isTransitioning) return
    this.isTransitioning = true
    this.prepareTransition()
  }

  beforeRender(event) {
    console.log("turbo:before-render fired")
    // Prepare new content to be invisible initially
    const main = document.querySelector('main')
    if (main) {
      main.style.opacity = '0'
      main.style.transform = 'translateY(30px) scale(0.95)'
      main.style.transition = 'none' // Remove transition temporarily
    }
  }

  render(event) {
    console.log("turbo:render fired")
    // Smooth fade in of new content with delay to see the effect
    setTimeout(() => {
      const main = document.querySelector('main')
      if (main) {
        console.log("Starting fade in transition")
        main.style.transition = 'opacity 600ms ease-out, transform 600ms ease-out'
        main.style.opacity = '1'
        main.style.transform = 'translateY(0) scale(1)'
      }
      
      // Clean up transition state
      setTimeout(() => {
        this.isTransitioning = false
        const main = document.querySelector('main')
        if (main) {
          main.style.transition = ''
        }
        console.log("Transition complete")
      }, 600)
    }, 100)
  }

  disconnect() {
    console.log("Page transitions controller disconnected")
    document.removeEventListener("turbo:before-visit", this.beforeVisit)
    document.removeEventListener("turbo:before-render", this.beforeRender)
    document.removeEventListener("turbo:render", this.render)
    document.removeEventListener("click", this.handleLinkClick)
  }
}
