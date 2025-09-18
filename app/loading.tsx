export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center space-y-4">
        <div className="jar-container">
          <div className="w-32 h-40 bg-gradient-to-b from-blue-200 to-blue-400 rounded-lg animate-pulse jar-glow">
            <div className="absolute inset-x-0 top-0 h-4 bg-gray-300 rounded-t-lg"></div>
            <div className="absolute inset-x-0 top-4 bottom-4 bg-gradient-to-b from-transparent to-blue-300 rounded-lg opacity-50"></div>
          </div>
        </div>
        <p className="text-lg font-semibold text-gray-600">Loading your savings...</p>
      </div>
    </div>
  );
}
