from flask import Flask, jsonify
from flask_cors import CORS
import pyodbc

app = Flask(__name__)
CORS(app)

def get_db_connection():
    try:
        conn_str = (
            'DRIVER={ODBC Driver 17 for SQL Server};'
            'SERVER=localhost\\SQLEXPRESS;'
            'DATABASE=InternetscopyDB;'
            'Trusted_Connection=yes;'
        )
        return pyodbc.connect(conn_str)
    except Exception as e:
        print(f"Baza bağlantısı xətası: {e}")
        return None

@app.route('/api/bubbles')
def get_bubbles():
    conn = get_db_connection()
    if conn is None:
        return jsonify({"error": "Məlumat bazasına qoşulmaq mümkün olmadı"}), 500

    try:
        cursor = conn.cursor()
        query = "SELECT category_name, research_year, effort_level, strategic_value FROM ResearchData"
        cursor.execute(query)
        rows = cursor.fetchall()
        
        final_data = []
        for row in rows:
            cat_name = str(row[0]).strip() if row[0] else "Unknown"
            year = int(row[1]) if row[1] else 2000
            effort = float(row[2]) if row[2] is not None else 1.0
            strategic_val = float(row[3]) if row[3] is not None else 0.0

            # EFFORT = BUBBLE SAYI (sıxlıq)
            # effort_level nə qədər böyükdürsə, o qədər çox bubble
            bubble_count = max(1, int(effort))
            
            for _ in range(bubble_count):
                final_data.append({
                    "category": cat_name,
                    "year": year,
                    "strategic_value": strategic_val,  # RƏNG + ÖLÇÜ üçün istifadə olunacaq
                })
        
        cursor.close()
        conn.close()
        print(f"Ümumi bubble sayı: {len(final_data)}")
        return jsonify(final_data)

    except Exception as e:
        print(f"Data emalı xətası: {e}")
        return jsonify({"error": str(e)}), 500

@app.route('/api/health')
def health_check():
    return jsonify({"status": "healthy"})

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)