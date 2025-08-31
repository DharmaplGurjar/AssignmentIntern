from flask import Flask, request, jsonify
from flask_cors import CORS
import json
import os

app = Flask(__name__)
CORS(app)  # React frontend se requests allow karega

DATA_FILE = os.path.join(os.path.dirname(__file__), "sections.json")

# Helper function to load data
def load_sections():
    if os.path.exists(DATA_FILE):
        try:
            with open(DATA_FILE, "r") as f:
                return json.load(f)
        except json.JSONDecodeError:
            # Agar JSON corrupt ho gaya ho
            return {}
    else:
        # Default sections
        return {
            "hero": "This is the hero section content.",
            "about": "This is the about section content."
        }

# Helper function to save data
def save_sections(sections):
    try:
        with open(DATA_FILE, "w") as f:
            json.dump(sections, f, indent=2)
    except Exception as e:
        print("Error saving sections:", e)

# Initial data load
sections = load_sections()

@app.route('/')
def index():
    return "Backend is running!"

@app.route('/get-section', methods=['GET'])
def get_section():
    section_name = request.args.get('section')
    if section_name in sections:
        return jsonify({"section": section_name, "content": sections[section_name]})
    else:
        return jsonify({"error": "Section not found"}), 404

@app.route('/update-section', methods=['POST'])
def update_section():
    data = request.json
    section_name = data.get("section")
    content = data.get("content")

    if section_name and content is not None:
        sections[section_name] = content
        save_sections(sections)
        return jsonify({"success": True, "section": section_name, "content": content})
    else:
        return jsonify({"error": "Invalid request"}), 400

if __name__ == '__main__':
    app.run(debug=True)
