export default function CategoryFilter({
  categories,
  category,
  setCategory
}) {

  return (

    <select
      value={category}
      onChange={(e) => setCategory(e.target.value)}
      className="w-full md:w-64 border border-gray-200 rounded-xl px-4 py-3 bg-white outline-none focus:ring-2 focus:ring-indigo-500"
    >

      <option value="all">
        All Categories
      </option>

      {categories.map((cat) => (

        <option key={cat} value={cat}>
          {cat}
        </option>

      ))}

    </select>

  );

}