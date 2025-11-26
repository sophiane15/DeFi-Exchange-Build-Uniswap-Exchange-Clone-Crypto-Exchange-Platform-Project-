import React, {useState, useEffect} from "react";
import { ethers, BigNumber } from "ethers";
import Web3Modal from "web3modal";



//INTERNAL IMPORT
import { 
    checkIfWalletConnected,
    connectWallet,
    connectingwithBooToken,
    connectingwithLifeToken,
    connectingwithSingleSwapToken,
    connectingwithIWETHToken,
    connectingwithDAIToken,
} from "../Utils/appFeatures";

import { IWETHABI } from "./constants";
import ERC20 from "./ERC20.json";

export const SwapTokenContext = React.createContext();

export const SwapTokenContextProvider = ({ children }) => {

    const swap = "Welcom to swap my token";

    //USESTATE
    const [account, setAccount] = useState('');
    const [ether, setEther] = useState("");
    const [networkConnected, setNetworkConnected] = useState('');
    const [weth9, setWeth9] = useState("");
    const [dia, setDia] = useState("");

    const [tokenData, setTokenData] = useState([]);

    return (
    <SwapTokenContext.Provider value={{swap}}>{children}</SwapTokenContext.Provider>
    ); 
};


const SwapContext = () => {
  return (
    <div>SwapContext</div>
  )
}

export default SwapContext