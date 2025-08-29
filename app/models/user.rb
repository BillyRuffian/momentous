class User < ApplicationRecord
  has_secure_password
  has_many :sessions, dependent: :destroy
  has_many :timers, dependent: :destroy

  validates :email_address, presence: true, uniqueness: { case_sensitive: false }, format: { with: URI::MailTo::EMAIL_REGEXP }
  validates :password, presence: true, length: { minimum: 6 }, if: :password_digest_changed?

  normalizes :email_address, with: ->(e) { e.strip.downcase }
end
