import subprocess,sys
T=19.8
caps=[("a/hook.png",0.0,2.85),("a/c1.png",3.0,3.95),("a/c2.png",4.0,6.85),("a/c3a.png",7.1,8.1),("a/c3b.png",8.1,10.9),("a/c3c.png",10.9,12.4),("a/c4.png",12.6,16.0)]
aud=[("tts/t0.wav",0.4),("tts/t1.wav",3.0),("tts/t2.wav",4.0),("tts/t3.wav",7.1),("tts/t4.wav",12.6),("tts/t5.wav",16.6)]
inp=["-loop","1","-t",str(T),"-i","a/bg.png","-i","gameclip.mp4","-loop","1","-t",str(T),"-i","a/frame.png","-loop","1","-t","3.3","-i","a/folha.png","-loop","1","-t","4","-i","a/end.png"]
f=[]
f.append("[1:v]tpad=stop_mode=clone:stop_duration=3,setpts=PTS-STARTPTS+2.7/TB[g]")
dy="max(0\\,(3.0-t)*1600)"
f.append(f"[0:v][g]overlay=x=270:y='560+{dy}':enable='between(t,2.7,16.05)':eof_action=pass[v1]")
f.append(f"[v1][2:v]overlay=x=0:y='{dy}':enable='between(t,2.7,16.05)'[v2]")
f.append("[3:v]format=rgba,zoompan=z='1+0.0006*on':d=1:s=1080x1920:fps=30[fo]")
f.append("[v2][fo]overlay=x='if(lt(t,2.55),0,-(t-2.55)*2600)':y=0:enable='lt(t,3.0)'[v3]")
f.append("[4:v]format=rgba,fade=in:st=0:d=0.35:alpha=1,setpts=PTS-STARTPTS+16.0/TB[en]")
f.append("[v3][en]overlay=0:0:enable='gte(t,16.0)'[v4]")
last="v4"; n=5
for i,(png,s,e) in enumerate(caps):
    d=e-s
    inp+=["-loop","1","-t",f"{d:.2f}","-i",png]
    f.append(f"[{n}:v]format=rgba,fade=in:st=0:d=0.15:alpha=1,fade=out:st={d-0.15:.2f}:d=0.15:alpha=1,setpts=PTS-STARTPTS+{s}/TB[c{i}]")
    f.append(f"[{last}][c{i}]overlay=0:0:enable='between(t,{s},{e})'[w{i}]")
    last=f"w{i}"; n+=1
al=[]
for j,(w,s) in enumerate(aud):
    inp+=["-i",w]; ms=int(s*1000)
    f.append(f"[{n}:a]adelay={ms}|{ms},apad[a{j}]"); al.append(f"[a{j}]"); n+=1
f.append("".join(al)+f"amix=inputs={len(al)}:normalize=0:duration=longest,atrim=0:{T},loudnorm=I=-14:TP=-1.5:LRA=7[aout]")
f.append(f"[{last}]format=yuv420p,trim=0:{T}[vout]")
out=sys.argv[1] if len(sys.argv)>1 else "revisa-ad01-antes-depois.mp4"
subprocess.run(["ffmpeg","-v","error","-y"]+inp+["-filter_complex",";".join(f),"-map","[vout]","-map","[aout]","-r","30","-c:v","libx264","-crf","18","-preset","medium","-profile:v","high","-c:a","aac","-b:a","192k","-ar","48000","-movflags","+faststart","-t",str(T),out],check=True)
