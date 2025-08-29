class DebugController < ApplicationController
  allow_unauthenticated_access only: [ :test ] if Rails.env.development?

  def test
    render layout: false
  end
end
