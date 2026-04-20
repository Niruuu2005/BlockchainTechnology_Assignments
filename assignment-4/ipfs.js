require("dotenv").config();

const fs = require("fs");
const path = require("path");
const axios = require("axios");
const FormData = require("form-data");

async function uploadToPinata(filePath) {
  const jwt = process.env.PINATA_JWT;
  if (!jwt) {
    throw new Error("Missing PINATA_JWT in .env");
  }

  if (!fs.existsSync(filePath)) {
    throw new Error(`File not found: ${filePath}`);
  }

  const data = new FormData();
  data.append("file", fs.createReadStream(filePath));

  const response = await axios.post("https://api.pinata.cloud/pinning/pinFileToIPFS", data, {
    maxBodyLength: Infinity,
    headers: {
      Authorization: `Bearer ${jwt}`,
      ...data.getHeaders()
    }
  });

  const cid = response.data.IpfsHash;
  const gatewayUrl = `https://gateway.pinata.cloud/ipfs/${cid}`;

  console.log("Upload successful.");
  console.log("CID:", cid);
  console.log("Gateway URL:", gatewayUrl);
}

async function main() {
  const input = process.argv[2];
  if (!input) {
    console.error("Usage: npm run ipfs:upload -- <path_to_file>");
    process.exit(1);
  }

  const fullPath = path.resolve(process.cwd(), input);
  await uploadToPinata(fullPath);
}

main().catch((error) => {
  console.error("IPFS upload failed:", error.message);
  process.exit(1);
});
