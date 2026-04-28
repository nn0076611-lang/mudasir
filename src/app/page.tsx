export default function Home() {
  return (
    <div className="p-6">

      <h1 className="text-3xl font-bold text-center mb-6">
        Our Courses 📚
      </h1>

      <div className="grid sm:grid-cols-2 gap-6">

        {/* Course 1 */}
        <div className="bg-white p-4 rounded shadow">
          <h2 className="text-xl font-semibold mb-2">
            Web Development
          </h2>
          <p className="text-gray-600">
            Learn HTML, CSS, JavaScript and build modern websites.
          </p>
        </div>

        {/* Course 2 */}
        <div className="bg-white p-4 rounded shadow">
          <h2 className="text-xl font-semibold mb-2">
            Python Programming
          </h2>
          <p className="text-gray-600">
            Master Python for automation, data science and more.
          </p>
        </div>

      </div>

    </div>
  );
}