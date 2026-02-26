export default function Insights({ data }) {

  if (!data) return null;

  return (

    <div className="bg-white p-4 rounded-lg border">

      <h2 className="font-semibold mb-2">

        Document Insights

      </h2>

      <p>{data.insights}</p>

    </div>

  );

}