const DB_NAME="ForgeDrive";
const DB_VERSION=1;
const STORE_NAME="files";

function getDB(){
  return new Promise((resolve,reject)=>{
    const req=indexedDB.open(DB_NAME,DB_VERSION);
    req.onupgradeneeded=()=>{
      const db=req.result;
      if(!db.objectStoreNames.contains(STORE_NAME)){
        db.createObjectStore(STORE_NAME);
      }
    };
    req.onsuccess=()=>resolve(req.result);
    req.onerror=()=>reject(req.error);
  });
}

export async function putFile(key,blob){
  const db=await getDB();
  return new Promise((res,rej)=>{
    const tx=db.transaction(STORE_NAME,"readwrite");
    tx.objectStore(STORE_NAME).put(blob,key);
    tx.oncomplete=()=>res();
    tx.onerror=()=>rej(tx.error);
  });
}

export async function getFile(key){
  const db=await getDB();
  return new Promise((res,rej)=>{
    const tx=db.transaction(STORE_NAME,"readonly");
    const req=tx.objectStore(STORE_NAME).get(key);
    req.onsuccess=()=>res(req.result);
    req.onerror=()=>rej(req.error);
  });
}

export async function listFiles(){
  const db=await getDB();
  return new Promise((res,rej)=>{
    const tx=db.transaction(STORE_NAME,"readonly");
    const req=tx.objectStore(STORE_NAME).getAllKeys();
    req.onsuccess=()=>res(req.result);
    req.onerror=()=>rej(req.error);
  });
}

export async function deleteFile(key){
  const db=await getDB();
  return new Promise((res,rej)=>{
    const tx=db.transaction(STORE_NAME,"readwrite");
    tx.objectStore(STORE_NAME).delete(key);
    tx.oncomplete=()=>res();
    tx.onerror=()=>rej(tx.error);
  });
}

export async function spaceUsed(){
  const keys=await listFiles();
  let total=0;
  for(const k of keys){
    const f=await getFile(k);
    total+=f.size||0;
  }
  return total;
}
