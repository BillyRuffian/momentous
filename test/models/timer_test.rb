require 'test_helper'

class TimerTest < ActiveSupport::TestCase
  def setup
    @user = users(:one)
    @timer = Timer.new(name: 'Test Timer', due_at: Date.current + 1.year, user: @user)
  end

  test 'should be valid with valid attributes' do
    assert @timer.valid?
  end

  test 'should require name' do
    @timer.name = nil
    assert_not @timer.valid?
  end

  test 'should require due_at' do
    @timer.due_at = nil
    assert_not @timer.valid?
  end

  test 'should require user' do
    @timer.user = nil
    assert_not @timer.valid?
  end

  test 'countdown should return correct values for future date' do
    @timer.due_at = Date.current + 1.year + 2.months + 15.days
    countdown = @timer.countdown

    assert_equal 1, countdown[:years]
    assert_equal 2, countdown[:months]
    assert_equal 15, countdown[:days]
    assert_equal false, countdown[:expired]
  end

  test 'should be expired for past date' do
    @timer.due_at = Date.current - 1.day
    assert @timer.expired?
    assert @timer.countdown[:expired]
  end

  test 'countdown_text should format properly' do
    @timer.due_at = Date.current + 1.year + 1.month + 1.day
    expected_text = '1 year, 1 month, 1 day'
    assert_equal expected_text, @timer.countdown_text
  end

  test 'countdown_text should return Expired for past dates' do
    @timer.due_at = Date.current - 1.day
    assert_equal 'Expired', @timer.countdown_text
  end

  test 'countdown_text should handle pluralization' do
    @timer.due_at = Date.current + 2.years + 3.months + 5.days
    expected_text = '2 years, 3 months, 5 days'
    assert_equal expected_text, @timer.countdown_text
  end
end
