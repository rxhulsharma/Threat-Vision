def analyze_file(file):

    filename = file.filename
    content = file.read()
    size = len(content)
    file.seek(0)

    ext = filename.split(".")[-1].lower()

    risky = ["exe", "bat", "sh", "js"]

    if ext in risky:
        risk = "High"
    elif ext in ["zip", "rar"]:
        risk = "Medium"
    else:
        risk = "Low"

    return {
        "filename": filename,
        "type": ext,
        "size_kb": round(size / 1024, 2),
        "risk": risk
    }