import './App.css';
import logoBgImage from './images/swing_kids.jpg';
import { useCallback, useEffect, useState } from 'react';
import NewAccount from './NewAccount';
import Modal from './components/Modal';
import LabelledInput from './components/LabelledInput';
import axios from 'axios';
import Child from './Child';
import Admin from './Admin';
import appData from './config/app.json';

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
  const [showAbout, setShowAbout] = useState(false);
  const [showAccountInfo, setShowAccountInfo] = useState(false);
  const [showAdminMode, setShowAdminMode] = useState(false);

  useEffect(() => {
    // validate the account key
    let valid = true;
    if (accountInput.length !== 8){
      valid = false;
    }
    setAccountInputValid(valid);
  }, [accountInput])

  const accountRetrieved = useCallback((accountData) => {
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
  }, [accountKey]);

  const getAccountByKey = useCallback((accountKey) => {
    let url = appData.apiUrl+'accounts/' + accountKey;
    axios.get(url, null)
        .then((response) => {
            console.log('loaded account from parm', response);
            accountRetrieved(response.data.data);
            // setLoadedAccountData(response.data.data);
        })
        .catch((err) =>{
            console.log(err);
        });
  }, [accountRetrieved]);

  useEffect(() => {
    if (accountKey){
      getAccountByKey(accountKey);
    }
  }, [accountKey, getAccountByKey])


  return (
    <div className="App">
      show about: {showAbout ? "yeah" : 'no'}
      <Modal open={showAbout}
        cancel={{f: () => {setShowAbout(false)}}}
        primary={{label: 'Got it!', f: () => {setShowAbout(false)}}}
        content={
          <>
          <p className="my-2">Imagine, if you will, that you are a parent. Your young child wants you to do somehting for them (go to the park, go swimming, buy pizza for dinner) but they refuse to do anything for you (clean their rooms, stop watching TV, eat their dinner, etc). How to make it clear to them that if they want something from you, then need to be willing to do things that you ask them to do?</p>
          <p className="my-2">Enter KidPoints. The intention is to be able to show them a tangible record of the 'good will' they have earned with you by doing chores, helping, listening, etc. And when they want something, you can deduct the points and do it, thus showing them that good behavior pays off ( In theory anyway )</p>
          <p className="my-2">I intend to add a goals interface, so if they want something specific (a new toy, or video game, or whatever ) You the parent can set them a goal of so many kidpoints.</p>
          </>
        }
      />
      <Modal open={showAccountInfo}
        cancel={{f: () => {setShowAccountInfo(false)}}}
        primary={{label: 'Ok', f: () => {setShowAccountInfo(false)}}}
        content={
          loadedAccountData &&
          <div className="flex flex-wrap">
            <div className="w-full">
              <p>Here is some important information regarding your account.  You can use this information, and these links to get in from any browser.  You can share the child links with the kids so they can keep track of there points on their own devices, if they have them.</p>
            </div>
            <div className="w-1/3 my-2 justify-start">
              Account Key
            </div>
            <div className="w-2/3 my-2 justify-start">
              {loadedAccountData.accountKey}
            </div>
            <div className="w-1/3 my-2 justify-start">
              Direct Account Link
            </div>
            <div className="w-2/3 my-2 justify-start">
               {encodeURI(`http://${window.location.host}?accountKey=${loadedAccountData.accountKey}`)}
            </div>
            {loadedAccountData.kids.map(k => {
              return(
              <>
            <div className="w-1/3 my-2 justify-start">
              {k.name} Account Link
            </div>
            <div className="w-2/3 my-2 justify-start">
               {encodeURI(`http://${window.location.host}?accountKey=${loadedAccountData.accountKey}&childName=${k.name}`)}
            </div>
              </>
              )
            })

            }

          </div>
        }
      />
      <header className={`${!accountLoaded ?  "h-[100lvh]" : "h-fit"} bg-center bg-cover sepia-[50]`} 
        style={{ backgroundImage: `url(${logoBgImage})`}}>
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
          <div className="w-1/3 flex justify-end px-4">
            <button className="mx-2 px-2 bg-gray-100 disabled:bg-gray-500 text-black h-8 m-auto" type="button"
              onClick={() => {setShowAdminMode(() => !showAdminMode)}}
            >
              <span className="text-lg">&#8594; {showAdminMode ? ' user mode' : ' admin mode'}</span>
            </button>
            <button className="mx-2 px-2 bg-gray-100 disabled:bg-gray-500 text-black h-8 m-auto" type="button"
              onClick={() => {setShowAccountInfo(true)}}
            >
              <span className="text-lg">Account Info</span>
            </button>
          </div> 
        </>
        :
        <>
          <div className="w-full md:w-1/3 text-center cursor-pointer" onClick={() => {setShowAbout(true)}}><span>About Us</span></div> 
          <div className="w-full md:w-1/3 text-center">Welcome to kid points</div> 
          <div className="w-full md:w-1/3 flex items-center justify-end">
            <LabelledInput 
              className="" 
              label="Account #"
              value={accountInput} 
              setValue={(ac) => setAccountInput(ac)}>
            </LabelledInput>
            <button className="mx-2 px-2 bg-gray-100 disabled:bg-gray-500 text-black w-8 h-8 m-auto" type="button"
              disabled={!accountInputValid}
              onClick={() => {getAccountByKey(accountInput);}}
            >
              <span>&#8594;</span>
            </button>
            <button className="mx-2 px-2 bg-gray-100 text-black w-8 h-8 m-auto" type="button"
              disabled={accountLoaded || showCreateAccount}
              onClick={() => {setShowCreateAccount(true);}}
            ><span>+</span>
            </button>
          </div> 
        </>
        }
        </div>
        {
          showCreateAccount &&
          <NewAccount accountCreated={(accountData) => {accountRetrieved(accountData);}}></NewAccount>
        }
      </header>
      <div className="flex flex-wrap container mx-auto">
          {childName ? 
              <>
                  {loadedAccountData?.kids.map(kpChild => {
                      if (kpChild.name === childName){
                          return (
                              <Child kpChild={kpChild} maxPoints={loadedAccountData.maxPoints}></Child>
                          )
                      }

                      return null;
                  })}
              </>
          :
              <Admin kpData={loadedAccountData} adminEnabled={showAdminMode} accountRetrieved={(accountData) => accountRetrieved(accountData)}></Admin>
          }
      </div>

    </div>
  );
}

export default App;
