def check_breach(email):

    if not email:
        return {
            "error": "Email is required"
        }

    breached_keywords = ["test", "admin", "123"]

    count = sum(1 for word in breached_keywords if word in email.lower())

    if count == 0:
        return {
            "breaches": 0,
            "risk": "Low"
        }

    elif count == 1:
        return {
            "breaches": 1,
            "risk": "Medium"
        }

    else:
        return {
            "breaches": count,
            "risk": "High"
        }