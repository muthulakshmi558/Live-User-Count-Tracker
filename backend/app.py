from flask import Flask, jsonify
from flask_cors import CORS
import random

app = Flask(__name__)
CORS(app)

# Start with a count
user_count = 100

@app.route('/api/users/count')
def get_user_count():
    global user_count
    # Simulate random new users
    increment = random.choice([0, 0, 1, 1, 2])  # sometimes increases
    user_count += increment
    return jsonify({"count": user_count})

if __name__ == '__main__':
    app.run(debug=True)
