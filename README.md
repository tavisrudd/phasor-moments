# Fast Exact Moments and Gradients for Random Phasors

[![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.25156719-blue.svg)](https://doi.org/10.5281/zenodo.25156719) · Originally published 2026-12-13 ([10.5281/zenodo.25156720](https://doi.org/10.5281/zenodo.25156720))

Tavis Rudd · December 2026

[Manuscript (PDF)](https://tavisrudd.github.io/phasor-moments/main.pdf) · [Visual guide (PDF)](https://tavisrudd.github.io/phasor-moments/visual_proof/agreement.pdf) · [TeX source](main.tex) · [Build](#building-the-paper)

Let $n$ independent planar vectors have uniform directions and lengths
$b_i/B$, where the $b_i$ are positive integers of sum $B$. We prove
that the first $M$ moments of the squared length of their sum can be
computed exactly in $\widetilde{O}((n+M)M\log(2B))$ bit operations.
The moment of order $j$ is the probability that two independent
batches of $j$ independent draws with probabilities $b_i/B$ agree
in every category count. The same bound includes all $n$ conditional
mean counts given agreement at size $M$.
More generally, we compute the gradient of one rational linear
combination of the moments. A formal logarithm separates the lengths
from the order and reduces differentiation to one convolution and
a multipoint evaluation at the squared lengths.
Conversely, the first $n$ moments and $B$ determine the monic
polynomial with roots $b_i^2$. Our recovery algorithm works even
when the prime used for series arithmetic divides a logarithmic multiplier.

## Visual companion

Two batches can choose the same collections in different orders. Which pairs survive a phase average, and how often does each collection appear when the batches agree?

This [six-plate guide](https://tavisrudd.github.io/phasor-moments/visual_proof/agreement.pdf) to *Fast Exact Moments and Gradients for Random Phasors* follows two slots and three collections from a grid of word pairs to one polynomial for all the expected counts. The last two plates show where a modulus loses information and how to recover every length, including repeats. The paper gives the bit bounds and the proof of the lifting precision.

[![Cover. Six crosses mark agreement on counts despite reversing the order of the two draws.](visual_proof/pages/page-1.png)](https://tavisrudd.github.io/phasor-moments/visual_proof/agreement.pdf)

<p>
<a id="proof-thumbnails" name="proof-thumbnails"></a><a name="user-content-proof-thumbnails"></a>
<a href="https://tavisrudd.github.io/phasor-moments/visual_proof/agreement.pdf#page=2"><img src="visual_proof/pages/page-2.png" width="128" alt="Go to proof plate 1"></a>
<a href="https://tavisrudd.github.io/phasor-moments/visual_proof/agreement.pdf#page=3"><img src="visual_proof/pages/page-3.png" width="128" alt="Go to proof plate 2"></a>
<a href="https://tavisrudd.github.io/phasor-moments/visual_proof/agreement.pdf#page=4"><img src="visual_proof/pages/page-4.png" width="128" alt="Go to proof plate 3"></a>
<a href="https://tavisrudd.github.io/phasor-moments/visual_proof/agreement.pdf#page=5"><img src="visual_proof/pages/page-5.png" width="128" alt="Go to proof plate 4"></a>
<a href="https://tavisrudd.github.io/phasor-moments/visual_proof/agreement.pdf#page=6"><img src="visual_proof/pages/page-6.png" width="128" alt="Go to proof plate 5"></a>
<a href="https://tavisrudd.github.io/phasor-moments/visual_proof/agreement.pdf#page=7"><img src="visual_proof/pages/page-7.png" width="128" alt="Go to proof plate 6"></a>
</p>

<details>
<summary><strong>Show or hide all 6 plates</strong></summary>

<a id="proof-plate-1" name="proof-plate-1"></a><a name="user-content-proof-plate-1"></a>[↑ Thumbnails](#user-content-proof-thumbnails)

[![Plate 1. Independent uniform phases erase all but 15 of the 81 ordered pairs.](visual_proof/pages/page-2.png)](https://tavisrudd.github.io/phasor-moments/visual_proof/agreement.pdf#page=2)

<a id="proof-plate-2" name="proof-plate-2"></a><a name="user-content-proof-plate-2"></a>[↑ Thumbnails](#user-content-proof-thumbnails)

[![Plate 2. Squaring the six class masses gives total weight 294. Marking C twice on CC gives weight 342 for C.](visual_proof/pages/page-3.png)](https://tavisrudd.github.io/phasor-moments/visual_proof/agreement.pdf#page=3)

<a id="proof-plate-3" name="proof-plate-3"></a><a name="user-content-proof-plate-3"></a>[↑ Thumbnails](#user-content-proof-thumbnails)

[![Plate 3. The logarithm adds columns with power sums 14 and 98. Exponentiation recovers the weight 294.](visual_proof/pages/page-4.png)](https://tavisrudd.github.io/phasor-moments/visual_proof/agreement.pdf#page=4)

<a id="proof-plate-4" name="proof-plate-4"></a><a name="user-content-proof-plate-4"></a>[↑ Thumbnails](#user-content-proof-thumbnails)

[![Plate 4. Shifting one row of series coefficients gives the derivative at each degree. A single line gives three count means after scaling.](visual_proof/pages/page-5.png)](https://tavisrudd.github.io/phasor-moments/visual_proof/agreement.pdf#page=5)

<a id="proof-plate-5" name="proof-plate-5"></a><a name="user-content-proof-plate-5"></a>[↑ Thumbnails](#user-content-proof-thumbnails)

[![Plate 5. Modulo 27 the derivative 32 wraps to 5. A staircase counts the bits in separately written reduced denominators.](visual_proof/pages/page-6.png)](https://tavisrudd.github.io/phasor-moments/visual_proof/agreement.pdf#page=6)

<a id="proof-plate-6" name="proof-plate-6"></a><a name="user-content-proof-plate-6"></a>[↑ Thumbnails](#user-content-proof-thumbnails)

[![Plate 6. Equal signs in the quadratic recurrence prevent cancellation. Reversing the recovered polynomial keeps the triple unit root.](visual_proof/pages/page-7.png)](https://tavisrudd.github.io/phasor-moments/visual_proof/agreement.pdf#page=7)

</details>

## Building the paper

With Nix flakes enabled, run `make check` in this directory to rebuild
in a temporary directory and compare the PDF byte for byte. Run
`make update` to regenerate the tracked PDF.

Run `make -C visual_proof check` to rebuild the visual guide and compare
its PDF and all page images byte for byte. Run
`make -C visual_proof update` to regenerate them.

## AI assistance

This project was developed with extensive assistance from OpenAI Codex and
Anthropic Claude. Under the author's direction, the systems assisted with
proof exploration, literature research, exact computation, verification,
and manuscript drafting and revision. The author checked the resulting
arguments, computations, code, and cited sources, reviewed and edited all
AI-assisted material, and assumes responsibility for all content.

## Citation

Tavis Rudd, *Fast Exact Moments and Gradients for Random Phasors*, December 2026.

## License

Creative Commons Attribution 4.0 International. [License text](LICENSE)
