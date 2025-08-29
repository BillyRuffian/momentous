class TimersController < ApplicationController
  before_action :set_timer, only: %i[ show edit update destroy ]

  # GET /timers or /timers.json
  def index
    @timers = Current.user.timers.order(:due_at)
  end

  # GET /timers/1 or /timers/1.json
  def show
  end

  # GET /timers/new
  def new
    if Current.user.timer_limit_reached?
      redirect_to timers_path, alert: "You've reached the maximum of #{Timer::MAX_TIMERS_PER_USER} timers. Please delete some timers before creating new ones."
      return
    end

    @timer = Timer.new
  end

  # GET /timers/1/edit
  def edit
  end

  # POST /timers or /timers.json
  def create
    @timer = Current.user.timers.build(timer_params)

    respond_to do |format|
      if @timer.save
        format.html { redirect_to timers_path, notice: 'Timer was successfully created.' }
        format.json { render :show, status: :created, location: @timer }
      else
        format.html { render :new, status: :unprocessable_entity }
        format.json { render json: @timer.errors, status: :unprocessable_entity }
      end
    end
  end

  # PATCH/PUT /timers/1 or /timers/1.json
  def update
    respond_to do |format|
      if @timer.update(timer_params)
        format.html { redirect_to timers_path, notice: 'Timer was successfully updated.', status: :see_other }
        format.json { render :show, status: :ok, location: @timer }
      else
        format.html { render :edit, status: :unprocessable_entity }
        format.json { render json: @timer.errors, status: :unprocessable_entity }
      end
    end
  end

  # DELETE /timers/1 or /timers/1.json
  def destroy
    @timer.destroy!

    respond_to do |format|
      format.html { redirect_to timers_path, notice: 'Timer was successfully destroyed.', status: :see_other }
      format.json { head :no_content }
    end
  end

  private
    # Use callbacks to share common setup or constraints between actions.
    def set_timer
      @timer = Timer.find(params.expect(:id))
    end

    # Only allow a list of trusted parameters through.
    def timer_params
      params.expect(timer: [ :name, :due_at, :background_color ])
    end
end
