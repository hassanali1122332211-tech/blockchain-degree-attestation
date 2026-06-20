// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract DegreeContract {
    
    enum Role { NONE, UNIVERSITY, EMPLOYER, REGULATOR }
    
    struct Degree {
        string certId;
        string studentName;
        string rollNo;
        string program;
        string university;
        uint256 graduationYear;
        string cgpa;
        uint256 issuedAt;
        bytes32 degreeHash;
        bool isValid;
        bool isRevoked;
    }

    mapping(string => Degree) private degrees;
    mapping(address => Role) private roles;
    mapping(address => string) private institutionNames;
    address public regulator;
    
    event DegreeIssued(string certId, string studentName, string university, uint256 timestamp);
    event DegreeVerified(string certId, address verifier, bool isValid, uint256 timestamp);
    event DegreeRevoked(string certId, string reason, uint256 timestamp);
    event UnauthorizedAccess(address caller, string action, uint256 timestamp);
    event FraudDetected(string certId, address caller, uint256 timestamp);

    constructor() {
        regulator = msg.sender;
        roles[msg.sender] = Role.REGULATOR;
    }

    modifier onlyUniversity() {
        if(roles[msg.sender] != Role.UNIVERSITY) {
            emit UnauthorizedAccess(msg.sender, "issueDegree", block.timestamp);
            revert("Not authorized: University role required");
        }
        _;
    }

    modifier onlyRegulator() {
        require(roles[msg.sender] == Role.REGULATOR, "Not authorized: Regulator role required");
        _;
    }

    function assignRole(address user, Role role, string memory institutionName) public onlyRegulator {
        roles[user] = role;
        institutionNames[user] = institutionName;
    }

    function issueDegree(
        string memory certId,
        string memory studentName,
        string memory rollNo,
        string memory program,
        string memory university,
        uint256 graduationYear,
        string memory cgpa
    ) public onlyUniversity {
        require(degrees[certId].issuedAt == 0, "Degree already exists");

        bytes32 degreeHash = keccak256(abi.encodePacked(
            certId, studentName, rollNo, program, university, graduationYear, cgpa
        ));

        degrees[certId] = Degree({
            certId: certId,
            studentName: studentName,
            rollNo: rollNo,
            program: program,
            university: university,
            graduationYear: graduationYear,
            cgpa: cgpa,
            issuedAt: block.timestamp,
            degreeHash: degreeHash,
            isValid: true,
            isRevoked: false
        });

        emit DegreeIssued(certId, studentName, university, block.timestamp);
    }

    function verifyDegree(string memory certId) public returns (bool, string memory, string memory, string memory) {
        Degree memory d = degrees[certId];
        
        if(d.issuedAt == 0) {
            emit FraudDetected(certId, msg.sender, block.timestamp);
            emit DegreeVerified(certId, msg.sender, false, block.timestamp);
            return (false, "", "", "FRAUD: Certificate not found on blockchain");
        }

        if(d.isRevoked) {
            emit DegreeVerified(certId, msg.sender, false, block.timestamp);
            return (false, d.studentName, d.university, "REVOKED");
        }

        emit DegreeVerified(certId, msg.sender, true, block.timestamp);
        return (true, d.studentName, d.university, "VALID");
    }

    function revokeDegree(string memory certId, string memory reason) public onlyUniversity {
        require(degrees[certId].issuedAt != 0, "Degree not found");
        degrees[certId].isRevoked = true;
        degrees[certId].isValid = false;
        emit DegreeRevoked(certId, reason, block.timestamp);
    }

    function getDegree(string memory certId) public view returns (
        string memory, string memory, string memory, string memory, bool, bool
    ) {
        Degree memory d = degrees[certId];
        require(d.issuedAt != 0, "Degree not found");
        return (d.studentName, d.rollNo, d.program, d.university, d.isValid, d.isRevoked);
    }

    function getRole(address user) public view returns (Role) {
        return roles[user];
    }
}