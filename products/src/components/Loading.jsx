export default function Loading() {

  return (

    <div className="flex flex-col justify-center items-center py-20">

      <div className="w-12 h-12 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin">
      </div>

      <p className="text-gray-500 mt-4">
        Loading products...
      </p>

    </div>

  );

}