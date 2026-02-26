export default function ClauseAnalysis({ data }) {

  if (!data) return null;

  return (

    <div className="bg-white p-4 rounded-lg border">

      <h2 className="font-semibold mb-2">

        Clause Risk Analysis

      </h2>

      {data.clauses.map((c, index) => (

        <div key={index}

          className="flex justify-between border-b py-2">

          <span>{c.name}</span>

          <span className="text-red-500">

            {c.risk}

          </span>

        </div>

      ))}

    </div>

  );

}