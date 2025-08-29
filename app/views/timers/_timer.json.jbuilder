json.extract! timer, :id, :name, :due_at, :created_at, :updated_at
json.url timer_url(timer, format: :json)
json.countdown timer.countdown
json.countdown_text timer.countdown_text
json.expired timer.expired?
