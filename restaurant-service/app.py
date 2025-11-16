import os
from flask import Flask, request, jsonify
from flask_sqlalchemy import SQLAlchemy
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

DATABASE_URL = os.environ.get("DATABASE_URL")
app.config['SQLALCHEMY_DATABASE_URI'] = DATABASE_URL
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
db = SQLAlchemy(app)

class Restaurant(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(120), nullable=False)
    cuisine = db.Column(db.String(80))
    image = db.Column(db.String(300))

class Menu(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(120), nullable=False)
    price = db.Column(db.Float, nullable=False)
    image = db.Column(db.String(300))
    restaurant_id = db.Column(db.Integer, db.ForeignKey('restaurant.id'), nullable=False)

with app.app_context():
    db.create_all()

# -------------------- GET RESTAURANTS --------------------
@app.route('/restaurants', methods=['GET'])
def get_restaurants():
    rs = Restaurant.query.all()
    return jsonify([
        {"id": r.id, "name": r.name, "cuisine": r.cuisine, "image": r.image}
        for r in rs
    ])

# -------------------- GET MENU --------------------
@app.route('/restaurants/<int:rid>/menu', methods=['GET'])
def get_menu(rid):
    items = Menu.query.filter_by(restaurant_id=rid).all()
    return jsonify([
        {"id": i.id, "name": i.name, "price": i.price, "image": i.image}
        for i in items
    ])

# -------------------- CREATE RESTAURANT --------------------
@app.route('/api/restaurants', methods=['POST'])
def add_restaurant():
    data = request.get_json()
    r = Restaurant(
        name=data['name'],
        cuisine=data.get('cuisine', ''),
        image=data.get('image', '')
    )
    db.session.add(r)
    db.session.commit()
    return jsonify({"id": r.id}), 201

# -------------------- UPDATE RESTAURANT --------------------
@app.route('/api/restaurants/<int:rid>', methods=['PUT', 'PATCH'])
def update_restaurant(rid):
    r = Restaurant.query.get(rid)
    if not r:
        return jsonify({"error": "Restaurant not found"}), 404
    
    data = request.get_json()
    r.name = data.get("name", r.name)
    r.cuisine = data.get("cuisine", r.cuisine)
    r.image = data.get("image", r.image)

    db.session.commit()
    return jsonify({"message": "Restaurant updated"})

# -------------------- DELETE RESTAURANT --------------------
@app.route('/api/restaurants/<int:rid>', methods=['DELETE'])
def delete_restaurant(rid):
    r = Restaurant.query.get(rid)
    if not r:
        return jsonify({"error": "Restaurant not found"}), 404

    Menu.query.filter_by(restaurant_id=rid).delete()
    db.session.delete(r)
    db.session.commit()
    return jsonify({"message": "Restaurant deleted"})

# -------------------- ADD MENU --------------------
@app.route('/api/menu', methods=['POST'])
def add_menu():
    data = request.get_json()
    m = Menu(
        name=data['name'],
        price=data['price'],
        image=data.get('image', ''),
        restaurant_id=data['restaurant_id']
    )
    db.session.add(m)
    db.session.commit()
    return jsonify({"id": m.id}), 201

# -------------------- UPDATE MENU --------------------
@app.route('/api/menu/<int:mid>', methods=['PUT', 'PATCH'])
def update_menu(mid):
    m = Menu.query.get(mid)
    if not m:
        return jsonify({"error": "Menu item not found"}), 404
    
    data = request.get_json()
    m.name = data.get("name", m.name)
    m.price = data.get("price", m.price)
    m.image = data.get("image", m.image)

    db.session.commit()
    return jsonify({"message": "Menu updated"})

# -------------------- DELETE MENU --------------------
@app.route('/api/menu/<int:mid>', methods=['DELETE'])
def delete_menu(mid):
    m = Menu.query.get(mid)
    if not m:
        return jsonify({"error": "Menu item not found"}), 404

    db.session.delete(m)
    db.session.commit()
    return jsonify({"message": "Menu deleted"})

if __name__ == "__main__":
    app.run(host='0.0.0.0', port=5002)
