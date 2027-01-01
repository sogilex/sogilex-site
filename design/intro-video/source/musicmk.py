import numpy as np,wave
sr=44100;N=int(20.4*sr);L=np.zeros((N+sr*4,2));rng=np.random.default_rng(1);b=.6
f=lambda m:440*2**((m-69)/12)
def add(t,x,g,pan=.5):
    i=int(t*sr);x=x[:len(L)-i];L[i:i+len(x),0]+=x*g*np.sqrt(1-pan);L[i:i+len(x),1]+=x*g*np.sqrt(pan)
ch=[[57,60,64,67],[53,57,60,64],[48,55,60,64],[55,59,62,67]]
for k in range(9):
    c=ch[k%4] if k<8 else ch[2];t=k*2.4;n=int(3.4*sr);x=np.arange(n)/sr;env=np.minimum(x/.7,1)*np.clip((3.4-x)/1.0,0,1)
    for j,m in enumerate(c):
        for d,p in((-.06,.2),(.06,.8)):
            w=f(m+d);add(t,env*sum(np.sin(2*np.pi*w*h*x+j)/h**2 for h in(1,2,3)),.05,p)
    add(t,env*np.sin(2*np.pi*f(c[0]-12)*x),.11)
    if k<8:   # plucks: eighth notes
        for q in range(8):
            m=c[[0,2,1,3,2,1,3,2][q]]+12;y=np.arange(int(.9*sr))/sr
            p=np.exp(-y*6)*(np.sin(2*np.pi*f(m)*y)+.35*np.sin(4*np.pi*f(m)*y))*np.minimum(y/.004,1)
            for e,g in((0,.06),(.45,.024),(.9,.01)):add(t+q*.3+e,p,g,.3 if q%2 else .7)
    if 3<=k<8:
        for q in range(4):
            y=np.arange(int(.35*sr))/sr;add(t+q*b,np.sin(2*np.pi*(46*y+4*(1-np.exp(-y*28))))*np.exp(-y*11),.22)
            y=np.arange(int(.07*sr))/sr;h=np.diff(rng.normal(size=len(y)+1))*np.exp(-y*70);add(t+q*b+.3,h,.022,.6)
L=L[:N];x=np.arange(N)/sr;L*=np.clip((20.4-x)/1.3,0,1)[:,None]*np.minimum(x/.02,1)[:,None]
L=np.tanh(L/np.abs(L).max()*1.1)*.75
w=wave.open('musicmk.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(sr);w.writeframes((L*32767).astype('<i2').tobytes())
