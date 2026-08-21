import { useMemo, useState } from 'react'
import { Frac, Sup, Sqrt } from '../components/MathNotation'

interface Formula {
  id: string
  category: 'Geometry & Trig' | 'Algebra' | 'Advanced Math' | 'Data Analysis'
  name: string
  node: React.ReactNode
  note?: string
  keywords: string
}

const formulas: Formula[] = [
  // Geometry & Trig
  {
    id: 'circle-area',
    category: 'Geometry & Trig',
    name: 'Area of a circle',
    node: <>A = πr<Sup>2</Sup></>,
    note: 'r = radius',
    keywords: 'circle area radius pi',
  },
  {
    id: 'circle-circ',
    category: 'Geometry & Trig',
    name: 'Circumference of a circle',
    node: <>C = 2πr</>,
    note: 'r = radius',
    keywords: 'circle circumference perimeter',
  },
  {
    id: 'rect-area',
    category: 'Geometry & Trig',
    name: 'Area of a rectangle',
    node: <>A = lw</>,
    note: 'l = length, w = width',
    keywords: 'rectangle area',
  },
  {
    id: 'tri-area',
    category: 'Geometry & Trig',
    name: 'Area of a triangle',
    node: <>A = <Frac n="1" d="2" />bh</>,
    note: 'b = base, h = height',
    keywords: 'triangle area base height',
  },
  {
    id: 'pythag',
    category: 'Geometry & Trig',
    name: 'Pythagorean theorem',
    node: <>a<Sup>2</Sup> + b<Sup>2</Sup> = c<Sup>2</Sup></>,
    note: 'right triangles; c = hypotenuse',
    keywords: 'pythagorean theorem right triangle hypotenuse legs',
  },
  {
    id: 'special-30-60-90',
    category: 'Geometry & Trig',
    name: '30-60-90 triangle sides',
    node: <>x : x√3 : 2x</>,
    note: 'opposite the 30°, 60°, and 90° angles, respectively',
    keywords: 'special right triangle 30 60 90',
  },
  {
    id: 'special-45-45-90',
    category: 'Geometry & Trig',
    name: '45-45-90 triangle sides',
    node: <>x : x : x√2</>,
    note: 'opposite the 45°, 45°, and 90° angles, respectively',
    keywords: 'special right triangle 45 45 90 isosceles',
  },
  {
    id: 'box-vol',
    category: 'Geometry & Trig',
    name: 'Volume of a rectangular solid',
    node: <>V = lwh</>,
    keywords: 'volume box rectangular solid prism',
  },
  {
    id: 'cyl-vol',
    category: 'Geometry & Trig',
    name: 'Volume of a cylinder',
    node: <>V = πr<Sup>2</Sup>h</>,
    keywords: 'volume cylinder',
  },
  {
    id: 'cone-vol',
    category: 'Geometry & Trig',
    name: 'Volume of a cone',
    node: <>V = <Frac n="1" d="3" />πr<Sup>2</Sup>h</>,
    keywords: 'volume cone pyramid',
  },
  {
    id: 'sphere-vol',
    category: 'Geometry & Trig',
    name: 'Volume of a sphere',
    node: <>V = <Frac n="4" d="3" />πr<Sup>3</Sup></>,
    keywords: 'volume sphere ball',
  },
  {
    id: 'tri-angles',
    category: 'Geometry & Trig',
    name: 'Angles in a triangle',
    node: <>a + b + c = 180°</>,
    keywords: 'triangle angle sum interior angles',
  },
  {
    id: 'circle-degrees',
    category: 'Geometry & Trig',
    name: 'Degrees ↔ radians',
    node: <>360° = 2π radians</>,
    keywords: 'circle degrees radians full turn',
  },
  {
    id: 'soh-cah-toa',
    category: 'Geometry & Trig',
    name: 'Right-triangle trig ratios',
    node: (
      <>
        sin θ = <Frac n="opp" d="hyp" />, cos θ = <Frac n="adj" d="hyp" />, tan θ = <Frac n="opp" d="adj" />
      </>
    ),
    note: 'SOH-CAH-TOA',
    keywords: 'sine cosine tangent trig soh cah toa right triangle',
  },
  {
    id: 'arc-length',
    category: 'Geometry & Trig',
    name: 'Arc length',
    node: <>s = r θ</>,
    note: 'θ in radians',
    keywords: 'arc length radians circle sector',
  },
  // Algebra
  {
    id: 'slope',
    category: 'Algebra',
    name: 'Slope of a line',
    node: (
      <>
        m = <Frac n={<>y<Sup>2</Sup> − y<Sup>1</Sup></>} d={<>x<Sup>2</Sup> − x<Sup>1</Sup></>} />
      </>
    ),
    keywords: 'slope line rise run gradient',
  },
  {
    id: 'slope-intercept',
    category: 'Algebra',
    name: 'Slope-intercept form',
    node: <>y = mx + b</>,
    note: 'm = slope, b = y-intercept',
    keywords: 'slope intercept form line equation',
  },
  {
    id: 'point-slope',
    category: 'Algebra',
    name: 'Point-slope form',
    node: <>y − y<Sup>1</Sup> = m(x − x<Sup>1</Sup>)</>,
    keywords: 'point slope form line equation',
  },
  {
    id: 'quadratic-formula',
    category: 'Algebra',
    name: 'Quadratic formula',
    node: (
      <>
        x = <Frac n={<>−b ± <Sqrt>b<Sup>2</Sup> − 4ac</Sqrt></>} d="2a" />
      </>
    ),
    note: 'solves ax² + bx + c = 0',
    keywords: 'quadratic formula roots solve equation',
  },
  {
    id: 'diff-squares',
    category: 'Algebra',
    name: 'Difference of squares',
    node: <>a<Sup>2</Sup> − b<Sup>2</Sup> = (a − b)(a + b)</>,
    keywords: 'difference of squares factoring',
  },
  {
    id: 'perfect-square',
    category: 'Algebra',
    name: 'Perfect square trinomials',
    node: (
      <>
        (a + b)<Sup>2</Sup> = a<Sup>2</Sup> + 2ab + b<Sup>2</Sup>
      </>
    ),
    note: '(a − b)² = a² − 2ab + b²',
    keywords: 'perfect square trinomial factoring binomial',
  },
  {
    id: 'exp-rules',
    category: 'Algebra',
    name: 'Exponent rules',
    node: (
      <>
        x<Sup>a</Sup> · x<Sup>b</Sup> = x<Sup>a+b</Sup> &nbsp;·&nbsp; <Frac n={<>x<Sup>a</Sup></>} d={<>x<Sup>b</Sup></>} /> = x<Sup>a−b</Sup> &nbsp;·&nbsp; (x<Sup>a</Sup>)<Sup>b</Sup> = x<Sup>ab</Sup>
      </>
    ),
    note: 'x⁰ = 1 (x ≠ 0); x⁻ᵃ = 1/xᵃ',
    keywords: 'exponent rules powers laws of exponents',
  },
  {
    id: 'system-elim',
    category: 'Algebra',
    name: 'Solving systems (elimination)',
    node: <>Add or subtract equations to cancel a variable, then solve.</>,
    note: 'No solution ⇔ same slope, different intercept. Infinite solutions ⇔ identical lines.',
    keywords: 'system of equations elimination substitution linear',
  },
  // Advanced Math
  {
    id: 'vertex-form',
    category: 'Advanced Math',
    name: 'Vertex form of a parabola',
    node: <>y = a(x − h)<Sup>2</Sup> + k</>,
    note: 'vertex at (h, k); min if a &gt; 0, max if a &lt; 0',
    keywords: 'vertex form parabola quadratic minimum maximum',
  },
  {
    id: 'discriminant',
    category: 'Advanced Math',
    name: 'Discriminant',
    node: <>Δ = b<Sup>2</Sup> − 4ac</>,
    note: 'Δ &gt; 0: two real roots · Δ = 0: one real root · Δ &lt; 0: no real roots',
    keywords: 'discriminant number of solutions roots quadratic',
  },
  {
    id: 'exp-growth',
    category: 'Advanced Math',
    name: 'Exponential growth / decay',
    node: <>y = a(1 ± r)<Sup>t</Sup></>,
    note: '+r growth, −r decay; a = initial amount',
    keywords: 'exponential growth decay percent rate compound',
  },
  {
    id: 'function-shift',
    category: 'Advanced Math',
    name: 'Function transformations',
    node: <>f(x − h) + k</>,
    note: 'shifts right h, up k · f(x) + k shifts up · −f(x) reflects over x-axis',
    keywords: 'function transformation shift reflect stretch translate',
  },
  {
    id: 'avg-rate-change',
    category: 'Advanced Math',
    name: 'Average rate of change',
    node: (
      <>
        <Frac n={<>f(b) − f(a)</>} d={<>b − a</>} />
      </>
    ),
    keywords: 'average rate of change function interval',
  },
  // Data Analysis
  {
    id: 'percent-change',
    category: 'Data Analysis',
    name: 'Percent change',
    node: (
      <>
        <Frac n="new − old" d="old" /> × 100%
      </>
    ),
    keywords: 'percent change increase decrease',
  },
  {
    id: 'mean',
    category: 'Data Analysis',
    name: 'Mean',
    node: (
      <>
        mean = <Frac n="sum of values" d="number of values" />
      </>
    ),
    keywords: 'mean average',
  },
  {
    id: 'probability',
    category: 'Data Analysis',
    name: 'Probability',
    node: (
      <>
        P(event) = <Frac n="favorable outcomes" d="total outcomes" />
      </>
    ),
    keywords: 'probability chance likelihood',
  },
  {
    id: 'margin-of-error',
    category: 'Data Analysis',
    name: 'Margin of error (interpretation)',
    node: <>estimate ± margin of error</>,
    note: 'defines a plausible range for the true population value',
    keywords: 'margin of error confidence interval sample statistics population',
  },
  {
    id: 'linear-model',
    category: 'Data Analysis',
    name: 'Line of best fit',
    node: <>y = mx + b</>,
    note: 'm = predicted rate of change, b = predicted value when x = 0',
    keywords: 'line of best fit scatterplot regression trend',
  },
]

const categories = ['All', 'Algebra', 'Advanced Math', 'Data Analysis', 'Geometry & Trig'] as const

export default function FormulaSheet() {
  const [query, setQuery] = useState('')
  const [cat, setCat] = useState<(typeof categories)[number]>('All')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return formulas.filter((f) => {
      const matchesCat = cat === 'All' || f.category === cat
      const matchesQuery = !q || f.name.toLowerCase().includes(q) || f.keywords.includes(q)
      return matchesCat && matchesQuery
    })
  }, [query, cat])

  return (
    <div className="mx-auto max-w-5xl animate-fade-in px-4 py-8">
      <h1 className="text-2xl font-bold" style={{ color: 'var(--text)' }}>
        Formula Sheet
      </h1>
      <p className="mt-1 text-sm" style={{ color: 'var(--text-muted)' }}>
        Every formula worth memorizing for the SAT Math section, organized by domain. Search or filter to find what you need.
      </p>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search formulas (e.g. “slope”, “volume”, “probability”)"
          className="w-full rounded-lg border px-3 py-2 text-sm outline-none focus:ring-2"
          style={{
            background: 'var(--surface)',
            borderColor: 'var(--border)',
            color: 'var(--text)',
          }}
        />
        <div className="flex flex-wrap gap-1.5">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className="whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-medium transition"
              style={{
                background: cat === c ? 'var(--brand)' : 'var(--surface-2)',
                color: cat === c ? 'white' : 'var(--text)',
              }}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((f) => (
          <div
            key={f.id}
            className="rounded-xl border p-4 transition hover:-translate-y-0.5 hover:shadow-md"
            style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}
          >
            <div className="text-xs font-medium uppercase tracking-wide" style={{ color: 'var(--brand)' }}>
              {f.category}
            </div>
            <div className="mt-1 text-sm font-semibold" style={{ color: 'var(--text)' }}>
              {f.name}
            </div>
            <div className="mt-3 flex min-h-[2rem] items-center text-lg" style={{ color: 'var(--text)' }}>
              {f.node}
            </div>
            {f.note && (
              <div className="mt-2 text-xs" style={{ color: 'var(--text-muted)' }}>
                {f.note}
              </div>
            )}
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="col-span-full py-12 text-center text-sm" style={{ color: 'var(--text-muted)' }}>
            No formulas match “{query}”.
          </div>
        )}
      </div>
    </div>
  )
}
