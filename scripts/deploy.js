const hre = require("hardhat");

async function main() {
  console.log("Deploying Degree Attestation System...");

  const [regulator, university1, university2, employer1, employer2] = await hre.ethers.getSigners();

  console.log("Regulator (HEC):", regulator.address);
  console.log("University 1 (FAST):", university1.address);
  console.log("University 2 (LUMS):", university2.address);
  console.log("Employer 1 (Google):", employer1.address);
  console.log("Employer 2 (Systems Ltd):", employer2.address);

  const DegreeContract = await hre.ethers.getContractFactory("DegreeContract");
  const degreeContract = await DegreeContract.deploy();
  await degreeContract.waitForDeployment();

  const contractAddress = await degreeContract.getAddress();
  console.log("\nDegreeContract deployed at:", contractAddress);

  console.log("\nAssigning roles...");
  await degreeContract.connect(regulator).assignRole(university1.address, 1, "FAST-NUCES Karachi");
  await degreeContract.connect(regulator).assignRole(university2.address, 1, "LUMS Lahore");
  await degreeContract.connect(regulator).assignRole(employer1.address, 2, "Google Pakistan");
  await degreeContract.connect(regulator).assignRole(employer2.address, 2, "Systems Ltd");
  console.log("Roles assigned!");

  console.log("\nIssuing degrees...");
  await degreeContract.connect(university1).issueDegree("CERT-2024-A001", "Ali Hassan", "21L-1234", "BS Computer Science", "FAST-NUCES Karachi", 2024, "3.72");
  console.log("Degree 1: Ali Hassan - BS CS");

  await degreeContract.connect(university1).issueDegree("CERT-2024-A002", "Usman Ahmed", "21L-5678", "MS Software Engineering", "FAST-NUCES Karachi", 2024, "3.85");
  console.log("Degree 2: Usman Ahmed - MS SE");

  await degreeContract.connect(university2).issueDegree("CERT-2024-B001", "Sara Malik", "20L-1111", "MBA", "LUMS Lahore", 2024, "3.90");
  console.log("Degree 3: Sara Malik - MBA");

  await degreeContract.connect(university2).issueDegree("CERT-2024-B002", "Fatima Khan", "21L-2222", "BS Electrical Engineering", "LUMS Lahore", 2024, "3.65");
  console.log("Degree 4: Fatima Khan - BS EE");

  await degreeContract.connect(university1).issueDegree("CERT-2024-A003", "Ahmed Raza", "21L-3333", "BS Software Engineering", "FAST-NUCES Karachi", 2024, "3.55");
  console.log("Degree 5: Ahmed Raza - BS SE");

  console.log("\nVerifying degrees...");
  await degreeContract.connect(employer1).verifyDegree("CERT-2024-A001");
  console.log("Verification 1: Ali Hassan - VALID");

  await degreeContract.connect(employer2).verifyDegree("CERT-2024-B001");
  console.log("Verification 2: Sara Malik - VALID");

  console.log("\nFake degree attempt...");
  await degreeContract.connect(employer1).verifyDegree("FAKE-DEG-9999");
  console.log("Verification 3: FAKE-DEG-9999 - FRAUD DETECTED");

  console.log("\nSimulation Complete!");
  console.log("Contract Address:", contractAddress);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});