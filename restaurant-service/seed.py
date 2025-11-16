# restaurant-service/seed.py
import os
from app import db, Restaurant, Menu  # make sure app.py is in same folder and exports models

print("✅ PostgreSQL connected — tables created!")
print("🌱 Seeding database...")

# clean existing restaurant/menu
Menu.query.delete()
Restaurant.query.delete()
db.session.commit()

r1 = Restaurant(name="R1 Biryani House", cuisine="Biryani", image="r1.jpeg")
r2 = Restaurant(name="R2 Dosa Point", cuisine="South Indian", image="r2.avif")
r3 = Restaurant(name="R3 Pizza Hub", cuisine="Italian", image="r3.avif")
db.session.add_all([r1, r2, r3])
db.session.commit()

db.session.add_all([
    Menu(name="Chicken Biryani", price=150, restaurant_id=r1.id),
    Menu(name="Veg Biryani", price=120, restaurant_id=r1.id),
    Menu(name="Idli", price=40, restaurant_id=r2.id),
    Menu(name="Masala Dosa", price=60, restaurant_id=r2.id),
    Menu(name="Pepperoni Pizza", price=250, restaurant_id=r3.id),
    Menu(name="Paneer Pizza", price=220, restaurant_id=r3.id),
])
db.session.commit()

print("🌱 Seeding complete!")
