       //Declaration of variables
const connectBtn = document.querySelector('.connect');
const CopyBtn = document.querySelector('.sell')


let provider;
let address = '';
let balance = '';

connectBtn.addEventListener('click', async () =>{
    if(!window.ethereum){
        alert("Connect Wallet!");
        return;
    }
    try{
    provider = new ethers.BrowserProvider(window.ethereum);
    const accounts = await provider.send("eth_requestAccounts", []);
    address = accounts[0];
    const balanceWei = await provider.getBalance(address);
    const balanceEth = ethers.formatEther(balanceWei);
    const res = await fetch('https://api.coingecko.com/api/v3/simple/price?ids=ethereum&vs_currencies=usd')
    const data = await res.json();
    const ethPrice = data.ethereum.usd;
    const balanceUSD = (parseFloat(balanceEth) * ethPrice).toFixed(2);


    document.querySelector('.eth-balance').textContent = balanceEth;
    document.querySelector('.dollar').textContent = `$${balanceUSD}`;



    document.querySelector('.fullscreen').style.display = 'none';
    document.querySelector('.main').style.display = 'flex'
    }
    catch (error){
        console.error(error)
        alert('Connection failed: ' + err.message)
    }
})
CopyBtn.addEventListener('click', () =>{
    navigator.clipboard.writeText(`${address}`);
    console.log(`${address}`)
    setTimeout(()=>{
        document.getElementById('copy-alert').style.display = 'block';
        setTimeout(()=>{
            document.getElementById('copy-alert').style.display = 'none';
        }, 2000)
    }, 50)
})
