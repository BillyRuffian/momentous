class User < ApplicationRecord
  has_secure_password
  has_many :sessions, dependent: :destroy
  has_many :timers, dependent: :destroy

  validates :email_address, presence: true, uniqueness: { case_sensitive: false }, format: { with: URI::MailTo::EMAIL_REGEXP }
  validates :password, presence: true, length: { minimum: 6 }, if: :password_digest_changed?
  validates :password_confirmation, presence: true, if: :password_required?

  normalizes :email_address, with: ->(e) { e.strip.downcase }

  def can_create_timer?
    timers.count < Timer::MAX_TIMERS_PER_USER
  end

  def timer_limit_reached?
    timers.count >= Timer::MAX_TIMERS_PER_USER
  end

  def timers_remaining
    Timer::MAX_TIMERS_PER_USER - timers.count
  end

  private

  def password_required?
    password_digest.blank? || password.present?
  end
end
