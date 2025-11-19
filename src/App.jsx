import React from "react";

export default function App() {
  return (
    <div 
      className="min-h-screen bg-gray-100 p-4 flex items-center justify-center"
      // Mobile-first: flex container centers content by default on all screen sizes
    >

      <div 
        className="w-full max-w-3xl bg-white p-6 rounded-xl shadow"
        // Mobile-first: container width 100% on small screens, max-width on larger screens
      >

        <h1 className="text-2xl font-bold mb-6 text-center">
          Mobile-First Tailwind + React Example
          {/* Text size and centering are mobile-first by default */}
        </h1>

        <div 
          className="grid grid-cols-1 gap-4 lg:grid-cols-2"
          // Mobile-first: stacked single column on mobile
          // lg:grid-cols-2: 2 columns on large screens (≥1024px)
        >

          <div className="p-4 bg-indigo-100 rounded-lg">
            <h2 className="text-lg font-semibold mb-2">Box One</h2>
            <p className="text-gray-700 text-sm lg:text-base">
              Stacked on mobile; moves to the left on desktop.
              {/* text-sm is default for mobile, lg:text-base increases text on large screens */}
            </p>
          </div>

          <div className="p-4 bg-indigo-200 rounded-lg">
            <h2 className="text-lg font-semibold mb-2">Box Two</h2>
            <p className="text-gray-700 text-sm lg:text-base">
              Default mobile layout; upgraded on larger screens.
              {/* Again, text-sm for mobile, lg:text-base for larger screens */}
            </p>
          </div>

        </div>
        {/* Mobile-first: grid is stacked by default, changes to 2 columns at lg breakpoint */}

      </div>
      {/* Mobile-first: container fills width on small screens, centered */}
      
    </div>
    // Main container is mobile-first and centers content by default
  );
}
