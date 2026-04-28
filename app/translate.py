import json
import time
import os
from deep_translator import GoogleTranslator
import re

source_file = "src/locales/en.json"
target_langs = {
    "fr": "french",
    "es": "spanish",
    "de": "german",
    "nl": "dutch",
    "it": "italian",
    "lb": "luxembourgish"
}

with open(source_file, "r", encoding="utf-8") as f:
    en_data = json.load(f)

def collect_missing(data, existing_data, path, missing_list):
    if isinstance(data, dict):
        for k, v in data.items():
            existing_v = existing_data.get(k) if isinstance(existing_data, dict) else None
            collect_missing(v, existing_v, path + [k], missing_list)
    elif isinstance(data, list):
        if not isinstance(existing_data, list) or len(existing_data) != len(data):
            for i, v in enumerate(data):
                collect_missing(v, None, path + [i], missing_list)
        else:
            for i, (v, existing_v) in enumerate(zip(data, existing_data)):
                collect_missing(v, existing_v, path + [i], missing_list)
    elif isinstance(data, str):
        if not (existing_data and isinstance(existing_data, str) and existing_data != data and existing_data != ""):
            if data.strip():
                missing_list.append((path, data))

def set_value(data, path, value):
    for key in path[:-1]:
        data = data[key]
    data[path[-1]] = value

def clone_structure(data):
    if isinstance(data, dict):
        return {k: clone_structure(v) for k, v in data.items()}
    elif isinstance(data, list):
        return [clone_structure(v) for v in data]
    return data

def translate_lang(lang_code, lang_name):
    target_file = f"src/locales/{lang_code}.json"
    print(f"Translating to {lang_name} ({lang_code})...")
    
    existing_data = {}
    if os.path.exists(target_file):
        with open(target_file, "r", encoding="utf-8") as f:
            try:
                existing_data = json.load(f)
            except json.JSONDecodeError:
                existing_data = {}
            
    missing_list = []
    collect_missing(en_data, existing_data, [], missing_list)
    
    if not missing_list:
        print("Nothing to translate.")
        return
        
    print(f"Found {len(missing_list)} missing items.")
    
    translator = GoogleTranslator(source='en', target=lang_code)
    
    new_data = clone_structure(existing_data)
    
    # Ensure structure matches en_data
    def ensure_structure(en_val, curr_val):
        if isinstance(en_val, dict):
            if not isinstance(curr_val, dict):
                curr_val = {}
            for k, v in en_val.items():
                curr_val[k] = ensure_structure(v, curr_val.get(k))
            return curr_val
        elif isinstance(en_val, list):
            if not isinstance(curr_val, list) or len(curr_val) != len(en_val):
                curr_val = [None]*len(en_val)
            for i, v in enumerate(en_val):
                curr_val[i] = ensure_structure(v, curr_val[i])
            return curr_val
        return curr_val if curr_val is not None else en_val
        
    new_data = ensure_structure(en_data, new_data)
    
    texts_to_translate = [item[1] for item in missing_list]
    batch_size = 50
    translated_texts = []
    
    for i in range(0, len(texts_to_translate), batch_size):
        batch = texts_to_translate[i:i+batch_size]
        try:
            res = translator.translate_batch(batch)
            translated_texts.extend(res)
            time.sleep(1)
        except Exception as e:
            print(f"Error in batch: {e}")
            for text in batch:
                try:
                    time.sleep(0.5)
                    translated_texts.append(translator.translate(text))
                except:
                    translated_texts.append(text)
                    
    for (path, orig), translated in zip(missing_list, translated_texts):
        translated = re.sub(r'\{\{\s*(.*?)\s*\}\}', r'{{\1}}', translated)
        set_value(new_data, path, translated)
        
    with open(target_file, "w", encoding="utf-8") as f:
        json.dump(new_data, f, ensure_ascii=False, indent=2)
    print(f"Saved {target_file}")

for lang_code, lang_name in target_langs.items():
    translate_lang(lang_code, lang_name)

print("All translations completed.")
