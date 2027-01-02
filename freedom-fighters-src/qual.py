"""Private qualifier data. Stored encrypted (AES-GCM, key = PBKDF2-SHA256 of the PIN).
   The app decrypts it in the browser only after the PIN is entered.
   Usage:  FF_QPIN='...' python3 qual.py show
           FF_QPIN='...' python3 qual.py edit file.json   (re-encrypt from a plaintext file)"""
import json,os,sys,base64
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
from cryptography.hazmat.primitives.kdf.pbkdf2 import PBKDF2HMAC
from cryptography.hazmat.primitives import hashes
F=os.path.join(os.path.dirname(os.path.abspath(__file__)),'qualifiers.enc.json');IT=200000
b=lambda x:base64.b64encode(x).decode();u=base64.b64decode
def key(pin,salt):return PBKDF2HMAC(hashes.SHA256(),32,salt,IT).derive(pin.encode())
def enc(data,pin):
    s,i=os.urandom(16),os.urandom(12);c=AESGCM(key(pin,s)).encrypt(i,json.dumps(data,ensure_ascii=False).encode(),None)
    return {'s':b(s),'i':b(i),'c':b(c),'n':IT}
def dec(o,pin):return json.loads(AESGCM(key(pin,u(o['s']))).decrypt(u(o['i']),u(o['c']),None))
def load(pin):return dec(json.load(open(F)),pin)
def save(data,pin):json.dump(enc(data,pin),open(F,'w'))
if __name__=='__main__':
    pin=os.environ['FF_QPIN']
    if sys.argv[1]=='show':print(json.dumps(load(pin),ensure_ascii=False,indent=1))
    elif sys.argv[1]=='edit':save(json.load(open(sys.argv[2])),pin);print('saved')
