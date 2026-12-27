# Representing and Measuring Networks: Graphs, Paths, and Centrality

**Book:** `social-economic-networks`  
**Lecture:** `measuring-networks`  
**Chapter:** `measuring-networks`  
**Voice:** `en_US-ryan-medium`  
**Segments:** 14 · **Words:** 2445 · **Estimated narration time:** 16 min at 150 wpm

> A lecture on Chapter 2 of Jackson's Social and Economic Networks: graph and matrix representations, degree and density, shortest paths and connectivity, degree, closeness, betweenness, and eigenvector centrality, and the sampling biases that affect measured networks.

This is the dedicated listening script — written for the ear, not copied from the textbook. Spoken equations are in words; synchronized visual equations and widget names are listed for the player.

---

## [00:00] From relationships to measurable structure  
`opening` · 127 words · est. 51 s
*Concepts:* graph-representation, degree-density
*Interactive visual:* `InteractiveEquation`

A network is a map of who is connected to whom. The same people can look like a tight community, a chain of brokers, or a set of isolated clusters depending on which relationships are drawn as links and how the map is measured. In this lecture we follow Chapter 2 of Matthew Jackson's Social and Economic Networks. We will see how to represent a network as a graph and an adjacency matrix, how to measure its basic properties with degree and density, how to find shortest paths and connected components, and how to rank nodes with degree, closeness, betweenness, and eigenvector centrality. We will also see that these rankings can disagree, and that sampling and measurement error can distort the network before any statistic is computed.

## [00:50] Graphs, matrices, and walks  
`intuition` · 189 words · est. 76 s
*Concepts:* graph-representation
*Visual equation:* `d_i = \sum_j a_{ij}, \qquad (A^2)_{ij} = \sum_k a_{ik}a_{kj}`

Start with representation. A graph has a set of nodes and a set of edges. Nodes can be people, firms, countries, or computers. Edges can represent friendship, trade, advice, or physical contact, and that choice is a modelling decision. In an undirected graph an edge is an unordered pair, while in a directed graph an arc has a direction. The adjacency matrix puts the whole network into a table: entry a i j is one if i links to j and zero otherwise, or a weight in a weighted network. For an undirected simple graph the matrix is symmetric, its diagonal is zero, and the row sum gives the degree of a node. Matrix powers count walks. The entry of A squared at row i and column j counts two-step walks from i to j. In particular the diagonal entry of A squared is the degree of node i, because it counts ways to leave i and return in two steps. The trace of A cubed counts closed three-step walks, so in a simple undirected graph the number of triangles is the trace of A cubed divided by six.

- **Notation:** The adjacency matrix has one row and one column per node. Entry a i j equals one when there is a link from i to j, or the link weight in a weighted network. Undirected graphs have symmetric adjacency matrices with zero diagonal.

## [02:06] Degree, density, and the handshake lemma  
`rigor` · 215 words · est. 86 s
*Concepts:* degree-density
*Visual equation:* `\rho = \frac{2m}{n(n-1)} = \frac{\bar{d}}{n-1}`
*Interactive visual:* `InteractiveEquation`

The degree of a node is its number of neighbours. The mean degree is the average over nodes. Density is the share of possible edges that are actually present. Two simple derivations connect them. First, count the endpoints of every edge. Each undirected edge contributes one to the degree of each endpoint, so summing all degrees counts every edge twice. That is the handshake lemma: the sum of degrees equals two m. Second, count the maximum possible edges. A simple undirected graph has no loops and at most one edge per pair, so choosing two nodes from n gives n times n minus one divided by two possible edges. Density is actual edges divided by possible edges, which equals two m divided by n times n minus one. The mean degree is two m divided by n, so substituting gives density equals mean degree divided by n minus one. For example, ten nodes with fifteen edges have forty-five possible edges, density thirty over ninety, about zero point three three three, and mean degree three. Remember that degree and density do not determine the network. A six-node cycle and two disjoint triangles both have six nodes, six edges, and every node of degree two, yet one is connected with diameter three and the other is disconnected.

- **Proof:** Each undirected edge adds one to the degree of each of its two endpoints, so summing all degrees counts every edge twice. The maximum number of edges is the number of unordered pairs of nodes, n times n minus one divided by two. Dividing actual edges by possible edges gives density, and dividing the degree sum by n gives mean degree.
- **Notation:** Here n is the number of nodes, m is the number of edges, rho is density, d-bar is mean degree, and binom of n and two is the number of unordered pairs.

## [03:32] Paths, geodesics, and connectivity  
`intuition` · 171 words · est. 68 s
*Concepts:* paths-geodesics
*Visual equation:* `\ell(i,j) = \text{length of a shortest path from } i \text{ to } j`

Direct links are only part of the story. A walk moves along edges one at a time, a path is a walk with no repeated nodes, and a geodesic is a shortest path between two nodes. The distance between two nodes is the number of edges on a geodesic. In an undirected graph distance is symmetric and satisfies the triangle inequality. A graph is connected if every pair is joined by a path; otherwise it splits into connected components, and distances between components are infinite. The diameter is the largest distance between any two nodes in a component, and the average path length averages distances over pairs. For directed graphs, distance follows the arrows, and a graph may be strongly connected or only weakly connected when directions are ignored. For weighted graphs, shortest paths minimise the sum of weights. Breadth-first search finds distances from one node layer by layer, and running it from every node computes all-pairs distances on an unweighted graph in time proportional to n times n plus m.

- **Example:** A six-node cycle has diameter three and average pairwise distance one point eight. Two disjoint triangles have no path at all between the two components, so distances across components are infinite.

## [04:40] Four centrality definitions  
`rigor` · 212 words · est. 85 s
*Concepts:* closeness-betweenness, eigenvector-centrality
*Visual equation:* `C_C(i) = \frac{n-1}{\sum_{j \neq i}\ell(i,j)}, \qquad C_B(i) = \frac{2}{(n-1)(n-2)}\sum_{\{j,k\}}\frac{\sigma_{jk}(i)}{\sigma_{jk}}`

Centrality measures try to say which nodes matter, and they formalise importance in different ways. Degree centrality counts direct neighbours, normalised by n minus one, so it lies between zero and one and reads only one row of the adjacency matrix. Closeness centrality is the reciprocal of average distance: n minus one divided by the sum of distances from the node to all others. It measures how quickly a node can reach everyone, and in disconnected graphs it needs an explicit convention because distances to other components are infinite. Betweenness centrality counts how often a node lies on shortest paths between other nodes. For each unordered pair of other nodes, take the number of geodesics through the node divided by the total number of geodesics between that pair, sum over pairs, and normalise by the number of pairs, which is n minus one times n minus two divided by two. Splitting ties fractionally is essential when several shortest paths exist. Eigenvector centrality is recursive: a node is central in proportion to the sum of its neighbours' centralities. That is the eigenvalue equation A x equals lambda x. For a connected undirected graph with nonnegative adjacency matrix, the Perron-Frobenius theorem guarantees a positive eigenvector for the largest eigenvalue, giving a unique normalised score.

- **Notation:** Closeness divides n minus one by the sum of distances from node i to all other nodes, so it is the inverse average distance. Betweenness sums over unordered pairs of other nodes the fraction of shortest paths passing through i, then normalises by the number of such pairs. Eigenvector centrality solves the eigenvalue equation A x equals lambda x.

## [06:05] A path graph from end to middle  
`example` · 221 words · est. 88 s
*Concepts:* closeness-betweenness, degree-density
*Visual equation:* `C_C(k) = \frac{n-1}{\sum_i |k-i|}, \qquad C_B(k) = \frac{2(k-1)(n-k)}{(n-1)(n-2)}`
*Interactive visual:* `InteractiveEquation`

Let us compute centralities on a path graph, where nodes are arranged in a line from one to n. Distance between two nodes is just the difference in their labels. The sum of distances from node k is the sum of one through k minus one, plus the sum of one through n minus k. Closeness is n minus one divided by that sum. For betweenness, every pair has a unique shortest path, and a path between nodes left of k and right of k passes through k exactly when one endpoint is on each side. There are k minus one nodes on the left and n minus k on the right, so node k lies on that product number of shortest paths. Dividing by the number of unordered pairs among the other n minus one nodes gives normalised betweenness. On a seven-node path, the middle node has distance sum twelve, closeness six over twelve, zero point five, and betweenness nine over fifteen, zero point six. Move k to an endpoint: betweenness becomes zero because no shortest path between other nodes passes through the end, while closeness falls because the endpoint is far from everyone. Notice that the endpoint has degree one and the interior node has degree two, a tiny difference in degree that hides a large difference in betweenness.

- **Example:** On a seven-node path the middle node, k equals four, is three steps from each end. Its distance sum is six on the left plus six on the right, twelve in total, so closeness is six divided by twelve, zero point five. It lies on three times three, nine, of the fifteen shortest paths among pairs not involving it, so normalised betweenness is nine over fifteen, zero point six.

## [07:34] One small network, several rankings  
`example` · 318 words · est. 127 s
*Concepts:* closeness-betweenness, graph-representation
*Visual equation:* `\rho = \frac{2m}{n(n-1)}, \qquad C_B(i) = \frac{1}{\binom{n-1}{2}}\sum_{\{j,k\}}\frac{\sigma_{jk}(i)}{\sigma_{jk}}`

Let us work a five-node network by hand. The edges are one-two, one-three, two-three, three-four, and four-five. So nodes one, two, and three form a triangle, node three connects to node four, and node four connects to leaf five. There are five nodes and five edges, so density is ten over twenty, zero point five, and mean degree is two. Degrees are two, two, three, two, and one. Now distances. From node one, distances to nodes two, three, four, and five are one, one, two, and three, summing to seven, so closeness is four sevenths, about zero point five seven one. Node two is symmetric. Node three reaches nodes one, two, and four in one step and node five in two, sum five, closeness four fifths, zero point eight. Node four has distances two, two, one, one, sum six, closeness four sixths, about zero point six six seven. Node five has distances three, three, two, one, sum nine, closeness four ninths, about zero point four four four. The diameter is three, and the average distance over ten pairs is seventeen tenths, one point seven. For betweenness, every pair has a unique shortest path. The paths through another node are: pair one-four through three; pair one-five through three and four; pair two-four through three; pair two-five through three and four; and pair three-five through four. So node three lies on four geodesics, node four on three, and the others on none. Each node has six unordered pairs among the other four nodes, so normalised betweenness is four sixths for node three, about zero point six six seven; three sixths, zero point five, for node four; and zero for nodes one, two, and five. Compare node four with nodes one and two: all three have degree two, yet node four has higher closeness and much higher betweenness because it guards the only route to node five. Degree alone misses position.

- **Example:** Take five nodes with edges one-two, one-three, two-three, three-four, and four-five. Nodes one, two, and three form a triangle, node three connects to four, and four connects to five. Degrees are two, two, three, two, and one. Density is ten over twenty, zero point five.

## [09:41] Sampling bias and the friendship paradox  
`misconception` · 239 words · est. 96 s
*Concepts:* network-measurement, degree-density
*Visual equation:* `\frac{\mathbb{E}[d^{2}]}{\mathbb{E}[d]} = \bar{d} + \frac{\mathrm{Var}(d)}{\bar{d}} \ge \bar{d}`

Here is a misconception that affects how network statistics are read. People assume the average number of friends of your friends equals the average number of friends in the population, and that a survey of contacts gives an unbiased picture of degrees. In fact, your friends are on average more popular than you. A node with degree d is encountered as a neighbour of d different edge endpoints, so sampling a random neighbour sees degree d with probability proportional to d times its population probability. The expected degree of that neighbour is the expectation of d squared divided by the expectation of d. This equals the mean degree plus the variance divided by the mean, so it is at least the mean, with strict inequality whenever degrees vary. Suppose forty percent of nodes have degree one and sixty percent have degree four. The mean is two point eight, the second moment is ten, and a random neighbour has mean degree ten divided by two point eight, about three point five seven. The gap is the variance, two point one six, divided by the mean. Beyond this paradox, real network data depend on the boundary of the population, the question used to elicit contacts, recall error, and sampling schemes such as snowball sampling or respondent-driven sampling. Missing nodes and edges can create or erase apparent brokers, so every centrality number should be read together with how the graph was observed.

- **Why does this work?:** A node with degree d appears as a neighbour of d different edge endpoints, so sampling a random neighbour weights high-degree nodes more heavily. The observed degree distribution is size-biased, which raises the average degree you see through friends above the population mean.

## [11:16] From centrality to empirical network economics  
`research` · 189 words · est. 76 s
*Concepts:* closeness-betweenness, eigenvector-centrality, network-measurement

These measures are the vocabulary of empirical network research. Jackson's later chapters use degree and degree distributions to describe who is connected to whom, closeness and betweenness to study diffusion, learning, and brokerage, and eigenvector-style scores to model prestige and influence. In economic applications, workers learn about job openings through contacts, firms form alliances to share technology, and consumers adopt products when neighbours do. Each mechanism maps to a different structural statistic: direct contacts, path lengths to sources of information, geodesics passing through a node, or the centrality of a node's neighbours. Computing these quantities on large networks relies on breadth-first search, Brandes' algorithm for betweenness, which runs in time proportional to n times m on unweighted graphs, and eigenvalue or PageRank-style methods for recursive centrality. In modern machine learning, graph neural networks and node embeddings generalise the same intuition by representing each node through its neighbourhood and the paths around it. Yet measurement remains the foundation: sampled degrees and betweenness are typically biased, missing edges can create or destroy apparent brokers, and careful research combines multiple data sources and robustness checks across measures before claiming who is influential.

- **AI / research connection:** Large-scale network analysis uses breadth-first search, Brandes' algorithm for betweenness in time proportional to n times m, spectral methods for eigenvector centrality, and statistical models for missing edges. Modern machine learning on graphs extends these centrality and path ideas to node embeddings, link prediction, and influence maximisation.

## [12:32] Active recall: degree, density, and structure  
`recall` · 35 words · est. 14 s
*Concepts:* degree-density

**Question:** For a simple undirected graph with n nodes, m edges, and mean degree d-bar, derive the density formula and explain why two graphs with the same degree sequence can still be structurally different.

*Model answer (revealed after the thinking pause):* Each edge contributes two to the sum of degrees, so the mean degree is two m divided by n. The number of possible edges is n times n minus one divided by two, so density is m divided by that, which equals two m over n times n minus one, or mean degree divided by n minus one. Degree sequence and density do not record how neighbours are wired, so a six-cycle and two disjoint triangles share the same degree sequence and density but differ in connectivity and distances.

## [12:46] Answer: two m over n times n minus one  
`recall` · 147 words · est. 59 s
*Concepts:* degree-density

By the handshake lemma, each undirected edge contributes one to the degree of each endpoint, so the sum of degrees is two m and the mean degree is two m divided by n. The number of unordered pairs of distinct nodes is n times n minus one divided by two, which is the maximum number of edges. Density is actual edges divided by possible edges, so density equals two m divided by n times n minus one, which also equals mean degree divided by n minus one. A six-node cycle and two disjoint triangles both have six nodes, six edges, and every node of degree two, so both have mean degree two and density zero point four. Yet the cycle is connected with diameter three, while the two triangles form two components with no path between them. Degree and density are summaries, not complete descriptions of structure.

## [13:45] Active recall: closeness, betweenness, and the broker  
`recall` · 33 words · est. 13 s
*Concepts:* closeness-betweenness

**Question:** In the five-node example with a triangle one-two-three, edge three-four, and edge four-five, why does node four outrank nodes one and two on closeness and betweenness despite having the same degree?

*Model answer (revealed after the thinking pause):* Nodes one, two, and four all have degree two, but node four is the only gateway to leaf node five. Its distance sum is six, giving closeness four sixths, compared with seven and closeness four sevenths for nodes one and two. It also lies on three geodesics between other nodes, giving normalised betweenness three sixths, while nodes one and two lie on none. Position in the network, not just the number of neighbours, determines these measures.

## [13:58] Answer: position beats neighbour count  
`recall` · 148 words · est. 59 s
*Concepts:* closeness-betweenness

Nodes one, two, and four all have degree two, so their degree centrality is identical at two fifths. But closeness and betweenness depend on the whole graph. Node four is the only route from the rest of the graph to leaf node five. Its distances to nodes three, five, one, and two are one, one, two, two, summing to six, so closeness is four sixths, about zero point six six seven. Nodes one and two have distance sums of seven, giving closeness four sevenths, about zero point five seven one. For betweenness, node four lies on the shortest paths for pairs one-five, two-five, and three-five, three of the six pairs among the other nodes, giving zero point five. Nodes one and two lie on no shortest path between other nodes, so their betweenness is zero. The lesson is that degree is local while closeness and betweenness are global.

## [14:57] Synthesis: represent, count, measure, interpret  
`synthesis` · 201 words · est. 80 s
*Concepts:* graph-representation, degree-density, paths-geodesics, closeness-betweenness, eigenvector-centrality, network-measurement
*Visual equation:* `\rho = \frac{2m}{n(n-1)} = \frac{\bar{d}}{n-1}, \qquad C_C(i) = \frac{n-1}{\sum_j \ell(i,j)}, \qquad A\mathbf{x} = \lambda\mathbf{x}`

Let us bring the lecture together. Representing a network as a graph and an adjacency matrix turns relationships into a structure that can be counted and multiplied. Degree counts direct neighbours, the handshake lemma links the degree sum to twice the number of edges, and density compares edges with the number of possible pairs, giving density equals two m over n times n minus one, or mean degree divided by n minus one. Paths and geodesics capture indirect access: closeness is the inverse average distance, betweenness counts the share of shortest paths passing through a node, and eigenvector centrality makes a node's score proportional to its neighbours' scores. These measures answer different questions and can rank the same node differently, as node four in the five-node example shows by matching nodes one and two in degree while beating them in closeness and betweenness. Finally, observed networks come from surveys and traces with boundaries, recall error, and sampling bias such as the friendship paradox, where a random neighbour has expected degree equal to the second moment over the mean, at least the population mean degree. Choose measures to match the mechanism, state normalisations, and check robustness to how the data were gathered.

- **Prerequisites:** Before moving on, make sure you can compute density and mean degree from n and m, list degrees and distances on a small graph, compute normalised closeness and betweenness, and explain why the friendship paradox biases sampled degrees. Chapter 3 builds on these measures with empirical patterns of real networks.
