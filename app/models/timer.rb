class Timer < ApplicationRecord
  belongs_to :user

  validates :name, presence: true
  validates :due_at, presence: true

  def countdown
    return { years: 0, months: 0, days: 0, expired: true } if due_at < Date.current

    today = Date.current
    years = due_at.year - today.year
    months = due_at.month - today.month
    days = due_at.day - today.day

    # Adjust for negative days
    if days < 0
      months -= 1
      # Get the last day of the previous month
      prev_month = due_at.prev_month
      days_in_prev_month = Date.new(prev_month.year, prev_month.month, -1).day
      days += days_in_prev_month
    end

    # Adjust for negative months
    if months < 0
      years -= 1
      months += 12
    end

    { years: years, months: months, days: days, expired: false }
  end

  def countdown_text
    countdown_data = countdown
    return 'Expired' if countdown_data[:expired]

    parts = []
    parts << "#{countdown_data[:years]} #{'year'.pluralize(countdown_data[:years])}" if countdown_data[:years] > 0
    parts << "#{countdown_data[:months]} #{'month'.pluralize(countdown_data[:months])}" if countdown_data[:months] > 0
    parts << "#{countdown_data[:days]} #{'day'.pluralize(countdown_data[:days])}" if countdown_data[:days] > 0

    return 'Today!' if parts.empty?
    parts.join(', ')
  end

  def expired?
    due_at < Date.current
  end
end
