// AQA A-level Computer Science 7517: original questions by Gradify (format: parse.js). Not from the board's papers.
export default `
## 1 Programming and data structures
3 | Explain what a recursive subroutine needs to terminate and what is stored on each call. | A base case; a stack frame with return address, parameters and local variables. | a base case that stops the recursion ; each call pushes a stack frame ; holding return address, parameters and locals | Think of the call stack.
why: Without a base case calls never stop and the stack overflows; each call needs its own frame.
4 | Compare a stack with a queue and give a use of each. | Stack is LIFO, used for undo or subroutine calls; queue is FIFO, used for print jobs. | stack is last in first out ; a use of a stack ; queue is first in first out ; a use of a queue | Order of removal.
why: Name the order for each and a use that depends on that order.
3 | Explain how a hash table finds a record and what a collision is. | Hash of key gives address; collision when two keys give the same address. | key is put through a hashing algorithm ; result gives the location ; collision is two keys hashing to the same location | Key to address.
why: The hash gives an address directly, so no search; collisions are handled by chaining or probing.
3 | State three principles of object-oriented programming and describe one. | Encapsulation, inheritance, polymorphism. | three named: encapsulation, inheritance, polymorphism ; one described accurately ; with a benefit | Think of classes.
why: Encapsulation bundles data and methods, inheritance reuses a parent class and polymorphism lets one call behave differently.
fig: chain | push 4 > push 7 > pop > push 9 > pop > pop
2 | State the value returned by each pop in order. | 7, 9, 4 | 7 first ; then 9 and 4 | Last in, first out.
why: A stack returns the most recent item first, so follow the pushes and pops in order.
## 2 Algorithms and complexity
2 | State the time complexity of binary search and of bubble sort. | O(log n) and O(n²) | binary search O(log n) ; bubble sort O(n²) | Halving versus nested loops.
why: Binary search halves the data each step; bubble sort has nested passes over the list.
4 | Describe how Dijkstra's algorithm finds shortest paths. | Set start to 0, others infinity; repeatedly take nearest unvisited node and relax neighbours. | start distance 0 and others infinity ; choose the unvisited node with smallest distance ; update neighbours if a shorter route is found ; mark visited and repeat | Initialise, choose, update.
why: It finalises the nearest node each round, which is safe only with non-negative weights.
3 | Give the order of visiting in pre-order, in-order and post-order traversal in terms of root, left and right. | root-left-right; left-root-right; left-right-root | pre-order root, left, right ; in-order left, root, right ; post-order left, right, root | When is the root visited?
why: The name says where the root comes: before, between or after the subtrees.
3 | Explain what makes a problem intractable and how it may still be tackled. | No polynomial-time solution; use heuristics for an approximate answer. | solvable but not in polynomial time ; takes impractically long for large inputs ; heuristics give good approximate answers | Time growth.
why: Time grows too fast for exact solutions on large inputs, so good-enough methods are used.
fig: table | Edge, Weight / A to B, 4 / A to C, 2 / C to B, 1 / B to D, 5 / C to D, 8
3 | Find the shortest distance from A to D and give the route. | 8, via A, C, B, D | shortest route A, C, B, D ; B is reached in 3 ; total 8 | Is going to B through C shorter? | = 2+1+5 ~ 8
why: Compare total weights of the routes and keep the smallest at each node.
## 3 Theory of computation
3 | Describe the difference between a Mealy machine and a finite state automaton with accepting states. | A Mealy machine produces outputs on transitions; an acceptor only accepts or rejects. | Mealy machine has outputs ; outputs depend on state and input ; acceptor just ends in an accepting state or not | Is there output?
why: The difference is output: transducer against recogniser.
2 | Write a regular expression for strings of one or more a followed by optional b. | a+b? | a+ ; b? | + is one or more, ? is zero or one.
why: Plus means one or more and the question mark means zero or one.
3 | Explain the significance of the halting problem. | No algorithm can decide for every program and input whether it halts; shows some problems are non-computable. | asks whether any program will halt on an input ; no algorithm can solve it in general ; so some problems cannot be computed | What can never be written?
why: Turing's proof by contradiction shows limits to computation itself.
2 | Explain why Backus–Naur form can define languages regular expressions cannot. | BNF allows recursion, e.g. matched brackets. | BNF rules can be recursive ; so can describe nested structures such as matching brackets | Nesting.
why: Matching nested brackets needs memory of depth, which a finite automaton lacks.
fig: table | State, Input 0, Input 1 / S0, S0, S1 / S1, S2, S0 / S2, S1, S2
3 | Starting in S0, give the state after reading 1, 1, 0, then after a further 1. | S0 after 110, then S1 | after 11 back to S0 ; after 110 still S0 ; next 1 gives S1 | One input at a time.
why: Trace each transition one input at a time and record the state after each.
## 4 Data representation
3 | Represent −45 in 8-bit two's complement. | 11010011 | 45 is 00101101 ; invert and add 1 ; 11010011 | Or use −128 as the top bit. | = -128+64+16+2+1 ~ -45
why: Write 45 as 00101101, invert to 11010010 and add one.
3 | Explain the effect of giving more bits to the mantissa in a floating point number of fixed length. | More precision, smaller range. | precision increases ; fewer bits for the exponent ; range decreases | Trade-off.
why: Mantissa bits give accuracy and exponent bits give range, so there is a trade.
3 | Calculate the minimum file size in MB of 30 s of stereo sound sampled at 44 100 Hz with 16 bits. (1 MB = 10⁶ bytes) | 5.29 MB | 44 100 × 16 × 30 × 2 bits ; divide by 8 ; 5.29 MB | Two channels. | = 44100*16*30*2/8/1e6 ~ 5.29
why: 44 100 × 30 × 16 × 2 bits, divide by 8 for bytes and by 10⁶.
3 | Explain public key encryption for sending a secret message. | Encrypt with recipient's public key; only their private key decrypts. | sender uses the recipient's public key ; only the matching private key decrypts ; private key is never shared | Whose keys?
why: The public key can be shared openly because it cannot decrypt.
fig: table | Bit value, -128, 64, 32, 16, 8, 4, 2, 1 / Bit, 1, 1, 1, 0, 0, 1, 0, 0
2 | State the denary value of this two's complement number. | −28 | add the place values with a 1 ; −28 | −128 is negative. | = -128+64+32+4 ~ -28
why: The most significant bit has a negative place value, so add the positive places to it.
## 5 Computer systems and networks
4 | Describe the role of the PC, MAR, MBR and CIR in the fetch stage. | PC holds next address, copied to MAR; data to MBR; then CIR; PC incremented. | PC contents copied to MAR ; instruction fetched into MBR ; PC incremented ; MBR copied to CIR | Follow the address then data.
why: Follow the address out and the instruction back, then the increment.
3 | Explain the difference between an interpreter and a compiler. | Compiler translates the whole program to object code; interpreter runs line by line. | compiler translates the whole source before running ; produces executable code ; interpreter translates and runs one statement at a time | Which keeps the output?
why: A compiler gives a fast standalone program; an interpreter is easier for debugging.
3 | Explain how CSMA/CA reduces collisions on a wireless network. | Listen first, wait random time if busy, acknowledgement; optional RTS/CTS. | node listens for traffic before sending ; waits a random time if busy ; receiver sends an acknowledgement | Listen before talking.
why: Devices cannot detect collisions while sending, so they try to avoid them.
3 | State the three layers below application in the TCP/IP stack and the job of one. | Transport, internet (network), link. | transport and internet and link layers ; one job such as ports or segmenting ; or IP addressing and routing | Top down.
why: Each layer adds its own header: ports, then IP addresses, then MAC addresses.
fig: chain | PC > MAR > Memory > MBR > CIR
2 | State which bus carries the address from MAR and which carries the instruction back. | Address bus; data bus. | address bus ; data bus | Name matches content.
why: The address bus is one way from processor to memory; the data bus is two way.
## 6 Databases, big data and functional programming
3 | State the conditions for a relation to be in third normal form. | No repeating groups, no partial dependencies, no non-key dependencies. | atomic data with no repeating groups ; no partial key dependencies ; no non-key (transitive) dependencies | 1NF, 2NF, 3NF.
why: Each form removes a kind of redundancy that causes update anomalies.
3 | Give three features of big data. | Volume, velocity, variety. | volume too large for one server ; velocity of streaming data ; variety of structured and unstructured forms | Three Vs.
why: The three Vs describe why ordinary database methods struggle.
3 | State the result of map (λx → x*2) [1,2,3], then filter even on [1,2,3,4], then fold (+) 0 [1,2,3]. | [2,4,6]; [2,4]; 6 | [2,4,6] ; [2,4] ; 6 | Apply to each, keep some, combine all.
why: map changes every item, filter keeps matches and fold combines into one value.
2 | Explain why immutability helps distributed processing. | Data cannot change so tasks can run in parallel without conflicts. | data is never modified ; so it can be processed in parallel safely | Shared data.
why: With no shared changing state, results do not depend on the order tasks run.
fig: table | StudentID, Course, Tutor / S1, Maths, Khan / S2, Maths, Khan / S1, Art, Lee
3 | Explain why this table is not fully normalised when each course has one tutor. | Tutor depends only on Course, part of the key, so it is repeated. | key is StudentID with Course ; Tutor depends on Course alone, a partial dependency ; data is repeated and can become inconsistent | What determines Tutor?
why: The non-key attribute depends on only part of the composite key, which breaks second normal form, so it cannot be in third.
`;
