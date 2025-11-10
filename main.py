from fastapi import FastAPI, Depends
from app import schemas, translator, models, crud
from app.database import engine, Base, get_db
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session

# Create database tables
Base.metadata.create_all(bind=engine)

app = FastAPI(title="Automatic Translator API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def root():
    return {"message": "Translator API is running"}

@app.post("/translate", response_model=schemas.TranslationResponse)
def translate(request: schemas.TranslationRequest, db: Session = Depends(get_db)):
    result = translator.translate_text(request.text, request.target_lang)
    # Save to database if translation was successful
    if "translated_text" in result:
        crud.create_translation(db, "auto", request.target_lang, request.text, result["translated_text"])
    return result

@app.get("/history")
def get_history(db: Session = Depends(get_db)):
    return crud.get_all_translations(db)
