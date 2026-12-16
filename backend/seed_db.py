import firebase_admin
from firebase_admin import credentials, firestore
import os

# Initialize Firebase Admin
key_path = "serviceAccountKey.json"
if not os.path.exists(key_path):
    print(f"Error: {key_path} not found. Please ensure it exists in the backend directory.")
    exit(1)

cred = credentials.Certificate(key_path)
firebase_admin.initialize_app(cred)
db = firestore.client()

def seed_data():
    print("Seeding Moment Maker Database...")

    # 1. Global Settings
    config_ref = db.collection("app_config").document("wishbit_settings")
    config_data = {
        "welcome_bonus": 500,
        "ref_signup_bonus": 200,
        "referral_reward": 300,
        "daily_bonus": 50,
        "milestone_unit_reward": 50,
        "default_template_price": 0
    }
    config_ref.set(config_data)
    print("Seeded app_config/wishbit_settings")

    # 2. Template Info (Prices)
    templates = [
        {"id": "birthday-mosaic", "price": 0},
        {"id": "chic-compliment", "price": 1499},
        {"id": "pearl-glow-birthday", "price": 599},
        {"id": "charming-proposal", "price": 599},
        {"id": "imperial-friendship", "price": 0},
        {"id": "missing-motif", "price": 599},
        {"id": "cherry-blossom-proposal", "price": 1499},
        {"id": "heartfelt-remembrance", "price": 1499},
        {"id": "happy-new-year", "price": 1499},
        {"id": "royal-wedding-invite", "price": 399}
    ]

    for t in templates:
        t_ref = db.collection("templates_info").document(t["id"])
        t_ref.set({"price": t["price"]}, merge=True)
        print(f"Seeded price for {t['id']}: {t['price']}")

    # 3. Wishbit Packs (single source of truth for pricing)
    packs = [
        {"id": "pack_25",   "amount": 50,   "price": 25,  "active": True},
        {"id": "pack_50",   "amount": 100,   "price": 50,  "active": True, "discount": 2},
        {"id": "pack_100",  "amount": 200,  "price": 100, "active": True, "discount": 11},
        {"id": "pack_250",  "amount": 500,  "price": 250, "active": True, "discount": 20},
        {"id": "pack_500",  "amount": 1000,  "price": 500, "active": True, "discount": 30},
        {"id": "pack_1000", "amount": 2000, "price": 1000, "active": True, "discount": 40},
        {"id": "pack_20000", "amount": 20000, "price": 10000, "active": True, "discount": 50},
    ]
    packs_ref = db.collection("app_config").document("wishbit_packs")
    packs_ref.set({"packs": packs})
    print("Seeded app_config/wishbit_packs")

    print("\nSeeding Complete! Your Wishbit system is ready.")

if __name__ == "__main__":
    seed_data()
