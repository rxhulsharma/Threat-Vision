# utils/risk_engine.py

class RiskEngine:
    def __init__(self):
        self.score = 0

    def add_risk(self, severity):
        self.score += severity

    def get_level(self):
        if self.score < 30:
            return "LOW"
        elif self.score < 60:
            return "MEDIUM"
        elif self.score < 80:
            return "HIGH"
        else:
            return "CRITICAL"