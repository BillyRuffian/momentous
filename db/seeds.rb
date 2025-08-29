# This file should ensure the existence of records required to run the application in every environment (production,
# development, test). The code here should be idempotent so that it can be executed at any point in every environment.
# The data can then be loaded with the bin/rails db:seed command (or created alongside the database with db:setup).

# Create a sample user if running in development
if Rails.env.development?
  user = User.find_or_create_by!(email_address: 'demo@example.com') do |u|
    u.password = 'password123'
  end

  # Create sample timers
  [
    { name: 'New Year 2026', due_at: Date.new(2026, 1, 1) },
    { name: 'Summer Vacation', due_at: Date.current + 3.months },
    { name: 'Birthday Party', due_at: Date.current + 45.days },
    { name: 'Wedding Anniversary', due_at: Date.current + 8.months },
    { name: 'Graduation Day', due_at: Date.current + 1.year + 2.months }
  ].each do |timer_attrs|
    user.timers.find_or_create_by!(name: timer_attrs[:name]) do |timer|
      timer.due_at = timer_attrs[:due_at]
    end
  end

  puts "Created demo user (demo@example.com / password123) with #{user.timers.count} sample timers"
end
