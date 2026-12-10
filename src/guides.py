"""Short helpful guides shown under each tool, and the words on each tool's Pinterest pin.

Each guide answers the question people type into Google, in plain words, with the tool doing the sums.
Keys are page paths. Each entry:
  pin   = (big words on the pin, smaller line under them, example answer on the pin's card, card note)
  save  = the description Pinterest shows when someone saves the pin
  body  = the guide itself, in simple HTML (h2, h3, p, ul, ol, table)
"""

GUIDES = {

"knitting/enough-yarn": dict(
 ex=[('Project', 'Adult jumper, M'), ('Yarn', 'DK'), ('You have', '12 balls of 100 m')],
 pin=("Have I got enough yarn?", "Check your stash before you cast on", "Not quite", "You're 200 m short. Get 2 more balls."),
 save="How much yarn do you need for a jumper, hat, socks or blanket? Free calculator for knitters: check your stash in metres and see how many more balls to buy.",
 body="""
<h2>How much yarn do I need?</h2>
<p>It mostly depends on two things: how big the project is, and how thick the yarn is. Thicker yarn covers more ground per stitch, so you need fewer metres of it. A jumper in chunky yarn takes about half the metres of the same jumper in 4 ply.</p>
<p>These are the typical amounts the calculator uses, for plain stocking stitch:</p>
<div class="scroll" tabindex="0" role="region" aria-label="Table, scrolls sideways"><table>
<thead><tr><th>Project</th><th>4 ply</th><th>DK</th><th>Aran</th><th>Chunky</th></tr></thead>
<tbody>
<tr><td>Hat, adult</td><td>250 m</td><td>200 m</td><td>160 m</td><td>110 m</td></tr>
<tr><td>Socks, adult</td><td>400 m</td><td>320 m</td><td>250 m</td><td>180 m</td></tr>
<tr><td>Scarf, 20 × 160 cm</td><td>600 m</td><td>450 m</td><td>350 m</td><td>250 m</td></tr>
<tr><td>Baby blanket, 75 × 90 cm</td><td>1,100 m</td><td>850 m</td><td>650 m</td><td>450 m</td></tr>
<tr><td>Jumper, adult M</td><td>1,800 m</td><td>1,400 m</td><td>1,100 m</td><td>750 m</td></tr>
<tr><td>Cardigan, adult M</td><td>1,950 m</td><td>1,500 m</td><td>1,200 m</td><td>820 m</td></tr>
</tbody></table></div>
<p>Bigger sizes take more. An XL jumper uses about a quarter more yarn than an M.</p>
<h3>Count metres, not balls</h3>
<p>Balls come in all sorts of lengths, so "10 balls of DK" can mean anything from 1,000 m to 1,300 m. Multiply the number of balls by the length printed on the ball band. If the band only gives yards, multiply by 0.91 to get metres, or switch the calculator to yards.</p>
<h3>When to buy extra</h3>
<ul>
<li><b>Cables, bobbles and textured stitches</b> eat yarn. Allow 10 to 20% more than plain knitting.</li>
<li><b>Longer bodies or sleeves</b> than the pattern add up quickly on a jumper.</li>
<li><b>Dye lots</b> vary. If you might run short, buy one more ball now from the same lot rather than hunting for a match later. Many shops will take back unopened balls, but check first.</li>
</ul>
<p>If your pattern gives a yarn amount, trust that over any rule of thumb. This calculator is for when it doesn't, or when you're using yarn from your stash.</p>
"""),

"knitting/yarn-swap": dict(
 ex=[("Pattern's yarn", '10 balls of 112 m'), ('Your yarn', '230 m per 100 g')],
 pin=("Swapping yarn?", "How many balls to buy, and will it match", "Buy 5 balls", "of your yarn. It's a good match: the same thickness."),
 save="Using a different yarn from the one in your knitting pattern? Free yarn substitution calculator: how many balls to buy and whether the thickness matches.",
 body="""
<h2>How to substitute yarn in a knitting pattern</h2>
<p>Swapping yarn is easy once you know the trick: <b>match the total length, not the number of balls</b>. A pattern that asks for 10 balls of a yarn with 120 m per ball needs 1,200 m in all. If your yarn has 100 m per ball, that's 12 balls.</p>
<h3>Check the thickness first</h3>
<p>The quickest test is <b>metres per 100 g</b>, which you can work out from any ball band. Two yarns with a similar number are about the same thickness:</p>
<ul>
<li>within 10% of each other: a good match</li>
<li>within 20%: it can work, but knit a swatch first</li>
<li>more than 20% apart: the fabric will come out quite different, so it's a rework rather than a swap</li>
</ul>
<p>As a rough guide, 4 ply is around 350 to 425 m per 100 g, DK around 200 to 250 m, Aran around 160 to 200 m and chunky under 150 m. Brands vary, so the ball band wins.</p>
<h3>Things the numbers can't tell you</h3>
<ul>
<li><b>Fibre changes the fabric.</b> Cotton and bamboo are heavy and drapey with little stretch. Wool bounces back. A jumper designed for wool can grow in cotton.</li>
<li><b>Fluffy yarns</b> like mohair or brushed alpaca look thicker than their metres suggest.</li>
<li><b>Always knit a tension square</b> in the new yarn. If it doesn't match the pattern, the <a href="../tension-converter/">tension converter</a> will give you new stitch counts.</li>
</ul>
<p>Buy from one dye lot, and get a spare ball if you're close to the line.</p>
"""),

"knitting/cast-on-tail": dict(
 ex=[('Cast on', '80 stitches'), ('Yarn', 'DK')],
 pin=("How long a tail?", "Long-tail cast-on, worked out for you", "Leave a 1.9 m tail", "including spare and an end to weave in"),
 save="Never run out of tail on a long-tail cast-on again. Free calculator: how long a tail to leave for your stitch count and yarn weight.",
 body="""
<h2>How long a tail for a long-tail cast-on?</h2>
<p>Each long-tail cast-on stitch uses a little piece of the tail. How much depends on the yarn, the needle and how firmly you cast on. As a starting point, the calculator allows:</p>
<div class="scroll" tabindex="0" role="region" aria-label="Table, scrolls sideways"><table>
<thead><tr><th>Yarn</th><th>Tail per stitch</th></tr></thead>
<tbody>
<tr><td>Lace</td><td>about 1 cm</td></tr>
<tr><td>4 ply</td><td>about 1.4 cm</td></tr>
<tr><td>DK</td><td>about 1.9 cm</td></tr>
<tr><td>Aran</td><td>about 2.4 cm</td></tr>
<tr><td>Chunky</td><td>about 3.2 cm</td></tr>
<tr><td>Super chunky</td><td>about 4.5 cm</td></tr>
</tbody></table></div>
<p>Then it adds some spare, plus an end long enough to weave in.</p>
<h3>Measure your own: the 10 wraps trick</h3>
<ol>
<li>Wrap the yarn round your needle 10 times, snugly, the way you'd cast on.</li>
<li>Unwind it and measure that length.</li>
<li>Type it into the "10 wraps" box. The calculator divides by 10 to get your own length per stitch.</li>
</ol>
<p>This is the most reliable way, because it takes your needle size and hands into account.</p>
<h3>Casting on lots of stitches?</h3>
<p>For a big cast-on, skip the long tail altogether. Use the outside end and the inside end of the same ball, or ends from two balls, and tie them together. Cast on with one as the "tail" and cut it when you're done. You can't run short.</p>
"""),

"knitting/tension-converter": dict(
 ex=[('Pattern', '22 sts per 10 cm, cast on 110'), ('Your swatch', '20 sts per 10 cm')],
 pin=("Tension doesn't match?", "New stitch and row counts in seconds", "Cast on 100", "instead of 110, so it still comes out 50 cm wide"),
 save="Your tension square doesn't match the pattern? Free knitting tension (gauge) converter: new cast-on and row counts so it still comes out the right size.",
 body="""
<h2>What to do when your tension doesn't match the pattern</h2>
<p>Tension (gauge, in US patterns) is how many stitches and rows fit in 10 cm. If yours is different from the pattern's, the finished piece will be a different size, even if you follow every row exactly.</p>
<h3>First, try a different needle</h3>
<p>Too many stitches in 10 cm means you knit tightly: go <b>up</b> a needle size. Too few means you knit loosely: go <b>down</b> one. If you can match the pattern's tension this way, you don't need to change any numbers.</p>
<h3>Or change the numbers</h3>
<p>If you like the fabric you're getting, keep it and rework the counts instead. The sum is:</p>
<p class="code">new stitches = pattern stitches ÷ pattern tension × your tension</p>
<p>For example, a pattern says 22 stitches to 10 cm and cast on 110 (that's 50 cm wide). You get 20 stitches to 10 cm. So you cast on 110 ÷ 22 × 20 = <b>100 stitches</b>, and it still comes out 50 cm. Rows work the same way with row tension.</p>
<p>Remember to rescale any shaping in the pattern too, like decreases or stitches picked up for a neckband.</p>
<h3>How to measure a tension square</h3>
<ul>
<li>Knit a square at least 15 cm across in the pattern's stitch.</li>
<li>Wash and dry it the way you'll treat the finished piece. Yarn often relaxes.</li>
<li>Lay it flat and count stitches across 10 cm in the middle, away from the edges. Count half stitches too.</li>
</ul>
"""),

"knitting/increase-decrease-evenly": dict(
 ex=[('On the needle', '80 stitches'), ('Increase', '8, knitting flat')],
 pin=("Increase evenly across a row", "Written instructions, worked out for you", "(K9, M1) 8 times, K8", "80 stitches become 88, spaced evenly"),
 save="\"Increase 8 stitches evenly across the row\" made easy. Free calculator writes out where to increase or decrease, flat or in the round.",
 body="""
<h2>How to increase or decrease evenly across a row</h2>
<p>Patterns often say something like "increase 8 sts evenly across the row" and leave the maths to you. Here's how it works.</p>
<h3>Increasing evenly</h3>
<p>Knitting flat, you want the increases between stitches, not right at the edges. So 8 increases split the row into 9 gaps. With 80 stitches, 80 ÷ 9 = 8 with 8 left over. Make 8 of the gaps one stitch bigger:</p>
<p class="code">(K9, M1) 8 times, K8.</p>
<p>That's 80 stitches knitted and 8 made: 88 stitches.</p>
<h3>Decreasing evenly</h3>
<p>Each K2tog uses two stitches. With 80 stitches and 8 decreases, 16 stitches go into the decreases and 64 are knitted plain. Spread those 64 over 9 gaps:</p>
<p class="code">K8, K2tog, (K7, K2tog) 7 times, K7.</p>
<h3>In the round</h3>
<p>There are no edges in the round, so the number of gaps equals the number of increases. For 8 increases on 80 stitches: (K10, M1) 8 times.</p>
<h3>Tips</h3>
<ul>
<li>M1 means make one: lift the bar between stitches and knit into the back of it. A yarn over or a kfb works too if your pattern prefers it.</li>
<li>On a purl row, swap K for P and K2tog for P2tog.</li>
<li>When the numbers don't divide neatly, the calculator spreads the bigger gaps out so nobody can tell.</li>
</ul>
"""),

"knitting/stripes": dict(
 ex=[('Colours', '3'), ('Stripes', 'Even, 6 rows each'), ('Length', '120 rows')],
 pin=("Plan your stripes", "Even, Fibonacci or random, with a preview", "Repeat every 18 rows", "with a preview and how much of each colour"),
 save="Free stripe generator for knitting. Pick your colours, try even, Fibonacci or random stripes, see a preview and get the row-by-row list.",
 body="""
<h2>How to plan stripes in knitting</h2>
<p>Stripes look simple, but the order and widths make a big difference. The calculator gives you three ways to plan them.</p>
<ul>
<li><b>Even stripes</b> are all the same width. Classic and calm, like a Breton top.</li>
<li><b>Fibonacci stripes</b> grow 1, 1, 2, 3, 5, 8 times the narrowest stripe. They look planned without being too regular.</li>
<li><b>Random stripes</b> pick widths between a smallest and largest you choose. Shuffle until you like it.</li>
</ul>
<h3>How much of each colour?</h3>
<p>The calculator shows what share of the rows each colour takes. Multiply that by the total yarn the project needs. For a jumper needing 1,400 m, a colour with 25% of the rows needs about 350 m. Round up to whole balls, and add a bit for the ends you'll weave in.</p>
<h3>Even or odd numbers of rows?</h3>
<p>Knitting flat, stripes with an even number of rows start every new colour at the same edge. You can carry the unused yarns loosely up the side and avoid lots of ends. With odd numbers, the colour changes swap edges, so you'll cut the yarn more often.</p>
<h3>Stripes in the round</h3>
<p>Stripes knitted in the round have a small step where each round starts. To hide it, knit the first round of a new colour, then on the next round slip the first stitch purlwise and carry on. This is often called a jogless stripe.</p>
<p>Not sure your stash will stretch? Check it with the <a href="../enough-yarn/">enough yarn calculator</a>.</p>
"""),

"knitting/name-chart": dict(
 ex=[('Name', 'ROSE'), ('Colours', 'Pink and charcoal')],
 pin=("Knit a name", "Free colourwork name chart maker", "Your chart", "plus row-by-row instructions"),
 save="Free name chart maker for knitting: type a name and get a two-colour chart for fair isle or intarsia, sized to your tension, with row-by-row instructions.",
 body="""
<h2>How to knit a name into a jumper, hat or blanket</h2>
<p>A name chart is a grid where each square is one stitch. Type a name above and you'll get a chart you can follow, plus how big it will be at your tension.</p>
<h3>Fair isle or intarsia?</h3>
<ul>
<li><b>Fair isle</b> (stranded) carries both colours across the back of the work. It suits small letters and knitting in the round, like a name round a hat.</li>
<li><b>Intarsia</b> uses a separate length of yarn for each block of colour, with nothing carried behind. It suits big letters on a flat piece, like a name across a blanket.</li>
</ul>
<h3>Catch long floats</h3>
<p>In fair isle, the unused colour runs behind the work as a "float". If a float goes past about 5 stitches (or 2.5 cm), twist it with the working yarn on the back so fingers don't catch in it.</p>
<h3>Why does my name look squashed?</h3>
<p>Knitted stitches are wider than they are tall. A chart drawn in squares will come out shorter and wider once knitted. Switch the preview to "knitted" and add your tension to see the real shape. If it looks too wide, try a narrower border or fewer letters.</p>
<h3>Reading the chart</h3>
<p>Knitting flat, read right-side rows from right to left and wrong-side rows from left to right, starting at the bottom. The written-out rows do this for you.</p>
"""),

"knitting/needle-sizes": dict(
 ex=[('Your needle', '4 mm')],
 pin=("Needle size chart", "Metric, US and old UK numbers", "US 6 or old UK 8", "and it suits DK yarn"),
 save="Knitting needle size conversion chart: metric mm, US sizes and old UK numbers side by side. Handy for vintage patterns and unlabelled needles.",
 body="""
<h2>Knitting needle sizes: metric, US and old UK</h2>
<p>Needles are sized by their diameter in millimetres. US patterns use their own numbers, and older UK patterns (from before the mid-1970s) use a different numbering that runs the other way.</p>
<h3>Old UK sizes go backwards</h3>
<p>In old UK sizes, a <b>bigger number means a thinner needle</b>. A UK 14 is a fine 2 mm, and a UK 000 is a chunky 10 mm. US sizes go the other way: bigger number, thicker needle.</p>
<h3>Common sizes</h3>
<div class="scroll" tabindex="0" role="region" aria-label="Table, scrolls sideways"><table>
<thead><tr><th>Metric</th><th>US</th><th>Old UK</th><th>Usually for</th></tr></thead>
<tbody>
<tr><td>3.25 mm</td><td>3</td><td>10</td><td>4 ply</td></tr>
<tr><td>4 mm</td><td>6</td><td>8</td><td>DK</td></tr>
<tr><td>4.5 mm</td><td>7</td><td>7</td><td>DK or light Aran</td></tr>
<tr><td>5 mm</td><td>8</td><td>6</td><td>Aran</td></tr>
<tr><td>6 mm</td><td>10</td><td>4</td><td>Chunky</td></tr>
<tr><td>10 mm</td><td>15</td><td>000</td><td>Super chunky</td></tr>
</tbody></table></div>
<p>Some sizes have no exact match in the other system, like 3 mm (no US size). When in doubt, the millimetre size is the one to trust.</p>
<h3>Needles with no label?</h3>
<p>A needle gauge (a small card or tin with sized holes) tells you in seconds. Push the needle through the smallest hole it fits. Old metal needles are often stamped with their UK number near the top.</p>
<p>Matching your tension matters more than the needle size on the label, so if your swatch is off, change needles until it matches.</p>
"""),

"knitting/uk-us-terms": dict(
 ex=[('Paste in', 'A UK knitting pattern')],
 pin=("UK ⇄ US knitting terms", "Convert a whole pattern in one go", "3 terms changed", "each one highlighted"),
 save="Free UK to US knitting terms converter. Paste a pattern and swap stocking stitch, cast off, moss stitch, tension and more in one go.",
 body="""
<h2>UK and US knitting terms: what's different</h2>
<p>Knitting terms are mostly the same either side of the Atlantic, but a few will trip you up. These are the ones to watch:</p>
<div class="scroll" tabindex="0" role="region" aria-label="Table, scrolls sideways"><table>
<thead><tr><th>UK</th><th>US</th></tr></thead>
<tbody>
<tr><td>stocking stitch</td><td>stockinette stitch</td></tr>
<tr><td>cast off</td><td>bind off</td></tr>
<tr><td>tension</td><td>gauge</td></tr>
<tr><td>moss stitch</td><td>seed stitch</td></tr>
<tr><td>double moss stitch</td><td>moss stitch</td></tr>
<tr><td>yarn forward (yfwd)</td><td>yarn over (yo)</td></tr>
<tr><td>work straight</td><td>work even</td></tr>
</tbody></table></div>
<h3>Watch out for moss stitch</h3>
<p>"Moss stitch" means different things. UK moss stitch is US seed stitch. US moss stitch is UK double moss stitch. That's why the converter swaps whole phrases at once, so nothing gets converted twice.</p>
<h3>Yarn weights have different names too</h3>
<ul>
<li>4 ply is roughly US fingering</li>
<li>DK is roughly US light worsted</li>
<li>Aran is roughly US worsted</li>
<li>Chunky is US bulky</li>
</ul>
<h3>How to tell if a pattern is UK or US</h3>
<p>Look for "stockinette", "bind off" or "gauge" (US), or "stocking stitch", "cast off" or "tension" (UK). Needle sizes help too: US patterns often list US numbers first. The converter has a guess for you as you paste.</p>
"""),

"crochet/yarn-swap": dict(
 ex=[("Pattern's yarn", '10 balls of 112 m'), ('Your yarn', '230 m per 100 g')],
 pin=("Swapping yarn?", "How many balls to buy for your crochet pattern", "Buy 5 balls", "of your yarn. It's a good match: the same thickness."),
 save="Using a different yarn from your crochet pattern? Free yarn substitution calculator: how many balls to buy and whether the thickness matches.",
 body="""
<h2>How to substitute yarn in a crochet pattern</h2>
<p>The trick is to <b>match the total length, not the number of balls</b>. A pattern asking for 10 balls of 120 m needs 1,200 m. If your yarn has 100 m per ball, buy 12.</p>
<h3>Check the thickness</h3>
<p>Work out <b>metres per 100 g</b> from each ball band. Yarns with similar numbers are about the same thickness:</p>
<ul>
<li>within 10%: a good match</li>
<li>within 20%: it can work, but make a swatch first</li>
<li>more than 20% apart: the fabric will be quite different</li>
</ul>
<p>Roughly, 4 ply is 350 to 425 m per 100 g, DK 200 to 250 m, Aran 160 to 200 m and chunky under 150 m.</p>
<h3>Crochet uses more yarn</h3>
<p>Crochet stitches are thicker than knitting, so a crochet project often uses a third more yarn than the same thing knitted. Don't swap amounts between a knitting and a crochet pattern.</p>
<h3>Fibre matters</h3>
<ul>
<li><b>Cotton</b> gives crisp stitches and is great for amigurumi and dishcloths, but it's heavy and doesn't stretch.</li>
<li><b>Acrylic and wool</b> are lighter and springier, better for blankets and garments.</li>
<li><b>Fluffy yarns</b> hide stitch detail, so they suit simple stitches.</li>
</ul>
<p>Make a swatch with the new yarn and check it against the pattern's tension before you start.</p>
"""),

"crochet/stripes": dict(
 ex=[('Colours', '3'), ('Stripes', 'Even, 6 rows each'), ('Length', '120 rows')],
 pin=("Plan your stripes", "Crochet stripes: even, Fibonacci or random", "Repeat every 18 rows", "with a preview and how much of each colour"),
 save="Free stripe generator for crochet blankets and more. Pick colours, try even, Fibonacci or random stripes, see a preview and get the row list.",
 body="""
<h2>How to plan stripes in crochet</h2>
<p>Stripes are one of the easiest ways to make a blanket look special. The calculator plans them three ways:</p>
<ul>
<li><b>Even stripes</b>, all the same width.</li>
<li><b>Fibonacci stripes</b> that grow 1, 1, 2, 3, 5, 8 times the narrowest, so they look planned but not too regular.</li>
<li><b>Random stripes</b> between a smallest and largest width you choose.</li>
</ul>
<h3>How much of each colour?</h3>
<p>The calculator shows each colour's share of the rows. Multiply that by the total yarn your project needs. For a blanket needing 2,000 m, a colour with 20% of the rows needs about 400 m. Round up to whole balls.</p>
<h3>Changing colour neatly</h3>
<p>Change colour on the <b>last yarn over</b> of the stitch before the new colour starts. Work the stitch until there are two loops left on the hook, then pull the new colour through. The first stitch of the new stripe will be clean, with no blip of the old colour.</p>
<h3>Even or odd rows?</h3>
<p>Working flat, stripes with an even number of rows put every colour change at the same edge. You can carry the yarn up the side and save on ends. With odd numbers you'll cut and weave in more often. A border round the blanket hides carried yarns nicely.</p>
<p>Want to check your stash first? Try the <a href="../yarn-swap/">yarn swap calculator</a> to compare yarns by length.</p>
"""),

"crochet/name-chart": dict(
 ex=[('Name', 'ROSE'), ('Colours', 'Pink and charcoal')],
 pin=("Crochet a name", "Free tapestry crochet name chart maker", "Your chart", "plus row-by-row instructions"),
 save="Free name chart maker for tapestry crochet: type a name and get a two-colour chart with row-by-row instructions. Works for cross-stitch too.",
 body="""
<h2>How to crochet a name with a chart</h2>
<p>In a name chart, each square is one stitch. Type a name above to get a chart you can follow, plus the finished size at your tension.</p>
<h3>Tapestry crochet</h3>
<p>Tapestry crochet works both colours at once. You crochet over the unused colour, so it's hidden inside the stitches and nothing floats on the back. It's usually done in UK double crochet (US single crochet), which gives a dense fabric that shows letters clearly.</p>
<h3>Changing colour</h3>
<p>Change colour on the <b>last yarn over</b> of the stitch before the colour changes. Then the next stitch starts cleanly in the new colour.</p>
<h3>Why do the letters look stretched?</h3>
<p>Crochet stitches are rarely perfectly square. Double crochet is often a little wider than it is tall, so letters come out shorter than the chart. Add your own stitches and rows per 10 cm to see the true size.</p>
<h3>Other ways to use the chart</h3>
<ul>
<li><b>Mosaic or intarsia crochet</b>, for bigger letters on blankets.</li>
<li><b>Cross-stitch</b> on aida, one cross per square.</li>
<li><b>Graphgans</b>, where each square is a block of stitches.</li>
</ul>
<p>Read flat rows from right to left on right-side rows and left to right on wrong-side rows, starting at the bottom. The written-out rows do this for you.</p>
"""),

"crochet/uk-us-converter": dict(
 ex=[('Paste in', 'A UK crochet pattern')],
 pin=("UK ⇄ US crochet terms", "Convert a whole pattern in one go", "3 terms changed", "each one highlighted"),
 save="Free UK to US crochet terms converter. Paste a pattern and swap stitch names in one go, so double crochet never gets converted twice.",
 body="""
<h2>UK and US crochet terms: the difference</h2>
<p>UK and US crochet use the <b>same names for different stitches</b>. A UK double crochet is a US single crochet, and a US double crochet is a UK treble. Get it wrong and your project comes out a very different size.</p>
<div class="scroll" tabindex="0" role="region" aria-label="Table, scrolls sideways"><table>
<thead><tr><th>UK</th><th>US</th></tr></thead>
<tbody>
<tr><td>double crochet (dc)</td><td>single crochet (sc)</td></tr>
<tr><td>half treble (htr)</td><td>half double crochet (hdc)</td></tr>
<tr><td>treble (tr)</td><td>double crochet (dc)</td></tr>
<tr><td>double treble (dtr)</td><td>treble (tr)</td></tr>
<tr><td>triple treble (trtr)</td><td>double treble (dtr)</td></tr>
<tr><td>miss</td><td>skip</td></tr>
<tr><td>tension</td><td>gauge</td></tr>
</tbody></table></div>
<p>Chain and slip stitch are the same in both.</p>
<h3>Why it's easy to get wrong</h3>
<p>If you swap terms one by one with find and replace, "dc" becomes "sc", then later "tr" becomes "dc", and things get muddled. The converter swaps everything in one pass so nothing is converted twice.</p>
<h3>How to tell if a pattern is UK or US</h3>
<ul>
<li>A pattern with <b>single crochet (sc)</b> is US. UK patterns don't have it.</li>
<li>A pattern with <b>half treble (htr)</b> or <b>miss</b> is UK.</li>
<li>Look at the designer's location, or a note near the start saying which terms are used.</li>
</ul>
<p>The converter guesses which way round your pattern is as you paste.</p>
"""),

"crochet/hook-sizes": dict(
 ex=[('Your hook', '4 mm')],
 pin=("Crochet hook size chart", "Metric, US letters and old UK numbers", "US G/6 or old UK 8", "and it suits DK yarn"),
 save="Crochet hook size conversion chart: metric mm, US letters and old UK numbers side by side. Handy for vintage patterns and unlabelled hooks.",
 body="""
<h2>Crochet hook sizes: metric, US and old UK</h2>
<p>Hooks are sized by the diameter of the shaft in millimetres. US hooks add a letter and often a number, and older UK patterns use numbers that go the opposite way.</p>
<h3>Common sizes</h3>
<div class="scroll" tabindex="0" role="region" aria-label="Table, scrolls sideways"><table>
<thead><tr><th>Metric</th><th>US</th><th>Old UK</th><th>Usually for</th></tr></thead>
<tbody>
<tr><td>2.25 mm</td><td>B/1</td><td>13</td><td>4 ply</td></tr>
<tr><td>3.5 mm</td><td>E/4</td><td>9</td><td>DK, tight fabric</td></tr>
<tr><td>4 mm</td><td>G/6</td><td>8</td><td>DK</td></tr>
<tr><td>5 mm</td><td>H/8</td><td>6</td><td>Aran</td></tr>
<tr><td>6 mm</td><td>J/10</td><td>4</td><td>Chunky</td></tr>
<tr><td>10 mm</td><td>N/P-15</td><td>000</td><td>Super chunky</td></tr>
</tbody></table></div>
<h3>Trust the millimetres</h3>
<p>US letters vary a little between brands, so two "H" hooks may not be the same. The millimetre size is the one to go by.</p>
<h3>Steel hooks are different</h3>
<p>Very fine steel hooks for thread crochet have their own numbering, where a bigger number is a smaller hook. They aren't in this chart.</p>
<h3>Which hook for my yarn?</h3>
<p>Start with the size on the ball band. For amigurumi, go down half a size or more so the stuffing doesn't show. For drapey shawls, go up. In the end, the hook that matches your pattern's tension is the right one.</p>
"""),

"knitting/row-counter": dict(
 ex=[('Pattern repeat', '8 rows'), ('Rows to work', '120')],
 pin=("Lost count again?", "A big tap button that remembers your place", "Row 37", "Row 5 of 8 in the repeat. 83 rows to go."),
 save="A free online row counter for knitters: tap a big button at the end of each row, keep track of a pattern repeat, and pick up where you left off.",
 body="""
<h2>How to use the row counter</h2>
<p>Tap <b>Add a row</b> each time you finish a row. The count is saved on your phone or computer, so you can close the page, put the needles down for a week and come back to the same number.</p>
<ul>
<li><b>Pattern repeat:</b> put in how many rows the repeat has, and the counter shows which row of the repeat you're on, and which repeat.</li>
<li><b>Rows to work:</b> put in the total the pattern asks for, and it counts down how many are left.</li>
<li><b>Keep the screen on:</b> on phones that allow it, this stops the screen going dark between rows.</li>
</ul>
<p>Tapped once too many? <b>Take one off</b> fixes it. <b>Start again</b> needs two taps, so a stray thumb can't wipe your count.</p>
<h3>Tips for not losing your place</h3>
<ul>
<li>Tap at the same moment every row, such as as soon as you turn your work.</li>
<li>Pop a locking stitch marker in every tenth row too. It makes it easy to count back if you're ever unsure.</li>
<li>For sleeves and other pairs, write down the count where the shaping happens so the second one matches.</li>
</ul>
"""),

"knitting/yarn-weights": dict(
 ex=[('UK', 'DK'), ('Looking for', 'US and Australian names')],
 pin=("Yarn weight chart", "UK, US and Australian names side by side", "DK", "is US light worsted and Australian 8 ply."),
 save="What is DK in US terms? What is 8 ply? Free yarn weight chart with UK, US and Australian names, plus needles sizes, tension and metres per 100 g.",
 body="""
<h2>Yarn weights in the UK, US and Australia</h2>
<p>The same yarn has different names depending on where the pattern was written. UK patterns say DK, US patterns say light worsted, and Australian ones say 8 ply. They all mean roughly the same thickness.</p>
<div class="scroll" tabindex="0" role="region" aria-label="Table, scrolls sideways"><table>
<thead><tr><th>UK</th><th>US</th><th>Australia</th></tr></thead>
<tbody>
<tr><td>Lace, 2 ply</td><td>Lace</td><td>2 ply</td></tr>
<tr><td>4 ply</td><td>Fingering, sock</td><td>4 ply</td></tr>
<tr><td>5 ply, sport</td><td>Sport</td><td>5 ply</td></tr>
<tr><td>DK</td><td>DK, light worsted</td><td>8 ply</td></tr>
<tr><td>Aran</td><td>Worsted, Aran</td><td>10 ply</td></tr>
<tr><td>Chunky</td><td>Bulky</td><td>12 ply</td></tr>
<tr><td>Super chunky</td><td>Super bulky</td><td>14 ply</td></tr>
</tbody></table></div>
<h3>Ply doesn't mean what it used to</h3>
<p>Ply once meant the number of strands twisted together. Today a "4 ply" yarn can have two strands or six. Treat UK and Australian ply names as thickness labels, not strand counts.</p>
<h3>Aran and worsted aren't quite the same</h3>
<p>UK Aran is usually a touch thicker than US worsted, so the two often share a category but can knit up slightly differently. Swatch if you're swapping one for the other.</p>
<h3>The ball band wins</h3>
<p>Every chart, this one included, gives ranges. The suggested needles size and tension on the ball band tell you more about that yarn than its weight name. To compare two yarns, the <a href="../yarn-swap/">yarn swap calculator</a> checks their metres per 100 g.</p>
"""),

"crochet/enough-yarn": dict(
 ex=[('Project', 'Adult jumper, M'), ('Yarn', 'DK'), ('You have', '16 balls of 100 m')],
 pin=("Have I got enough yarn?", "Check your stash before you start crocheting", "Not quite", "You're 220 m short. Get 3 more balls."),
 save="How much yarn do you need for a crochet blanket, hat, shawl or jumper? Free calculator: check your stash in metres and see how many more balls to buy.",
 body="""
<h2>How much yarn do I need for crochet?</h2>
<p>Crochet uses more yarn than knitting: around a third more for the same size of fabric, because each stitch is built from several loops. The calculator allows for that. Like knitting, the two things that matter most are the size of the project and the thickness of the yarn.</p>
<p>These are the typical amounts the calculator uses, in plain stitches such as UK double crochet or trebles:</p>
<div class="scroll" tabindex="0" role="region" aria-label="Table, scrolls sideways"><table>
<thead><tr><th>Project</th><th>4 ply</th><th>DK</th><th>Aran</th><th>Chunky</th></tr></thead>
<tbody>
<tr><td>Hat, adult</td><td>330 m</td><td>260 m</td><td>210 m</td><td>140 m</td></tr>
<tr><td>Shawl, 180 × 90 cm</td><td>910 m</td><td>720 m</td><td>560 m</td><td>390 m</td></tr>
<tr><td>Baby blanket, 75 × 90 cm</td><td>1,430 m</td><td>1,110 m</td><td>850 m</td><td>590 m</td></tr>
<tr><td>Jumper, adult M</td><td>2,340 m</td><td>1,820 m</td><td>1,430 m</td><td>980 m</td></tr>
</tbody></table></div>
<h3>Stitches that eat yarn</h3>
<p>Bobbles, puff stitches, clusters and the moss (granite) stitch all use more than plain rows. Allow 10 to 20% extra. Lacy patterns with lots of chain spaces use a little less.</p>
<h3>Count metres, not balls</h3>
<p>Multiply the number of balls by the length on the ball band. If your pattern gives the yarn in yards and your ball band in metres, or the other way round, switch each one separately and the calculator converts for you.</p>
<p>If your pattern gives a yarn amount, trust that over any rule of thumb. Choose "my pattern says" and type it in.</p>
"""),

"crochet/tension-converter": dict(
 ex=[('Pattern', '18 sts per 10 cm, work 90'), ('Your swatch', '16 sts per 10 cm')],
 pin=("Tension doesn't match?", "New crochet stitch and row counts in seconds", "Work 80 stitches", "instead of 90, so it still comes out 50 cm wide"),
 save="Your crochet tension square doesn't match the pattern? Free crochet tension (gauge) converter: new stitch and row counts so it comes out the right size.",
 body="""
<h2>What to do when your crochet tension doesn't match</h2>
<p>Tension (gauge, in US patterns) is how many stitches and rows fit in 10 cm. Crochet tension varies a lot from person to person, often more than knitting, so it's worth checking before a big project.</p>
<h3>Two ways to fix it</h3>
<ol>
<li><b>Change your hook.</b> Too many stitches in 10 cm? Go up a hook size. Too few? Go down. Then follow the pattern as written.</li>
<li><b>Change the numbers.</b> If you like the fabric you have, keep your hook and let the calculator work out new stitch and row counts for the same width and length.</li>
</ol>
<h3>Foundation chains</h3>
<p>When the stitch count changes, the foundation chain changes too. Chain enough for your new stitch count, plus the turning chain your pattern uses.</p>
<p>Shaping changes as well. If the pattern decreases 10 stitches, you'll need about the same share of your new count, so scale it the same way.</p>
"""),

"crochet/increase-decrease-evenly": dict(
 ex=[('Stitches now', '88'), ('Increase by', '8, in rows')],
 pin=("Increase evenly in crochet", "The written instructions, worked out for you", "88 to 96 sts", "(1 dc in each of next 9 sts, 2 dc in next st) 8 times, 1 dc in each of next 8 sts."),
 save="How to increase or decrease evenly across a row or round in crochet. Free calculator: written instructions in UK terms, spaced as evenly as the numbers allow.",
 body="""
<h2>How to increase evenly in crochet</h2>
<p>In crochet, an increase is two stitches worked into the same stitch, and a decrease is two stitches worked together. To spread them evenly, divide the stitches into equal groups and put one increase or decrease in each group.</p>
<p>For example, to increase 8 stitches across 88 in rows: work 2 dc into every tenth stitch, with a few plain stitches left at the end. The calculator writes this out, and shares out any stitches left over so the spacing stays even.</p>
<h3>Rows or rounds?</h3>
<ul>
<li><b>In rows</b>, it leaves plain stitches at both ends, so the shaping doesn't pile up at the edges and seams stay neat.</li>
<li><b>In rounds</b>, the groups go all the way round with no ends to worry about. On flat circles, move the increases along a little each round so they don't stack into corners.</li>
</ul>
<h3>UK and US terms</h3>
<p>The instructions use UK double crochet (dc), which is US single crochet (sc). If your pattern uses trebles or half trebles, swap that stitch in. The spacing stays the same. Need to convert a whole pattern? Try the <a href="../uk-us-converter/">UK to US converter</a>.</p>
"""),

"crochet/row-counter": dict(
 ex=[('Pattern repeat', '8 rows'), ('Rows to work', '120')],
 pin=("Lost count again?", "A big tap button that remembers your place", "Row 37", "Row 5 of 8 in the repeat. 83 rows to go."),
 save="A free online row counter for crocheters: tap a big button at the end of each row, keep track of a pattern repeat, and pick up where you left off.",
 body="""
<h2>How to use the row counter</h2>
<p>Tap <b>Add a row</b> each time you finish a row or round. The count is saved on your phone or computer, so you can close the page, put the hook down for a week and come back to the same number.</p>
<ul>
<li><b>Pattern repeat:</b> put in how many rows the repeat has, and the counter shows which row of the repeat you're on, and which repeat.</li>
<li><b>Rows to work:</b> put in the total the pattern asks for, and it counts down how many are left.</li>
<li><b>Keep the screen on:</b> on phones that allow it, this stops the screen going dark between rows.</li>
</ul>
<p>Tapped once too many? <b>Take one off</b> fixes it. <b>Start again</b> needs two taps, so a stray thumb can't wipe your count.</p>
<h3>Tips for not losing your place</h3>
<ul>
<li>Tap at the same moment every row, such as as soon as you turn your work.</li>
<li>Pop a stitch marker in every tenth row too. It makes it easy to count back if you're ever unsure.</li>
<li>For sleeves and other pairs, write down the count where the shaping happens so the second one matches.</li>
</ul>
"""),

"crochet/yarn-weights": dict(
 ex=[('UK', 'DK'), ('Looking for', 'US and Australian names')],
 pin=("Yarn weight chart", "UK, US and Australian names side by side", "DK", "is US light worsted and Australian 8 ply."),
 save="What is DK in US terms? What is 8 ply? Free yarn weight chart with UK, US and Australian names, plus hooks sizes, tension and metres per 100 g.",
 body="""
<h2>Yarn weights in the UK, US and Australia</h2>
<p>The same yarn has different names depending on where the pattern was written. UK patterns say DK, US patterns say light worsted, and Australian ones say 8 ply. They all mean roughly the same thickness.</p>
<div class="scroll" tabindex="0" role="region" aria-label="Table, scrolls sideways"><table>
<thead><tr><th>UK</th><th>US</th><th>Australia</th></tr></thead>
<tbody>
<tr><td>Lace, 2 ply</td><td>Lace</td><td>2 ply</td></tr>
<tr><td>4 ply</td><td>Fingering, sock</td><td>4 ply</td></tr>
<tr><td>5 ply, sport</td><td>Sport</td><td>5 ply</td></tr>
<tr><td>DK</td><td>DK, light worsted</td><td>8 ply</td></tr>
<tr><td>Aran</td><td>Worsted, Aran</td><td>10 ply</td></tr>
<tr><td>Chunky</td><td>Bulky</td><td>12 ply</td></tr>
<tr><td>Super chunky</td><td>Super bulky</td><td>14 ply</td></tr>
</tbody></table></div>
<h3>Ply doesn't mean what it used to</h3>
<p>Ply once meant the number of strands twisted together. Today a "4 ply" yarn can have two strands or six. Treat UK and Australian ply names as thickness labels, not strand counts.</p>
<h3>Aran and worsted aren't quite the same</h3>
<p>UK Aran is usually a touch thicker than US worsted, so the two often share a category but can knit up slightly differently. Swatch if you're swapping one for the other.</p>
<h3>The ball band wins</h3>
<p>Every chart, this one included, gives ranges. The suggested hooks size and tension on the ball band tell you more about that yarn than its weight name. To compare two yarns, the <a href="../yarn-swap/">yarn swap calculator</a> checks their metres per 100 g.</p>
"""),
}
