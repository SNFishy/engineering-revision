// Engineering Statistics trainers (OpenStax, Introductory Statistics 2e).
(function () {
  "use strict";
  const ER = window.ER, U = ER.U;
  const { ri, rf, pick, sig, fix } = U;
  const quiz = bank => () => { const r = pick(bank); return { q: r[0], choices: [r[1], r[2], r[3], r[4]].filter(Boolean), a: r[1], ex: r[5] || "" }; };
  const erf = x => { const t = 1 / (1 + 0.3275911 * Math.abs(x)), y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x); return x >= 0 ? y : -y; };
  const Phi = z => 0.5 * (1 + erf(z / Math.SQRT2));
  const C = (n, k) => { let r = 1; for (let i = 1; i <= k; i++) r = r * (n - k + i) / i; return r; };
  const data = n => Array.from({ length: n }, () => ri(1, 50));

  const QSAMP = [
    ["A statistic describes a…", "sample", "population", "parameter", "census", "A parameter describes the whole population."],
    ["A simple random sample gives every…", "group of n members an equal chance", "first n members", "volunteer a place", "member two chances", "Avoids selection bias."],
    ["Stratified sampling…", "samples from each subgroup", "takes every kth item", "uses whole clusters", "uses volunteers", "Systematic takes every kth item."],
    ["Quantitative continuous data example:", "a shaft diameter", "number of defects", "colour", "batch ID", "Counts are discrete."],
    ["Bias in sampling means…", "the method favours some outcomes", "random error", "large samples", "no error", "Bigger samples don't fix bias."],
  ];
  const QDESC = [
    ["The median is resistant to…", "outliers", "sample size", "units", "rounding", "The mean is pulled by extremes."],
    ["Standard deviation measures…", "spread about the mean", "the centre", "the most common value", "skewness only", "Same units as the data."],
    ["In a right-skewed distribution, usually…", "mean > median", "mean < median", "mean = median", "no median", "The tail pulls the mean."],
    ["The IQR is…", "Q3 − Q1", "max − min", "Q2 − Q1", "the mean of quartiles", "Middle 50% spread."],
    ["An outlier by the 1.5 × IQR rule lies…", "beyond Q1 − 1.5IQR or Q3 + 1.5IQR", "beyond 1 SD", "at the median", "inside the box", "Shown as points on a box plot."],
  ];
  const QPROB = [
    ["P(A or B) for mutually exclusive events is…", "P(A) + P(B)", "P(A)P(B)", "P(A) − P(B)", "1", "They can't happen together."],
    ["Independent events satisfy…", "P(A and B) = P(A)P(B)", "P(A and B) = 0", "P(A) = P(B)", "P(A|B) = 0", "Knowing one tells you nothing about the other."],
    ["A binomial experiment needs…", "fixed n, two outcomes, constant p, independent trials", "continuous data", "a normal curve", "no trials", "Count successes in n trials."],
    ["The Poisson distribution models…", "counts of events in a fixed interval", "heights", "proportions only", "continuous times", "Mean = variance = λ."],
    ["For a continuous variable, P(X = exact value) is…", "0", "1", "0.5", "the pdf value", "Probabilities are areas over intervals."],
    ["The exponential distribution is often used for…", "time between random failures", "counts", "test scores", "dice", "Memoryless."],
  ];
  const QINF = [
    ["The central limit theorem says sample means are approximately…", "normal for large n", "uniform", "exponential", "identical", "Whatever the population shape."],
    ["Standard error of the mean is…", "σ/√n", "σ√n", "σ/n", "σ²", "Bigger samples give tighter estimates."],
    ["A 95% confidence interval means…", "95% of such intervals would contain the true mean", "the mean is 95% likely to be here", "95% of data lie inside", "the test failed", "It's about the method."],
    ["Rejecting a true null hypothesis is a…", "Type I error", "Type II error", "correct decision", "p-value", "Its probability is α."],
    ["A p-value below α means…", "reject H₀", "accept H₀ as true", "the test is invalid", "the data are normal", "Evidence against the null."],
    ["Use a t-distribution instead of z when…", "σ is unknown and estimated from the sample", "n is huge", "data are categorical", "σ is known", "Degrees of freedom n − 1."],
    ["A chi-square goodness-of-fit test compares…", "observed and expected counts", "two means", "variances only", "correlations", "χ² = Σ(O − E)²/E."],
    ["ANOVA tests whether…", "several group means are equal", "two variances are equal", "data are normal", "a slope is zero", "Uses the F distribution."],
    ["The correlation coefficient r ranges from…", "−1 to 1", "0 to 1", "0 to 100", "−∞ to ∞", "r² is the fraction of variation explained."],
    ["Correlation does not imply…", "causation", "association", "linearity", "a relationship", "Watch for lurking variables."],
  ];

  ER.addTrainers("stats", [
    { id: "st-samp", name: "Sampling and data", desc: "Types of data and sampling.", gen: quiz(QSAMP) },
    { id: "st-desc", name: "Mean, median, SD", desc: "Describe a small data set.", gen() {
      const d = data(ri(5, 8)), k = pick(["mean", "med", "sd", "range"]), s = d.slice().sort((a, b) => a - b), n = d.length;
      const mean = d.reduce((a, b) => a + b, 0) / n, med = n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2, sd = Math.sqrt(d.reduce((a, b) => a + (b - mean) ** 2, 0) / (n - 1));
      const L = `Data: ${d.join(", ")}.`;
      if (k === "mean") return { q: `${L} Mean?`, a: mean, ex: `Σx/n = ${d.reduce((a, b) => a + b, 0)}/${n} = ${sig(mean)}` };
      if (k === "med") return { q: `${L} Median?`, a: med, ex: `Sorted: ${s.join(", ")} → median ${med}` };
      if (k === "range") return { q: `${L} Range?`, a: s[n - 1] - s[0], ex: `${s[n - 1]} − ${s[0]} = ${s[n - 1] - s[0]}` };
      return { q: `${L} Sample standard deviation?`, a: sd, ex: `s = √(Σ(x − x̄)²/(n − 1)) with x̄ = ${sig(mean)} → s = ${sig(sd)}` };
    } },
    { id: "st-descq", name: "Descriptive statistics ideas", desc: "Centre, spread, skew.", gen: quiz(QDESC) },
    { id: "st-prob", name: "Probability rules", desc: "And, or, complement, conditional.", gen() {
      const a = rf(0.1, 0.8, 2), b = rf(0.1, 0.8, 2), k = pick(["ind", "or", "comp", "cond"]);
      if (k === "ind") return { q: `Independent events: P(A) = ${a}, P(B) = ${b}. P(A and B)?`, a: a * b, tol: { abs: 0.002 }, ex: `${a} × ${b} = ${fix(a * b, 4)}` };
      if (k === "or") return { q: `Independent events: P(A) = ${a}, P(B) = ${b}. P(A or B)?`, a: a + b - a * b, tol: { abs: 0.002 }, ex: `P(A) + P(B) − P(A)P(B) = ${fix(a + b - a * b, 4)}` };
      if (k === "comp") { const n = ri(2, 10); return { q: `A component fails with probability ${fix(a / 4, 3)}. Chance that none of ${n} independent components fail?`, a: (1 - a / 4) ** n, tol: { abs: 0.002 }, ex: `(1 − ${fix(a / 4, 3)})^${n} = ${fix((1 - a / 4) ** n, 4)}` }; }
      const ab = +(Math.min(a, b) * rf(0.2, 0.9, 2)).toFixed(3); return { q: `P(A and B) = ${ab}, P(B) = ${b}. P(A | B)?`, a: ab / b, tol: { abs: 0.002 }, ex: `P(A|B) = P(A and B)/P(B) = ${fix(ab / b, 4)}` };
    } },
    { id: "st-binom", name: "Binomial and Poisson", desc: "Discrete distributions.", gen() {
      const k = pick(["b", "bm", "p"]);
      if (k === "b") { const n = ri(4, 12), p = rf(0.05, 0.5, 2), x = ri(0, Math.min(n, 4)); const P = C(n, x) * p ** x * (1 - p) ** (n - x); return { q: `n = ${n} trials, p = ${p}. P(X = ${x})?`, a: P, tol: { abs: 0.002 }, ex: `C(${n},${x}) p^${x}(1 − p)^${n - x} = ${fix(P, 4)}` }; }
      if (k === "bm") { const n = ri(10, 500), p = rf(0.01, 0.5, 2); return { q: `Binomial n = ${n}, p = ${p}. Mean and SD: give the SD.`, a: Math.sqrt(n * p * (1 - p)), ex: `μ = np = ${sig(n * p)}; σ = √(np(1 − p)) = ${sig(Math.sqrt(n * p * (1 - p)))}` }; }
      const l = rf(0.5, 6, 1), x = ri(0, 5); let f = 1; for (let i = 2; i <= x; i++) f *= i; const P = Math.exp(-l) * l ** x / f;
      return { q: `Defects occur at an average of ${l} per batch (Poisson). P(exactly ${x})?`, a: P, tol: { abs: 0.002 }, ex: `e^(−λ)λ^x/x! = ${fix(P, 4)}` };
    } },
    { id: "st-probq", name: "Probability ideas", desc: "Rules and distributions.", gen: quiz(QPROB) },
    { id: "st-normal", name: "Normal distribution", desc: "z-scores and probabilities.", gen() {
      const mu = ri(20, 200), sd = ri(2, 20), x = mu + rf(-2.5, 2.5, 1) * sd, k = pick(["z", "below", "between"]), z = (x - mu) / sd;
      if (k === "z") return { q: `μ = ${mu}, σ = ${sd}. z-score of x = ${fix(x, 1)}?`, a: z, tol: { abs: 0.01 }, ex: `z = (x − μ)/σ = ${fix(z, 3)}` };
      if (k === "below") return { q: `Shaft diameters ~ N(${mu}, ${sd}²). P(X < ${fix(x, 1)})?`, a: Phi(z), tol: { abs: 0.003 }, ex: `z = ${fix(z, 2)} → Φ(z) = ${fix(Phi(z), 4)}` };
      const a = mu - sd * rf(0.5, 2, 1), b = mu + sd * rf(0.5, 2, 1); return { q: `X ~ N(${mu}, ${sd}²). P(${fix(a, 1)} < X < ${fix(b, 1)})?`, a: Phi((b - mu) / sd) - Phi((a - mu) / sd), tol: { abs: 0.003 }, ex: `Φ(${fix((b - mu) / sd, 2)}) − Φ(${fix((a - mu) / sd, 2)}) = ${fix(Phi((b - mu) / sd) - Phi((a - mu) / sd), 4)}` };
    } },
    { id: "st-ci", name: "Confidence intervals", desc: "Margin of error and n.", gen() {
      const sd = ri(2, 30), n = ri(16, 400), xb = ri(50, 500), z = pick([[90, 1.645], [95, 1.96], [99, 2.576]]), k = pick(["moe", "lo", "n"]);
      const E = z[1] * sd / Math.sqrt(n);
      if (k === "moe") return { q: `σ = ${sd}, n = ${n}. Margin of error for a ${z[0]}% interval?`, a: E, ex: `E = z σ/√n = ${z[1]} × ${sd}/√${n} = ${sig(E)}` };
      if (k === "lo") return { q: `x̄ = ${xb}, σ = ${sd}, n = ${n}. Lower limit of the ${z[0]}% CI?`, a: xb - E, ex: `x̄ − zσ/√n = ${xb} − ${sig(E)} = ${sig(xb - E)}` };
      const Et = rf(0.5, 5, 1); return { q: `σ = ${sd}. Sample size for a ${z[0]}% margin of error of ${Et}?`, a: Math.ceil((z[1] * sd / Et) ** 2), tol: { abs: 1.1 }, ex: `n = (zσ/E)² = ${sig((z[1] * sd / Et) ** 2)} → round up to ${Math.ceil((z[1] * sd / Et) ** 2)}` };
    } },
    { id: "st-test", name: "Hypothesis tests", desc: "Test statistics.", gen() {
      const mu0 = ri(50, 200), sd = ri(3, 25), n = ri(10, 100), xb = mu0 + rf(-3, 3, 1) * sd / Math.sqrt(n), z = (xb - mu0) / (sd / Math.sqrt(n));
      return { q: `H₀: μ = ${mu0}. Sample: n = ${n}, x̄ = ${fix(xb, 2)}, σ = ${sd}. Test statistic z?`, a: z, tol: { abs: 0.02 }, ex: `z = (x̄ − μ₀)/(σ/√n) = ${fix(z, 3)}. At α = 0.05 (two-tailed) ${Math.abs(z) > 1.96 ? "reject" : "do not reject"} H₀.` };
    } },
    { id: "st-reg", name: "Regression", desc: "Least-squares line.", gen() {
      const n = ri(4, 6), m = rf(-3, 3, 1), c = ri(-10, 20), xs = Array.from({ length: n }, (_, i) => i + 1), ys = xs.map(x => Math.round(m * x + c + rf(-2, 2, 0)));
      const mx = xs.reduce((a, b) => a + b, 0) / n, my = ys.reduce((a, b) => a + b, 0) / n;
      const b = xs.reduce((s, x, i) => s + (x - mx) * (ys[i] - my), 0) / xs.reduce((s, x) => s + (x - mx) ** 2, 0), k = pick(["b", "a"]);
      if (k === "b") return { q: `x: ${xs.join(", ")}; y: ${ys.join(", ")}. Least-squares slope?`, a: b, tol: { abs: 0.01 }, ex: `b = Σ(x − x̄)(y − ȳ)/Σ(x − x̄)² = ${fix(b, 3)}` };
      return { q: `x: ${xs.join(", ")}; y: ${ys.join(", ")}. Intercept of the least-squares line?`, a: my - b * mx, tol: { abs: 0.02 }, ex: `a = ȳ − b x̄ = ${fix(my, 3)} − ${fix(b, 3)} × ${fix(mx, 2)} = ${fix(my - b * mx, 3)}` };
    } },
    { id: "st-chi", name: "Chi-square", desc: "Goodness of fit statistic.", gen() {
      const k = ri(3, 5), E = ri(20, 60), O = Array.from({ length: k }, () => E + ri(-12, 12)), chi = O.reduce((s, o) => s + (o - E) ** 2 / E, 0);
      return { q: `Observed counts ${O.join(", ")}; each expected ${E}. χ² statistic?`, a: chi, tol: { abs: 0.02 }, ex: `Σ(O − E)²/E = ${fix(chi, 3)} with ${k - 1} degrees of freedom` };
    } },
    { id: "st-infq", name: "Inference ideas", desc: "CLT, CIs, tests, regression.", gen: quiz(QINF) },
  ]);
})();
