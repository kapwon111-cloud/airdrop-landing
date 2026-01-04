let userAddress = "";

async function connectWallet() {
  if (!window.ethereum) {
    alert("Wallet not detected");
    return;
  }

  const accounts = await ethereum.request({
    method: "eth_requestAccounts"
  });

  userAddress = accounts[0];
  document.getElementById("connectBtn").innerText =
    userAddress.slice(0,6) + "..." + userAddress.slice(-4);

  document.getElementById("game").classList.remove("hidden");
}

function play(choice) {
  const result = Math.random() > 0.5 ? "ODD" : "EVEN";

  document.getElementById("result").innerHTML = `
    <h2>✅ Eligible for Airdrop</h2>
    <p>Your result: <strong>${result}</strong></p>
    <p>You will receive rewards after the event ends.</p>
  `;

  document.getElementById("result").classList.remove("hidden");

  saveUser(userAddress);
}

function saveUser(address) {
  console.log("Airdrop eligible:", address);
  // TODO: 서버 / DB 저장
}
