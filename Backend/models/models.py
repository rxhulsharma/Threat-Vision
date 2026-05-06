from pymongo import MongoClient

# Connect to MongoDB
client = MongoClient("mongodb://localhost:27017/")

# Create / Use database
db = client["threat_vision"]

# Collections
users_collection = db["users"]

print("MongoDB connected successfully")