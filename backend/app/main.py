from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware

from .pdf import extract_text
from .ai import analyze_document

app = FastAPI()

# VERY IMPORTANT
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/analyze")
async def analyze(file: UploadFile = File(...)):

    content = await file.read()

    text = extract_text(content)

    result = analyze_document(text)

    return {"result": result}