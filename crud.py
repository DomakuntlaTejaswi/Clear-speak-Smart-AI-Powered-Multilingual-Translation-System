# app/crud.py
from sqlalchemy.orm import Session
from . import models

def create_translation(db: Session, source_lang: str, target_lang: str, original_text: str, translated_text: str):
    translation = models.TranslationHistory(
        source_lang=source_lang,
        target_lang=target_lang,
        original_text=original_text,
        translated_text=translated_text
    )
    db.add(translation)
    db.commit()
    db.refresh(translation)
    return translation

def get_all_translations(db: Session):
    return db.query(models.TranslationHistory).all()
