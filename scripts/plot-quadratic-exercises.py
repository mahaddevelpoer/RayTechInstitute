"""Original coordinate sketches for the six supplied Exercise 3.1 Q2 functions."""
import os
import sys
from pathlib import Path
if os.environ.get('RAYTECH_PLOT_LIBS'):
    sys.path.insert(0, os.environ['RAYTECH_PLOT_LIBS'])
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
import numpy as np

plt.rcParams.update({'svg.fonttype':'none','font.size':10,'axes.titlesize':11})
cases=[
 ('(i)  y = x² − 4x',1,-4,0,(-1,5),(-5,6)),
 ('(ii)  y = x² − 5x + 6',1,-5,6,(0,5),(-1.5,7.5)),
 ('(iii)  y = −x² + 2x − 8',-1,2,-8,(-2,4),(-18,1)),
 ('(iv)  y = x² − 4x + 4',1,-4,4,(-1,5),(-1,10)),
 ('(v)  y = x² + 2x − 8.3',1,2,-8.3,(-5,3),(-11,9)),
 ('(vi)  y = 6 − x − x²',-1,-1,6,(-5,4),(-12,9)),
]
fig,axes=plt.subplots(3,2,figsize=(8,10),layout='constrained')
for ax,(title,a,b,c,xlim,ylim) in zip(axes.flat,cases):
 x=np.linspace(*xlim,500)
 ax.plot(x,a*x*x+b*x+c,color='#086e66',linewidth=2)
 h=-b/(2*a);k=a*h*h+b*h+c
 ax.scatter([h],[k],color='#b91c1c',s=27,zorder=4)
 ax.annotate(f'({h:g}, {k:g})',(h,k),xytext=(5,10 if a>0 else -18),textcoords='offset points',fontsize=9,color='#7f1d1d')
 ax.axvline(h,color='#64748b',linestyle='--',linewidth=.8)
 ax.set(xlim=xlim,ylim=ylim,title=title)
 for spine in ('left','bottom'):
  ax.spines[spine].set_position('zero');ax.spines[spine].set_color('#64748b')
 for spine in ('right','top'):ax.spines[spine].set_visible(False)
 ax.grid(alpha=.25,linewidth=.6)
 ax.tick_params(labelsize=8)
 ax.annotate('x',(xlim[1],0),xytext=(-2,7),textcoords='offset points',ha='right',color='#334155')
 ax.annotate('y',(0,ylim[1]),xytext=(6,-3),textcoords='offset points',va='top',color='#334155')
target=Path('public/images/related-studies-2027/quadratic-exercise-3-1-q2.svg')
target.parent.mkdir(parents=True,exist_ok=True)
fig.savefig(target,metadata={'Date':None,'Creator':'RayTech Institute: original coordinate plots'})
plt.close(fig)
print(target)
