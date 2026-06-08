import './App.css';
import Home from './Home';
import logoBgImage from './images/swing_kids.jpg';
import { useEffect, useState } from 'react';
import NewAccount from './NewAccount';

function App() {

  let parms = new URLSearchParams(window.location.search);
  let accountKeyParm = parms.get('accountKey') || null;
  let childName = parms.get('childName') || null;
  const [accountInput, setAccountInput] = useState('');
  const [accountKey, setAccountKey] = useState(accountKeyParm);
  const [accountInputValid, setAccountInputValid] = useState(false)
  const [accountLoaded, setAccountLoaded] = useState(false);
  const [loadedAccountData, setLoadedAccountData] = useState(null);
  const [showCreateAccount, setShowCreateAccount] = useState(false);

  useEffect(() => {
    // validate the account key
    let valid = true;
    if (accountInput.length !== 8){
      valid = false;
    }
    setAccountInputValid(valid);
  }, [accountInput])

  function accountRetrieved(accountData) {
    if (accountData){
      // successfully loaded an account
      console.log('home loaded some valid data', accountData);
      setAccountLoaded(true);
      setLoadedAccountData(accountData);
      setShowCreateAccount(false);
    }
    else {
      alert('invalid account id ' + accountKey);
      setAccountInput('');
      setAccountKey(null);
      setAccountLoaded(false);
      setLoadedAccountData(null);
    }
  }

  return (
    <div className="App">
      <header className={`${!accountLoaded ?  "h-[100lvh]" : "h-[60px]"} bg-center bg-cover sepia-[50]`} 
        style={{ 'background-image': `url(${logoBgImage})`}}>
        <div className="text-white text-2xl p-4 bg-black/50 flex items-center">
        {accountLoaded ? 
          childName ?
        <>
          <div className="w-1/3 text-start px-4">Welcome to kid points</div> 
          <div className="w-1/3 text-center px-4">{childName}</div> 
        </>
          :
        <>
          <div className="w-1/3 text-start px-4">Welcome to kid points</div> 
          <div className="w-1/3 text-center px-4">{loadedAccountData.admin.name}</div> 
          <div className="w-1/3 text-end px-4">admin mode button</div> 
        </>
        :
        <>
          <div className="w-full md:w-1/3 text-center"><span>About Us</span></div> 
          <div className="w-full md:w-1/3 text-center">Welcome to kid points</div> 
          <div className="w-full md:w-1/3 flex items-center justify-center">
            <div>
                <label htmlFor='account-input'>Account #</label>
                <input id='account-input' 
                  value={accountInput}
                  className="text-black" 
                    onChange={(event) => {
                      setAccountInput(event.target.value);
                    }}
                ></input>
                <button className="mx-2 px-2 bg-gray-100 disabled:bg-gray-500 text-black w-8 h-8 m-auto" type="button"
                  disabled={!accountInputValid}
                  onClick={() => {setAccountKey(accountInput);}}
                >
                  <span>&#8594;</span>
                </button>
                <button className="mx-2 px-2 bg-gray-100 text-black w-8 h-8 m-auto" type="button"
                  disabled={accountLoaded || showCreateAccount}
                  onClick={() => {setShowCreateAccount(true);}}
                ><span>+</span></button>
            </div>
          </div> 
        </>
        }
        </div>
        {
          showCreateAccount &&
          <NewAccount accountCreated={(accountData) => accountRetrieved(accountData)}></NewAccount>
        }
      </header>
      <Home accountKey={accountKey} childName={childName} accountRetrieved={(accountData) => accountRetrieved(accountData)}></Home>
    </div>
  );
}

export default App;
