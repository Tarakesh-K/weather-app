export const CitySearch = (): React.JSX.Element => {
  return (
    <div className="relative">
      <input
        type="text"
        placeholder="Search city..."
        className="border border-gray-300 rounded-full py-2 px-4 w-48 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
      />
      <button className="absolute right-0 top-0 mt-2 mr-3 text-gray-500 hover:text-gray-700 transition-colors">
        🔍
      </button>
    </div>
  );
};
