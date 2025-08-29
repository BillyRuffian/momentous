require 'test_helper'

class TimersControllerTest < ActionDispatch::IntegrationTest
  setup do
    @timer = timers(:one)
    @user = users(:one)
    sign_in_as(@user)
  end

  test 'should get index' do
    get timers_url
    assert_response :success
  end

  test 'should get new' do
    get new_timer_url
    assert_response :success
  end

  test 'should create timer' do
    assert_difference('Timer.count') do
      post timers_url, params: { timer: { due_at: @timer.due_at, name: 'New Timer' } }
    end

    assert_redirected_to timer_url(Timer.last)
  end

  test 'should show timer' do
    get timer_url(@timer)
    assert_response :success
  end

  test 'should get edit' do
    get edit_timer_url(@timer)
    assert_response :success
  end

  test 'should update timer' do
    patch timer_url(@timer), params: { timer: { due_at: @timer.due_at, name: 'Updated Timer' } }
    assert_redirected_to timer_url(@timer)
  end

  test 'should destroy timer' do
    assert_difference('Timer.count', -1) do
      delete timer_url(@timer)
    end

    assert_redirected_to timers_url
  end
end
