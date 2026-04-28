import json
import os
import re
from deep_translator import GoogleTranslator

# Languages: French, Spanish, German, Dutch, Italian, Luxembourgish
TARGET_LANGUAGES = ['fr', 'es', 'de', 'nl', 'it', 'lb']

def translate_dict(d, translator, target_lang):
    translated = {}
    for key, value in d.items():
        if isinstance(value, dict):
            translated[key] = translate_dict(value, translator, target_lang)
        elif isinstance(value, str):
            # Temporarily replace {{var}} with something safe if needed, 
            # but Google Translate usually leaves {{var}} alone or adds spaces.
            # We'll just translate and fix spaces around {{ var }}
            try:
                # If the string is empty
                if not value.strip():
                    translated[key] = value
                    continue
                
                res = translator.translate(value)
                # Fix {{ var }} back to {{var}}
                res = re.sub(r'\{\{\s*(\w+)\s*\}\}', r'{{\1}}', res)
                # Fix <1> tags
                res = re.sub(r'<\s*1\s*>', '<1>', res)
                res = re.sub(r'<\s*/\s*1\s*>', '</1>', res)
                translated[key] = res
            except Exception as e:
                print(f"Error translating '{value}': {e}")
                translated[key] = value
        else:
            translated[key] = value
    return translated

def main():
    base_path = os.path.join('app', 'src', 'locales')
    en_file = os.path.join(base_path, 'en.json')
    
    with open(en_file, 'r', encoding='utf-8') as f:
        en_data = json.load(f)
        
    for lang in TARGET_LANGUAGES:
        print(f"Translating to {lang}...")
        try:
            translator = GoogleTranslator(source='en', target=lang)
            translated_data = translate_dict(en_data, translator, lang)
            
            out_file = os.path.join(base_path, f'{lang}.json')
            with open(out_file, 'w', encoding='utf-8') as f:
                json.dump(translated_data, f, ensure_ascii=False, indent=2)
            print(f"Saved {out_file}")
        except Exception as e:
            print(f"Failed to translate for {lang}: {e}")

if __name__ == '__main__':
    main()
