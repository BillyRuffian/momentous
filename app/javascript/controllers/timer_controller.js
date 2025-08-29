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
    if (this.hasYearsTarget) {
      this.yearsTarget.textContent = countdown.years
    }
    if (this.hasMonthsTarget) {
      this.monthsTarget.textContent = countdown.months
    }
    if (this.hasDaysTarget) {
      this.daysTarget.textContent = countdown.days
    }

    // Update countdown text
    if (this.hasCountdownTarget) {
      const parts = []
      if (countdown.years > 0) parts.push(`${countdown.years} ${countdown.years === 1 ? 'year' : 'years'}`)
      if (countdown.months > 0) parts.push(`${countdown.months} ${countdown.months === 1 ? 'month' : 'months'}`)
      if (countdown.days > 0) parts.push(`${countdown.days} ${countdown.days === 1 ? 'day' : 'days'}`)
      
      const text = parts.length > 0 ? parts.join(', ') : 'Today!'
      this.countdownTarget.textContent = text
    }
  }

  showExpired() {
    if (this.hasExpiredTarget) {
      this.expiredTarget.style.display = 'block'
    }
    if (this.hasCountdownTarget) {
      this.countdownTarget.style.display = 'none'
    }
  }
}
