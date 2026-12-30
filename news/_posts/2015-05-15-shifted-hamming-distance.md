---
layout: post
title: "Shifted Hamming Distance"
---

[Shifted Hamming Distance (SHD)](https://doi.org/10.1093/bioinformatics/btu856) is out in *Bioinformatics*, led by Hongyi Xin. Read mappers spend much of their time carefully aligning sequences that never had a chance. SHD uses SIMD instructions to reject those pairs early, about 3 times faster than the best previous algorithm.

This is our first pre-alignment filter. Surely one will be enough.

In related mapping news, [Fast and accurate mapping of Complete Genomics reads](https://doi.org/10.1016/j.ymeth.2014.10.012) appeared in *Methods*.
