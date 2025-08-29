class AddBackgroundColorToTimers < ActiveRecord::Migration[8.0]
  def change
    add_column :timers, :background_color, :string
  end
end
