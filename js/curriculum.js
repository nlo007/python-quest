/* ═══════════════════════════════════════════════════════════
   PYTHON QUEST — Curriculum Data
   4 Worlds · 23 Levels · Derived from your .ipynb notebooks
   ═══════════════════════════════════════════════════════════ */

const CURRICULUM = {

  // ════════════════════════════════════════════════════════
  //  WORLD 1 — THE NUMPY CITADEL
  // ════════════════════════════════════════════════════════
  worlds: [
  {
    id: 'numpy',
    name: 'Numpy Citadel',
    emoji: '🏰',
    subtitle: 'The Art of Arrays',
    description: 'Master multidimensional arrays, math operations, and slicing with NumPy — the bedrock of data science.',
    cssClass: 'numpy',
    levels: [

      // ─── LEVEL 1 ────────────────────────────────────────
      {
        id: 'numpy-1',
        name: 'The Array Forge',
        emoji: '⚒️',
        goldReward: 50,
        lore: '"Apprentice! Your journey begins at the Array Forge, where raw Python lists are hammered into powerful NumPy arrays. Wield np.array() and your data will bend to your will!"',
        lesson: `
<h3>🗡️ What is a NumPy Array?</h3>
<p>NumPy arrays are supercharged Python lists. They store values of the same type, run operations at C-speed, and support powerful slicing, math, and broadcasting — all without loops!</p>

<h3>🛡️ Creating a 1D Array</h3>
<pre><code class="language-python">import numpy as np

my_list = [10, 20, 50, 60, 70]
x = np.array(my_list)
print(x)         # array([10, 20, 50, 60, 70])
print(type(x))   # &lt;class 'numpy.ndarray'&gt;</code></pre>

<h3>🏹 Creating a 2D Array (Matrix)</h3>
<pre><code class="language-python"># Pass a nested list to make a matrix
matrix = np.array([[5, 8],
                   [9, 13]])
print(matrix)
# [[ 5  8]
#  [ 9 13]]</code></pre>

<div class="tip-box">
<h4>📜 Key Points</h4>
<ul>
  <li>Use <code>np.array(list)</code> to create a 1D array</li>
  <li>Use <code>np.array([[row1], [row2]])</code> for a 2D matrix</li>
  <li>All elements should be the same data type</li>
</ul>
</div>`,
        challenge: {
          type: 'fill-blank',
          instruction: 'The Kingdom Census is being recorded! Fill in the blanks to create the royal database arrays.',
          template: `import numpy as np

# Create an array of kingdom gold reserves
gold = np.___([1200, 850, 2300, 640, 1750])

# Create a 2x3 battle score matrix
scores = np.___([[85, 90, 78],
                  [92, 88, 76]])

print(gold)
print(scores)`,
          answers: ['array', 'array'],
          hints: [
            'The main NumPy function for creating arrays from a list is np.array()',
            'Use the same function for both 1D and 2D — just pass a nested list for 2D!'
          ],
          explanation: 'np.array() is the universal constructor for NumPy arrays. Pass a flat list for 1D, or a nested list for 2D matrices.'
        }
      },

      // ─── LEVEL 2 ────────────────────────────────────────
      {
        id: 'numpy-2',
        name: 'The Random Tower',
        emoji: '🎲',
        goldReward: 75,
        lore: '"Climb the Random Tower! The sorcerer here conjures arrays from thin air — random integers, evenly spaced values, and grids of zeros and ones. These are the building blocks of simulations and magic alike!"',
        lesson: `
<h3>🎲 Random Arrays</h3>
<pre><code class="language-python">import numpy as np

# Uniform random floats between 0 and 1
np.random.rand(5)
# array([0.23, 0.81, 0.04, 0.67, 0.44])

# Normal distribution (mean=0, std=1)
np.random.randn(5)

# Random integers between low and high
np.random.randint(1, 100, 10)   # 10 ints from 1–99</code></pre>

<h3>📐 Evenly Spaced Values</h3>
<pre><code class="language-python"># arange(start, stop, step) — like Python range() but returns array
np.arange(0, 50, 5)
# array([ 0,  5, 10, 15, 20, 25, 30, 35, 40, 45])</code></pre>

<h3>⬜ Zeros, Ones, Identity</h3>
<pre><code class="language-python">np.zeros(5)       # [0. 0. 0. 0. 0.]
np.ones((3, 3))   # 3x3 matrix of 1s
np.eye(3)         # 3x3 identity matrix (diagonal 1s)</code></pre>

<div class="tip-box">
<h4>📜 Key Points</h4>
<ul>
  <li><code>rand</code> → floats [0,1), <code>randn</code> → normal dist, <code>randint(low,high,n)</code> → integers</li>
  <li><code>np.arange(start, stop, step)</code> — stop is exclusive</li>
  <li><code>np.zeros()</code> / <code>np.ones()</code> accept a single int OR a tuple for 2D</li>
</ul>
</div>`,
        challenge: {
          type: 'multiple-choice',
          question: 'A wizard needs exactly 20 random spell-power values, each an integer between 1 and 100. Which code is correct?',
          options: [
            'np.random.rand(1, 100, 20)',
            'np.random.randint(1, 101, 20)',
            'np.arange(1, 100, 20)',
            'np.random.randn(100, 20)'
          ],
          correctIndex: 1,
          explanation: 'np.random.randint(low, high, size) generates integers from low up to (but NOT including) high. So randint(1, 101, 20) gives 20 integers in the range 1–100.'
        }
      },

      // ─── LEVEL 3 ────────────────────────────────────────
      {
        id: 'numpy-3',
        name: 'The Shape Chamber',
        emoji: '🔮',
        goldReward: 100,
        lore: '"The Shape Chamber reveals the hidden form of every array. Here you learn to bend an array\'s shape, discover its extremes, and find where power hides within the data!"',
        lesson: `
<h3>📐 Shape and Reshape</h3>
<pre><code class="language-python">import numpy as np

x = np.array([10, 20, 30, 40, 50, 60])
print(x.shape)        # (6,) — 1D with 6 elements

# Reshape to 2 rows, 3 columns
z = x.reshape(2, 3)
# [[10 20 30]
#  [40 50 60]]
print(z.shape)        # (2, 3)</code></pre>

<h3>🗡️ Finding Max, Min, and Their Locations</h3>
<pre><code class="language-python">x = np.array([-30, 4, 50, 60, 101, 105])

x.max()      # 105   — maximum value
x.min()      # -30   — minimum value
x.argmax()   # 5     — INDEX of the max
x.argmin()   # 0     — INDEX of the min
x.mean()     # 48.33 — average</code></pre>

<h3>🧮 Other Useful Attributes</h3>
<pre><code class="language-python">x.shape    # dimensions as a tuple
x.dtype    # data type (int64, float64, etc.)
len(x)     # number of elements in axis 0</code></pre>

<div class="tip-box">
<h4>📜 Key Points</h4>
<ul>
  <li><code>reshape(rows, cols)</code> — total elements must stay the same</li>
  <li><code>argmax()</code> / <code>argmin()</code> return the <em>index</em>, not the value</li>
  <li>Use <code>shape</code> to check dimensions before reshaping</li>
</ul>
</div>`,
        challenge: {
          type: 'fill-blank',
          instruction: 'Shape the dragon army data using NumPy\'s shape tools! Fill in the missing method names.',
          template: `import numpy as np

troops = np.array([-30, 4, 50, 60, 29, 15, 22, 90, 10, 12, 101, 105])

# Reshape into a 3x4 grid
grid = troops.___(3, 4)

# Find the strongest troop count
strongest = troops.___()

# Find the INDEX of the weakest troop count
weakest_idx = troops.___()

print(grid)
print("Strongest:", strongest)
print("Weakest at index:", weakest_idx)`,
          answers: ['reshape', 'max', 'argmin'],
          hints: [
            'reshape(rows, cols) changes the shape without changing the data',
            'max() returns the largest value',
            'argmin() returns the POSITION (index) of the smallest value'
          ],
          explanation: 'reshape() reorganizes the array into new dimensions. max()/min() find values, while argmax()/argmin() find their positions (indices).'
        }
      },

      // ─── LEVEL 4 ────────────────────────────────────────
      {
        id: 'numpy-4',
        name: 'The Math Dungeon',
        emoji: '🧮',
        goldReward: 125,
        lore: '"Deep in the Math Dungeon, sorcerers perform vectorized magic — entire arrays transformed in a single incantation. No loops, no delay. Pure elemental computation!"',
        lesson: `
<h3>⚡ Vectorized Math (No Loops Needed!)</h3>
<pre><code class="language-python">import numpy as np

x = np.array([1, 4, 9, 16, 25])

x + 10          # [11, 14, 19, 26, 35]
x * 2           # [ 2,  8, 18, 32, 50]
x ** 2          # [ 1, 16, 81, 256, 625]
np.sqrt(x)      # [1., 2., 3., 4.,  5.]</code></pre>

<h3>➕ Array + Array Operations</h3>
<pre><code class="language-python">a = np.array([100, 200, 300])
b = np.array([150, 120, 280])

total = a + b    # [250, 320, 580]
diff  = a - b    # [-50,  80,  20]
ratio = a / b    # [0.67, 1.67, 1.07]</code></pre>

<h3>📊 Aggregate Functions</h3>
<pre><code class="language-python">x = np.array([10, 20, 30, 40, 50])

np.sum(x)       # 150   — sum of all elements
x.mean()        # 30.0  — average
np.sqrt(x)      # element-wise square root
np.exp(x)       # element-wise e^x</code></pre>

<div class="tip-box">
<h4>📜 Key Points</h4>
<ul>
  <li>All math operators (+, -, *, /, **) work element-wise on arrays</li>
  <li><code>np.sqrt(x)</code>, <code>np.exp(x)</code> apply to every element at once</li>
  <li><code>np.sum(x)</code> or <code>x.sum()</code> — both work</li>
</ul>
</div>`,
        challenge: {
          type: 'fill-blank',
          instruction: 'Two rival kingdoms are comparing their armies. Complete the code to analyze the battle data!',
          template: `import numpy as np

kingdom_a = np.array([100, 200, 300, 400])
kingdom_b = np.array([150, 120, 280, 380])

# Add the two armies together
combined = kingdom_a ___ kingdom_b

# Get the square root of kingdom_b troop counts
sqrt_b = np.___(kingdom_b)

# Sum all troops in kingdom_a
total_a = np.___(kingdom_a)

# Multiply kingdom_a troops by 2 (reinforcements!)
reinforced = kingdom_a ___ 2

print("Combined:", combined)
print("Sqrt B:", sqrt_b)
print("Total A:", total_a)`,
          answers: ['+', 'sqrt', 'sum', '*'],
          hints: [
            'Arrays add element-by-element using the + operator',
            'np.sqrt() computes the square root of every element',
            'np.sum() adds all values in an array',
            'Multiply arrays by a number using the * operator'
          ],
          explanation: 'NumPy arrays support all standard Python math operators (+,-,*,/,**) applied element-wise. Use np.sqrt(), np.sum(), np.exp() for common math functions.'
        }
      },

      // ─── LEVEL 5 ────────────────────────────────────────
      {
        id: 'numpy-5',
        name: 'The Slicing Arena',
        emoji: '⚔️',
        goldReward: 150,
        lore: '"In the Slicing Arena, warriors must select the right troops from the ranks with surgical precision. Rows, columns, and sub-matrices yield to those who master the bracket notation!"',
        lesson: `
<h3>🗡️ 1D Array Slicing</h3>
<pre><code class="language-python">import numpy as np

x = np.array([20, 40, 50, 21, 15])

x[0]      # 20  — first element
x[-1]     # 15  — last element
x[1:3]    # [40, 50]  — index 1 up to (not including) 3
x[::-1]   # [15, 21, 50, 40, 20]  — reversed</code></pre>

<h3>🛡️ 2D Array Slicing</h3>
<pre><code class="language-python">m = np.array([[1, 2, 3],
              [4, 5, 6],
              [7, 8, 9]])

m[0, :]    # [1, 2, 3]     — entire row 0
m[:, 1]    # [2, 5, 8]     — entire column 1
m[1:, 1:]  # [[5,6],[8,9]] — bottom-right 2x2</code></pre>

<h3>✏️ Broadcasting (Changing Values)</h3>
<pre><code class="language-python">x = np.array([10, 10, 30, 40, 50])
x[0:2] = 99        # set first 2 elements to 99
# [99, 99, 30, 40, 50]</code></pre>

<div class="tip-box">
<h4>📜 Key Points</h4>
<ul>
  <li>Syntax: <code>array[row, col]</code> for 2D — use <code>:</code> to mean "all"</li>
  <li><code>start:stop</code> — stop is exclusive; <code>::-1</code> reverses</li>
  <li>You can assign values to slices directly</li>
</ul>
</div>`,
        challenge: {
          type: 'fill-blank',
          instruction: 'Navigate the army formation grid! Use slicing to extract the right troops.',
          template: `import numpy as np

army = np.array([[ 10,  20,  30,  40],
                 [ 50,  60,  70,  80],
                 [ 90, 100, 110, 120]])

# Get ALL elements in row index 1 (the second row)
row = army[___, :]

# Get ALL elements in column index 2 (third column)
col = army[:, ___]

# Get the bottom-right 2x2 sub-matrix
corner = army[___:, ___:]

# Set the entire first row to 0
army[___, :] = 0

print(row)
print(col)
print(corner)`,
          answers: ['1', '2', '1', '2', '0'],
          hints: [
            'Rows are indexed starting at 0 — so the second row is index 1',
            'Columns are also 0-indexed — third column is index 2',
            'army[1:, 2:] means "row 1 onwards, column 2 onwards"',
            'Same rules apply for the column start index',
            'First row is index 0'
          ],
          explanation: 'For 2D arrays, use [row, col] notation. Use : for "all", and start:stop for ranges. Both work for rows and columns independently.'
        }
      },

      // ─── LEVEL 6 ────────────────────────────────────────
      {
        id: 'numpy-6',
        name: 'The Conditional Gate',
        emoji: '🔱',
        goldReward: 200,
        lore: '"The Conditional Gate is guarded by logic! Only elements that pass the test may enter. Master boolean indexing and you can filter any dataset with a single line of power!"',
        lesson: `
<h3>🔱 Boolean Indexing</h3>
<pre><code class="language-python">import numpy as np

x = np.array([3, 7, 2, 9, 1, 5, 8, 4, 6])

# Select only elements greater than 5
x[x > 5]       # [7, 9, 8, 6]

# Select even elements
x[x % 2 == 0]  # [2, 8, 4, 6]</code></pre>

<h3>✏️ Conditional Assignment</h3>
<pre><code class="language-python">x = np.array([1, -2, 3, -4, 5])

# Set all negative values to 0
x[x < 0] = 0
# [1, 0, 3, 0, 5]

# Replace odd numbers with 25
x[x % 2 != 0] = 25
# [25, 0, 25, 0, 25]</code></pre>

<h3>🧩 How It Works</h3>
<pre><code class="language-python">x = np.array([10, 20, 30, 40])
mask = x > 15     # [False, True, True, True]
x[mask]           # [20, 30, 40]</code></pre>

<div class="tip-box">
<h4>📜 Key Points</h4>
<ul>
  <li>A condition like <code>x &gt; 5</code> returns a boolean array (True/False)</li>
  <li>Passing a boolean array as an index filters the data</li>
  <li>Use <code>&amp;</code> for AND, <code>|</code> for OR with multiple conditions: <code>x[(x&gt;2) &amp; (x&lt;8)]</code></li>
</ul>
</div>`,
        challenge: {
          type: 'fill-blank',
          instruction: 'The treasury needs filtering! Use boolean indexing to manage the kingdom\'s gold hoard.',
          template: `import numpy as np

treasure = np.array([10, 25, 5, 50, 15, 30, 8, 45, 20, 3])

# Select only treasures worth MORE than 20 gold
valuable = treasure[treasure ___ 20]

# Set all treasures worth LESS than 10 to 0 (they're cursed!)
treasure[treasure ___ 10] = 0

# Get only the even-valued treasures (from original)
gems = np.array([10, 25, 5, 50, 15, 30, 8, 45, 20, 3])
even_gems = gems[gems ___ 2 == 0]

print("Valuable:", valuable)
print("After curse removal:", treasure)
print("Even gems:", even_gems)`,
          answers: ['>', '<', '%'],
          hints: [
            'Use the > operator: treasure[treasure > 20]',
            'Use the < operator for "less than": treasure[treasure < 10]',
            'Use the modulo operator % to check even: gems % 2 == 0'
          ],
          explanation: 'Boolean indexing uses comparison operators (>, <, ==, !=, %) to create a mask of True/False values, which then filters the array.'
        }
      }
    ]
  },

  // ════════════════════════════════════════════════════════
  //  WORLD 2 — THE PANDAS PALACE
  // ════════════════════════════════════════════════════════
  {
    id: 'pandas',
    name: 'Pandas Palace',
    emoji: '🏯',
    subtitle: 'The Art of DataFrames',
    description: 'Organize, analyze, and transform tabular data with Pandas DataFrames — the workhorse of data science.',
    cssClass: 'pandas',
    levels: [

      // ─── LEVEL 1 ────────────────────────────────────────
      {
        id: 'pandas-1',
        name: 'The DataFrame Throne',
        emoji: '📊',
        goldReward: 50,
        lore: '"Welcome to the Pandas Palace, where data is organized into powerful tables called DataFrames. The throne of the palace holds data in rows and columns, ready for any analysis!"',
        lesson: `
<h3>📊 What is a DataFrame?</h3>
<p>A DataFrame is like a magical Excel table — rows, columns, types, labels, and dozens of built-in analysis methods. It is the core data structure of Pandas.</p>

<h3>🗡️ Creating from a Dictionary</h3>
<pre><code class="language-python">import pandas as pd

data = {
    'Name':   ['Arthur', 'Merlin', 'Guinevere'],
    'Class':  ['Knight', 'Wizard', 'Queen'],
    'Power':  [85, 99, 80]
}
df = pd.DataFrame(data)
print(df)</code></pre>
<pre><code class="language-python">#        Name   Class  Power
# 0    Arthur  Knight     85
# 1    Merlin  Wizard     99
# 2  Guinevere   Queen     80</code></pre>

<h3>🛡️ Creating from a List of Lists</h3>
<pre><code class="language-python">data    = [[1900, '1-4 Years', 1983.8],
           [1901, '5-14 Years', 1695.0]]
columns = ['Year', 'AgeGroup', 'DeathRate']
df = pd.DataFrame(data=data, columns=columns)</code></pre>

<div class="tip-box">
<h4>📜 Key Points</h4>
<ul>
  <li>Dictionary method: keys become column names, values become column data</li>
  <li>All columns must have the same number of elements</li>
  <li>The index (row labels) is auto-generated as 0, 1, 2, ...</li>
</ul>
</div>`,
        challenge: {
          type: 'fill-blank',
          instruction: 'Create the Kingdom\'s official census DataFrame! Fill in the dictionary key and the DataFrame constructor.',
          template: `import pandas as pd

# Kingdom census data
census = {
    'Kingdom':      ['Camelot', 'Avalon', 'Tintagel'],
    '___':          [5000, 3200, 1800],
    'HasDragon':    [False, True, True]
}

# Create the DataFrame
kingdom_df = pd.___(census)

print(kingdom_df)
print("Shape:", kingdom_df.shape)`,
          answers: ['Population', 'DataFrame'],
          hints: [
            'Choose a meaningful column name for the population numbers — "Population" works great',
            'pd.DataFrame(data) constructs a DataFrame from a dictionary'
          ],
          explanation: 'pd.DataFrame(dict) creates a DataFrame where dictionary keys become column names. The pd.DataFrame() constructor is the fundamental way to build a DataFrame.'
        }
      },

      // ─── LEVEL 2 ────────────────────────────────────────
      {
        id: 'pandas-2',
        name: 'The Import Gate',
        emoji: '📂',
        goldReward: 75,
        lore: '"At the Import Gate, data flows in from the outside world — CSV files, Excel scrolls, and pickle jars of preserved DataFrames. The gate keeper knows every format!"',
        lesson: `
<h3>📥 Reading Data Into a DataFrame</h3>
<pre><code class="language-python">import pandas as pd

# Read a CSV file
df = pd.read_csv('kingdoms.csv')

# Read an Excel file
df = pd.read_excel('kingdoms.xlsx')

# Read a pickled DataFrame (fastest — preserves types)
df = pd.read_pickle('kingdoms.pkl')</code></pre>

<h3>📤 Saving a DataFrame</h3>
<pre><code class="language-python">df.to_csv('output.csv')           # saves to CSV
df.to_excel('output.xlsx')        # saves to Excel
df.to_pickle('snapshot.pkl')      # saves all types &amp; structure</code></pre>

<h3>💡 Reading from a URL</h3>
<pre><code class="language-python"># You can read directly from a website!
url = 'https://data.gov/example.csv'
df = pd.read_csv(url)</code></pre>

<div class="tip-box">
<h4>📜 Key Points</h4>
<ul>
  <li>CSV is the most common format for sharing data</li>
  <li>Pickle preserves data types and is the best for saving mid-analysis DataFrames</li>
  <li>Use <code>read_csv()</code> to load both local files AND URLs</li>
</ul>
</div>`,
        challenge: {
          type: 'multiple-choice',
          question: 'A royal scribe has stored kingdom battle data in a file called "battles.csv". Which Pandas command correctly loads this file into a DataFrame?',
          options: [
            'pd.open_csv("battles.csv")',
            'pd.read_csv("battles.csv")',
            'pd.load("battles.csv")',
            'pd.import_file("battles.csv")'
          ],
          correctIndex: 1,
          explanation: 'pd.read_csv("filename") is the correct method. Pandas uses the pattern pd.read_FORMAT() for reading data — there is no open_csv, load, or import_file.'
        }
      },

      // ─── LEVEL 3 ────────────────────────────────────────
      {
        id: 'pandas-3',
        name: 'The Attribute Vault',
        emoji: '🗝️',
        goldReward: 100,
        lore: '"Hidden in the Attribute Vault are the secrets of every DataFrame — its shape, its column names, its data types. A true data wizard checks these before touching the data!"',
        lesson: `
<h3>🗝️ Essential DataFrame Attributes</h3>
<pre><code class="language-python">import pandas as pd
df = pd.DataFrame({'Name': ['Arthur', 'Merlin'],
                   'Power': [85, 99],
                   'Level': [10, 20]})

df.shape    # (2, 3) — (rows, columns)
df.columns  # Index(['Name', 'Power', 'Level'])
df.index    # RangeIndex(start=0, stop=2, step=1)
df.dtypes   # Name: object, Power: int64, Level: int64
df.size     # 6  — total number of cells
df.values   # numpy array of all values</code></pre>

<h3>🔧 Fixing Column Names</h3>
<pre><code class="language-python"># Remove spaces from column names (best practice!)
df.columns = df.columns.str.replace(' ', '')

# Before: 'Age Group', 'Death Rate'
# After:  'AgeGroup',  'DeathRate'</code></pre>

<div class="tip-box">
<h4>📜 Key Points</h4>
<ul>
  <li><code>shape</code> is a tuple: <code>(rows, columns)</code></li>
  <li><code>dtypes</code> shows the type of each column (object = string, int64, float64)</li>
  <li>Always remove spaces from column names to enable dot-notation access</li>
</ul>
</div>`,
        challenge: {
          type: 'fill-blank',
          instruction: 'Inspect the warriors\' DataFrame using the correct attribute names.',
          template: `import pandas as pd

warriors = pd.DataFrame({
    'Warrior': ['Sir Lancelot', 'Sir Gawain', 'Sir Percival'],
    'Strength': [95, 88, 72],
    'Magic':    [10, 25, 45]
})

# How many rows and columns?
dimensions = warriors.___

# Get column names
cols = warriors.___

# Get data types of each column
types = warriors.___

print("Dimensions:", dimensions)
print("Columns:", cols)
print("Types:")
print(types)`,
          answers: ['shape', 'columns', 'dtypes'],
          hints: [
            'df.shape returns a tuple like (rows, cols)',
            'df.columns returns the column labels',
            'df.dtypes shows the data type of each column'
          ],
          explanation: 'shape, columns, and dtypes are the three most important attributes to check when first encountering a new DataFrame.'
        }
      },

      // ─── LEVEL 4 ────────────────────────────────────────
      {
        id: 'pandas-4',
        name: 'The Methods Armory',
        emoji: '🔨',
        goldReward: 125,
        lore: '"The Methods Armory holds weapons for understanding your data — head(), tail(), describe(), info(), and nunique() are the first tools any data warrior should reach for!"',
        lesson: `
<h3>👀 Peeking at Your Data</h3>
<pre><code class="language-python">df.head()    # first 5 rows (pass a number for custom count)
df.tail(3)   # last 3 rows</code></pre>

<h3>📋 Info and Unique Counts</h3>
<pre><code class="language-python">df.info()     # column names, types, non-null counts
df.nunique()  # count of unique values per column</code></pre>

<h3>📊 Statistical Summary</h3>
<pre><code class="language-python">df.describe()   # count, mean, std, min, 25%, 50%, 75%, max
                # (for numeric columns only)

# Transpose for easier reading
df.describe().T</code></pre>

<h3>Example Output of describe()</h3>
<pre><code class="language-python">#         Power  Level
# count    3.0    3.0
# mean    88.0   13.3
# std      7.5    5.8
# min     80.0    8.0
# 25%     82.5   10.5
# 50%     85.0   12.0
# 75%     92.0   16.0
# max     99.0   20.0</code></pre>

<div class="tip-box">
<h4>📜 Key Points</h4>
<ul>
  <li><code>head()</code> and <code>tail()</code> help you quickly verify the data</li>
  <li><code>describe()</code> gives statistics for ALL numeric columns at once</li>
  <li><code>info()</code> reveals hidden problems like missing values (non-null counts)</li>
</ul>
</div>`,
        challenge: {
          type: 'multiple-choice',
          question: 'You receive a mysterious DataFrame and want to see count, mean, min, max, and standard deviation for all numeric columns in one call. Which method do you use?',
          options: [
            'df.info()',
            'df.head()',
            'df.describe()',
            'df.nunique()'
          ],
          correctIndex: 2,
          explanation: 'df.describe() returns a statistical summary table with count, mean, std, min, quartiles, and max for all numeric columns. info() shows dtypes/nulls, head() shows rows, nunique() shows unique value counts.'
        }
      },

      // ─── LEVEL 5 ────────────────────────────────────────
      {
        id: 'pandas-5',
        name: 'The Column Quest',
        emoji: '📌',
        goldReward: 150,
        lore: '"In the Column Quest, you must retrieve specific data from the royal ledger. There are three paths — bracket notation, double-bracket notation, and the revered dot notation!"',
        lesson: `
<h3>📌 Accessing a Single Column</h3>
<pre><code class="language-python">df['Power']      # bracket notation — returns a Series
df.Power         # dot notation — same result, cleaner code
                 # (only works if column name has no spaces!)</code></pre>

<h3>📋 Accessing Multiple Columns</h3>
<pre><code class="language-python"># Pass a LIST of column names → returns a DataFrame
df[['Power', 'Level']]</code></pre>

<h3>🔧 Fixing Column Name Spaces</h3>
<pre><code class="language-python"># If column is 'Death Rate' (with space), use backticks in query
# OR better: remove the space first
df.columns = df.columns.str.replace(' ', '')
# Now you can use: df.DeathRate  ✓</code></pre>

<h3>💡 Adding a New Column</h3>
<pre><code class="language-python"># Create a new column using arithmetic on existing columns
df['MeanCentered'] = df.Power - df.Power.mean()</code></pre>

<div class="tip-box">
<h4>📜 Key Points</h4>
<ul>
  <li>Single brackets <code>df['col']</code> → Series (1D)</li>
  <li>Double brackets <code>df[['col1','col2']]</code> → DataFrame (2D)</li>
  <li>Dot notation <code>df.col</code> is shorthand but fails if column name has spaces</li>
</ul>
</div>`,
        challenge: {
          type: 'fill-blank',
          instruction: 'Retrieve data from the warriors DataFrame using the three different access methods.',
          template: `import pandas as pd

df = pd.DataFrame({
    'Warrior': ['Lancelot', 'Gawain', 'Percival', 'Tristan'],
    'Power':   [95, 88, 72, 91],
    'Speed':   [70, 85, 90, 78]
})

# Access the Power column with bracket notation (returns Series)
power = df['___']

# Access BOTH Power AND Speed columns (returns DataFrame)
stats = df[['___', '___']]

# Access Warrior column using dot notation
names = df.___

print(power)
print(stats)`,
          answers: ['Power', 'Power', 'Speed', 'Warrior'],
          hints: [
            'df["ColumnName"] accesses a single column',
            'First column in the list — we want Power',
            'Second column in the list — we want Speed',
            'Dot notation: df.ColumnName (no quotes, no brackets)'
          ],
          explanation: 'Single brackets for one column (Series), double brackets for multiple columns (DataFrame), and dot notation for convenience when there are no spaces in column names.'
        }
      },

      // ─── LEVEL 6 ────────────────────────────────────────
      {
        id: 'pandas-6',
        name: 'The Query Riddle',
        emoji: '🔍',
        goldReward: 200,
        lore: '"The final riddle of the Pandas Palace! The query() method is a powerful filter — it accepts a string condition and returns only the rows that satisfy it. Answer the riddle and claim your gold!"',
        lesson: `
<h3>🔍 Filtering Rows with query()</h3>
<pre><code class="language-python">import pandas as pd

df = pd.DataFrame({'Year': [1900,1900,2000,2000],
                   'AgeGroup': ['1-4','5-9','1-4','5-9'],
                   'DeathRate': [1983, 466, 32, 15]})

# Rows where Year equals 1900
df.query('Year == 1900')

# Rows where DeathRate is greater than 100
df.query('DeathRate > 100')

# Multiple conditions with AND
df.query('Year == 1900 and DeathRate > 400')</code></pre>

<h3>🗡️ Column Names with Spaces → Use Backticks</h3>
<pre><code class="language-python"># If column is 'Death Rate' (with space):
df.query('\`Death Rate\` > 100')
# Better: remove spaces first with str.replace()</code></pre>

<h3>🏹 Chain query() with Column Access</h3>
<pre><code class="language-python"># Get DeathRate values only for Year 1900
df.query('Year == 1900')['DeathRate']

# Or using dot notation
df.query('Year == 1900').DeathRate</code></pre>

<div class="tip-box">
<h4>📜 Key Points</h4>
<ul>
  <li>Conditions go in quotes: <code>query('col == value')</code></li>
  <li>Use <code>and</code>, <code>or</code>, <code>not</code> for multiple conditions</li>
  <li>String values need inner quotes: <code>query('Class == "Knight"')</code></li>
</ul>
</div>`,
        challenge: {
          type: 'fill-blank',
          instruction: 'Use the query() method to filter warrior data from the round table!',
          template: `import pandas as pd

warriors = pd.DataFrame({
    'Name':    ['Arthur', 'Merlin', 'Lancelot', 'Morgana', 'Gawain'],
    'Class':   ['King',   'Wizard', 'Knight',   'Witch',   'Knight'],
    'Power':   [90,       99,       88,          95,        80]
})

# Find all warriors with Power greater than 88
powerful = warriors.___('Power > 88')

# Find all Knights
knights = warriors.___('Class == "___"')

# Find warriors that are NOT Wizards
not_wizards = warriors.___('Class != "Wizard"')

print(powerful)
print(knights)`,
          answers: ['query', 'query', 'Knight', 'query'],
          hints: [
            'The filtering method in Pandas is .query()',
            'Use .query() with a condition string',
            'The class value is "Knight" (capital K)',
            '.query() is used for all row-filtering operations'
          ],
          explanation: 'df.query("condition") filters rows using a condition written as a string. Use == for equality, != for not-equal, > < for comparisons, and and/or for multiple conditions.'
        }
      }
    ]
  },

  // ════════════════════════════════════════════════════════
  //  WORLD 3 — THE MATPLOTLIB MINES
  // ════════════════════════════════════════════════════════
  {
    id: 'matplotlib',
    name: 'Matplotlib Mines',
    emoji: '⛏️',
    subtitle: 'The Art of Visualization',
    description: 'Forge charts and plots in the dark mines of Matplotlib — line plots, scatter plots, histograms, pie charts, and subplots.',
    cssClass: 'mpl',
    levels: [

      // ─── LEVEL 1 ────────────────────────────────────────
      {
        id: 'mpl-1',
        name: 'The Line Cavern',
        emoji: '📈',
        goldReward: 50,
        lore: '"The Line Cavern glows with the first light of visualization. Here, numbers become lines that tell stories — trending up, plunging down, or holding steady like a mountain ridge!"',
        lesson: `
<h3>📈 Your First Line Plot</h3>
<pre><code class="language-python">import matplotlib.pyplot as plt

x = [2015, 2016, 2017, 2018, 2019]
y = [10, 15, 22, 30, 45]

plt.plot(x, y, label='Dragons', color='red', linewidth=2)
plt.xlabel('Year')
plt.ylabel('Dragon Count')
plt.title('Dragon Population Growth')
plt.legend()
plt.grid()
plt.show()</code></pre>

<h3>🎨 Common plot() Parameters</h3>
<pre><code class="language-python">plt.plot(x, y,
  label='My Line',   # legend label
  color='blue',      # 'red','green','#ff0000', etc.
  linewidth=2,       # line thickness
  linestyle='--')    # '--', ':', '-.' for dashed styles</code></pre>

<div class="tip-box">
<h4>📜 Key Points</h4>
<ul>
  <li>Always end with <code>plt.show()</code> to display the plot</li>
  <li>Call <code>plt.legend()</code> to show the label you set in plot()</li>
  <li><code>plt.grid()</code> adds background gridlines</li>
</ul>
</div>`,
        challenge: {
          type: 'fill-blank',
          instruction: 'Complete the dragon sightings line plot by filling in the missing function names.',
          template: `import matplotlib.pyplot as plt

years = [2018, 2019, 2020, 2021, 2022]
sightings = [12, 18, 25, 30, 45]

# Create the line plot
plt.___(years, sightings, label='Dragon Sightings',
        color='darkred', linewidth=2)

# Label the axes
plt.xlabel('Year')
plt.___('Number of Sightings')

# Add a title
plt.___('Dragon Population Growth')

plt.legend()
plt.grid()
plt.show()`,
          answers: ['plot', 'ylabel', 'title'],
          hints: [
            'plt.plot(x, y) creates a line plot',
            'plt.ylabel() labels the y-axis',
            'plt.title() sets the chart title'
          ],
          explanation: 'plt.plot() draws the line. plt.xlabel()/plt.ylabel() label the axes. plt.title() adds a title. Always end with plt.show().'
        }
      },

      // ─── LEVEL 2 ────────────────────────────────────────
      {
        id: 'mpl-2',
        name: 'The Scatter Den',
        emoji: '✨',
        goldReward: 75,
        lore: '"In the Scatter Den, individual data points glow like stars in the night sky. Scatter plots reveal relationships — do stronger warriors also move faster? The dots will tell you!"',
        lesson: `
<h3>✨ Creating a Scatter Plot</h3>
<pre><code class="language-python">import matplotlib.pyplot as plt

strength = [70, 80, 90, 65, 85, 95, 75]
speed    = [85, 70, 65, 90, 75, 60, 80]

plt.scatter(strength, speed,
            color='blue',
            s=100)        # s = marker size

plt.xlabel('Strength')
plt.ylabel('Speed')
plt.title('Knight Stats: Strength vs Speed')
plt.grid()
plt.show()</code></pre>

<h3>🎨 Scatter Plot Options</h3>
<pre><code class="language-python">plt.scatter(x, y,
  color='red',      # dot color
  s=200,            # dot size
  alpha=0.5,        # transparency (0 to 1)
  marker='*')       # dot shape: 'o', 's', '^', '*', '+'</code></pre>

<div class="tip-box">
<h4>📜 Key Points</h4>
<ul>
  <li>Scatter plots show the relationship between two numeric variables</li>
  <li>Use <code>alpha</code> when points overlap — it makes them semi-transparent</li>
  <li>Positive correlation = dots rise from left to right</li>
</ul>
</div>`,
        challenge: {
          type: 'fill-blank',
          instruction: 'Create a scatter plot comparing battle wins vs gold earned for knights!',
          template: `import matplotlib.pyplot as plt

wins =  [5, 12, 8, 20, 3, 15, 9]
gold =  [500, 1200, 800, 2100, 250, 1500, 900]

# Create the scatter plot
plt.___(wins, gold,
        color='gold',
        s=150,
        alpha=0.8)

plt.xlabel('Battles Won')
plt.___('Gold Earned')
plt.___('Battles Won vs Gold Earned')
plt.grid()
plt.show()`,
          answers: ['scatter', 'ylabel', 'title'],
          hints: [
            'plt.scatter(x, y) creates a scatter plot',
            'Label the y-axis with plt.ylabel()',
            'Add a chart title with plt.title()'
          ],
          explanation: 'plt.scatter(x, y) creates scatter plots. Use s= for marker size, alpha= for transparency, and color= for color.'
        }
      },

      // ─── LEVEL 3 ────────────────────────────────────────
      {
        id: 'mpl-3',
        name: 'The Pie Chamber',
        emoji: '🥧',
        goldReward: 100,
        lore: '"In the Pie Chamber, the kingdom\'s resources are divided and displayed as slices of a great stone wheel. But beware — one slice can be pulled out for dramatic emphasis!"',
        lesson: `
<h3>🥧 Creating a Pie Chart</h3>
<pre><code class="language-python">import matplotlib.pyplot as plt

values = [30, 25, 20, 15, 10]
labels = ['Knights', 'Wizards', 'Archers', 'Healers', 'Rogues']
colors = ['#1a4a8a', '#7d3c98', '#1a5a2a', '#c0392b', '#d4830a']
explode = [0.1, 0, 0, 0, 0]   # pull Knights slice out

plt.figure(figsize=(7, 7))
plt.pie(values,
        labels=labels,
        colors=colors,
        explode=explode,
        autopct='%1.1f%%')  # show percentages

plt.title('Kingdom Army Composition')
plt.show()</code></pre>

<div class="tip-box">
<h4>📜 Key Points</h4>
<ul>
  <li><code>explode</code> is a list — a value of 0.1 pulls that slice outward for emphasis</li>
  <li><code>autopct='%1.1f%%'</code> displays percentages on each slice</li>
  <li>Use <code>plt.figure(figsize=(w,h))</code> to control the plot size</li>
</ul>
</div>`,
        challenge: {
          type: 'multiple-choice',
          question: 'In this pie chart code, what does the explode parameter accomplish?\n\nexplode = [0.1, 0, 0, 0, 0]\nplt.pie(values, labels=labels, explode=explode)',
          options: [
            'It makes the first slice 10% larger than the others',
            'It pulls the first slice outward from the center for visual emphasis',
            'It removes the first slice from the chart entirely',
            'It rotates the chart by 0.1 degrees clockwise'
          ],
          correctIndex: 1,
          explanation: 'The explode parameter offsets slices from the center. A value of 0.1 for the first slice pulls it outward slightly, drawing the viewer\'s attention to it — it does NOT resize it.'
        }
      },

      // ─── LEVEL 4 ────────────────────────────────────────
      {
        id: 'mpl-4',
        name: 'The Histogram Hall',
        emoji: '📊',
        goldReward: 125,
        lore: '"The Histogram Hall reveals the shape of distributions — how often does battle damage fall between 0 and 50? Between 50 and 100? Tall bars mean many data points; short bars mean few!"',
        lesson: `
<h3>📊 Creating a Histogram</h3>
<pre><code class="language-python">import matplotlib.pyplot as plt
import numpy as np

# Generate some data
damage = np.random.randint(0, 200, 500)

plt.figure(figsize=(8, 5))
plt.hist(damage,
         bins=20,              # number of bars
         facecolor='darkred',  # bar color
         edgecolor='black')    # bar outline

plt.xlabel('Damage Dealt')
plt.ylabel('Frequency')
plt.title('Distribution of Battle Damage')
plt.grid(axis='y')
plt.show()</code></pre>

<h3>📐 Understanding Bins</h3>
<pre><code class="language-python"># Fewer bins = smoother, broader view
plt.hist(data, bins=5)

# More bins = more detail
plt.hist(data, bins=50)</code></pre>

<div class="tip-box">
<h4>📜 Key Points</h4>
<ul>
  <li>Histograms show the <em>frequency</em> of values within ranges (bins)</li>
  <li>Choosing bins: too few hides patterns, too many shows noise</li>
  <li>Tall bars = many data points in that range</li>
</ul>
</div>`,
        challenge: {
          type: 'fill-blank',
          instruction: 'Create a histogram of gold distribution across the kingdom\'s villages!',
          template: `import matplotlib.pyplot as plt
import numpy as np

# Simulate gold distribution data
village_gold = np.random.randint(0, 1000, 300)

plt.figure(figsize=(9, 5))

# Create histogram with 25 bins
plt.___(village_gold, bins=___, facecolor='goldenrod', edgecolor='black')

plt.xlabel('Gold per Village')
plt.___('Number of Villages')
plt.___('Gold Distribution Across the Kingdom')
plt.grid(axis='y')
plt.show()`,
          answers: ['hist', '25', 'ylabel', 'title'],
          hints: [
            'plt.hist(data, bins=n) creates a histogram',
            'We want 25 bins as specified in the comment',
            'Label the y-axis with plt.ylabel()',
            'Add a title with plt.title()'
          ],
          explanation: 'plt.hist(data, bins=N) divides your data into N equal-width intervals and plots the count of values in each interval.'
        }
      },

      // ─── LEVEL 5 ────────────────────────────────────────
      {
        id: 'mpl-5',
        name: 'The Multi-Plot Cave',
        emoji: '📉',
        goldReward: 150,
        lore: '"In the Multi-Plot Cave, multiple legends are compared on the same chart. Knights vs Wizards, gold vs glory — all on one battlefield of axes!"',
        lesson: `
<h3>📉 Multiple Lines on One Plot</h3>
<pre><code class="language-python">import matplotlib.pyplot as plt

years = range(2015, 2023)
knights = [10, 12, 15, 18, 20, 22, 25, 28]
wizards  = [5,  7,  9, 12, 14, 17, 20, 24]

plt.plot(years, knights, label='Knights', color='blue',   linewidth=2)
plt.plot(years, wizards, label='Wizards', color='purple', linewidth=2)

plt.xlabel('Year')
plt.ylabel('Count')
plt.title('Army Growth Over Time')
plt.legend(loc='upper left')
plt.grid()
plt.show()</code></pre>

<h3>📐 Controlling Figure Size</h3>
<pre><code class="language-python">plt.figure(figsize=(10, 6))  # width=10, height=6 inches
# then add your plot calls below</code></pre>

<div class="tip-box">
<h4>📜 Key Points</h4>
<ul>
  <li>Call <code>plt.plot()</code> multiple times on the same figure to overlay lines</li>
  <li><code>legend(loc=...)</code> positions: 'upper left', 'upper right', 'lower right', 'best'</li>
  <li>Always use <code>label=</code> in each plot() call for the legend to work</li>
</ul>
</div>`,
        challenge: {
          type: 'fill-blank',
          instruction: 'Add a second line to the chart and configure the legend correctly!',
          template: `import matplotlib.pyplot as plt

years = range(2015, 2023)
knights = [10, 12, 15, 18, 20, 22, 25, 28]
archers = [8,  10, 12, 14, 16, 18, 21, 25]

plt.figure(figsize=(10, 5))

# First line: knights
plt.plot(years, knights, label='Knights', color='blue', linewidth=2)

# Second line: archers (fill in the blanks!)
plt.___(years, archers, label='___', color='green', linewidth=2)

plt.xlabel('Year')
plt.ylabel('Troop Count')
plt.title('Knight vs Archer Recruitment')
plt.legend(loc='___')
plt.grid()
plt.show()`,
          answers: ['plot', 'Archers', 'upper left'],
          hints: [
            'Use plt.plot() again to add a second line on the same chart',
            'Set a descriptive label for the legend — "Archers" fits perfectly',
            "loc='upper left' places the legend in the top-left corner"
          ],
          explanation: 'Multiple plt.plot() calls on the same figure overlay lines. Each needs a label= argument, and plt.legend() will display them all together.'
        }
      },

      // ─── LEVEL 6 ────────────────────────────────────────
      {
        id: 'mpl-6',
        name: 'The Subplot Maze',
        emoji: '🗺️',
        goldReward: 200,
        lore: '"The Subplot Maze is the final test of the Matplotlib Mines! Multiple charts side by side — the mark of a true data artist. Navigate the rows and columns of the subplot grid to emerge victorious!"',
        lesson: `
<h3>🗺️ Creating Subplots with plt.subplot()</h3>
<pre><code class="language-python">import matplotlib.pyplot as plt
import numpy as np

x = np.linspace(0, 10, 100)

plt.figure(figsize=(10, 4))

# First subplot: plt.subplot(rows, cols, position)
plt.subplot(1, 2, 1)          # 1 row, 2 cols, plot #1
plt.plot(x, np.sin(x), 'b')
plt.title('Sine Wave')

# Second subplot
plt.subplot(1, 2, 2)          # 1 row, 2 cols, plot #2
plt.plot(x, np.cos(x), 'r')
plt.title('Cosine Wave')

plt.tight_layout()            # prevent overlap
plt.show()</code></pre>

<h3>🏰 A 2x2 Grid of Subplots</h3>
<pre><code class="language-python">plt.figure(figsize=(10, 8))
for i, n in enumerate([1,2,3,4]):
    plt.subplot(2, 2, n)      # 2 rows, 2 cols
    plt.plot(range(5), [j**n for j in range(5)])
    plt.title(f'Power {n}')
plt.tight_layout()
plt.show()</code></pre>

<div class="tip-box">
<h4>📜 Key Points</h4>
<ul>
  <li><code>plt.subplot(rows, cols, index)</code> — index starts at 1 (not 0!)</li>
  <li>Always call <code>plt.tight_layout()</code> to prevent title/label overlap</li>
  <li>The index fills left-to-right, top-to-bottom</li>
</ul>
</div>`,
        challenge: {
          type: 'fill-blank',
          instruction: 'Create a 1×2 subplot layout showing a sine wave and a cosine wave side by side.',
          template: `import matplotlib.pyplot as plt
import numpy as np

x = np.linspace(0, 10, 100)

plt.figure(figsize=(12, 4))

# First subplot (1 row, 2 cols, position 1)
plt.subplot(___, ___, ___)
plt.plot(x, np.sin(x), color='blue', linewidth=2)
plt.title('Sine Wave')
plt.grid()

# Second subplot (1 row, 2 cols, position 2)
plt.subplot(1, 2, ___)
plt.plot(x, np.cos(x), color='red', linewidth=2)
plt.title('Cosine Wave')
plt.grid()

plt.tight_layout()
plt.show()`,
          answers: ['1', '2', '1', '2'],
          hints: [
            'First argument: number of rows (1 row)',
            'Second argument: number of columns (2 cols)',
            'Third argument: position index — first plot is position 1',
            'Second plot is position 2'
          ],
          explanation: 'plt.subplot(rows, cols, index) defines a grid and selects which cell to draw in. Index starts at 1 and fills left-to-right, top-to-bottom.'
        }
      }
    ]
  },

  // ════════════════════════════════════════════════════════
  //  WORLD 4 — THE SEABORN SHORES
  // ════════════════════════════════════════════════════════
  {
    id: 'seaborn',
    name: 'Seaborn Shores',
    emoji: '🌊',
    subtitle: 'The Art of Statistical Plots',
    description: 'Create beautiful statistical visualizations effortlessly — Seaborn builds on Matplotlib with smarter defaults and category-aware plots.',
    cssClass: 'sns',
    levels: [

      // ─── LEVEL 1 ────────────────────────────────────────
      {
        id: 'sns-1',
        name: 'The Relational Bay',
        emoji: '⚓',
        goldReward: 50,
        lore: '"The Relational Bay is where numbers meet each other and form relationships. Line plots trace journeys over time; scatter plots reveal hidden connections between two variables!"',
        lesson: `
<h3>⚓ Seaborn Basics</h3>
<pre><code class="language-python">import seaborn as sns
import pandas as pd

# Seaborn has built-in datasets for practice!
tips = sns.load_dataset('tips')

# Specific method (returns Axes object)
sns.lineplot(data=tips, x='total_bill', y='tip', hue='sex')

# General method (returns FacetGrid — more powerful)
sns.relplot(data=tips, kind='line',
            x='total_bill', y='tip', hue='sex')</code></pre>

<h3>🎨 Key Parameters (all relational plots)</h3>
<pre><code class="language-python">sns.relplot(
    data=df,        # your DataFrame
    kind='scatter', # 'line' or 'scatter'
    x='col_x',      # x-axis column
    y='col_y',      # y-axis column
    hue='category', # color by this column
    palette='bright',# color theme
    height=5,        # plot height in inches
    aspect=1.5       # width = aspect * height
)</code></pre>

<div class="tip-box">
<h4>📜 Key Points</h4>
<ul>
  <li><code>hue</code> automatically colors data by category — no manual loops!</li>
  <li>Specific methods (lineplot, scatterplot) return Axes; general (relplot) returns FacetGrid</li>
  <li>Use <code>sns.load_dataset('tips')</code> for quick practice data</li>
</ul>
</div>`,
        challenge: {
          type: 'fill-blank',
          instruction: 'Create a scatter plot using Seaborn\'s general method with the tips dataset.',
          template: `import seaborn as sns

tips = sns.load_dataset('tips')

# Create a scatter plot using the general relplot method
g = sns.___(
    data=tips,
    kind='___',
    x='total_bill',
    y='tip',
    hue='sex',
    palette='bright',
    height=5
)`,
          answers: ['relplot', 'scatter'],
          hints: [
            'The general-purpose Seaborn relational plot function is sns.relplot()',
            "For a scatter plot, set kind='scatter'"
          ],
          explanation: "sns.relplot() is the general relational plot function. Use kind='scatter' for scatter plots and kind='line' for line plots. The hue parameter automatically colors by category."
        }
      },

      // ─── LEVEL 2 ────────────────────────────────────────
      {
        id: 'sns-2',
        name: 'The Categorical Cove',
        emoji: '🏖️',
        goldReward: 100,
        lore: '"In the Categorical Cove, the kingdom\'s warriors are organized by class. Bar plots show averages, box plots reveal spread and outliers — the true power of categorical analysis!"',
        lesson: `
<h3>🏖️ Categorical Plot Types</h3>
<pre><code class="language-python">import seaborn as sns
tips = sns.load_dataset('tips')

# Bar plot — shows mean ± confidence interval
sns.barplot(data=tips, x='day', y='total_bill')

# Box plot — shows median, quartiles, outliers
sns.boxplot(data=tips, x='day', y='total_bill', hue='sex')

# Count plot — counts of each category
sns.countplot(data=tips, x='day')

# Violin plot — like box plot but with KDE shape
sns.violinplot(data=tips, x='day', y='total_bill')</code></pre>

<h3>🎯 Using the General catplot()</h3>
<pre><code class="language-python">sns.catplot(
    data=tips,
    kind='box',   # 'bar','box','strip','violin','count'
    x='day',
    y='total_bill',
    hue='sex'
)</code></pre>

<div class="tip-box">
<h4>📜 Key Points</h4>
<ul>
  <li>Box plots show: median (line), IQR (box), range (whiskers), outliers (dots)</li>
  <li>Bar plots in Seaborn show the <em>mean</em> with a confidence interval by default</li>
  <li>Use <code>hue</code> to split bars/boxes by a second categorical variable</li>
</ul>
</div>`,
        challenge: {
          type: 'multiple-choice',
          question: 'You have tournament data with warriors from different kingdoms and want to show the median performance, spread (IQR), and outliers all in one chart. Which Seaborn plot is BEST suited for this?',
          options: [
            'sns.barplot() — shows the mean for each kingdom',
            'sns.countplot() — counts warriors per kingdom',
            'sns.boxplot() — shows median, IQR, and outliers',
            'sns.lineplot() — shows trend over a continuous variable'
          ],
          correctIndex: 2,
          explanation: 'A box plot (boxplot) shows a 5-number summary: minimum, Q1 (25th percentile), median, Q3 (75th percentile), and maximum — plus any outliers as individual dots. Perfect for comparing distributions across categories.'
        }
      },

      // ─── LEVEL 3 ────────────────────────────────────────
      {
        id: 'sns-3',
        name: 'The Distribution Harbor',
        emoji: '🌅',
        goldReward: 150,
        lore: '"At the Distribution Harbor, we gaze upon the entire landscape of a variable\'s values. Histograms count, KDE curves smooth, and ECDF plots tell us what percentage falls below any threshold!"',
        lesson: `
<h3>🌅 Distribution Plot Types</h3>
<pre><code class="language-python">import seaborn as sns
tips = sns.load_dataset('tips')

# Histogram — bars showing frequency
sns.histplot(data=tips, x='total_bill', bins=20)

# KDE (Kernel Density Estimate) — smoothed distribution
sns.kdeplot(data=tips, x='total_bill', hue='sex', fill=True)

# ECDF — what % of data falls at or below each value
sns.ecdfplot(data=tips, x='total_bill', hue='day')</code></pre>

<h3>🎯 General displot()</h3>
<pre><code class="language-python">sns.displot(
    data=tips,
    kind='hist',  # 'hist', 'kde', or 'ecdf'
    x='total_bill',
    hue='sex',
    bins=15
)

# Combine histogram + KDE on the same plot
sns.displot(data=tips, x='total_bill', kde=True)</code></pre>

<div class="tip-box">
<h4>📜 Key Points</h4>
<ul>
  <li>Histogram: discrete counts; KDE: continuous probability curve</li>
  <li>ECDF: y-value tells you what fraction of data is ≤ that x-value</li>
  <li>Use <code>fill=True</code> with kdeplot for a filled area under the curve</li>
</ul>
</div>`,
        challenge: {
          type: 'fill-blank',
          instruction: 'Create a histogram and a KDE plot from the tips dataset to explore bill distributions.',
          template: `import seaborn as sns

tips = sns.load_dataset('tips')

# Create a histogram with 15 bins
sns.___(data=tips, x='total_bill', bins=15)

# Create a KDE plot colored by sex
sns.___(data=tips, x='total_bill', hue='___', fill=True)`,
          answers: ['histplot', 'kdeplot', 'sex'],
          hints: [
            'The specific histogram function in Seaborn is sns.histplot()',
            'The KDE (Kernel Density Estimate) function is sns.kdeplot()',
            "Use hue='sex' to show separate curves for each sex"
          ],
          explanation: 'sns.histplot() creates bar-based frequency histograms. sns.kdeplot() creates smooth probability density curves. Use hue= with kdeplot to compare groups.'
        }
      },

      // ─── LEVEL 4 ────────────────────────────────────────
      {
        id: 'sns-4',
        name: 'The Enhancement Reef',
        emoji: '🪸',
        goldReward: 150,
        lore: '"At the Enhancement Reef, raw charts are polished into works of art. Titles, axis labels, tick marks, background styles — all the finishing touches that transform analysis into communication!"',
        lesson: `
<h3>🪸 Enhancing Plots with set()</h3>
<pre><code class="language-python">import seaborn as sns
import matplotlib.pyplot as plt

tips = sns.load_dataset('tips')

# Specific method → Axes object
ax = sns.lineplot(data=tips, x='total_bill', y='tip')

# Use set() on the Axes to add title and labels
ax.set(
    title='Tip vs Total Bill',
    xlabel='Total Bill ($)',
    ylabel='Tip Amount ($)',
    xlim=(0, 60),
    ylim=(0, 12)
)
ax.tick_params('x', labelrotation=45)</code></pre>

<h3>🖼️ Setting the Background Style</h3>
<pre><code class="language-python">sns.set_style('whitegrid')   # white bg + grid ← most popular
sns.set_style('darkgrid')    # dark bg + grid
sns.set_style('white')       # white bg, no grid
sns.set_style('dark')        # dark bg, no grid
sns.set_style('ticks')       # default (white + ticks)</code></pre>

<h3>🎨 For General Plots (FacetGrid)</h3>
<pre><code class="language-python">g = sns.relplot(data=tips, kind='line', x='total_bill', y='tip')

# Loop through axes to enhance each one
for ax in g.axes.flat:
    ax.set(title='My Chart', ylabel='Tip ($)')</code></pre>

<div class="tip-box">
<h4>📜 Key Points</h4>
<ul>
  <li>Specific methods return Axes → enhance directly with <code>ax.set()</code></li>
  <li>General methods return FacetGrid → loop <code>for ax in g.axes.flat</code></li>
  <li><code>set_style()</code> persists until you change it — set it once at the top</li>
</ul>
</div>`,
        challenge: {
          type: 'multiple-choice',
          question: 'You want a clean white background WITH visible grid lines for your Seaborn plots. Which set_style() value achieves this?',
          options: [
            "sns.set_style('darkgrid') — dark background with grid",
            "sns.set_style('whitegrid') — white background with grid",
            "sns.set_style('white') — white background, no grid",
            "sns.set_style('ticks') — default style with tick marks"
          ],
          correctIndex: 1,
          explanation: "'whitegrid' gives a white background with horizontal and vertical grid lines — the cleanest choice for presentations. 'white' omits the grid, 'darkgrid' uses a dark background."
        }
      },

      // ─── LEVEL 5 ────────────────────────────────────────
      {
        id: 'sns-5',
        name: 'The Saving Lagoon',
        emoji: '💾',
        goldReward: 200,
        lore: '"The Saving Lagoon is the final destination! Here, perfected charts are preserved for eternity — saved to PNG, SVG, or PDF scrolls. Master suptitle(), g.axes.flat, and savefig() and your data stories will live forever!"',
        lesson: `
<h3>💾 Adding Super-Titles and Saving</h3>
<pre><code class="language-python">import seaborn as sns
import matplotlib.pyplot as plt

tips = sns.load_dataset('tips')

g = sns.relplot(data=tips, kind='scatter',
                x='total_bill', y='tip', hue='sex',
                height=5, aspect=1.5)

# Add title above the entire figure
g.fig.suptitle('Tips by Gender', y=1.02)

# Enhance each subplot's axes
for ax in g.axes.flat:
    ax.set(xlabel='Total Bill ($)', ylabel='Tip ($)')

# Save to file (PNG, SVG, or PDF)
g.savefig('tips_analysis.png')
g.savefig('tips_analysis.svg')</code></pre>

<h3>📏 Subplots with col and col_wrap</h3>
<pre><code class="language-python">g = sns.relplot(
    data=tips, kind='line',
    x='total_bill', y='tip',
    col='day',        # create one subplot per day
    col_wrap=2,       # 2 subplots per row
    height=4
)
g.fig.suptitle('Tips by Day', y=1.025)</code></pre>

<div class="tip-box">
<h4>📜 Key Points</h4>
<ul>
  <li><code>g.fig.suptitle(text, y=1.02)</code> adds a title above all subplots</li>
  <li><code>g.axes.flat</code> is an iterator over all Axes in the FacetGrid</li>
  <li><code>g.savefig('file.png')</code> saves the figure; use .svg for vector graphics</li>
</ul>
</div>`,
        challenge: {
          type: 'fill-blank',
          instruction: 'Complete the code to add a super-title, enhance axes, and save the plot!',
          template: `import seaborn as sns

tips = sns.load_dataset('tips')

g = sns.relplot(
    data=tips, kind='scatter',
    x='total_bill', y='tip',
    hue='sex', height=5, aspect=1.5
)

# Add a title above the whole figure
g.fig.___('Kingdom Tips Analysis', y=1.02)

# Enhance each axes with labels
for ax in g.axes.___:
    ax.set(xlabel='Total Bill ($)', ylabel='Tip ($)')

# Save the figure as a PNG file
g.___('tips_analysis.png')`,
          answers: ['suptitle', 'flat', 'savefig'],
          hints: [
            'g.fig.suptitle() adds a super-title above all subplots',
            'g.axes.flat gives you an iterator over all Axes objects in the FacetGrid',
            'g.savefig("filename.png") saves the plot to a file'
          ],
          explanation: 'For FacetGrid objects: use g.fig.suptitle() for the overall title, g.axes.flat to iterate over each subplot for customization, and g.savefig() to save to disk.'
        }
      }
    ]
  }
  ]
};
