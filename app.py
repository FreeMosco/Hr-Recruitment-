
from fastapi import FastAPI
from pydantic import BaseModel
import spacy

app = FastAPI()
nlp = spacy.load("en_core_web_sm")

class Resume(BaseModel):
    text: str

@app.post("/parse_resume")
def parse_resume(resume: Resume):
    doc = nlp(resume.text)
    skills = [ent.text for ent in doc.ents if ent.label_ in ["ORG", "PRODUCT", "SKILL"]]
    return {"skills": skills, "tokens": [token.text for token in doc]}
