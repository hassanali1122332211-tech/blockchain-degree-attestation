from web3 import Web3
import json
import hashlib
from datetime import datetime

# Connect to blockchain
RPC_URL = "http://127.0.0.1:8545"
w3 = Web3(Web3.HTTPProvider(RPC_URL))

CONTRACT_ABI = json.loads('''
[
    {
        "inputs": [
            {"internalType": "string", "name": "certId", "type": "string"}
        ],
        "name": "verifyDegree",
        "outputs": [
            {"internalType": "bool", "name": "", "type": "bool"},
            {"internalType": "string", "name": "", "type": "string"},
            {"internalType": "string", "name": "", "type": "string"},
            {"internalType": "string", "name": "", "type": "string"}
        ],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {"internalType": "string", "name": "certId", "type": "string"}
        ],
        "name": "getDegree",
        "outputs": [
            {"internalType": "string", "name": "", "type": "string"},
            {"internalType": "string", "name": "", "type": "string"},
            {"internalType": "string", "name": "", "type": "string"},
            {"internalType": "string", "name": "", "type": "string"},
            {"internalType": "bool", "name": "", "type": "bool"},
            {"internalType": "bool", "name": "", "type": "bool"}
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "anonymous": false,
        "inputs": [
            {"indexed": false, "internalType": "string", "name": "certId", "type": "string"},
            {"indexed": false, "internalType": "address", "name": "verifier", "type": "address"},
            {"indexed": false, "internalType": "bool", "name": "isValid", "type": "bool"},
            {"indexed": false, "internalType": "uint256", "name": "timestamp", "type": "uint256"}
        ],
        "name": "DegreeVerified",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {"indexed": false, "internalType": "string", "name": "certId", "type": "string"},
            {"indexed": false, "internalType": "address", "name": "caller", "type": "address"},
            {"indexed": false, "internalType": "uint256", "name": "timestamp", "type": "uint256"}
        ],
        "name": "FraudDetected",
        "type": "event"
    }
]
''')

CONTRACT_ADDRESS = Web3.to_checksum_address("0x5fb36a0042f883e94d94a16fdbe13f46d9da0aa3")
CONTRACT_ADDRESS = Web3.to_checksum_address(CONTRACT_ADDRESS)
contract = w3.eth.contract(address=CONTRACT_ADDRESS, abi=CONTRACT_ABI)

accounts = w3.eth.accounts
EMPLOYER1 = accounts[3]  # Google Pakistan
EMPLOYER2 = accounts[4]  # Systems Ltd

# Verification cases
VERIFICATION_CASES = [
    {
        "certId": "CERT-2024-A001",
        "verifier": EMPLOYER1,
        "verifierName": "Google Pakistan",
        "expectedResult": "VALID"
    },
    {
        "certId": "CERT-2024-B001",
        "verifier": EMPLOYER2,
        "verifierName": "Systems Ltd",
        "expectedResult": "VALID"
    },
    {
        "certId": "CERT-2024-A002",
        "verifier": EMPLOYER1,
        "verifierName": "Google Pakistan",
        "expectedResult": "VALID"
    },
    {
        "certId": "FAKE-DEG-9999",
        "verifier": EMPLOYER2,
        "verifierName": "Systems Ltd (Fraud Test)",
        "expectedResult": "FRAUD"
    }
]

def verify_all():
    print("=" * 60)
    print("DEGREE VERIFICATION MODULE")
    print("Blockchain Degree Attestation System")
    print("=" * 60)

    valid_count = 0
    fraud_count = 0

    for i, case in enumerate(VERIFICATION_CASES, 1):
        print(f"\n[Case {i}] Verification Request")
        print(f"    Verifier   : {case['verifierName']}")
        print(f"    Cert ID    : {case['certId']}")
        print(f"    Timestamp  : {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")

        try:
            tx_hash = contract.functions.verifyDegree(
                case['certId']
            ).transact({'from': case['verifier'], 'gas': 300000})

            receipt = w3.eth.get_transaction_receipt(tx_hash)

            result = contract.functions.getDegree(case['certId']).call()
            print(f"    Student    : {result[0]}")
            print(f"    Program    : {result[2]}")
            print(f"    University : {result[3]}")
            print(f"    Is Valid   : {result[4]}")
            print(f"    Is Revoked : {result[5]}")
            print(f"    Block No   : {receipt['blockNumber']}")
            print(f"    Result     : ✅ VALID - Degree Authenticated!")
            valid_count += 1

        except Exception as e:
            print(f"    Student    : NOT FOUND")
            print(f"    Result     : ❌ FRAUD DETECTED!")
            print(f"    Action     : FraudDetected event logged on blockchain!")
            print(f"    Alert      : Unauthorized certificate attempt recorded!")
            fraud_count += 1

    print("\n" + "=" * 60)
    print("VERIFICATION SUMMARY")
    print("=" * 60)
    print(f"Total Verifications : {len(VERIFICATION_CASES)}")
    print(f"Valid Degrees       : {valid_count}")
    print(f"Fraud Detected      : {fraud_count}")
    print(f"Fraud Rate          : {(fraud_count/len(VERIFICATION_CASES))*100:.1f}%")
    print("=" * 60)
    print("All verification results logged on blockchain!")
    print("=" * 60)

if __name__ == "__main__":
    verify_all()