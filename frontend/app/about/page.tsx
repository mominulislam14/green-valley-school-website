export default function AboutPage() {
  return (
    <div className="space-y-8">
      <section>
        <h1 className="text-3xl font-bold text-green-800">About Our School</h1>
        <p className="mt-3 max-w-3xl text-gray-700">
          Green Valley School is a fictional school in Rangpur used for this
          practice project. It serves students from Play to Class 10 and
          focuses on strong basics in Bangla, English and Mathematics,
          regular class tests and close communication with guardians.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-green-800">Classes and Fees</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="bg-green-800 text-white">
                <th className="border px-4 py-2">Class</th>
                <th className="border px-4 py-2">Monthly Fee</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border px-4 py-2">Play – Class 5</td>
                <td className="border px-4 py-2">BDT 800</td>
              </tr>
              <tr className="bg-green-50">
                <td className="border px-4 py-2">Class 6 – 8</td>
                <td className="border px-4 py-2">BDT 1,500</td>
              </tr>
              <tr>
                <td className="border px-4 py-2">Class 9 – 10</td>
                <td className="border px-4 py-2">BDT 2,500</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-green-800">Admission Documents</h2>
        <ul className="mt-3 list-disc space-y-1 pl-6 text-gray-700">
          <li>Birth registration copy</li>
          <li>Guardian NID copy</li>
          <li>Previous school leaving certificate</li>
          <li>Recent photo of the student</li>
        </ul>
      </section>
    </div>
  );
}