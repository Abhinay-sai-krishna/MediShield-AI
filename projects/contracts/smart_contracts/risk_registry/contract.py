import algopy
from algopy import ARC4Contract, UInt64, BoxMap, Account, String, arc4

class RiskRegistry(ARC4Contract):
    def __init__(self) -> None:
        # BoxMap mapping a hospital's account to its reputation score
        self.hospital_reputation = BoxMap(Account, UInt64)
        # BoxMap mapping a hospital's account to its active/quarantine status
        self.hospital_status = BoxMap(Account, String)

    @arc4.abimethod()
    def initialize_hospital(self, hospital: Account) -> None:
        """Initializes a hospital to the registry with a perfect reputation of 100."""
        self.hospital_reputation[hospital] = UInt64(100)
        self.hospital_status[hospital] = String("Active")

    @arc4.abimethod()
    def audit_log(self, hospital: Account, claim_hash: String, risk_score: UInt64, timestamp: UInt64) -> None:
        """Records an audit log. Punishes reputation if risk score is high."""
        current_rep, exists = self.hospital_reputation.maybe(hospital)
        
        # If the hospital was never initialized, treat it as starting at 100
        if not exists:
            current_rep = UInt64(100)
            
        if risk_score > UInt64(75):
            # Ensure we don't underflow below 0
            if current_rep > UInt64(10):
                current_rep = current_rep - UInt64(10)
            else:
                current_rep = UInt64(0)
            
            self.hospital_reputation[hospital] = current_rep
            
        if current_rep < UInt64(20):
            self.hospital_status[hospital] = String("Quarantine")
        else:
            self.hospital_status[hospital] = String("Active")

    @arc4.abimethod()
    def audit_log_india(self, hospital: Account, claim_hash: String, risk_score: UInt64, fraud_category: String, timestamp: UInt64) -> None:
        """India-specific audit log including fraud category."""
        # Reuse logic for reputation
        self.audit_log(hospital, claim_hash, risk_score, timestamp)
        # Note: fraud_category is passed to ensure it's recorded in the transaction data/logs
