class Timer < ApplicationRecord
  belongs_to :user

  validates :name, presence: true
  validates :due_at, presence: true
  validate :user_timer_limit

  # Maximum number of timers per user
  MAX_TIMERS_PER_USER = 20

  # Available background colors - subtle pastel shades
  BACKGROUND_COLORS = {
    'white' => {
      name: 'White',
      class: 'bg-white',
      border: 'border-gray-100',
      box_class: 'bg-gray-50',
      box_border: 'border-gray-100'
    },
    'blue' => {
      name: 'Sky Blue',
      class: 'bg-blue-50',
      border: 'border-blue-100',
      box_class: 'bg-blue-100',
      box_border: 'border-blue-200'
    },
    'purple' => {
      name: 'Lavender',
      class: 'bg-purple-50',
      border: 'border-purple-100',
      box_class: 'bg-purple-100',
      box_border: 'border-purple-200'
    },
    'pink' => {
      name: 'Rose',
      class: 'bg-pink-50',
      border: 'border-pink-100',
      box_class: 'bg-pink-100',
      box_border: 'border-pink-200'
    },
    'green' => {
      name: 'Mint',
      class: 'bg-green-50',
      border: 'border-green-100',
      box_class: 'bg-green-100',
      box_border: 'border-green-200'
    },
    'yellow' => {
      name: 'Cream',
      class: 'bg-yellow-50',
      border: 'border-yellow-100',
      box_class: 'bg-yellow-100',
      box_border: 'border-yellow-200'
    },
    'orange' => {
      name: 'Peach',
      class: 'bg-orange-50',
      border: 'border-orange-100',
      box_class: 'bg-orange-100',
      box_border: 'border-orange-200'
    },
    'indigo' => {
      name: 'Periwinkle',
      class: 'bg-indigo-50',
      border: 'border-indigo-100',
      box_class: 'bg-indigo-100',
      box_border: 'border-indigo-200'
    },
    'teal' => {
      name: 'Seafoam',
      class: 'bg-teal-50',
      border: 'border-teal-100',
      box_class: 'bg-teal-100',
      box_border: 'border-teal-200'
    },
    'gray' => {
      name: 'Stone',
      class: 'bg-gray-50',
      border: 'border-gray-100',
      box_class: 'bg-gray-100',
      box_border: 'border-gray-200'
    }
  }.freeze

  def background_classes
    color_config = BACKGROUND_COLORS[background_color] || BACKGROUND_COLORS['white']
    "#{color_config[:class]} #{color_config[:border]}"
  end

  def countdown_box_classes
    color_config = BACKGROUND_COLORS[background_color] || BACKGROUND_COLORS['white']
    "#{color_config[:box_class]} #{color_config[:box_border]}"
  end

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

  private

  def user_timer_limit
    return unless user

    # Count existing timers, excluding current timer if it's persisted
    existing_count = user.timers.where.not(id: id).count

    if existing_count >= MAX_TIMERS_PER_USER
      errors.add(:base, "You can have a maximum of #{MAX_TIMERS_PER_USER} timers. Please delete some timers before creating new ones.")
    end
  end
end
