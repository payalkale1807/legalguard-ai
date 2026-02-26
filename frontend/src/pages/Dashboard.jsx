import { useState } from "react";
import UploadBar from "../components/UploadBar";

export default function Dashboard() {

  const [data, setData] = useState(null);

  return (

    <div className="min-h-screen bg-gray-50">

      {/* Navbar */}

      <div className="flex justify-between items-center px-8 py-4 bg-white border-b">

        <h1 className="text-xl font-semibold text-blue-600">

          LegalGuard AI

        </h1>

        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg">

          Download Report

        </button>

      </div>


      {/* Upload */}

      <div className="p-8">

        <div className="bg-white p-6 rounded-lg border mb-6">

          <UploadBar setData={setData} />

        </div>


        {data && (

        <>

        {/* Contract Title */}

        <div className="mb-6">

          <h2 className="text-2xl font-semibold">

            {data.document_type}

          </h2>

        </div>


        <div className="grid grid-cols-3 gap-6">


        {/* LEFT */}

        <div className="col-span-2 space-y-6">


        {/* Clause Risk Analysis */}

        <div className="bg-white p-6 rounded-lg border">

          <h3 className="font-semibold mb-4">

            Clause Risk Analysis

          </h3>

          <table className="w-full">

            <thead>

              <tr className="text-left text-gray-500">

                <th>Clause</th>
                <th>Risk</th>

              </tr>

            </thead>

            <tbody>

              {data.clauses.map((c,i)=>(
                <tr key={i} className="border-t">

                  <td className="py-2">{c.name}</td>

                  <td className="py-2 text-red-500">

                    {c.risk}

                  </td>

                </tr>
              ))}

            </tbody>

          </table>

        </div>


        {/* Contract Summary */}

        <div className="bg-white p-6 rounded-lg border">

          <h3 className="font-semibold mb-4">

            Contract Summary

          </h3>

          <p>{data.summary}</p>

        </div>


        {/* Fraud */}

        <div className="bg-white p-6 rounded-lg border">

          <h3 className="font-semibold mb-4">

            Fraud Detection

          </h3>

          <p>{data.fraud_detection}</p>

        </div>


        </div>


        {/* RIGHT PANEL */}

        <div className="space-y-6">


        {/* Strategy */}

        <div className="bg-white p-6 rounded-lg border">

          <h3 className="font-semibold mb-4">

            AI Strategy Builder

          </h3>

          {data.strategy.map((s,i)=>(

            <div key={i} className="mb-2">

              ✔ {s}

            </div>

          ))}

        </div>


        {/* Insights */}

        <div className="bg-white p-6 rounded-lg border">

          <h3 className="font-semibold mb-4">

            Document Insights

          </h3>

          <p>{data.insights}</p>

        </div>


        </div>


        </div>

        </>

        )}

      </div>

    </div>

  );

}