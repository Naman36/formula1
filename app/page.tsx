import Link from "next/link";

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <div className="racing-gradient">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Formula 1 Analysis
            </h1>
            <p className="text-xl md:text-2xl text-f1-silver mb-8 max-w-2xl mx-auto">
              Comprehensive race data, statistics, and insights from the world of Formula 1
            </p>
            <div className="flex justify-center gap-4">
              <Link href="/meetings" className="btn-primary text-lg">
                View Race Calendar
              </Link>
              <button className="btn-secondary text-lg">
                Explore Stats
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="card racing-stripe">
            <div className="pl-4">
              <h3 className="text-2xl font-bold mb-3">Race Calendar</h3>
              <p className="text-f1-silver">
                Complete schedule of all Formula 1 races, including practice sessions, qualifying, and race times
              </p>
            </div>
          </div>
          
          <div className="card racing-stripe">
            <div className="pl-4">
              <h3 className="text-2xl font-bold mb-3">Live Data</h3>
              <p className="text-f1-silver">
                Real-time data from OpenF1 API with automatic synchronization and updates
              </p>
            </div>
          </div>
          
          <div className="card racing-stripe">
            <div className="pl-4">
              <h3 className="text-2xl font-bold mb-3">Advanced Analysis</h3>
              <p className="text-f1-silver">
                Deep insights with filtering, comparisons, and interactive visualizations (coming soon)
              </p>
            </div>
          </div>
        </div>

        {/* Stats Preview */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold mb-8 text-center">Quick Stats</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-f1-darkGray rounded-lg p-6 text-center border-l-4 border-f1-red">
              <div className="text-4xl font-bold text-f1-red mb-2">23</div>
              <div className="text-f1-silver">Races in 2024</div>
            </div>
            <div className="bg-f1-darkGray rounded-lg p-6 text-center border-l-4 border-f1-red">
              <div className="text-4xl font-bold text-f1-red mb-2">21</div>
              <div className="text-f1-silver">Countries</div>
            </div>
            <div className="bg-f1-darkGray rounded-lg p-6 text-center border-l-4 border-f1-red">
              <div className="text-4xl font-bold text-f1-red mb-2">20</div>
              <div className="text-f1-silver">Drivers</div>
            </div>
            <div className="bg-f1-darkGray rounded-lg p-6 text-center border-l-4 border-f1-red">
              <div className="text-4xl font-bold text-f1-red mb-2">10</div>
              <div className="text-f1-silver">Teams</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

