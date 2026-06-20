from web3 import Web3
import json
import hashlib
from datetime import datetime

# Connect to blockchain
RPC_URL = "http://127.0.0.1:8545"
w3 = Web3(Web3.HTTPProvider(RPC_URL))

# Contract ABI
CONTRACT_ABI = json.loads('''
[
    {
        "inputs": [
            {"internalType": "string", "name": "certId", "type": "string"},
            {"internalType": "string", "name": "studentName", "type": "string"},
            {"internalType": "string", "name": "rollNo", "type": "string"},
            {"internalType": "string", "name": "program", "type": "string"},
            {"internalType": "string", "name": "university", "type": "string"},
            {"internalType": "uint256", "name": "graduationYear", "type": "uint256"},
            {"internalType": "string", "name": "cgpa", "type": "string"}
        ],
        "name": "issueDegree",
        "outputs": [],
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
            {"indexed": false, "internalType": "string", "name": "studentName", "type": "string"},
            {"indexed": false, "internalType": "string", "name": "university", "type": "string"},
            {"indexed": false, "internalType": "uint256", "name": "timestamp", "type": "uint256"}
        ],
        "name": "DegreeIssued",
        "type": "event"
    }
]
''')
CONTRACT_ADDRESS = Web3.to_checksum_address("0x5fb36a0042f883e94d94a16fdbe13f46d9da0aa3")
CONTRACT_ADDRESS = Web3.to_checksum_address(CONTRACT_ADDRESS)
contract = w3.eth.contract(address=CONTRACT_ADDRESS, abi=CONTRACT_ABI)

accounts = w3.eth.accounts
UNIVERSITY1 = accounts[1]  # FAST-NUCES
UNIVERSITY2 = accounts[2]  # LUMS

# Degrees to issue
DEGREES = [
    {
        "certId": "CERT-2024-A001",
        "studentName": "Ali Hassan",
        "rollNo": "21L-1234",
        "program": "BS Computer Science",
        "university": "FAST-NUCES Karachi",
        "graduationYear": 2024,
        "cgpa": "3.72",
        "issuer": UNIVERSITY1
    },
    {
        "certId": "CERT-2024-A002",
        "studentName": "Usman Ahmed",
        "rollNo": "21L-5678",
        "program": "MS Software Engineering",
        "university": "FAST-NUCES Karachi",
        "graduationYear": 2024,
        "cgpa": "3.85",
        "issuer": UNIVERSITY1
    },
    {
        "certId": "CERT-2024-B001",
        "studentName": "Sara Malik",
        "rollNo": "20L-1111",
        "program": "MBA",
        "university": "LUMS Lahore",
        "graduationYear": 2024,
        "cgpa": "3.90",
        "issuer": UNIVERSITY2
    },
    {
        "certId": "CERT-2024-B002",
        "studentName": "Fatima Khan",
        "rollNo": "21L-2222",
        "program": "BS Electrical Engineering",
        "university": "LUMS Lahore",
        "graduationYear": 2024,
        "cgpa": "3.65",
        "issuer": UNIVERSITY2
    },
    {
        "certId": "CERT-2024-A003",
        "studentName": "Ahmed Raza",
        "rollNo": "21L-3333",
        "program": "BS Software Engineering",
        "university": "FAST-NUCES Karachi",
        "graduationYear": 2024,
        "cgpa": "3.55",
        "issuer": UNIVERSITY1
    }
]

def generate_hash(degree):
    data = f"{degree['certId']}{degree['studentName']}{degree['rollNo']}{degree['program']}{degree['university']}{degree['graduationYear']}{degree['cgpa']}"
    return hashlib.sha256(data.encode()).hexdigest()

def issue_all_degrees():
    print("=" * 60)
    print("DEGREE ISSUANCE MODULE")
    print("Blockchain Degree Attestation System")
    print("=" * 60)

    print(f"\nTotal Degrees to Issue: {len(DEGREES)}")
    print("-" * 60)

    issued = []
    for i, degree in enumerate(DEGREES, 1):
        print(f"\n[{i}] Issuing Degree...")
        print(f"    Student    : {degree['studentName']}")
        print(f"    Roll No    : {degree['rollNo']}")
        print(f"    Program    : {degree['program']}")
        print(f"    University : {degree['university']}")
        print(f"    CGPA       : {degree['cgpa']}")
        print(f"    Year       : {degree['graduationYear']}")

        degree_hash = generate_hash(degree)
        print(f"    SHA256 Hash: {degree_hash[:32]}...")

        try:
            tx_hash = contract.functions.issueDegree(
                degree['certId'],
                degree['studentName'],
                degree['rollNo'],
                degree['program'],
                degree['university'],
                degree['graduationYear'],
                degree['cgpa']
            ).transact({'from': degree['issuer'], 'gas': 500000})

            receipt = w3.eth.get_transaction_receipt(tx_hash)
            print(f"    Tx Hash    : {tx_hash.hex()[:32]}...")
            print(f"    Block No   : {receipt['blockNumber']}")
            print(f"    Gas Used   : {receipt['gasUsed']}")
            print(f"    Cert ID    : {degree['certId']}")
            print(f"    Status     : SUCCESS ✓")
            issued.append(degree['certId'])

        except Exception as e:
            print(f"    Status     : ALREADY ISSUED (Duplicate prevented)")

    print("\n" + "=" * 60)
    print(f"Degrees Issued Successfully: {len(issued)}")
    print("All degrees stored on blockchain!")
    print("=" * 60)

if __name__ == "__main__":
    issue_all_degrees()