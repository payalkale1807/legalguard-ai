export default function StrategyBuilder({ data }) {

  if (!data) return null;

  return (

    <div className="bg-white p-4 rounded-lg border">

      <h2 className="font-semibold mb-2">

        AI Strategy Builder

      </h2>

      {data.strategy.map((s, i) => (

        <div key={i}>✔ {s}</div>

      ))}

    </div>

  );

}