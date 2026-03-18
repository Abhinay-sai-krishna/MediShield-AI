# 🛡️ MediShield AI: Comprehensive System Manifest & Feature Blueprint

MediShield AI is a state-of-the-art, **Agentic AI & Blockchain** platform designed to eliminate medical insurance fraud in the Indian healthcare ecosystem. It combines the reasoning of **Llama 4 Scout** with the immutability of **Algorand Soulbound Certificates** to create a trustless audit layer.

---

## 🏗️ 1. Multi-Agent Fraud Engine (The "Cortex")
The heart of MediShield AI is an ensemble of specialized AI agents that collaboratively audit every claim.

### 🔬 Medical Consistency Agent (`LlamaMedicalAgent`)
*   **Role**: Chief Medical Officer.
*   **Logic**: Uses **Llama 3.1 8B** to perform a "clinical sanity check."
*   **Feature**: Compares the ICD-10 Diagnosis (e.g., E11.9 Diabetes) against the Procedure Category (e.g., Cardiac Surgery). If medical literature suggests these don't align, it flags a "Clinical Mismatch."

### 💸 Package Rate Specialist (`LlamaFinancialAgent`)
*   **Role**: Senior Insurance Auditor.
*   **Logic**: Audits Indian-specific billing patterns (Tier-1 city benchmarks).
*   **Features**:
    *   **Price Gouging Detection**: Flags bills exceeding historical package rates.
    *   **Consumable Loading**: Identifies cases where non-medical consumables (e.g., PPE, syringes) exceed 15% of the total bill.
    *   **Stay Inflation**: Flags excessive hospitalization stay beyond typical recovery windows.
    *   **Room Upgradation**: Detects when a patient is billed for a 'Private' room despite being eligible only for 'General' wards.

### 👁️ Vision Integrity Auditor (`LlamaVisionAgent`) — NEW
*   **Role**: Forensic Document Expert.
*   **Logic**: Uses the multimodal **Llama 4 Scout 17B (16e)** model.
*   **Features**:
    *   **AI Artifact Detection**: Analyzes medical bill images for "Deepfake" signatures (perfect text alignment, suspicious font mismatches, fake hospital logos).
    *   **OCR Cross-Verification**: Extracts the "Total Amount" from the raw image and cross-checks it against the digital claim form to detect manual data manipulation.

### 📂 Duplicate Detection Agent (`DuplicateDetectionAgent`)
*   **Role**: Historical Registry Monitor.
*   **Logic**: Maintains a cross-hospital registry to flag "Ghost Claims" (the same patient claiming for the same diagnosis multiple times within a narrow window).

---

## 📜 2. The Policy Shield (Hybrid Enforcement)
MediShield AI moves beyond "Binary Rejections" (Yes/No) to a sophisticated **Soft Enforcement** model.

*   **Dynamic Rule Engine**: Validates ICD-10 codes, Room eligibility, and Stay limits as per the policy registry.
*   **Soft Bridge Logic**: Instead of blocking a claim for a minor policy mismatch (e.g., staying 1 day extra), the system applies a **Penalty Score** and allows the AI Agents to continue the audit. This ensures real medical emergencies aren't stalled by rigid bureaucracy.

---

## ⛓️ 3. Algorand Trust Layer
High-risk claims are pushed on-chain to prevent tampering and provide a transparent audit trail for regulators.

### 📝 Immutable Audit Log
*   Every claim with a risk score > 40 records its Metadata, Risk Score, and AI Reasonings on the Algorand ledger (`trigger_onchain_alert`).

### 🎖️ Soulbound Fraud Certificates (SBTs)
*   **The "Mark of Fraud"**: When a claim's risk score exceeds **85**, the MediShield Enforcer Agent mints a **Soulbound Asset (SBA)**.
*   **Non-Transferable**: These assets are permanently frozen to the holder's account (using Algorand's freeze/clawback addresses).
*   **Immutable Evidence**: The SBT carries the specific fraud理由 and AI audit summary in its on-chain metadata—creating a permanent "Digital Reputation" for that hospital/policy-holder.

---

## 🎨 4. Frontend Ecosystem (Next-Gen UX)
The UI is designed with a premium, sleek aesthetic using **Glassmorphism** and **High-Frequency Pipeline Visualization**.

### 🏥 Hospital Portal (`CustomerPortal`)
*   **Scan-to-Claim**: Drag-and-drop medical bills for instant AI OCR.
*   **Real-time Pipeline**: A live visual stepper showing the claim moving through *Medical Check* → *Financial Check* → *Vision AI Skip* → *On-Chain Minting*.

### 🏢 Enterprise Control Center (`EnterpriseDashboard`)
*   **Policy Architect**: Administrators can create new policies (Bronze/Gold/Platinum) with custom ICD mappings and stay limits in real-time.
*   **Enrollment Hub**: Manage policy-holder registries and monitor hospital fraud metrics.

### 🧪 Autonomous Showcase (`AutonomousDashboard`)
*   A "Zero-Input" demo mode that auto-generates medical scenarios to showcase the system's ability to catch fraud in real-time.

---

## 🛠️ 5. Technical Powerhouse & Ecosystem Tooling
MediShield AI is built using the latest **Algorand Foundation** developer stack, ensuring security, scalability, and high-performance AI inference.

### 🐍 Algorand Python (Puya)
*   The **RiskRegistry** and **Reputation** smart contracts are authored in [Algorand Python (Puya)](https://algorandfoundation.github.io/puya/).
*   **ARC4 Methodology**: We utilize ARC4-compliant methods for hospital initialization and cross-category audit logging.
*   **Dev Resource**: Built following [Smart Contract Python Documentation](https://dev.algorand.co/concepts/smart-contracts/languages/python/).

### 🤖 VibeKit: The Agentic Stack
*   MediShield utilizes [VibeKit](https://algorand.co/blog/vibekit-the-agentic-stack-for-algorand-builders), the premier agentic stack for Algorand builders.
*   **Agent Orchestration**: Every AI auditor (Medical, Financial, Vision) is built as a **VibeKitAgent**, enabling seamless integration between LLM reasoning and blockchain execution.

### 📦 AlgoKit Implementation
*   Project initialized and managed via [AlgoKit](https://algorand.co/algokit).
*   **Localnet Workflow**: Rapid iteration and testing of fraud scenarios using AlgoKit's local isolated workspace.

### ⚡ TxnLab & Algosdk
*   Transactional interactions and Soulbound Certificate minting are powered by [TxnLab SDK](https://www.txnlab.dev/) for simplified on-chain operations.

### 🎥 Research & Resources
*   Architectural patterns inspired by [Algodevs Youtube](https://www.youtube.com/@algodevs) and developer portal walkthroughs.

---

## 🏗️ 6. System Architecture Summary
MediShield AI represents the next frontier of **Supply Chain Fraud Oversight**. By combining **Llama 4 Vision** forensics with **Algorand Python** reputation systems, we ensure that every pill, stay, and bill is verified, recorded, and audited on a trustless ledger.

*Developed for the Next-Gen Blockchain Hackathon. MediShield AI — Ensuring trust, one block at a time.*
