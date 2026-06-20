from web3 import Web3
import json

# Connect to local blockchain
RPC_URL = "http://127.0.0.1:8545"
w3 = Web3(Web3.HTTPProvider(RPC_URL))

# Participants
PARTICIPANTS = {
    "regulator": {
        "name": "HEC Pakistan",
        "role": "REGULATOR",
        "address": ""
    },
    "university1": {
        "name": "FAST-NUCES Karachi",
        "role": "UNIVERSITY",
        "address": ""
    },
    "university2": {
        "name": "LUMS Lahore",
        "role": "UNIVERSITY",
        "address": ""
    },
    "employer1": {
        "name": "Google Pakistan",
        "role": "EMPLOYER",
        "address": ""
    },
    "employer2": {
        "name": "Systems Ltd",
        "role": "EMPLOYER",
        "address": ""
    },
    "student1": {
        "name": "Ali Hassan",
        "role": "STUDENT",
        "address": ""
    },
    "student2": {
        "name": "Sara Malik",
        "role": "STUDENT",
        "address": ""
    },
    "student3": {
        "name": "Usman Ahmed",
        "role": "STUDENT",
        "address": ""
    }
}

def setup_network():
    print("=" * 50)
    print("Blockchain Degree Attestation System")
    print("Network Setup")
    print("=" * 50)

    if w3.is_connected():
        print("\n[SUCCESS] Connected to Private Blockchain Network")
        print(f"Network URL: {RPC_URL}")
        print(f"Chain ID: {w3.eth.chain_id}")
        print(f"Block Number: {w3.eth.block_number}")
    else:
        print("[ERROR] Failed to connect to blockchain!")
        return

    accounts = w3.eth.accounts
    print(f"\nTotal Accounts Available: {len(accounts)}")

    keys = list(PARTICIPANTS.keys())
    for i, key in enumerate(keys):
        PARTICIPANTS[key]["address"] = accounts[i]

    print("\n" + "=" * 50)
    print("Network Participants")
    print("=" * 50)
    for key, val in PARTICIPANTS.items():
        balance = w3.eth.get_balance(val["address"])
        balance_eth = w3.from_wei(balance, 'ether')
        print(f"\nParticipant : {val['name']}")
        print(f"Role        : {val['role']}")
        print(f"Address     : {val['address']}")
        print(f"Balance     : {balance_eth} ETH")

    print("\n" + "=" * 50)
    print("Network Setup Complete!")
    print("=" * 50)
    return PARTICIPANTS

if __name__ == "__main__":
    setup_network()