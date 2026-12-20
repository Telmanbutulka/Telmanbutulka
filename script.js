import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore, doc, setDoc } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// BURANI FIREBASE-DƏN GÖTÜRƏCƏKSƏN - aşağıda deyirəm
const firebaseConfig = {
  apiKey: "BURAYA_APIKEY",
  authDomain: "BURAYA_AUTHDOMAIN",
  projectId: "BURAYA_PROJECTID",
  appId: "BURAYA_APPID"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const msg = document.getElementById('msg');
document.getElementById('toLogin').onclick = (e)=>{ e.preventDefault(); registerBox.style.display='none'; loginBox.style.display='block'; };
document.getElementById('toRegister').onclick = (e)=>{ e.preventDefault(); loginBox.style.display='none'; registerBox.style.display='block'; };

document.getElementById('regBtn').onclick = async ()=>{
  try{
    const cred = await createUserWithEmailAndPassword(auth, regEmail.value, regPass.value);
    await setDoc(doc(db,"users",cred.user.uid), { name: regName.value, email: regEmail.value, hearts: 6323, created: Date.now() });
    msg.style.color='green'; msg.textContent='Qeydiyyat oldu! İndi giriş elə.';
  }catch(e){ msg.textContent='Xəta: '+e.message; }
};

document.getElementById('loginBtn').onclick = async ()=>{
  try{
    await signInWithEmailAndPassword(auth, loginEmail.value, loginPass.value);
    msg.style.color='green'; msg.textContent='Giriş oldu! Oyuna keçirsən...';
    setTimeout(()=> location.href='game.html', 1000);
  }catch(e){ msg.textContent='Xəta: '+e.message; }
};
