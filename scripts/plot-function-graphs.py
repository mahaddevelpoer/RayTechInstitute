"""Render reviewed function-plot data with Matplotlib. No web or database writes."""
import json
import os
import sys
from pathlib import Path
from html import escape

if os.environ.get('RAYTECH_PLOT_LIBS'):
    sys.path.insert(0, os.environ['RAYTECH_PLOT_LIBS'])
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
from matplotlib.ticker import MaxNLocator

matplotlib.rcParams.update({'font.family': 'DejaVu Sans', 'font.size': 11, 'svg.fonttype': 'none', 'svg.hashsalt': 'raytech-functions-20261129'})
source = Path(sys.argv[1])
specs = json.loads(source.read_text(encoding='utf-8'))
out = Path('public/images/related-studies-2027')
qa = source.parent / 'function-graphs'
out.mkdir(parents=True, exist_ok=True)
qa.mkdir(parents=True, exist_ok=True)
for spec in specs:
    fig, axes = plt.subplots(2, 2, figsize=(12.5, 9.8), dpi=120)
    fig.subplots_adjust(left=.075, right=.965, bottom=.09, top=.86, hspace=.77, wspace=.30)
    fig.suptitle(spec['title'], fontsize=17, fontweight='bold', color='#123249', y=.985)
    for index, ax in enumerate(axes.flat):
        if index >= len(spec['panels']):
            ax.axis('off')
            continue
        panel = spec['panels'][index]
        xmin, xmax, ymin, ymax = panel['bounds']
        for n, curve in enumerate(panel['curves']):
            ax.plot(panel['xs'], curve, color=['#0f766e', '#1d4ed8'][n], linewidth=1.8, label=panel['labels'][n])
        ax.set_xlim(xmin, xmax)
        ax.set_ylim(ymin, ymax)
        ax.xaxis.set_major_locator(MaxNLocator(nbins=5, min_n_ticks=3))
        ax.yaxis.set_major_locator(MaxNLocator(nbins=5, min_n_ticks=3))
        ax.grid(color='#dce6eb', linewidth=.7)
        if xmin <= 0 <= xmax:
            ax.axvline(0, color='#123249', linewidth=.85)
        if ymin <= 0 <= ymax:
            ax.axhline(0, color='#123249', linewidth=.85)
        for spine in ax.spines.values():
            spine.set_color('#93a8b4')
        ax.tick_params(colors='#123249', labelsize=9)
        ax.set_title('Part ' + panel['part'], loc='left', pad=49, fontweight='bold', color='#123249')
        ax.legend(loc='lower left', bbox_to_anchor=(-.02, 1.015), frameon=False, fontsize=10.5, borderaxespad=0)
        ax.set_xlabel('x', loc='right', color='#123249')
        ax.set_ylabel('y', loc='top', rotation=0, color='#123249')
        for n, (x, y) in enumerate(panel['points']):
            left = x > xmin + .6*(xmax-xmin)
            dx, dy = (-7 if left else 7), (-15 if n % 2 else 8)
            if spec['file'] == 'functions-2-2-intercepts.svg' and panel['part'] == 'iv':
                dx, dy, left = [(-8, -17, True), (8, 8, False)][n]
            if spec['file'] == 'functions-2-2-roots-b.svg' and panel['part'] == 'v':
                dx, dy, left = [(-8, -17, True), (8, 8, False)][n]
            if spec['file'] == 'functions-2-2-roots-b.svg' and panel['part'] == 'vii':
                dx, dy, left = [(-8, 8, True), (8, -16, False), (8, 8, False)][n]
            def coordinate(value):
                text = f'{value:.3f}'.rstrip('0').rstrip('.')
                return '0' if text == '-0' else text
            label = f'({coordinate(x)}, {coordinate(y)})'
            ax.plot([x], [y], 'o', color='#123249', markersize=4)
            ax.annotate(label, (x, y), xytext=(dx, dy), textcoords='offset points', ha='right' if left else 'left', fontsize=9, color='#123249', fontweight='bold', bbox={'facecolor': 'white', 'edgecolor': 'none', 'alpha': .75, 'pad': .7})
    fig.text(.5, .025, 'Original RayTech plots. Labels rounded to three decimals; exact coordinates are in the exercise answers.', ha='center', fontsize=10, color='#48606d')
    target = out / spec['file']
    fig.savefig(target, format='svg', metadata={'Title': spec['title'], 'Description': 'Reviewed textbook exercise function plots, with labelled intersections or reference points.', 'Creator': 'RayTech Institute; Matplotlib', 'Date': None})
    svg = target.read_text(encoding='utf-8')
    start = svg.index('<svg ')
    end = svg.index('>', start)
    svg = svg[:start] + svg[start:end].replace('<svg ', '<svg role="img" aria-labelledby="plot-title plot-desc" ', 1) + svg[end:end+1] + f'<title id="plot-title">{escape(spec["title"])}</title><desc id="plot-desc">Original coordinate plots with labelled points. Exact answers and domain restrictions are provided in the accompanying exercise.</desc>' + svg[end+1:]
    target.write_text('\n'.join(line.rstrip() for line in svg.splitlines()) + '\n', encoding='utf-8')
    fig.savefig(qa / target.with_suffix('.png').name, dpi=120, facecolor='white')
    plt.close(fig)
print(f'{len(specs)} Matplotlib graph sheets rendered.')
