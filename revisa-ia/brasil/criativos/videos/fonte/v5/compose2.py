import subprocess
ORIG="/root/.claude/uploads/3478c129-2966-54d5-bd7d-f7bd3d2d58f7/9ebcd56d-criativo1-revisa-ia-v4.mp4"
BL=13.6
caps=[("v2/shade.png",0,BL),("v2/badge.png",0,2.5),("v2/bigA.png",0,2.5),("v2/s1.png",0,2.5),("v2/s2.png",2.5,4.8),("v2/bigB.png",3.3,6.5),("v2/s3.png",4.8,5.4),("v2/s4.png",5.4,6.4),("v2/s5.png",9.4,10.8),("v2/s6.png",10.9,BL),("v2/real.png",0.3,BL)]
P="perspective=x0=243:y0=126:x1=653:y1=163:x2=68:y2=1008:x3=523:y3=1063:sense=destination:interpolation=cubic"
inp=["-loop","1","-t",str(BL),"-framerate","24","-i","v2/still.png","-loop","1","-t",str(BL),"-framerate","24","-i","v2/bezel.png","-i","v2/game.mp4","-loop","1","-t",str(BL),"-framerate","24","-i","v2/qmask.png","-i",ORIG]
f=[]
f.append("[0:v]delogo=x=128:y=1040:w=468:h=66,boxblur=enable=0,setsar=1[bg1];[bg1][1:v]overlay=0:0,format=yuv420p[bg]")
f.append(f"[2:v]trim=0:{BL},setpts=PTS-STARTPTS,scale=720:1280,{P},format=rgba[w0];[3:v]format=gray[m];[w0][m]alphamerge[w]")
f.append("[bg][w]overlay=0:0:shortest=1,fps=24,zoompan=z='1+0.00021*on':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)+40*(1-1/zoom)':d=1:s=720x1280:fps=24[z]")
last="z"; n=5
for i,(png,s,e) in enumerate(caps):
    d=e-s
    inp+=["-loop","1","-t",f"{d:.2f}","-framerate","24","-i",png]
    pop="" if "real" in png or "badge" in png else ""
    f.append(f"[{n}:v]format=rgba,fade=in:st=0:d=0.12:alpha=1,fade=out:st={max(d-0.12,0):.2f}:d=0.12:alpha=1,setpts=PTS-STARTPTS+{s}/TB[c{i}]")
    f.append(f"[{last}][c{i}]overlay=0:0:enable='between(t,{s},{e})'[k{i}]"); last=f"k{i}"; n+=1
f.append(f"[{last}]trim=0:{BL},setpts=PTS-STARTPTS,format=yuv420p[B]")
f.append("[4:v]trim=0:3.2,setpts=PTS-STARTPTS,fps=24,format=yuv420p,setsar=1[A]")
f.append("[4:v]trim=16.2:20.05,setpts=PTS-STARTPTS,fps=24,format=yuv420p,setsar=1[C]")
f.append("[A][B]xfade=transition=fade:duration=0.2:offset=3.0[AB]")
f.append("[AB][C]xfade=transition=fade:duration=0.3:offset=16.2,scale=1080:1920:flags=lanczos,format=yuv420p[vout]")
cmd=["ffmpeg","-v","error","-y"]+inp+["-filter_complex",";".join(f),"-map","[vout]","-map","4:a","-c:v","libx264","-crf","18","-preset","medium","-profile:v","high","-c:a","aac","-b:a","192k","-movflags","+faststart","-shortest","revisa-ad01-antes-depois-v5.mp4"]
subprocess.run(cmd,check=True)
