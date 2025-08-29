class UserPasswordsController < ApplicationController
  before_action :require_authentication

  def edit
  end

  def update
    if Current.user.authenticate(params[:current_password])
      if Current.user.update(password_params)
        redirect_to root_path, notice: 'Password updated successfully.'
      else
        render :edit, status: :unprocessable_entity
      end
    else
      Current.user.errors.add(:current_password, 'is incorrect')
      render :edit, status: :unprocessable_entity
    end
  end

  private

  def password_params
    params.require(:user).permit(:password, :password_confirmation)
  end

  def require_authentication
    redirect_to new_session_path unless Current.user
  end
end
