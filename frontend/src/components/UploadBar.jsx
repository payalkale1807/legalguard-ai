import { analyzeDocument } from "../services/api";

export default function UploadBar({ setData }) {

  const uploadFile = async (file) => {

    const res = await analyzeDocument(file);

    setData(JSON.parse(res.result));

  };

  return (

    <input

      type="file"

      className="border p-2 rounded"

      onChange={(e)=>uploadFile(e.target.files[0])}

    />

  );

}