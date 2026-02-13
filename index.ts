import { ethers } from "@ensdomains/ethers-patch-v5";

const provider = new ethers.providers.JsonRpcProvider(
  "https://eth.llamarpc.com"
);

async function main() {
  console.log("Testing @ensdomains/ethers-patch-v5\n");

  // Basic resolution (no coinType — uses patched default of 60)
  const basic = await provider.resolveName("nick.eth");
  console.log("resolveName('nick.eth')        →", basic);

  // Patched resolution with explicit coinType 60 (ETH)
  const withCoinType = await provider.resolveName("nick.eth", 60);
  console.log("resolveName('nick.eth', 60)     →", withCoinType);

  // Verify both return the same address
  if (basic === withCoinType) {
    console.log("\n✅ Both calls returned the same address — patch is working.");
  } else {
    console.error("\n❌ Mismatch!", { basic, withCoinType });
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
