// AQA GCSE Computer Science 8525: original questions by Gradify (format: parse.js). Not from the board's papers.
export default `
## 1 Algorithms
2 | State what is meant by decomposition. | Breaking a problem into smaller sub-problems that can each be solved. | breaking a problem into smaller parts ; each part solved separately | Think of splitting a task.
why: Decomposition makes a large problem manageable: each part can be designed, tested and assigned separately.
3 | Describe how a binary search finds an item. | Check the middle item of a sorted list, discard the half that cannot hold it, repeat. | list must be sorted ; compare with the middle item ; discard half and repeat until found or empty | What must be true of the list?
why: Binary search halves the list each time, so it is very fast, but only works if the data is already in order.
4 | Compare bubble sort with merge sort. | Bubble sort swaps adjacent items over repeated passes and is slow but uses little memory; merge sort splits and merges and is much faster on large lists but uses more memory. | bubble sort compares and swaps adjacent items ; merge sort splits then merges in order ; merge sort is faster for large lists ; bubble sort uses less memory | Method first, then efficiency.
why: Compare on the same points: how they work, speed on large data and memory. Merge sort's copies of sublists are the price of its speed.
2 | A linear search looks for a value in 500 items. State the maximum number of comparisons. | 500 | 500 ; the item is last or missing | Worst case.
why: In the worst case the value is last or missing, so all 500 items are checked.
fig: chain | Input a and b > Is a greater than b? > If yes, output a; if no, output b
2 | State what this algorithm outputs when a = 7 and b = 12, and what it is used for. | 12; it finds the larger number. | outputs 12 ; finds the larger of two numbers | Follow each step.
why: Follow the branch: a > b is false, so b is output. Either way the larger value is printed.
## 2 Programming
2 | Explain the difference between a variable and a constant. | A variable can change while the program runs; a constant cannot. | variable value can change during execution ; constant value stays the same | Which can be reassigned?
why: Both are named stores of data. A constant such as VAT rate is set once, so it cannot be changed by mistake.
3 | Work out 17 DIV 5, 17 MOD 5 and 2 to the power 4. | 3, 2 and 16 | 17 DIV 5 = 3 ; 17 MOD 5 = 2 ; 2 to the power 4 = 16 | DIV is whole division; MOD is the remainder.
why: DIV gives the whole number of times 5 goes into 17, MOD the remainder, and 2⁴ is 2 × 2 × 2 × 2.
3 | Describe two benefits of using subroutines and name what a function returns. | Reuse code, easier testing; a function returns a value. | code can be reused ; easier to test and maintain ; a function returns a value | Think of long programs.
why: Writing code once and calling it many times shortens programs. A function hands a value back; a procedure does not have to.
4 | Write an algorithm that asks for numbers until 0 is entered, then outputs their total. | total ← 0; input n; WHILE n ≠ 0: total ← total + n, input n; output total. | total initialised to 0 ; input inside a condition-controlled loop that ends on 0 ; number added to total ; total output after the loop | Which loop suits an unknown count?
why: The loop must test before adding so the 0 ends it, and the next input must be inside the loop or it repeats for ever.
fig: table | Step, i, total / start, -, 0 / loop 1, 1, 1 / loop 2, 2, 3 / loop 3, 3, 6
2 | The trace shows total ← total + i. State the final total after i = 4. | 10 | add 4 to 6 ; 10 | Continue the table. | = 6+4 ~ 10
why: The total is 1 + 2 + 3 + 4, adding each new value of i in turn.
## 3 Data representation
2 | Convert the denary number 77 to 8-bit binary. | 01001101 | 64 + 8 + 4 + 1 ; 01001101 | Use place values 128 to 1. | = 64+8+4+1 ~ 77
why: Place values are 128, 64, 32, 16, 8, 4, 2, 1. 77 = 64 + 8 + 4 + 1.
2 | Convert hexadecimal 2F to denary. | 47 | 2 × 16 + 15 ; 47 | F is 15. | = 2*16+15 ~ 47
why: 2F is 2 sixteens and F, which is 15: 32 + 15 = 47.
3 | Calculate the size in kilobytes of an image 200 by 100 pixels with 8-bit colour. (1 kB = 1000 bytes) | 20 kB | 200 × 100 × 8 bits ; 20 000 bytes ; 20 kB | Bits to bytes. | = 200*100*8/8/1000 ~ 20
why: Bits are 200 × 100 × 8 = 160 000, which is 20 000 bytes, or 20 kB.
3 | Explain how sampling rate affects a recorded sound file. | More samples per second gives better quality and a larger file. | sampling rate is samples per second ; higher rate is closer to the original ; file size increases | Quality and size.
why: Sampling more often follows the wave more closely, but every sample takes storage.
fig: table | Character, Frequency, Code / A, 5, 0 / B, 2, 10 / C, 1, 11
3 | Calculate the bits needed with these Huffman codes and compare with 7-bit ASCII. | 11 bits against 56 | 5 + 4 + 2 = 11 bits ; ASCII 8 × 7 = 56 ; saves 45 bits | Frequency times code length. | = 5*1+2*2+1*2 ~ 11
why: Huffman gives common characters shorter codes. ASCII uses 7 bits for every character: 8 × 7 = 56.
## 4 Computer systems
3 | Describe the fetch–decode–execute cycle. | Instruction fetched from memory, decoded by the control unit, executed. | instruction fetched from main memory ; decoded by the control unit ; executed, for example by the ALU | Three stages.
why: The program counter gives the address, the instruction is brought to the CPU, decoded and carried out, then the cycle repeats.
3 | State three factors that affect CPU performance. | Clock speed, number of cores, cache size. | clock speed ; number of cores ; cache size | Think of the processor's specification.
why: Faster clock means more cycles each second, more cores can share work and a bigger cache holds frequent data close by.
2 | Explain the difference between RAM and ROM. | RAM is volatile working memory; ROM is non-volatile and holds start-up instructions. | RAM is volatile and holds running programs ; ROM is non-volatile and holds boot instructions | What is kept when off?
why: RAM loses its contents without power and holds what is running; ROM keeps the boot instructions.
3 | Complete the logic: state the output of A AND (NOT B) when A = 1 and B = 0, and explain. | 1 | NOT B = 1 ; 1 AND 1 ; output 1 | Do the NOT first.
why: NOT B is 1 when B is 0, and 1 AND 1 is 1.
fig: table | A, B, Output / 0, 0, 0 / 0, 1, 1 / 1, 0, 1 / 1, 1, 1
2 | Name the logic gate shown by the truth table and give its rule. | OR: output 1 if either input is 1. | OR gate ; output is 1 when at least one input is 1 | Look at the row of zeros.
why: OR gives 0 only when both inputs are 0. AND needs both to be 1.
## 5 Networks and cyber security
2 | State one benefit and one risk of a wireless network. | Devices can move; signal can be intercepted. | benefit such as mobility or no cables ; risk such as interception or weaker signal | Think of radio waves.
why: Radio signals reach beyond walls, which gives mobility but lets outsiders listen unless encrypted.
3 | Explain why network protocols are arranged in layers. | Each layer can be changed independently and developers can specialise; aids interoperability. | each layer has its own job ; one layer can change without affecting others ; easier to develop and troubleshoot | Think of TCP/IP.
why: Layers separate jobs, so hardware or software at one level can change without rewriting the others.
4 | Describe how two forms of social engineering trick users. | Phishing uses fake messages to get details; blagging invents a scenario. | phishing sends fake messages or sites ; to get login or payment details ; blagging invents a believable story ; to persuade someone to give information | Name then describe.
why: Both attack people rather than technology, relying on trust, haste or fear.
2 | Explain how a firewall protects a network. | Checks incoming and outgoing traffic against rules and blocks what is not allowed. | monitors traffic ; blocks traffic that breaks its rules | It is a filter.
why: A firewall filters by rules such as address or port; it does not remove viruses already inside.
fig: chain | Client request > Switch > Router > Internet > Web server
2 | State the job of the switch and of the router. | Switch links devices in the LAN; router forwards between networks. | switch directs frames within the local network ; router forwards packets between networks | Local or between.
why: A switch sends data to the right device inside one network. A router chooses the path to other networks such as the internet.
## 6 Databases and impacts
2 | State what a primary key is. | A field that uniquely identifies each record. | a field ; with a unique value for each record | One per record.
why: A primary key must be unique and not empty, so each record can be found and linked.
3 | Write SQL to show the name of every student in year 11 from table Student with fields name and year. | SELECT name FROM Student WHERE year = 11 | SELECT name ; FROM Student ; WHERE year = 11 | Three clauses.
why: SELECT names the fields, FROM the table and WHERE the condition each row must meet.
3 | Give one environmental, one legal and one ethical issue of digital technology. | E-waste; data protection law; privacy or bias. | environmental: e-waste or energy use ; legal: data protection or computer misuse ; ethical: privacy, bias or the digital divide | One of each.
why: Keep the three kinds apart: effect on the planet, what the law requires, and what is right or fair.
2 | Explain one advantage of open source software. | Source code is available so users can modify it, often free. | source code is available ; can be changed or checked and is often free | Who can see the code?
why: Open code can be inspected and improved by anyone, though support may be limited.
fig: table | ID, Name, Year, Score / 1, Ana, 11, 72 / 2, Ben, 10, 65 / 3, Cal, 11, 58
2 | State the names returned by SELECT Name FROM T WHERE Year = 11 AND Score > 60. | Ana only | Ana ; Cal excluded as the score is 58 | Both conditions.
why: Both conditions must be true with AND: check each row for Year 11 and a score above 60.
`;
