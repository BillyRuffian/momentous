import { Controller } from "@hotwired/stimulus"

// Connects to data-controller="timer"
export default class extends Controller {
  static targets = ["countdown", "years", "months", "days", "expired"]
  static values = { dueDate: String }

  connect() {
    this.updateCountdown()
    this.timer = setInterval(() => {
      this.updateCountdown()
    }, 1000 * 60 * 60) // Update every hour
  }

  disconnect() {
    if (this.timer) {
      clearInterval(this.timer)
    }
  }

  updateCountdown() {
    const dueDate = new Date(this.dueDateValue)
    const today = new Date()

    if (dueDate <= today) {
      this.showExpired()
      return
    }

    const countdown = this.calculateCountdown(today, dueDate)
    this.updateDisplay(countdown)
  }

  calculateCountdown(from, to) {
    let years = to.getFullYear() - from.getFullYear()
    let months = to.getMonth() - from.getMonth()
    let days = to.getDate() - from.getDate()

    // Adjust for negative days
    if (days < 0) {
      months -= 1
      const prevMonth = new Date(to.getFullYear(), to.getMonth(), 0)
      days += prevMonth.getDate()
    }

    // Adjust for negative months
    if (months < 0) {
      years -= 1
      months += 12
    }

    return { years, months, days }
  }

  updateDisplay(countdown) {
    // Add smooth transition effect
    const animateCounterChange = (target, newValue) => {
      if (target && target.textContent !== newValue.toString()) {
        target.style.transform = 'scale(1.1)'
        target.style.transition = 'transform 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55)'

        setTimeout(() => {
          target.textContent = newValue
          target.style.transform = 'scale(1)'
        }, 150)
      }
    }

    if (this.hasYearsTarget) {
      animateCounterChange(this.yearsTarget, countdown.years)
    }
    if (this.hasMonthsTarget) {
      animateCounterChange(this.monthsTarget, countdown.months)
    }
    if (this.hasDaysTarget) {
      animateCounterChange(this.daysTarget, countdown.days)
    }

    // Update countdown text with smooth animation
    if (this.hasCountdownTarget) {
      const parts = []
      if (countdown.years > 0) parts.push(`${countdown.years} ${countdown.years === 1 ? 'year' : 'years'}`)
      if (countdown.months > 0) parts.push(`${countdown.months} ${countdown.months === 1 ? 'month' : 'months'}`)
      if (countdown.days > 0) parts.push(`${countdown.days} ${countdown.days === 1 ? 'day' : 'days'}`)

      const text = parts.length > 0 ? parts.join(', ') : 'Today!'

      if (this.countdownTarget.textContent !== text) {
        this.countdownTarget.style.opacity = '0.7'
        this.countdownTarget.style.transform = 'translateY(-5px)'
        this.countdownTarget.style.transition = 'all 0.3s ease-out'

        setTimeout(() => {
          this.countdownTarget.textContent = text
          this.countdownTarget.style.opacity = '1'
          this.countdownTarget.style.transform = 'translateY(0)'
        }, 150)
      }
    }
  }

  showExpired() {
    if (this.hasExpiredTarget) {
      this.expiredTarget.style.display = 'block'
      this.expiredTarget.style.animation = 'expiredPulse 1s infinite ease-in-out'
    }
    if (this.hasCountdownTarget) {
      this.countdownTarget.style.opacity = '0'
      this.countdownTarget.style.transform = 'scale(0.8)'
      setTimeout(() => {
        this.countdownTarget.style.display = 'none'
      }, 300)
    }

    // Add expired class to parent element for additional styling
    this.element.classList.add('expired')
  }
}
