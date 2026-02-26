export default function FraudDetection({ data }) {

  if (!data) return null;

  return (

    <div className="bg-white p-4 rounded-lg border">

      <h2 className="font-semibold mb-2">

        Fraud Detection

      </h2>

      <p>{data.fraud_detection}</p>

    </div>

  );

}