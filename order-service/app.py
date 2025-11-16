# order-service/app.py
import os, json, requests
from flask import Flask, request, jsonify
from flask_sqlalchemy import SQLAlchemy
from functools import wraps

app = Flask(__name__)
DATABASE_URL = os.environ.get("DATABASE_URL")
AUTH_SERVICE_URL = os.environ.get("AUTH_SERVICE_URL", "http://swiggy-auth:5001")
RESTAURANT_SERVICE_URL = os.environ.get("RESTAURANT_SERVICE_URL", "http://swiggy-restaurant:5002")
app.config['SQLALCHEMY_DATABASE_URI'] = DATABASE_URL
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
db = SQLAlchemy(app)

class Order(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, nullable=False)
    items = db.Column(db.Text, nullable=False)  # JSON string
    total = db.Column(db.Float, nullable=False)
    status = db.Column(db.String(50), default="placed")

with app.app_context():
    db.create_all()

def require_token(func):
    @wraps(func)
    def wrapper(*args, **kwargs):
        auth = request.headers.get("Authorization", "")
        token = None
        if auth.startswith("Bearer "):
            token = auth.split(" ",1)[1]
        if not token:
            return jsonify({"error":"missing token"}), 401
        try:
            r = requests.post(f"{AUTH_SERVICE_URL}/verify", json={"token": token}, timeout=3)
            if r.status_code != 200:
                return jsonify({"error":"invalid token"}), 401
            request.user = r.json().get("user")
        except Exception:
            return jsonify({"error":"auth service unreachable"}), 503
        return func(*args, **kwargs)
    return wrapper

@app.route('/orders', methods=['POST'])
@require_token
def place_order():
    data = request.get_json()
    user = request.user
    if not data.get("items") or not data.get("total"):
        return jsonify({"message":"Invalid order"}), 400
    o = Order(user_id=user['id'], items=json.dumps(data['items']), total=float(data['total']))
    db.session.add(o); db.session.commit()
    return jsonify({"id": o.id, "status": o.status}), 201

@app.route('/orders/<int:user_id>', methods=['GET'])
@require_token
def get_orders(user_id):
    # allow user to fetch their own orders or admin
    user = request.user
    if user['id'] != user_id and not user.get("is_admin"):
        return jsonify({"error":"forbidden"}), 403
    orders = Order.query.filter_by(user_id=user_id).order_by(Order.id.desc()).all()
    res = []
    for o in orders:
        res.append({"id": o.id, "user_id": o.user_id, "items": json.loads(o.items), "total": o.total, "status": o.status})
    return jsonify(res)

@app.route('/orders/<int:order_id>', methods=['PATCH'])
@require_token
def update_order(order_id):
    user = request.user
    o = Order.query.get(order_id)
    if not o: return jsonify({"error":"Order not found"}), 404
    # only owner or admin
    if o.user_id != user['id'] and not user.get("is_admin"):
        return jsonify({"error":"forbidden"}), 403
    data = request.get_json()
    if 'status' in data:
        o.status = data['status']
    if 'items' in data:
        o.items = json.dumps(data['items'])
    if 'total' in data:
        o.total = float(data['total'])
    db.session.commit()
    return jsonify({"message":"Order updated"})

@app.route('/orders/<int:order_id>', methods=['DELETE'])
@require_token
def delete_order(order_id):
    user = request.user
    o = Order.query.get(order_id)
    if not o: return jsonify({"error":"Order not found"}), 404
    if o.user_id != user['id'] and not user.get("is_admin"):
        return jsonify({"error":"forbidden"}), 403
    db.session.delete(o); db.session.commit()
    return jsonify({"message":"Order deleted"})

if __name__ == "__main__":
    app.run(host='0.0.0.0', port=5003)
