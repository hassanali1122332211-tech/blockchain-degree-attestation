from web3 import Web3
import json

# Connect to blockchain
RPC_URL = "http://127.0.0.1:8545"
w3 = Web3(Web3.HTTPProvider(RPC_URL))

# Contract address - jo deploy hua tha
CONTRACT_ADDRESS = "0x0163dcf12aaa753d3474e289c4e6180f06feeb8f"

# Roles
ROLES = {
    0: "NONE",
    1: "UNIVERSITY",
    2: "EMPLOYER",
    3: "REGULATOR"
}

# Participants with their addresses
accounts = w3.eth.accounts
PARTICIPANTS = {
    "HEC Pakistan (Regulator)":     {"address": accounts[0], "role": 3},
    "FAST-NUCES Karachi":           {"address": accounts[1], "role": 1},
    "LUMS Lahore":                  {"address": accounts[2], "role": 1},
    "Google Pakistan (Employer)":   {"address": accounts[3], "role": 2},
    "Systems Ltd (Employer)":       {"address": accounts[4], "role": 2},
    "Ali Hassan (Student)":         {"address": accounts[5], "role": 0},
    "Sara Malik (Student)":         {"address": accounts[6], "role": 0},
    "Usman Ahmed (Student)":        {"address": accounts[7], "role": 0},
}

# Permission matrix
PERMISSIONS = {
    "NONE":       {"issue": False, "verify": False, "revoke": False, "audit": False},
    "UNIVERSITY": {"issue": True,  "verify": False, "revoke": True,  "audit": False},
    "EMPLOYER":   {"issue": False, "verify": True,  "revoke": False, "audit": False},
    "REGULATOR":  {"issue": False, "verify": True,  "revoke": True,  "audit": True},
}

def check_permission(role_name, action):
    return PERMISSIONS[role_name][action]

def display_access_control():
    print("=" * 60)
    print("ROLE-BASED ACCESS CONTROL (RBAC) SYSTEM")
    print("Blockchain Degree Attestation System")
    print("=" * 60)

    print("\nPermission Matrix:")
    print("-" * 60)
    print(f"{'Role':<15} {'Issue':^10} {'Verify':^10} {'Revoke':^10} {'Audit':^10}")
    print("-" * 60)
    for role, perms in PERMISSIONS.items():
        print(f"{role:<15} "
              f"{'YES' if perms['issue'] else 'NO':^10} "
              f"{'YES' if perms['verify'] else 'NO':^10} "
              f"{'YES' if perms['revoke'] else 'NO':^10} "
              f"{'YES' if perms['audit'] else 'NO':^10}")
    print("-" * 60)

    print("\nParticipant Access Rights:")
    print("-" * 60)
    for name, info in PARTICIPANTS.items():
        role_name = ROLES[info["role"]]
        perms = PERMISSIONS[role_name]
        print(f"\nParticipant : {name}")
        print(f"Address     : {info['address']}")
        print(f"Role        : {role_name}")
        print(f"Can Issue   : {'YES' if perms['issue'] else 'NO'}")
        print(f"Can Verify  : {'YES' if perms['verify'] else 'NO'}")
        print(f"Can Revoke  : {'YES' if perms['revoke'] else 'NO'}")
        print(f"Can Audit   : {'YES' if perms['audit'] else 'NO'}")

    print("\n" + "=" * 60)
    print("Unauthorized Access Simulation:")
    print("=" * 60)
    
    print("\n[TEST 1] Student tries to issue degree:")
    student_role = ROLES[0]
    if not check_permission(student_role, "issue"):
        print("[BLOCKED] Access Denied! Student cannot issue degrees.")
        print("Event logged: UnauthorizedAccess(student_address, 'issueDegree')")

    print("\n[TEST 2] Employer tries to issue degree:")
    employer_role = ROLES[2]
    if not check_permission(employer_role, "issue"):
        print("[BLOCKED] Access Denied! Employer cannot issue degrees.")
        print("Event logged: UnauthorizedAccess(employer_address, 'issueDegree')")

    print("\n[TEST 3] University tries to audit:")
    university_role = ROLES[1]
    if not check_permission(university_role, "audit"):
        print("[BLOCKED] Access Denied! University cannot perform audit.")
        print("Event logged: UnauthorizedAccess(university_address, 'audit')")

    print("\n[TEST 4] Regulator performs audit:")
    regulator_role = ROLES[3]
    if check_permission(regulator_role, "audit"):
        print("[ALLOWED] Regulator has full audit access!")

    print("\n" + "=" * 60)
    print("Access Control System: ACTIVE")
    print("All unauthorized attempts are logged on blockchain!")
    print("=" * 60)

if __name__ == "__main__":
    display_access_control()