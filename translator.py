from deep_translator import GoogleTranslator

def translate_text(text: str, target_lang: str):
    try:
        translated = GoogleTranslator(source='auto', target=target_lang).translate(text)
        return {"translated_text": translated}
    except Exception as e:
        print("Error during translation:", e)
        return {"translated_text": f"Error: {str(e)}"}
