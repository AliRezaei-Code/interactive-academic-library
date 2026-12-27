# Modeling Reinforcement-Learning Problems with Markov Decision Processes

**Book:** `deep-reinforcement-learning-action`  
**Lecture:** `markov-decision-processes`  
**Chapter:** `markov-decision-processes`  
**Voice:** `en_US-ryan-medium`  
**Segments:** 17 · **Words:** 2673 · **Estimated narration time:** 18 min at 150 wpm

> A lecture on Chapter 2 of Deep Reinforcement Learning in Action: formulating sequential decisions as Markov decision processes, the Markov property, discounted returns, bandit exploration, and the Bellman expectation and optimality equations.

This is the dedicated listening script — written for the ear, not copied from the textbook. Spoken equations are in words; synchronized visual equations and widget names are listed for the player.

---

## [00:00] From experience to a precise model  
`opening` · 147 words · est. 59 s
*Concepts:* agent-environment-loop, markov-property
*Interactive visual:* `DistributionExplorer`

A reinforcement-learning agent is not given a list of correct actions. It acts, observes rewards, and improves its behavior over time. Before any algorithm can learn, the task has to be written down precisely: what the agent can observe, what it can choose, how the world changes, and how rewards accumulate. In Chapter 2 of Deep Reinforcement Learning in Action, Zai and Brown build that language in stages, starting with multi-armed bandits, moving through epsilon-greedy and softmax exploration and contextual bandits for ad placements, and arriving at the full Markov decision process with policy and value functions. Our goal is to make the underlying mathematics completely explicit. By the end, you should be able to take a description of a task, write it as a Markov decision process, explain what the Markov property assumes, derive the Bellman equations, and compute returns and optimal values for small examples.

## [00:58] The board-game picture of an MDP  
`intuition` · 157 words · est. 63 s
*Concepts:* agent-environment-loop, policy

Think of a Markov decision process as the rulebook of a board game. The state is the position on the board, everything you need to know before choosing a move. The action is the move you pick. The transition kernel tells you where the dice or the opponent can take you next, with a probability for each possible next state. The reward is the change in your score. The discount factor says how much a point next turn is worth compared with a point now. The policy is your strategy: a rule that assigns an action, or a probability distribution over actions, to every state. Solving the problem means finding the policy with the largest expected total discounted score. Notice how much of the modeling work happens before any learning starts. If the state omits something that affects future rewards, or if the reward rewards the wrong behavior, then no amount of optimization will repair the formulation.

- **Notation:** An MDP is a tuple of states, actions, transition probabilities, expected rewards, and a discount factor. The policy is the rule for choosing actions.
- **Example:** In a gridworld, the state is the cell, the action is a move, transitions may be noisy, rewards are scores for reaching goals, and the discount factor values earlier rewards more than later ones.

## [02:01] Bandits, epsilon-greedy, and softmax  
`intuition` · 191 words · est. 76 s
*Concepts:* bandit-exploration, policy
*Visual equation:* `\pi(a \mid s) = \frac{\exp(\hat Q(s,a)/\tau)}{\sum_b \exp(\hat Q(s,b)/\tau)}`

A multi-armed bandit is the simplest reinforcement-learning problem. At each round the agent picks one of several arms and receives a random reward from that arm's unknown distribution. There is no deep state; the agent's history is just a list of pulls and payoffs. The central tension is exploration versus exploitation. Pulling the arm with the highest current average exploits what the agent knows. Trying another arm may reveal something better, but costs a round of possibly lower reward. The epsilon-greedy policy chooses a best-looking arm with probability one minus epsilon, and chooses uniformly at random with probability epsilon. That is simple, but it wastes exploration on clearly bad arms. The softmax policy uses a temperature parameter. Each arm gets probability proportional to the exponential of its estimated value divided by the temperature. As the temperature becomes small, the policy concentrates on the leader. As the temperature becomes large, the distribution flattens toward uniform. A contextual bandit adds a context, such as features of a web page and a visitor, before each decision, but the action still has no effect on the next context, so it is a one-step decision problem.

- **Why does this work?:** A greedy policy can lock onto an arm that happened to pay well early. Exploration keeps estimates of the other arms improving so the agent can discover a better choice.
- **Example:** With ten arms and epsilon equal to one tenth, the agent explores uniformly one time in ten and otherwise pulls its current favorite. Softmax instead gives more exploratory probability to arms whose estimated value is close to the best one.

## [03:18] Defining the Markov decision process  
`rigor` · 163 words · est. 65 s
*Concepts:* agent-environment-loop, markov-property
*Visual equation:* `T(s' \mid s,a) = \Pr(S_{t+1}=s' \mid S_t=s, A_t=a)`

Here is the formal object. Time runs in discrete steps. At step t the agent observes state S sub t, chooses action A sub t, and the environment produces reward R sub t plus one and next state S sub t plus one. A Markov decision process is a tuple of five pieces. First, a state space S. Second, an action space A. Third, a transition kernel T that gives the probability of moving to state s prime given current state s and action a. Fourth, an expected reward R of s, a, s prime, the expected immediate reward when action a takes state s to state s prime. Fifth, a discount factor gamma. In this chapter the state and action spaces are finite, rewards are bounded, and the dynamics are stationary, meaning the transition and reward rules do not change with the clock. An episode ends at a terminal state or a fixed horizon; a continuing task runs without a terminal state.

- **Notation:** States form a set S, actions form a set A, T of s prime given s and a is a transition probability distribution, R of s, a, s prime is the expected immediate reward, and gamma is the discount factor.

## [04:23] What the Markov property really says  
`rigor` · 191 words · est. 76 s
*Concepts:* markov-property
*Visual equation:* `\Pr(S_{t+1}, R_{t+1} \mid S_t, A_t, H_t) = \Pr(S_{t+1}, R_{t+1} \mid S_t, A_t)`

The Markov property is the assumption that carries the whole theory. Let H sub t be the complete history up to and including the current state and action. The Markov property says that once the current state and action are fixed, the earlier history gives no extra information about the next state and reward. In conditional probability notation, the distribution of the next state and reward given the state, action, and history equals the distribution given only the state and action. This is a statement about the chosen state representation, not a claim that the world has no memory. If the representation omits a hidden variable that affects future rewards, the property fails for that representation. One can always make the property true by taking the whole history as the state, but then the state space is enormous. Good modeling means finding a compact state that keeps what matters. For example, if a warehouse robot's grid coordinate hides whether a maintenance lock is engaged, the same coordinate can produce different outcomes, so the coordinate alone is not Markov. Adding the lock status, or keeping a belief about it, restores the property.

- **Proof:** Conditioned on the current state and action, the next state and reward are independent of the earlier history. A history-dependent policy gains nothing in an MDP because the current state is a sufficient statistic for the future.

## [05:39] Discounted return and why gamma matters  
`rigor` · 151 words · est. 60 s
*Concepts:* return-and-discount
*Visual equation:* `G_t = \sum_{k=0}^{\infty} \gamma^k R_{t+k+1}`

How do we compare policies that produce different reward streams? We define the discounted return from time t as the sum over k of gamma to the k times reward at time t plus k plus one. The discount factor does three jobs. It guarantees that an infinite stream of bounded rewards has a finite sum, because the geometric series is bounded by the maximum reward divided by one minus gamma. It encodes time preference, since a reward now is worth more than the same reward later. And it sets an effective planning horizon of roughly one over one minus gamma steps. When gamma is zero, the agent cares only about its next reward. When gamma is close to one, far future rewards matter almost as much as immediate ones. The discount factor is part of the problem statement, not a numerical afterthought. Changing gamma can change which policy is optimal.

- **Example:** With reward two per step and gamma equal to nine tenths, ten steps give a return of about thirteen point zero three, while the infinite stream is worth twenty. Ten steps therefore capture about sixty-five percent of the infinite value.

## [06:40] Deriving the Bellman expectation equation  
`rigor` · 233 words · est. 93 s
*Concepts:* bellman-equations, value-functions, markov-property
*Visual equation:* `V^\pi(s) = \sum_a \pi(a \mid s) \sum_{s'} T(s' \mid s,a)\left[R(s,a,s') + \gamma V^\pi(s')\right]`

Fix a policy pi. The state-value function V pi of s is the expected discounted return starting from state s and then following pi. The action-value function Q pi of s and a fixes the first action to a and follows pi afterward. Of course V pi of s is the policy-weighted average of Q pi of s and a over actions. Now derive a recursive equation. Write the return as the first reward plus gamma times the rest. Take expectations. Average over the first action drawn from the policy, and over the next state drawn from the transition kernel. The immediate reward contributes its conditional average, R of s, a, s prime. For the tail, the Markov property says that given the next state s prime, the earlier state and action tell us nothing more about the remaining return, so the conditional expected tail is simply V pi of s prime. Collecting the pieces gives the Bellman expectation equation: V pi of s equals the sum over actions of pi of a given s, times the sum over next states of T of s prime given s and a, times the bracket R of s, a, s prime plus gamma V pi of s prime. One backup replaces each state's value by a one-step lookahead. The operator is a contraction with factor gamma, so iterating it converges to a unique fixed point.

- **Proof:** Split the return into the first reward plus gamma times the remaining return. Average over the first action and the next state, then use the Markov property to replace the expected remaining return by the value of the next state.

## [08:13] Optimal values and the Bellman optimality equation  
`rigor` · 201 words · est. 80 s
*Concepts:* bellman-equations, value-functions
*Visual equation:* `V^*(s) = \max_a \sum_{s'} T(s' \mid s,a)\left[R(s,a,s') + \gamma V^*(s')\right]`

To find the best policy, replace the policy average over actions by a maximum. The optimal state value V star of s is the largest value achievable from s, and the optimal action value Q star of s and a fixes the first action to a and then acts optimally. They satisfy V star of s equals the maximum over actions of Q star of s and a. Substituting the definition of Q star gives the Bellman optimality equation: V star of s equals the maximum over actions of the sum over next states of T of s prime given s and a times the bracket R of s, a, s prime plus gamma V star of s prime. The optimal policy at state s chooses any action attaining the maximum. A useful quantity is the advantage, Q pi of s and a minus V pi of s. It measures how much better or worse an action is than the policy's average behavior. Under the optimal value function the advantage is never positive, and it equals zero exactly for optimal actions. Under a suboptimal policy, a positive advantage tells us that switching to that action once would improve the expected return.

- **Notation:** V star is the best achievable state value, Q star is the best achievable action value, and the advantage is Q minus V. The optimal policy is greedy with respect to Q star.

## [09:33] Worked numbers: a four-step return  
`example` · 180 words · est. 72 s
*Concepts:* return-and-discount
*Visual equation:* `G_0 = 1 + 0.9(2) + 0.81(2) + 0.729(0) = 4.42`

Let us compute a return by hand. A trajectory produces rewards one, two, two, and then terminates with a final reward of zero. The discount factor is nine tenths. The first reward enters with weight one. The second reward enters with weight zero point nine. The third reward enters with weight zero point nine squared, which is zero point eight one. The fourth reward enters with weight zero point seven two nine, but its value is zero, so it contributes nothing. Multiply and add: one times one is one; zero point nine times two is one point eight; zero point eight one times two is one point six two. The total return is four point four two. Notice how easy it is to slip into adding the raw rewards to get five, which ignores discounting and overstates the value of later rewards. The recursive form agrees: the return from step one is two plus zero point nine times two, which is three point eight; then one plus zero point nine times three point eight is again four point four two.

- **Example:** Rewards of one, two, two, and zero with gamma equal to nine tenths produce a return of one plus one point eight plus one point six two, which is four point four two.

## [10:45] Worked numbers: stay or exit  
`example` · 226 words · est. 90 s
*Concepts:* bellman-equations, value-functions
*Visual equation:* `V^*(s) = \max\{\, r_{\text{stay}} + \gamma V^*(s),\; r_{\text{exit}} \,\}`

Now consider a state with just two actions. Stay gives an immediate reward of one and returns to the same state with certainty. Exit gives a reward of six and terminates the episode. The Bellman optimality equation is: V star equals the maximum of one plus gamma times V star, and six. Suppose stay is optimal. Then V star solves V equals one plus zero point nine V, so zero point one V equals one and V equals ten. Check the other branch: exit is worth six, and ten is at least six, so the guess is consistent. The optimal value is ten and the optimal action is to stay. Why is the greedy immediate choice different? Because exit pays six now, but staying keeps the game alive and earns one every step forever, discounted by nine tenths, which accumulates to ten. Where does the decision flip? Stay beats exit when one over one minus gamma is at least six. Solving gives gamma at least five sixths, about zero point eight three three. At gamma equal to zero point eight, the stay branch is one over zero point two, which is five, below six. So the optimal value is six and exiting is optimal. A single backup from six confirms it: one plus zero point eight times six is five point eight, which is below six.

- **Example:** Staying pays one and returns to the same state; exiting pays six and ends the episode. At gamma equal to nine tenths, staying is worth ten, so staying is optimal even though its immediate reward is smaller.

## [12:16] The myopic-greedy misconception  
`misconception` · 144 words · est. 58 s
*Concepts:* bellman-equations, return-and-discount
*Visual equation:* `Q^*(s,a) = \sum_{s'} T(s' \mid s,a)\left[R(s,a,s') + \gamma V^*(s')\right]`

A common misconception is that an optimal agent always takes the action with the largest immediate reward. In the stay-or-exit example, exit pays six right now while stay pays only one, yet staying is optimal because it leads to a value of ten. The Bellman equation explains why: the value of an action is the expected immediate reward plus the discounted value of where it takes you. Only when gamma is zero, or when the action has no effect on future states and rewards, does immediate-reward greed coincide with optimality. A related error is to treat the discount factor as a cosmetic numerical trick. It is part of the objective. Lower gamma in the stay-or-exit problem and the optimal policy switches from staying to exiting. When you specify an MDP, choose gamma deliberately and remember that it defines what the agent is actually maximizing.

- **Why does this work?:** Bellman optimality compares immediate reward plus discounted continuation value. Immediate-reward greed is correct only when gamma is zero or the action does not affect the future.

## [13:13] From Bellman equations to deep reinforcement learning  
`research` · 215 words · est. 86 s
*Concepts:* bellman-equations, bandit-exploration
*Interactive visual:* `GradientDescentLab`

The MDP formalism does not care whether values live in a table or inside a neural network. When the state space is large or continuous, a function approximator with parameters theta represents either the action-value function or a stochastic policy. Deep Q-networks, developed in Chapter 3 of the book, train a network toward the Bellman optimality target. They use two stabilizing ideas: experience replay, which reuses past transitions stored in a buffer, and a target network, which is updated slowly, so the learning target does not chase the prediction too quickly. Policy-gradient methods, developed in Chapter 4, differentiate the expected return with respect to policy parameters directly, using the log-probability trick to assign credit to actions. Actor-critic methods combine a learned value function with a policy and often use the advantage to reduce variance. Contextual bandits remain a workhorse for advertising, recommendation, and online experiments. Beyond these, partially observable MDPs replace the state by a belief state, and modern language-model alignment treats generation as a sequential decision process scored by a learned reward model. In every case the modeling questions from this chapter return: is the state sufficient, is the reward aligned with the goal, and how is exploration handled? Partial observability, function approximation, and reward misspecification are the main sources of trouble in practice.

- **AI / research connection:** Deep Q-networks approximate the optimal action-value function with a neural network and stabilize the Bellman target using experience replay and a target network. Policy-gradient methods parameterize the policy directly.

## [14:39] Active recall: stating the Markov property  
`recall` · 18 words · est. 7 s
*Concepts:* markov-property

**Question:** Active recall. State the Markov property precisely and explain what it implies about the role of the state.

*Model answer (revealed after the thinking pause):* Conditioned on the current state and action, the next state and reward are independent of the earlier history. The state is therefore a sufficient statistic for the future, which justifies replacing the remaining expected return by the value of the next state in the Bellman equation.

## [14:46] Answer: the state is a sufficient statistic  
`recall` · 144 words · est. 58 s
*Concepts:* markov-property, bellman-equations

The Markov property says that for any history up to the current state and action, the conditional distribution of the next state and reward given the state, action, and history equals the distribution given only the state and action. In words, once the current state and action are known, the earlier history adds no information about what happens next. The state is a sufficient statistic for the future. This is a property of the chosen state representation, not a claim that the world has no memory. If hidden variables affecting rewards are omitted, the property fails for that representation, and one repairs it by adding those variables to the state or by maintaining a belief distribution. In the Bellman equation, the Markov property is used to replace the conditional expected return from the next step onward with the value of the next state alone.

## [15:44] Active recall: Bellman expectation and optimality  
`recall` · 16 words · est. 6 s
*Concepts:* bellman-equations

**Question:** Active recall. What is the difference between the Bellman expectation equation and the Bellman optimality equation?

*Model answer (revealed after the thinking pause):* The expectation equation averages over actions according to a fixed policy and characterizes the value function of that policy. The optimality equation takes a maximum over actions and characterizes the optimal value function; any greedy policy with respect to the resulting action values is optimal.

## [15:50] Answer: average over a policy versus maximize  
`recall` · 143 words · est. 57 s
*Concepts:* bellman-equations, value-functions

Both equations say that the value of a state is the immediate reward plus discounted value of the next state, averaged over the transition probabilities. The expectation equation applies to a fixed policy pi, so it averages the action values with weights pi of a given s. Its unique fixed point is V pi of s. The optimality equation replaces that weighted average by a maximum over actions. Its unique fixed point is V star of s, and the action values evaluated in that equation are Q star. From Q star we read off an optimal policy by choosing any maximizing action at each state. The expectation equation is used to evaluate a given policy, for instance by iterative policy evaluation or temporal-difference learning. The optimality equation is used to improve or compute the best policy, for instance by value iteration or Q-learning.

## [16:48] Synthesis: modeling before learning  
`synthesis` · 153 words · est. 61 s
*Concepts:* agent-environment-loop, markov-property, return-and-discount, bellman-equations, bandit-exploration
*Visual equation:* `V^*(s) = \max_a \sum_{s'} T(s' \mid s,a)\left[R(s,a,s') + \gamma V^*(s')\right]`

Let us bring the lecture together. A Markov decision process is the contract between a sequential decision task and a learning algorithm. Its ingredients are states, actions, transitions, rewards, and a discount factor. The Markov property is the load-bearing assumption: the state must be a sufficient statistic for future rewards and transitions. If the raw observation hides relevant variables, the model has to be repaired by enriching the state or carrying a belief. The discounted return is the objective. Expected returns define state and action values. Splitting off the first reward and applying the Markov property gives the Bellman expectation equation, and replacing the policy average by a maximum gives the Bellman optimality equation. Bandits are the one-step special case, and their exploration rules, epsilon-greedy and softmax, reappear inside full reinforcement-learning algorithms. The next chapters replace tables with neural networks, but the targets they learn toward are still the Bellman equations derived here.

- **Prerequisites:** Make sure you can compute a discounted return, write the Bellman expectation equation from the split return, and solve a one-state stopping problem by setting the stay branch equal to its own fixed point.
