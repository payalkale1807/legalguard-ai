export async function analyzeDocument(file) {

  try {

    console.log("Sending file to backend...");

    const formData = new FormData();

    formData.append("file", file);

    const response = await fetch("http://localhost:8000/analyze", {

      method: "POST",

      body: formData

    });

    console.log("Status:", response.status);

    if (!response.ok) {

      const text = await response.text();

      throw new Error(text);

    }

    const data = await response.json();

    console.log("Backend response:", data);

    return data;

  }

  catch (error) {

    console.error("API ERROR:", error);

    alert("Backend connection failed. Check console.");

    throw error;

  }

}