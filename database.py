import sqlite3
import os

DB_PATH = os.path.join(os.path.dirname(__file__), "rcloud.db")

def get_db_connection():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    conn = get_db_connection()
    cursor = conn.cursor()
    
    # Testimonials table
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS testimonials (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            role TEXT NOT NULL,
            company TEXT NOT NULL,
            comment TEXT NOT NULL,
            rating INTEGER NOT NULL,
            image_url TEXT
        )
    """)
    
    # Contact submissions table
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS contacts (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT NOT NULL,
            project_type TEXT NOT NULL,
            message TEXT NOT NULL,
            submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    """)
    
    # Pre-populate testimonials if empty
    cursor.execute("SELECT COUNT(*) FROM testimonials")
    if cursor.fetchone()[0] == 0:
        testimonials = [
            ("Sarah Jenkins", "VP of Engineering", "ApexFlow", "Rcloud transformed our infrastructure. Their serverless computing models reduced our cloud spend by 42% in just two months.", 5, "SJ"),
            ("Michael Chen", "Founder & CTO", "Vertex AI", "The auto-scaling capabilities are incredibly robust. We experienced a traffic spike of 500% during a product launch, and Rcloud handled it without a single millisecond of downtime.", 5, "MC"),
            ("Elena Rostova", "Head of Security", "SafePay", "Security and compliance were our top priorities. Rcloud's zero-trust networking architecture and integrated audit logs made our security audits a breeze.", 5, "ER"),
            ("Marcus Aurelius", "Principal Architect", "Nova Nexus", "Deploying with Rcloud is a breeze. Their developer CLI and Git integrations speed up our deployment pipeline tenfold.", 5, "MA")
        ]
        cursor.executemany("""
            INSERT INTO testimonials (name, role, company, comment, rating, image_url)
            VALUES (?, ?, ?, ?, ?, ?)
        """, testimonials)
        
    conn.commit()
    conn.close()

def get_all_testimonials():
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("SELECT name, role, company, comment, rating, image_url FROM testimonials")
    rows = cursor.fetchall()
    conn.close()
    
    testimonials = []
    for row in rows:
        testimonials.append({
            "name": row["name"],
            "role": row["role"],
            "company": row["company"],
            "comment": row["comment"],
            "rating": row["rating"],
            "image_url": row["image_url"]
        })
    return testimonials

def insert_contact(name, email, project_type, message):
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("""
        INSERT INTO contacts (name, email, project_type, message)
        VALUES (?, ?, ?, ?)
    """, (name, email, project_type, message))
    conn.commit()
    conn.close()
