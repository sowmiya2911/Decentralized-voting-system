let web3;
let votingContract;
let account;

async function connectBlockchain() {
    try {
        if (!window.ethereum) {
            alert("Please install MetaMask");
            return;
        }

        web3 = new Web3(window.ethereum);

        const accounts = await window.ethereum.request({
            method: "eth_requestAccounts"
        });

        account = accounts[0];

        // Load Truffle smart contract artifact
        const response = await fetch(
            "../../build/contracts/Voting.json"
        );

        if (!response.ok) {
            throw new Error(
                "Voting.json not found. Check build/contracts folder."
            );
        }

        const contractData = await response.json();

        const networkId = await web3.eth.net.getId();

        const deployedNetwork =
            contractData.networks[networkId];

        if (!deployedNetwork) {
            throw new Error(
                "Voting contract is not deployed on this network."
            );
        }

        votingContract = new web3.eth.Contract(
            contractData.abi,
            deployedNetwork.address
        );

        console.log("Blockchain Connected!");
        console.log("Account:", account);
        console.log("Contract:", deployedNetwork.address);

        alert("Ethereum Connected Successfully!");

    } catch (error) {
        console.error("Blockchain Error:", error);
        alert(error.message);
    }
}

async function vote() {
    try {
        if (!votingContract) {
            await connectBlockchain();
        }

        if (!votingContract) return;

        const selected = document.querySelector(
            'input[name="candidate"]:checked'
        );

        if (!selected) {
            alert("Please select a candidate");
            return;
        }

        const candidateID = Number(selected.value);

        await votingContract.methods.vote(candidateID).send({
            from: account,
            gas: 6654755
        });

        alert("Vote submitted successfully!");

    } catch (error) {
        console.error("Voting Error:", error);
        alert("Voting failed: " + error.message);
    }
}