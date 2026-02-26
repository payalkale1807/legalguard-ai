export default function SummaryCard({ data }) {

  if (!data) return null;

  return (

    <div className="bg-white p-4 rounded-lg border">

      <h2 className="font-semibold mb-2">

        {data.document_type}

      </h2>

      <p>{data.summary}</p>

    </div>

  );

}