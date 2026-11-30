export default function ErrorMessage({ error, onRetry }) {

  return (

    <div className="bg-red-50 border border-red-200 rounded-2xl p-8 text-center">

      <h2 className="text-xl font-bold text-red-600">
        Something went wrong!
      </h2>

      <p className="text-gray-600 mt-2">
        {error}
      </p>

      <button
        onClick={onRetry}
        className="mt-5 bg-red-600 text-white px-6 py-3 rounded-xl hover:bg-red-700 transition"
      >
        Try Again
      </button>

    </div>

  );

}