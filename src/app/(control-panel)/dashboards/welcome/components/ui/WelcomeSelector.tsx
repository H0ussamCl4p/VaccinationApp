function WelcomeSelector() {
  return (
    <div className="flex flex-col items-center text-center">
      <h2 className="text-2xl font-bold mb-4" role="heading" aria-level={2}>
        Welcome to Our Dashboard!
      </h2>
      <p className="text-lg text-gray-600 mb-6">
        Explore the features and get started with your journey.
      </p>
      <button
        className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2"
        onClick={() => alert("Let's Get Started!")}
        aria-label="Get Started"
      >
        Get Started
      </button>
    </div>
  );
}

export default WelcomeSelector;
