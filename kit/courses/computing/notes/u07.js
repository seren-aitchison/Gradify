// TechGradify Computer Architecture (content standard 2). Added by scripts/new-course.mjs add-notes.
export default `
## The von Neumann architecture
LV: GCSE · Foundation
S: Almost every general-purpose computer follows the von Neumann architecture: a processor that fetches both its instructions and its data from one shared memory. Knowing its parts explains how a stored program actually runs.
O: Describe the stored program concept and the main components of the von Neumann architecture
O: Explain the roles of the control unit, the arithmetic logic unit, registers and main memory
O: Compare the von Neumann and Harvard architectures and evaluate the von Neumann bottleneck
H: The stored program concept
P: Early electronic computers such as ENIAC were reprogrammed by changing cables and switches. In 1945 John von Neumann described a better design: program instructions are stored as binary in memory, alongside the data they work on, and the processor fetches and carries them out one at a time. This is the **stored program concept**: changing the program means loading different instructions into memory, not rewiring the machine.
P: A von Neumann computer has a **central processing unit** (CPU), a single **main memory** in which every location has a unique address, **buses** that connect them, and input and output devices.
- The **control unit** (CU) decodes instructions and sends control signals that coordinate every other part, managing the fetch-decode-execute cycle.
- The **arithmetic logic unit** (ALU) carries out calculations, logical operations such as AND and OR, and comparisons.
- **Registers** are tiny, very fast stores inside the CPU, such as the program counter and the accumulator.
- **Main memory** holds the instructions and data of the programs currently running.
X: A program in memory adds the values at addresses 10 and 11 and stores the total at address 12. Follow what each component does.
> The control unit fetches the first instruction from the address held in the program counter, over the bus from main memory.
> It decodes it as "load the value at address 10"; that value travels from memory into the accumulator.
> The next instruction, "add the value at address 11", is fetched over the same bus; the value is read and the ALU adds it to the accumulator.
> A final instruction stores the accumulator at address 12. Instructions and data used the same memory and the same bus throughout.
K: In the von Neumann architecture, instructions and data are stored together in one memory and travel over the same buses, and the processor fetches and executes instructions one at a time.
H: Harvard architecture and the bottleneck
P: Because instructions and data share one memory and one set of buses, the processor can't fetch an instruction and read or write data at the same moment. As processors became much faster than memory, this limit, the **von Neumann bottleneck**, meant processors often waited for memory.
P: The **Harvard architecture** gives instructions and data separate memories and separate buses, so both can be accessed at once, and the two memories can differ in size and type. It is common in microcontrollers and digital signal processors, where the program sits in flash and the data in a small RAM.
- Modern desktop and phone processors use a mixture: one main memory, but separate level 1 caches for instructions and data, so the core can fetch both in the same cycle.
- Caches, wider buses and pipelining all reduce the effect of the bottleneck without removing it.
!: Believing a von Neumann machine keeps instructions and data in separate memories. They share one memory; separate memories is the Harvard architecture.
EV: established | The stored program concept was set out in von Neumann's 1945 First Draft of a Report on the EDVAC, and most general-purpose computers since have followed it.
EV: established | Most modern general-purpose processors pair a single main memory with separate level 1 instruction and data caches, often called a modified Harvard design.
T: Stored program concept | Program instructions are held in memory alongside data and fetched and executed one at a time
T: Von Neumann bottleneck | The limit on performance caused by instructions and data sharing one memory and one bus
T: Harvard architecture | A design with separate memories and buses for instructions and for data
SUM: In the von Neumann architecture, instructions and data share one memory and one set of buses.
SUM: The Harvard architecture separates them, allowing simultaneous access; modern CPUs combine both ideas through split caches.
SRC: von Neumann J., First Draft of a Report on the EDVAC, Moore School of Electrical Engineering, University of Pennsylvania | primary | 1945
SRC: OCR, GCSE Computer Science J277 specification, section 1.1.1 "Architecture of the CPU" | standard | 2020
Q: What is the stored program concept? | Program instructions are stored in memory with the data and are fetched and executed one at a time.
Q: What is the main difference between the von Neumann and Harvard architectures? | Von Neumann uses one memory and bus for instructions and data; Harvard uses separate ones for each.
M1#computing-u07-01-q1@1: In the von Neumann architecture, where are program instructions stored? | In the same main memory as the data | In a separate instruction-only memory | Permanently inside the control unit | In the ALU until they are needed | Von Neumann machines hold instructions and data together in one main memory; a separate instruction memory is the Harvard design.
M2#computing-u07-01-q2@2: Which component carries out the comparison when a program tests whether x is greater than 10? | The arithmetic logic unit | The control unit | The program counter | The memory address register | The ALU performs arithmetic, logic and comparisons; the control unit only coordinates and sends control signals.
TF1#computing-u07-01-q3@3: The von Neumann bottleneck arises because instructions and data share the same memory and buses. | true | The processor can't fetch an instruction and transfer data at the same moment, so it often waits for memory.
M3#computing-u07-01-q4@3: A microcontroller must fetch its next instruction while reading a sensor value in the same clock cycle. Which design suits it best? | Harvard architecture, with separate instruction and data memories | Von Neumann architecture, with one memory shared by both | Von Neumann architecture, with a larger main memory | Harvard architecture, keeping its data in the program counter | Separate memories and buses let the instruction fetch and the data read happen together; a bigger shared memory doesn't remove the shared bus.
SA3#computing-u07-01-q5@2,3: Describe the stored program concept and explain one limitation of the von Neumann architecture, including how modern processors reduce it. | In the stored program concept, program instructions are stored in main memory as binary, alongside the data, and the processor's control unit fetches, decodes and executes them one at a time; a new program is simply loaded into memory. A limitation is the von Neumann bottleneck: because instructions and data share one memory and one bus, the processor can't fetch an instruction while it reads or writes data, so a fast processor spends time waiting for slower memory. Modern processors reduce this with caches, including separate level 1 instruction and data caches (a modified Harvard design), so instructions and data can be fetched at the same time, and with pipelining. | Instructions and data stored together in memory ; Fetched and executed in sequence ; Names the bottleneck ; Explains the shared bus as the cause ; Describes caches or split caches as a remedy

## The fetch-decode-execute cycle
LV: GCSE · Application
S: The processor runs every program by repeating one loop billions of times a second: fetch an instruction from memory, decode it and execute it. Tracing the cycle through the registers shows exactly how a stored program runs.
O: Describe the fetch, decode and execute stages of the cycle
O: Explain the role of the program counter, MAR, MDR, CIR and accumulator in each stage
O: Trace the cycle for a short program, including a jump
H: The three stages
P: **Fetch.** The address in the **program counter** (PC) is copied to the **memory address register** (MAR) and sent along the address bus. The control unit sends a memory read signal, and the instruction stored at that address comes back along the data bus into the **memory data register** (MDR). It is copied into the **current instruction register** (CIR), and the PC is incremented so it points to the next instruction.
P: **Decode.** The control unit decodes the instruction in the CIR, splitting it into an **opcode** (what to do) and an **operand** (what to do it to, often an address).
P: **Execute.** The instruction is carried out. A load sends the operand address to the MAR and brings the value back through the MDR into the **accumulator** (ACC); an add uses the ALU; a store sends the accumulator's value to memory; a jump changes the PC. Then the cycle repeats.
E: MAR ← [PC] ; MDR ← [memory at MAR] ; CIR ← [MDR] ; PC ← [PC] + 1 :: the fetch stage in register transfer notation
X: Addresses 0, 1 and 2 hold LOAD 5, ADD 6 and STORE 7. Address 5 holds 12 and address 6 holds 30. Trace the program.
> Cycle 1: PC = 0 is copied to the MAR; LOAD 5 arrives in the MDR and is copied to the CIR; the PC becomes 1. The operand 5 goes to the MAR, 12 arrives in the MDR and is copied to the ACC.
> Cycle 2: ADD 6 is fetched and the PC becomes 2. The value 30 is read through the MAR and MDR, and the ALU adds it: ACC = 42.
> Cycle 3: STORE 7 is fetched and the PC becomes 3. The address 7 goes to the MAR, 42 goes to the MDR, and a write signal stores it at address 7.
> After three cycles address 7 holds 42 and the PC points to address 3, ready for the next instruction.
K: Each cycle fetches the instruction the PC points to, increments the PC, decodes the instruction in the CIR and executes it; the MAR holds the address being used and the MDR holds the data or instruction being transferred.
H: Jumps and interrupts
- A **jump** (branch) instruction executes by overwriting the PC with a new address, so the next fetch comes from there. This is how loops and selection work in machine code.
- A **conditional** jump changes the PC only when a condition is met, such as the last result being zero.
- At the end of each cycle the processor checks for **interrupts**; if one needs attention, the current register values are saved so the program can resume later.
- Real processors overlap the stages of different instructions (pipelining), but each instruction still passes through fetch, decode and execute.
!: Thinking the PC is incremented after the instruction has executed. It is incremented during the fetch, so it already points to the next instruction while the current one runs; a jump then overwrites it.
EV: established | The fetch-decode-execute cycle, with the PC incremented during the fetch, is the standard model of instruction execution in the AQA and OCR specifications.
EV: established | Branch instructions work by loading a new address into the program counter.
T: Fetch-decode-execute cycle | The repeated process by which the processor fetches an instruction from memory, decodes it and carries it out
T: Current instruction register | The register that holds the instruction currently being decoded and executed
T: Memory address register | The register that holds the address of the memory location to be read or written
SUM: Fetch copies the PC to the MAR, reads the instruction into the MDR and CIR, and increments the PC.
SUM: Decode splits the instruction into opcode and operand; execute carries it out, and a jump changes the PC.
SRC: AQA, A-level Computer Science 7517 specification, section 4.7.3.2 "The fetch-execute cycle and the role of registers within it" | standard | 2015
SRC: OCR, GCSE Computer Science J277 specification, section 1.1.1 "Architecture of the CPU" | standard | 2020
Q: What does the program counter hold? | The address of the next instruction to be fetched.
Q: When is the program counter incremented? | During the fetch stage, straight after the instruction's address has been copied to the MAR.
M1#computing-u07-02-q1@1: Which register holds the address of the next instruction to be fetched? | The program counter | The memory data register | The current instruction register | The accumulator | The PC always points to the next instruction; the CIR holds the current one and the MDR holds data being transferred.
M2#computing-u07-02-q2@2: During the fetch stage, where does the instruction go first when it is read from memory? | The memory data register | The memory address register | The program counter | The arithmetic logic unit | Everything read from memory arrives in the MDR first; it is then copied to the CIR. The MAR holds only the address.
TF1#computing-u07-02-q3@1: The program counter is incremented during the fetch stage. | true | Once its value has been copied to the MAR, the PC is increased so that it points to the next instruction.
M3#computing-u07-02-q4@3: The instruction JUMP 50 is stored at address 20. After it has been fetched and executed, what does the program counter hold? | 50 | 21 | 20 | 51 | The fetch increments the PC to 21, but executing the jump overwrites it with 50, so the next fetch comes from address 50.
SA3#computing-u07-02-q5@2,3: Describe the fetch stage of the fetch-decode-execute cycle, naming each register and bus used. | The address of the next instruction is held in the program counter and is copied into the memory address register. The MAR's address is sent along the address bus to main memory, and the control unit sends a memory read signal along the control bus. The instruction at that address is returned along the data bus into the memory data register. It is then copied into the current instruction register, ready to be decoded, and the program counter is incremented so that it holds the address of the next instruction. | PC copied to MAR ; Address bus and read signal on the control bus ; Instruction returned on the data bus to the MDR ; Copied from the MDR to the CIR ; PC incremented

## Registers and buses
LV: A level · Application
S: Registers are the processor's own tiny, very fast stores, each with a set job, and buses are the parallel wires that carry addresses, data and control signals between the processor, memory and devices. Their sizes limit how much memory a computer can use and how fast data moves.
O: Describe the purpose of the program counter, accumulator, MAR, MDR, CIR and status register
O: Explain the roles of the address, data and control buses and the direction each carries signals
O: Calculate addressable memory from the width of the address bus and explain the effect of bus width on performance
H: Special-purpose registers
- **Program counter** (PC): the address of the next instruction.
- **Memory address register** (MAR): the address of the location about to be read or written.
- **Memory data register** (MDR, also called the memory buffer register): the data or instruction just read from memory, or about to be written.
- **Current instruction register** (CIR): the instruction being decoded and executed.
- **Accumulator** (ACC): the result of calculations in the ALU.
- **Status register**: individual bits (flags) recording facts about the last result, such as zero, negative, carry and overflow, and whether interrupts are enabled. Conditional branches test these flags.
P: Processors also have **general-purpose registers**, which programs use to hold values they are working on. Reading a register takes a fraction of a nanosecond, far quicker than main memory, so keeping working values in registers is one of the main ways compilers speed code up.
H: The system bus
P: A **bus** is a set of parallel wires, one per bit. The **address bus** carries the address of the memory location or device being used. It is **unidirectional**: only the processor (or a DMA controller acting for it) puts addresses on it. The **data bus** carries the data or instructions themselves and is **bidirectional**, since data moves both to and from memory. The **control bus** is bidirectional and carries signals such as memory read, memory write, the clock, interrupt requests, bus request and bus grant, and reset.
E: addressable locations = 2^{n} :: n is the number of lines in the address bus
X: A processor has a 24-bit address bus and a 16-bit data bus, and each address holds one byte. How much memory can it address, and what changes with wider buses?
> Locations: 2^{24} = 16,777,216, so it can address 16 MiB.
> The 16-bit data bus moves 2 bytes in each transfer, so reading an 8-byte value needs 4 transfers.
> Widening the address bus to 32 bits gives 2^{32} = 4,294,967,296 locations: 4 GiB, 256 times as many.
> Widening the data bus to 64 bits moves 8 bytes per transfer, so the 8-byte value needs only one transfer.
K: Each extra address line doubles the number of memory locations that can be addressed; a wider data bus moves more bits in each transfer, so fewer transfers are needed.
!: Thinking the address bus carries data both ways. It is unidirectional, from the processor to memory and devices; the data and control buses are bidirectional.
EV: established | The width of the address bus limits physical memory: a 32-bit address can identify at most 2^{32} bytes, 4 GiB, which is why 32-bit systems are limited to about 4 GiB of RAM without extensions.
EV: established | Status flags such as zero, carry, negative and overflow are set by the ALU after an operation and tested by conditional branch instructions.
T: Address bus | The unidirectional bus that carries the address of the memory location or device being accessed
T: Data bus | The bidirectional bus that carries data and instructions between the processor, memory and devices
T: Control bus | The bidirectional bus that carries control and timing signals such as read, write, clock and interrupt requests
SUM: Registers such as the PC, MAR, MDR, CIR, ACC and status register each have a fixed role in running instructions.
SUM: An n-bit address bus can address 2^{n} locations; a wider data bus moves more data per transfer.
SRC: AQA, A-level Computer Science 7517 specification, section 4.7.3.1 "The processor and its components" | standard | 2015
SRC: OCR, A-level Computer Science H446 specification, section 1.1.1 "Structure and function of the processor" | standard | 2015
Q: Which bus is unidirectional? | The address bus: addresses only go from the processor to memory and devices.
Q: How many locations can a 16-bit address bus address? | 2^{16} = 65,536.
M1#computing-u07-03-q1@1: What does the status register hold? | Flags describing the result of the last operation | The address of the next instruction to be fetched | The instruction currently being decoded | The data most recently read from memory | Its bits record conditions such as zero, negative, carry and overflow; the other options describe the PC, CIR and MDR.
M2#computing-u07-03-q2@2: A processor has a 20-bit address bus and each address holds one byte. How much memory can it address? | 1 MiB (1,048,576 bytes) | 20 KiB (20,480 bytes) | 1 KiB (1,024 bytes) | 2 MiB (2,097,152 bytes) | 2^{20} = 1,048,576 locations of one byte each, which is 1 MiB.
TF1#computing-u07-03-q3@1: The memory data register holds the address of the location being read or written. | false | That is the MAR. The MDR holds the data or instruction being transferred to or from that location.
M3#computing-u07-03-q4@3: A designer widens a processor's data bus from 32 to 64 bits but leaves the address bus unchanged. What is the effect? | More data moves in each transfer, but no extra memory can be addressed | More memory can be addressed, but transfers carry the same data | Both the memory size and the data per transfer double | Neither changes, as only the clock speed affects performance | Data bus width sets the bits per transfer; addressable memory depends only on the address bus width.
SA3#computing-u07-03-q5@2,3: Explain the purpose of the address, data and control buses, and why widening the address bus and the data bus could each improve a computer. | The address bus carries the address of the memory location or device to be used, from the processor only (unidirectional). The data bus carries the data or instruction being transferred, in either direction. The control bus carries signals that coordinate the transfer, such as memory read, memory write, clock and interrupt requests, in either direction. Each extra line on the address bus doubles the number of addressable locations (2^{n}), so more RAM can be fitted and used. A wider data bus carries more bits at once, so fewer transfers are needed to move the same data and memory access is faster. | Address bus carries addresses, one way ; Data bus carries data, both ways ; Control bus carries signals, with an example ; Wider address bus: more addressable memory ; Wider data bus: more bits per transfer

## Factors affecting processor performance
LV: GCSE · Evaluation
S: Clock speed, the number of cores and the size of the cache are the three main things that decide how fast a processor runs programs, but none of them is a simple multiplier. Knowing their limits is what lets you compare two real processors sensibly.
O: Explain how clock speed, number of cores and cache size affect processor performance
O: Calculate the time a task takes from its clock cycles and the clock speed
O: Evaluate why adding cores or raising clock speed doesn't give a proportional speed-up
H: Clock speed
P: The processor's **clock** sends out a regular stream of pulses, and each step of the fetch-decode-execute cycle happens on a tick. **Clock speed** is the number of ticks per second, measured in hertz: a 3.5 GHz processor ticks 3.5 billion times a second. A faster clock completes more instructions per second.
P: Faster clocks use more power and produce more heat, so speeds are limited by cooling. **Overclocking** runs a processor faster than its rated speed, at the risk of overheating, instability and a shorter life.
E: time = clock cycles needed ÷ clock speed :: 6 billion cycles at 3 GHz take 2 seconds
H: Cores and cache
P: A **core** is a complete processing unit that can run its own instructions. A quad-core processor can run four tasks, or four parts of one task, at the same time. But a program only benefits if it is written to split its work into threads; some work must be done in order, and the cores share memory and cache, so four cores never quite give four times the speed.
P: **Cache** is a small amount of very fast memory on the processor chip that holds copies of the instructions and data used most. A larger cache means the processor finds what it needs there more often instead of waiting for slower RAM, though each extra megabyte gives less benefit than the last.
E: Amdahl's law: speed-up = 1 ÷ ((1 − p) + p ÷ n) :: p is the fraction of the work that can run in parallel; n is the number of cores
X: A video job takes 10 s on one 3 GHz core. 60% of the work can run in parallel. How long does it take on 4 cores?
> The serial part, 40% of 10 s, still takes 4 s.
> The parallel part, 6 s, is shared between 4 cores: 6 ÷ 4 = 1.5 s.
> Total: 4 + 1.5 = 5.5 s, a speed-up of 10 ÷ 5.5 ≈ 1.8.
> Amdahl's law agrees: 1 ÷ (0.4 + 0.6 ÷ 4) = 1 ÷ 0.55 ≈ 1.8, far short of 4 times.
K: A faster clock, more cores and more cache usually improve performance, but each has a limit: heat and power for the clock, the serial part of a program for cores, and diminishing returns for cache.
- Other factors include word length (how many bits are processed at once), the width of the buses, pipelining and the speed of RAM and storage.
!: Assuming a quad-core 2 GHz processor is as fast as a single-core 8 GHz one. Only fully parallel work could use all four cores, and most programs have parts that run on one core.
EV: established | Amdahl's law (1967) shows that the part of a task that must run in sequence limits the speed-up from adding processors.
EV: established | Desktop processor clock speeds have stayed at roughly 3 to 6 GHz since the mid-2000s because of power and heat limits, so manufacturers added cores instead.
T: Clock speed | The number of clock cycles a processor performs each second, measured in hertz
T: Core | An independent processing unit within a processor that can execute its own instructions
T: Cache | A small amount of very fast memory on or near the processor that holds frequently used instructions and data
SUM: Higher clock speed, more cores and more cache all tend to make a processor faster.
SUM: Extra cores only help with work that can be split up, so speed-up is always less than the number of cores.
SRC: Amdahl G. M., "Validity of the single processor approach to achieving large scale computing capabilities", AFIPS Spring Joint Computer Conference | primary | 1967
SRC: OCR, GCSE Computer Science J277 specification, section 1.1.2 "CPU performance" | standard | 2020
Q: What does a clock speed of 2.5 GHz mean? | The clock ticks 2.5 billion times every second.
Q: Why might doubling the number of cores not halve a program's running time? | Part of the program may have to run in sequence on one core, and cores share memory and cache.
M1#computing-u07-04-q1@1: What does a clock speed of 3 GHz mean? | The processor's clock ticks 3 billion times each second | The processor completes 3 million instructions per second | The processor has 3 gigabytes of cache memory on the chip | The processor can run 3 separate programs at the same time | Hertz counts cycles per second and giga means billion; it says nothing about cache or the number of programs.
M2#computing-u07-04-q2@2: A task needs 9 billion clock cycles. How long does it take on a 3 GHz single-core processor? | 3 seconds | 27 seconds | 0.33 seconds | 6 seconds | Time = cycles ÷ clock speed = 9 billion ÷ 3 billion per second = 3 seconds.
TF1#computing-u07-04-q3@2: Doubling the number of cores always halves the time a program takes to run. | false | Only the parts of a program written to run in parallel speed up; the serial part takes as long as before.
M3#computing-u07-04-q4@3: Half of a program's running time is spent on work that can't be split up. What is the greatest speed-up 8 cores can give? | Less than 2 times | Exactly 8 times | Exactly 4 times | About 6 times | Even if the parallel half took no time, the serial half remains, so the speed-up is under 2: 1 ÷ (0.5 + 0.5 ÷ 8) ≈ 1.8.
SA3#computing-u07-04-q5@2,3: A gamer is choosing between processor A (4 cores, 4.5 GHz, 16 MB cache) and processor B (8 cores, 3.0 GHz, 32 MB cache) to play an older game that uses only one core. Evaluate which they should choose. | The game uses one core, so processor B's extra cores would sit idle and give no benefit to the game. What matters most is how fast one core runs: processor A's clock speed of 4.5 GHz is 50% higher than B's 3.0 GHz, so each core completes more instructions per second. B's larger cache would give more cache hits and help somewhat, but cache gives diminishing returns and is unlikely to make up the large clock speed gap. A is likely to run this game faster; B would be the better choice only for software that uses many cores, such as video encoding. | Recognises extra cores are unused ; Clock speed decides single-core speed ; Compares 4.5 and 3.0 GHz ; Considers the effect of B's larger cache ; Reaches a justified recommendation

## RISC, CISC and parallel processors
LV: A level · Evaluation
S: Processors differ in how many and how complex their instructions are, from reduced instruction set (RISC) designs to complex instruction set (CISC) ones, and in how many things they can work on at once. These choices decide power use, speed and where each processor is found.
O: Compare RISC and CISC processors and the trade-offs between them
O: Explain how pipelining speeds up execution and why branches reduce the gain
O: Describe multicore, GPU and other parallel processing and evaluate their uses
H: RISC and CISC
P: A **CISC** (complex instruction set computer) processor has a large set of instructions, many of variable length and some that take many clock cycles, including instructions that work directly on values in memory. Programs need fewer instructions, but the circuitry is complex, often using microcode to break instructions into steps. Intel and AMD x86 processors are CISC.
P: A **RISC** (reduced instruction set computer) processor has a small set of simple, fixed-length instructions, most taking one clock cycle. Only load and store instructions access memory; everything else works on its many general-purpose registers. Programs need more instructions and the compiler does more work, but the simpler hardware uses fewer transistors and less power and is easy to pipeline. ARM and RISC-V are RISC.
E: time per program = instructions per program × cycles per instruction × time per cycle :: CISC reduces the first term; RISC reduces the second
X: Multiply the values at memory locations 2:3 and 5:2 and store the result in 2:3.
> CISC: one instruction, MULT 2:3, 5:2, loads both values, multiplies them and stores the result, taking several clock cycles.
> RISC: LOAD A, 2:3 and LOAD B, 5:2 bring the values into registers.
> PROD A, B multiplies the registers in one cycle, and STORE 2:3, A writes the result back.
> RISC needs four instructions and more program memory, but each is simple and one cycle long, so they pipeline well.
K: RISC trades more instructions per program for fewer cycles per instruction and simpler, lower-power hardware; CISC trades complex hardware for shorter programs.
H: Pipelining and parallel processing
P: **Pipelining** overlaps the stages of successive instructions: while one is executed, the next is decoded and the one after is fetched, so in the best case an instruction finishes every cycle. A branch spoils this: if the jump is taken, the instructions already fetched after it are wrong and the pipeline must be **flushed**. Processors use branch prediction to guess which way branches go.
- **Multicore** processors run separate instruction streams on separate cores (multiple instruction, multiple data, MIMD).
- A **GPU** has thousands of simple cores that apply the same instruction to many data items at once (single instruction, multiple data, SIMD). It suits graphics, machine learning and simulations, but not branching, sequential code.
- **Array** and **vector** processors also apply one operation to many values at once; desktop processors include SIMD instructions for this.
- Parallel software is harder to write: tasks must be split, shared data protected and results combined.
!: Thinking modern x86 processors are purely CISC inside. They decode complex x86 instructions into simple RISC-like micro-operations, which are pipelined internally.
EV: established | ARM's RISC designs power nearly all smartphones, and Apple has used ARM-based M-series processors in its Mac computers since 2020.
EV: established | Modern x86 processors translate complex instructions into simpler micro-operations before executing them, blurring the RISC and CISC divide.
T: RISC | A processor design with a small set of simple, fixed-length instructions, most completing in one clock cycle
T: CISC | A processor design with a large set of complex, variable-length instructions, some taking many clock cycles
T: Pipelining | Overlapping the fetch, decode and execute stages of successive instructions
SUM: RISC uses simple one-cycle instructions and more of them; CISC uses fewer, more complex instructions and more complex hardware.
SUM: Pipelining, multicore processors and GPUs increase throughput, but branches and sequential code limit the gain.
SRC: Patterson D. A. and Hennessy J. L., Computer Organization and Design: The Hardware/Software Interface, RISC-V edition, 2nd edition, Morgan Kaufmann | secondary | 2020
SRC: OCR, A-level Computer Science H446 specification, section 1.1.2 "Types of processor" | standard | 2015
Q: Why are RISC processors easier to pipeline? | Their instructions are the same length and mostly take one cycle, so the stages line up evenly.
Q: What kind of task suits a GPU? | One that applies the same operation to large amounts of data at once, such as rendering pixels.
M1#computing-u07-05-q1@1: Which is a feature of RISC processors? | A small set of simple instructions, most taking one clock cycle | A large set of complex instructions of variable length | Instructions that can operate directly on values in memory | Fewer instructions per program than an equivalent CISC design | RISC keeps instructions simple and uniform; the other options describe CISC.
M2#computing-u07-05-q2@2: Why does a branch instruction reduce the benefit of pipelining? | Instructions fetched after it may be wrong and must be discarded | The branch must wait until the cache has been completely emptied | Branch instructions can only be executed by a GPU core | The pipeline must be widened to hold the new target address | If the branch is taken, the instructions already in the pipeline came from the wrong place, so it is flushed and refilled.
TF1#computing-u07-05-q3@2: A GPU is well suited to tasks that apply the same operation to large amounts of data at once. | true | Its many simple cores work in a SIMD style, ideal for graphics and matrix calculations.
M3#computing-u07-05-q4@3: A battery-powered fitness tracker needs a processor. Which reason best supports choosing a RISC design? | Simpler circuitry needs fewer transistors and less power | Complex instructions make its programs shorter in memory | Variable-length instructions are easier to pipeline | A larger instruction set makes compiling much simpler | Low power is the priority; RISC's simple hardware delivers it. The other reasons are false or describe CISC.
SA3#computing-u07-05-q5@2,3: Compare RISC and CISC processors and explain why RISC processors are easier to pipeline. | CISC processors have many complex, variable-length instructions, some accessing memory directly and taking several cycles, so programs are shorter but the hardware is complex and uses more power. RISC processors have a small set of simple, fixed-length instructions, mostly one cycle each, with only load and store accessing memory; programs are longer and the compiler does more, but the hardware is simpler and uses less power. Pipelining overlaps fetch, decode and execute of successive instructions; because RISC instructions are the same length and take the same time, each stage takes one cycle and instructions flow through evenly, whereas variable-length, multi-cycle CISC instructions make the stages uneven and stall the pipeline. | Describes CISC: complex, variable length, multi-cycle ; Describes RISC: simple, fixed length, one cycle ; Trade-off in program length or compiler work ; Trade-off in hardware or power ; Explains uniform instructions make pipeline stages even

## RAM and ROM
LV: GCSE · Foundation
S: Main memory is made of RAM, which holds whatever the computer is running right now and loses it when the power goes, and ROM, which keeps the instructions a computer needs to start up. Their differences explain why a computer has both.
O: Describe the purpose of RAM and ROM in a computer system
O: Compare RAM and ROM in terms of volatility and whether they can be written
O: Compare dynamic and static RAM and explain where each is used
H: Main memory
P: **RAM** (random access memory) holds the operating system, the programs that are open and the data they are using. The processor can read or write any location directly, in about the same time, which is what "random access" means. RAM is **volatile**: its contents are lost when the power is switched off, so anything to be kept must be saved to secondary storage.
P: **ROM** (read-only memory) is **non-volatile**: it keeps its contents without power. It holds the **firmware** that starts the computer, such as the BIOS or UEFI, including the **bootstrap loader**, the small program that tests the hardware and loads the operating system from storage into RAM. In normal use it is only read. Modern "ROM" chips are usually flash memory, so the firmware can be updated.
X: Follow what happens to RAM and ROM when a laptop is switched on, used and switched off.
> At power-on RAM holds nothing useful, so the processor starts by running the firmware stored in ROM.
> The firmware checks the hardware (the power-on self-test) and the bootstrap loader copies the operating system from the SSD into RAM.
> When the user opens a spreadsheet, the program and the file are copied from the SSD into RAM, where the processor works on them.
> When the laptop is switched off, everything in RAM is lost; the ROM still holds the firmware, and saved files stay on the SSD.
K: RAM is volatile read-write memory holding whatever is running now; ROM is non-volatile memory holding the instructions needed to start the computer.
H: Types of RAM and ROM
- **Dynamic RAM** (DRAM) stores each bit as charge in a tiny capacitor that leaks, so it is refreshed thousands of times a second. It is cheap and dense, so it is used for main memory.
- **Static RAM** (SRAM) stores each bit in a circuit of transistors that holds its state without refreshing. It is much faster but larger and more expensive per bit, so it is used for cache.
- **PROM** can be written once; **EPROM** can be erased with ultraviolet light; **EEPROM** and **flash** can be erased electrically, which is how firmware updates work.
- More RAM lets more programs and data be held at once, so the computer relies less on slow virtual memory.
!: Calling an SSD or a USB stick "ROM". These use flash memory as secondary storage; ROM is the chip that holds the start-up firmware, and RAM and ROM are both primary memory.
EV: established | DRAM must be refreshed periodically because its capacitors leak charge; SRAM does not need refreshing, which is one reason it is faster.
EV: established | Most modern computers store their firmware in flash memory, so it can be updated after manufacture.
T: Volatile | Describes memory that loses its contents when the power is switched off
T: RAM | Random access memory: volatile read-write main memory holding the programs and data in use
T: ROM | Read-only memory: non-volatile memory holding firmware such as the bootstrap loader
SUM: RAM is volatile and read-write; it holds the operating system, programs and data currently in use.
SUM: ROM is non-volatile and holds the firmware that starts the computer; DRAM is used for main memory and SRAM for cache.
SRC: OCR, GCSE Computer Science J277 specification, section 1.2.1 "Primary storage (memory)" | standard | 2020
SRC: Harris D. M. and Harris S. L., Digital Design and Computer Architecture, 2nd edition, Morgan Kaufmann, section 5.5 "Memory arrays" | secondary | 2012
Q: Why does a computer need ROM? | To hold the firmware and bootstrap loader, which must survive with the power off so the computer can start.
Q: Which type of RAM is used for cache, and why? | Static RAM, because it is faster and needs no refreshing.
M1#computing-u07-06-q1@1: Which describes RAM? | Volatile memory that can be read and written | Non-volatile memory that holds the boot program | Non-volatile storage that keeps saved files | Volatile memory that can only be read | RAM loses its contents without power and is constantly read and written; the boot program lives in ROM.
M2#computing-u07-06-q2@2: Why is the bootstrap loader stored in ROM rather than RAM? | ROM keeps its contents when the power is off | ROM is much faster to read than RAM is | RAM is too small to hold the bootstrap loader | ROM can be rewritten by any program at any time | At power-on RAM is empty, so the start-up instructions must be in non-volatile memory.
TF1#computing-u07-06-q3@1: The contents of RAM are lost when the power is switched off. | true | RAM is volatile, which is why work must be saved to secondary storage.
M3#computing-u07-06-q4@3: Which memory is most suitable for a processor's cache? | Static RAM, as it is fast and needs no refreshing | Dynamic RAM, as it is cheap and holds a lot | Flash memory, as it keeps data with no power | Mask ROM, as the cache's contents never change | Cache must be as fast as possible; SRAM is fast because it doesn't need refreshing, and its high cost matters less in small amounts.
SA3#computing-u07-06-q5@2,3: Compare RAM and ROM, explaining what each is used for in a desktop computer. | Both are primary memory that the processor can access directly. RAM is volatile, so its contents are lost when the power is switched off, and it can be read and written; it holds the operating system, open programs and the data they are using. ROM is non-volatile, keeping its contents without power, and in normal use is only read; it holds the firmware, such as the BIOS or UEFI and the bootstrap loader, which tests the hardware and loads the operating system into RAM when the computer starts. RAM is much larger than ROM, typically gigabytes compared with megabytes. | RAM volatile, ROM non-volatile ; RAM read-write, ROM read-only ; RAM holds OS, programs and data in use ; ROM holds firmware or bootstrap loader ; Explains why the boot program needs non-volatile memory

## Cache and virtual memory
LV: GCSE · Application
S: Cache is a small, very fast memory that keeps the processor supplied, and virtual memory is space on secondary storage used when RAM runs out. Both stretch the memory a computer has, but one speeds it up and the other only keeps it running.
O: Explain the purpose of cache memory and its levels
O: Explain cache hits and misses, locality, and calculate average memory access time
O: Explain why virtual memory is needed and evaluate its effect on performance
H: Cache memory
P: Main memory is far slower than the processor: reading DRAM can take around 100 clock cycles. **Cache** is a small amount of fast static RAM on the processor chip that holds copies of recently used instructions and data. The processor checks the cache first. If the item is there, a **cache hit**, it is returned in a few cycles; if not, a **cache miss**, it is read from RAM and a whole block (a **cache line**, often 64 bytes) is copied into the cache.
- **Level 1** cache is the smallest and fastest, private to each core and usually split into instruction and data caches.
- **Level 2** is larger and slightly slower; **level 3** is larger again, several megabytes, and shared by all cores.
- Cache works because of **locality**: programs tend to reuse recent items (temporal locality) and use items near recent ones (spatial locality), such as the next element of an array or the next instruction.
E: average access time = hit time + miss rate × miss penalty
X: A cache has a hit time of 1 ns and a miss penalty of 100 ns. Find the average access time for hit rates of 95% and 98%.
> At 95% the miss rate is 0.05, so the average is 1 + 0.05 × 100 = 6 ns.
> At 98% the miss rate is 0.02, so the average is 1 + 0.02 × 100 = 3 ns.
> Raising the hit rate by just 3 percentage points halves the average access time.
> This is why a larger cache, which gives more hits, can speed up a processor noticeably.
K: Cache works because programs reuse recent data and nearby addresses; a small rise in the hit rate can cut the average memory access time sharply.
H: Virtual memory
P: When RAM is full, the operating system uses part of secondary storage as **virtual memory**. Sections of programs or data not currently needed are moved from RAM to storage, freeing space, and moved back when they are needed. This lets more programs be open than RAM alone could hold.
P: Secondary storage is thousands of times slower than RAM: an SSD responds in tens of microseconds and a hard disk in milliseconds, against tens of nanoseconds for RAM. If the computer keeps swapping the same data in and out, it spends more time moving data than running programs, which is called **disk thrashing**. Adding more RAM reduces the need for virtual memory and is the usual fix.
!: Thinking virtual memory makes a computer faster. It only lets it keep running when RAM is full; using it slows the computer down. Cache is the memory that speeds it up.
EV: established | Typical latencies are a few cycles for level 1 cache, tens of cycles for level 3 and around a hundred or more for main memory, so cache hit rates strongly affect performance.
EV: established | Heavy use of virtual memory on a hard disk can cause thrashing, where the system spends most of its time swapping data.
T: Cache hit | When the data or instruction the processor needs is found in the cache
T: Virtual memory | Part of secondary storage used as an extension of RAM when RAM is full
T: Disk thrashing | Severe slowdown caused by repeatedly swapping data between RAM and secondary storage
SUM: Cache is fast SRAM holding copies of recently used items; levels 1, 2 and 3 trade speed for size.
SUM: Virtual memory uses secondary storage when RAM is full; it prevents failure but is slow, and more RAM is the cure.
SRC: Hennessy J. L. and Patterson D. A., Computer Architecture: A Quantitative Approach, 6th edition, Morgan Kaufmann, chapter 2 "Memory Hierarchy Design" | secondary | 2017
SRC: OCR, GCSE Computer Science J277 specification, section 1.2.1 "Primary storage (memory)" | standard | 2020
Q: What is a cache miss? | When the item the processor needs isn't in the cache, so it must be fetched from slower main memory.
Q: When is virtual memory used? | When RAM is full: part of secondary storage holds data that would otherwise need RAM.
M1#computing-u07-07-q1@1: Why does a processor have cache memory? | To keep copies of frequently used data close to the processor | To store files permanently when the power is switched off | To extend RAM by using space on the hard disk or SSD | To hold the bootstrap loader that starts the computer | Cache is fast memory near the processor that cuts waiting for RAM; extending RAM onto storage is virtual memory.
M2#computing-u07-07-q2@2: A cache has a hit time of 2 ns, a miss penalty of 80 ns and a hit rate of 90%. What is the average access time? | 10 ns | 8 ns | 9.8 ns | 82 ns | The miss rate is 10%, so the average is 2 + 0.1 × 80 = 2 + 8 = 10 ns.
TF1#computing-u07-07-q3@2: Using virtual memory makes a computer run faster than adding more RAM would. | false | Secondary storage is far slower than RAM, so relying on virtual memory slows the computer; more RAM avoids it.
M3#computing-u07-07-q4@3: A program reads a large array one element after another. Why does this usually give a high cache hit rate? | Each miss loads a whole cache line, so the next elements are already cached | Arrays are always stored in cache rather than in main memory | The processor turns the cache off for large arrays to save time | Reading in order lets the program bypass main memory entirely | Spatial locality: a miss brings in a whole line of neighbouring elements, so the following reads hit.
SA3#computing-u07-07-q5@2,3: A computer slows down badly when a user has many applications open. Explain why, referring to virtual memory, and evaluate whether to fit more RAM or a faster SSD. | With many applications open, RAM fills up, so the operating system moves sections of programs and data that aren't in use to virtual memory on secondary storage. Whenever those sections are needed they must be swapped back in, pushing others out. Secondary storage is far slower than RAM, so the processor waits, and if swapping happens constantly the computer thrashes. More RAM tackles the cause: everything fits in RAM and little swapping is needed. A faster SSD would make each swap quicker, which helps a little, especially if the computer has a hard disk, but swapping would still be much slower than RAM. So more RAM is the better upgrade, though an SSD also speeds up loading programs. | RAM full with many applications ; Data swapped to and from secondary storage ; Storage much slower than RAM, causing thrashing ; More RAM reduces swapping ; Justified evaluation of the SSD option

## Secondary storage
LV: GCSE · Evaluation
S: Secondary storage keeps programs and files when the power is off, using magnetic, optical or solid-state technology. Each balances capacity, speed, portability, durability, reliability and cost differently, so the right choice depends on the job.
O: Explain why computers need secondary storage
O: Describe how magnetic, optical and solid-state storage work
O: Evaluate the most suitable storage for a scenario using capacity, speed, portability, durability, reliability and cost
H: Why secondary storage?
P: RAM is volatile and relatively small, so a computer needs **secondary storage**: non-volatile storage that holds the operating system, applications and users' files permanently. The processor can't access it directly; data is copied into RAM before it is used.
H: Three technologies
- **Magnetic** hard disk drives store bits as magnetised regions on spinning platters, read and written by heads on a moving arm. They are cheap per terabyte and hold a lot, but are slower, use more power and can be damaged by knocks because of the moving parts. **Magnetic tape** is cheaper still and used for archives, but it must be read in sequence.
- **Solid-state** drives and memory cards use **flash memory**, trapping charge in transistor cells. With no moving parts they are fast, silent, robust and low-power, but cost more per terabyte, and each cell survives a limited number of writes, so controllers use **wear levelling** to spread writes evenly.
- **Optical** discs store data as pits and lands read by a laser: a CD holds about 700 MB, a DVD 4.7 GB and a single-layer Blu-ray 25 GB. They are cheap and portable but slow, small by modern standards and easily scratched.
X: A photographer has 2,000 photos of 4 MB each and needs a portable backup to post to a client. Compare DVDs with a USB flash drive.
> Total size: 2,000 × 4 MB = 8,000 MB = 8 GB.
> DVDs: 8 ÷ 4.7 ≈ 1.7, so two DVDs are needed; they are cheap but slow to write and easily scratched in the post.
> A 32 GB USB flash drive holds everything with room to spare, is small and robust and has no moving parts.
> The flash drive is the better choice: it is more durable and convenient, and its higher cost is still small.
K: Choose secondary storage by weighing capacity, speed, portability, durability, reliability and cost against what the device is for.
H: Matching storage to the task
- A laptop: solid state, for speed, durability when carried and low power use.
- A cheap home media server: magnetic hard drives, for the most capacity per pound.
- Long-term archives of rarely read data: magnetic tape or cloud storage, which itself runs on large numbers of hard drives and SSDs.
- Distributing films or software physically: optical discs, which are cheap to mass-produce.
!: Thinking SSDs never wear out. Flash cells endure a limited number of program and erase cycles; wear levelling makes this rarely a problem in normal use, but it is a real limit.
EV: established | Flash memory cells endure a limited number of program and erase cycles, which SSD controllers manage with wear levelling.
EV: established | Magnetic tape is still widely used for large-scale archives because of its low cost per terabyte and long shelf life.
T: Secondary storage | Non-volatile storage that keeps programs and data permanently, outside main memory
T: Solid-state storage | Storage using flash memory with no moving parts
T: Optical storage | Storage on discs read and written with a laser, such as CDs, DVDs and Blu-ray discs
SUM: Secondary storage is non-volatile and holds the OS, applications and files when the power is off.
SUM: Magnetic is cheap and large, solid state is fast and robust, optical is cheap and portable but small and slow.
SRC: OCR, GCSE Computer Science J277 specification, section 1.2.2 "Secondary storage" | standard | 2020
SRC: AQA, GCSE Computer Science 8525 specification, section 3.4.5 "Systems architecture" | standard | 2020
Q: Why are SSDs more suitable than hard disks for laptops? | They have no moving parts, so they are more robust when moved, and they are faster and use less power.
Q: What is wear levelling? | Spreading writes evenly across flash memory cells so that no cells wear out early.
M1#computing-u07-08-q1@1: Which type of storage uses a laser to read data? | Optical | Magnetic | Solid state | Flash memory | Optical discs store pits and lands that a laser reads; magnetic uses heads and solid state uses flash.
M2#computing-u07-08-q2@2: A video editor needs 4 TB of fast storage in a laptop carried around every day. Which is the best choice? | A solid-state drive, with no moving parts | A magnetic hard drive, cheapest per terabyte | Blu-ray discs, cheap and easily portable | Magnetic tape, which holds the most data | Speed and durability on the move favour solid state; a hard drive is cheaper but slower and vulnerable to knocks.
TF1#computing-u07-08-q3@3: Solid-state drives can be written to an unlimited number of times. | false | Each flash cell survives a limited number of program and erase cycles; wear levelling spreads the writes.
M3#computing-u07-08-q4@3: A company must keep 500 TB of records for 10 years and will rarely read them. Which is the most cost-effective medium? | Magnetic tape | Solid-state drives | Blu-ray discs | USB flash drives | Tape has the lowest cost per terabyte and a long shelf life; slow sequential access doesn't matter for rarely read archives.
SA3#computing-u07-08-q5@2,3: Evaluate whether a school should use magnetic hard disks or solid-state drives in its file server, which stores pupils' work. | A file server needs large capacity, reliability and reasonable speed, and it stays in one place. Magnetic hard disks give far more capacity per pound, so the school could afford more storage and spare drives for backup. SSDs are much faster, which helps when many pupils open files at once at the start of a lesson, and have no moving parts, but cost more per terabyte. Because the server isn't moved, the SSD's resistance to knocks matters less. A sensible choice is hard disks for bulk storage, perhaps with an SSD for the operating system or frequently used files, and either way regular backups. | Identifies the server's needs ; Hard disk: cheaper per terabyte and larger ; SSD: faster access for many users ; Notes durability matters less for a fixed server ; Justified conclusion

## Machine code and assembly language
LV: GCSE · Application
S: Machine code is the binary instructions a processor actually executes, and assembly language writes the same instructions as short words called mnemonics. Both are low-level languages: tied to one processor family, hard to write but giving complete control of the hardware.
O: Explain what machine code is and why it is specific to a processor family
O: Describe assembly language and translate simple assembly instructions into machine code
O: Evaluate when low-level languages are used instead of high-level languages
H: Machine code
P: A processor understands only binary. Each **machine code** instruction is a pattern of bits made of an **opcode**, saying what to do, and usually an **operand**, saying what to do it to, such as a value or a memory address. The set of instructions a processor understands is its **instruction set**, which is fixed by its design: x86 machine code won't run on an ARM processor.
H: Assembly language
P: **Assembly language** replaces each binary opcode with a **mnemonic**, such as LDA for load or ADD for add, and lets programmers use labels instead of raw addresses. Each assembly instruction corresponds to exactly one machine code instruction (a one-to-one mapping), and a program called an **assembler** translates it. Assembly is still specific to one processor family.
X: A simple 8-bit processor uses a 4-bit opcode then a 4-bit address, with LOAD = 0001, ADD = 0010, STORE = 0011 and HALT = 0000. Translate LOAD 12, ADD 13, STORE 14, HALT into machine code.
> LOAD 12: opcode 0001 and 12 = 1100, giving 0001 1100.
> ADD 13: opcode 0010 and 13 = 1101, giving 0010 1101.
> STORE 14: opcode 0011 and 14 = 1110, giving 0011 1110.
> HALT: 0000 0000. Each assembly line became exactly one machine code instruction.
K: Assembly language uses mnemonics that map one-to-one onto machine code instructions; both are specific to one processor family.
H: When are low-level languages used?
- **Advantages**: direct control of hardware and registers, and code that can be very fast and compact, which suits device drivers, parts of operating systems, embedded systems with tiny memories and time-critical routines.
- **Disadvantages**: programs are long, hard to read, write and debug, and must be rewritten for a different processor.
- High-level languages such as Python are portable, quicker to write and easier to maintain, with one statement becoming many machine code instructions; most software is written in them.
- The AQA A level assembly language uses mnemonics such as LDR, STR, ADD, SUB, MOV, CMP, B, BEQ, AND, ORR, EOR, MVN, LSL, LSR and HALT.
!: Thinking assembly language is portable because it is not binary. The mnemonics stand for one processor's own instructions, so the program only runs on that family.
EV: established | Each processor family has its own instruction set, so machine code and assembly written for one, such as x86, do not run on another, such as ARM.
EV: established | Low-level code is still used where direct hardware control or very small, fast code is essential, such as in device drivers, boot code and microcontrollers.
T: Machine code | Binary instructions that a processor executes directly
T: Opcode | The part of an instruction that specifies the operation to be performed
T: Mnemonic | A short abbreviation in assembly language, such as ADD, that stands for an opcode
SUM: Machine code is binary opcodes and operands from a processor's own instruction set.
SUM: Assembly uses mnemonics with a one-to-one mapping to machine code; it gives full control but is hard to write and not portable.
SRC: AQA, A-level Computer Science 7517 specification, section 4.6.2 "Classification of programming languages" | standard | 2015
SRC: OCR, GCSE Computer Science J277 specification, section 2.5.1 "Languages" | standard | 2020
Q: What are the two parts of a machine code instruction? | The opcode (the operation) and the operand (the data or address it acts on).
Q: Why won't a program assembled for ARM run on an x86 processor? | Each processor family has its own instruction set, so the binary opcodes mean different things.
M1#computing-u07-09-q1@1: What is a mnemonic in assembly language? | A short code, such as ADD, that stands for an opcode | A binary pattern that the processor executes directly | A named variable stored by a high-level language | The memory address at which a program begins | Mnemonics are human-readable abbreviations for opcodes; the binary pattern itself is machine code.
M2#computing-u07-09-q2@2: Using a 4-bit opcode then a 4-bit address, with LOAD = 0001, ADD = 0010 and STORE = 0011, what is the machine code for ADD 9? | 0010 1001 | 1001 0010 | 0010 0101 | 0001 1001 | The opcode for ADD, 0010, comes first, then 9 in binary, 1001.
TF1#computing-u07-09-q3@2: An assembly language program written for an ARM processor will run unchanged on an x86 processor. | false | Assembly maps one-to-one onto one processor family's machine code, so it must be rewritten for a different instruction set.
M3#computing-u07-09-q4@3: Which task most justifies writing code in assembly language today? | A short device driver routine that must set hardware registers directly | A school database recording pupils' attendance over several years | A website that must run on phones, tablets and desktop computers | A data analysis script that several people will change often | Direct hardware control is where assembly earns its cost; the others need portability or maintainability, which high-level languages give.
SA3#computing-u07-09-q5@2,3: Compare machine code, assembly language and a high-level language for writing a program for a small microcontroller with 2 KB of memory. | Machine code is the binary the processor executes; writing it directly is extremely slow and error-prone, so it is almost never done by hand. Assembly language uses mnemonics with a one-to-one mapping to machine code, so the programmer controls exactly which instructions and registers are used; this produces very compact, fast code that fits in 2 KB and can control the hardware directly, but it is hard to write, debug and maintain, and is tied to this processor. A high-level language such as C is quicker to write, easier to read and portable, but the compiled code may be larger and give less control. With only 2 KB, assembly, or C with small assembly routines, is justified. | Machine code is binary, impractical to write ; Assembly maps one-to-one and gives control ; Assembly is compact or fast but hard to maintain ; High-level is easier and portable but larger ; Justified choice for 2 KB

## Addressing modes
LV: A level · Application
S: An instruction's operand can be a value to use, the address of a value, the address of an address, or an address to be adjusted by a register. These addressing modes decide how the processor finds its data, and they make constants, pointers and arrays possible in machine code.
O: Describe immediate, direct, indirect and indexed addressing
O: Trace the value loaded by an instruction in each addressing mode
O: Explain why each addressing mode is useful
H: Immediate and direct
P: In **immediate addressing** the operand is the value itself. In AQA's assembly language this is shown with a hash: LDR R1, #5 puts the number 5 into register R1. It is fast, because no memory access is needed for the data, and is used for constants.
P: In **direct addressing** the operand is the memory address where the value is stored: LDR R1, 5 loads whatever is held at address 5. It is used for variables at fixed addresses, but the size of the operand field limits which addresses can be reached.
H: Indirect and indexed
P: In **indirect addressing** the operand is an address whose contents are themselves the address of the value. The processor reads memory twice. Because a whole memory location can hold a longer address than the operand field, this reaches more of memory, and it is how pointers work.
P: In **indexed addressing** the address used, the **effective address**, is the operand plus the contents of an **index register**. Incrementing the index register in a loop steps through consecutive locations, which is how an array is processed.
E: indexed addressing: effective address = operand + contents of the index register
X: Address 20 holds 35, address 22 holds 14, address 35 holds 8 and the index register holds 2. What does LOAD 20 put in the accumulator in each mode?
> Immediate: the operand is the value, so the accumulator gets 20.
> Direct: the operand is an address, so the accumulator gets the contents of address 20, which is 35.
> Indirect: address 20 holds 35, which is treated as an address; address 35 holds 8, so the accumulator gets 8.
> Indexed: the effective address is 20 + 2 = 22, so the accumulator gets 14.
K: Immediate uses the operand as the value; direct uses it as the address; indirect uses it as the address of the address; indexed adds the index register to it.
- **Relative addressing**, used by many branch instructions, gives an address as an offset from the program counter, so code works wherever it is loaded in memory.
!: Confusing immediate and direct. LDR R1, #20 loads the number 20; LDR R1, 20 loads whatever is stored at address 20.
EV: established | Indexed addressing supports array access, because adding an index register to a base address reaches successive elements.
EV: established | Indirect addressing lets an instruction with a short operand field reach addresses that the field alone could not represent.
T: Addressing mode | The way an instruction's operand is interpreted to find the data
T: Effective address | The memory address actually used once the addressing mode has been applied
T: Index register | A register whose contents are added to the operand in indexed addressing
SUM: Immediate gives the value; direct gives its address; indirect gives the address of its address.
SUM: Indexed addressing adds an index register to the operand, making it ideal for stepping through arrays.
SRC: AQA, A-level Computer Science 7517 specification, section 4.7.3.4 "Addressing modes" | standard | 2015
SRC: OCR, A-level Computer Science H446 specification, section 1.2.4 "Types of programming language" | standard | 2015
Q: In direct addressing, what does the operand hold? | The memory address where the data is stored.
Q: How is the effective address found in indexed addressing? | The operand is added to the contents of the index register.
M1#computing-u07-10-q1@1: In immediate addressing, what does the operand hold? | The actual value to be used | The address of the value | The address of the value's address | An offset for the index register | Immediate means the data is in the instruction itself, so no memory access is needed to find it.
M2#computing-u07-10-q2@2: Address 40 holds 60 and address 60 holds 15. What does LOAD 40 put in the accumulator using indirect addressing? | 15 | 60 | 40 | 100 | Address 40 holds 60, which is used as the address; address 60 holds 15. Direct addressing would give 60.
TF1#computing-u07-10-q3@2: Indexed addressing is useful for stepping through the elements of an array in a loop. | true | Incrementing the index register moves the effective address to the next element each time round the loop.
M3#computing-u07-10-q4@3: The index register holds 5, address 100 holds 3 and address 105 holds 7. What does the indexed instruction LOAD 100 put in the accumulator? | 7 | 3 | 105 | 12 | The effective address is 100 + 5 = 105, which holds 7. Using 3 forgets the index register; 12 adds values instead of addresses.
SA3#computing-u07-10-q5@2,3: An instruction has an 8-bit operand field but memory has 65,536 locations. Explain how indirect addressing lets the instruction use data anywhere in memory, and why indexed addressing helps with arrays. | An 8-bit operand can only represent addresses 0 to 255 directly. With indirect addressing, the operand gives one of those addresses, and that memory location holds a full 16-bit address, which can be any of the 65,536 locations; the processor reads it and then fetches the data from that address. With indexed addressing the effective address is the operand plus the index register. The operand gives the start of the array and the index register the position, so incrementing the index register in a loop accesses each element in turn with the same instruction. | 8 bits reach only 256 addresses ; Indirect: location holds the full address ; Two memory reads to reach the data ; Indexed: operand plus index register ; Incrementing the index steps through the array

## The Little Man Computer
LV: A level · Application
S: The Little Man Computer (LMC) is a simple model of a von Neumann processor with 100 memory locations and about ten instructions. Writing and tracing LMC programs shows how loops and decisions are built from loads, stores and branches.
O: Describe the parts of the LMC and its instruction set
O: Trace an LMC program and give its output
O: Write LMC programs that use input, output, selection and iteration
H: The model
P: The LMC has 100 memory locations called mailboxes, numbered 00 to 99, which hold both instructions and data. It has an **accumulator** for calculations, a **program counter**, an inbox for input and an outbox for output. Each instruction is a three-digit number: the first digit is the opcode and the other two are a mailbox address.
- ADD (1xx) and SUB (2xx): add or subtract the value in mailbox xx to or from the accumulator.
- STA (3xx): store the accumulator in mailbox xx. LDA (5xx): load mailbox xx into the accumulator.
- BRA (6xx): always branch to xx. BRZ (7xx): branch if the accumulator is zero. BRP (8xx): branch if the accumulator is zero or positive.
- INP (901): input a value into the accumulator. OUT (902): output the accumulator. HLT (000): stop.
- DAT is not an instruction but tells the assembler to reserve a mailbox, optionally with a starting value, and a label names it.
X: This program outputs the larger of two inputs: INP, STA A, INP, STA B, SUB A, BRP BBIG, LDA A, OUT, HLT, then BBIG LDA B, OUT, HLT, with A DAT and B DAT at the end. Trace it with inputs 7 and 12.
> INP and STA A store 7 in A; INP and STA B store 12 in B, leaving 12 in the accumulator.
> SUB A gives 12 − 7 = 5. This is positive, so BRP BBIG branches.
> At BBIG, LDA B loads 12, OUT outputs 12 and HLT stops.
> With inputs 9 and 4, SUB A gives 4 − 9 = −5, so there is no branch; LDA A loads 9 and it is output.
K: LMC programs store values with STA, fetch them with LDA, and build decisions and loops from BRA, BRZ and BRP, which change the program counter.
H: Loops
P: A loop is a branch back to an earlier instruction. This countdown inputs a number and outputs every value down to 0: INP, then LOOP OUT, SUB ONE, BRP LOOP, HLT, with ONE DAT 1. With input 3 it outputs 3, 2, 1 and 0. After 0 is output, subtracting 1 makes the accumulator −1, BRP doesn't branch, and the program halts.
- Put HLT before the DAT lines, or the processor will try to execute the data as instructions, because the LMC, like any von Neumann machine, can't tell instructions from data.
- BRZ suits counting to an exact value; BRP suits "while not yet negative" loops.
!: Thinking BRP branches only on positive values. It branches when the accumulator is zero or positive, which changes how many times a loop runs.
EV: established | The Little Man Computer was devised by Stuart Madnick at MIT in 1965 as a teaching model of the von Neumann architecture.
EV: established | In the LMC, as in a real von Neumann computer, instructions and data share the same memory.
T: Mailbox | One of the LMC's 100 memory locations, numbered 00 to 99
T: BRP | The LMC instruction that branches if the accumulator is zero or positive
T: DAT | An assembler directive that reserves a mailbox for data, optionally with a starting value
SUM: The LMC has 100 mailboxes, an accumulator and a program counter; instructions are three digits, an opcode and an address.
SUM: Selection and loops are built from BRA, BRZ and BRP, and HLT must come before the data.
SRC: Englander I., The Architecture of Computer Hardware, Systems Software, and Networking, 5th edition, Wiley | secondary | 2014
SRC: OCR, A-level Computer Science H446 specification, section 1.2.4 "Types of programming language" | standard | 2015
Q: What does BRZ do? | Branches to the given address if the accumulator holds zero.
Q: Why must HLT come before the DAT lines? | Otherwise the program runs on into the data and tries to execute it as instructions.
M1#computing-u07-11-q1@1: Which LMC instruction copies the accumulator into a mailbox? | STA | LDA | OUT | DAT | STA stores the accumulator in memory; LDA does the reverse, and OUT sends it to the outbox.
M2#computing-u07-11-q2@2: Mailbox 50 holds 8 and the accumulator holds 3. What does the accumulator hold after SUB 50? | −5 | 5 | 11 | 8 | SUB takes the mailbox's value from the accumulator: 3 − 8 = −5.
TF1#computing-u07-11-q3@1: BRP branches when the accumulator holds zero. | true | BRP branches when the accumulator is zero or positive; only a negative value stops the branch.
M3#computing-u07-11-q4@3: An LMC program is INP, then LOOP OUT, SUB ONE, BRP LOOP, HLT, with ONE DAT 1. The user inputs 2. What is output? | 2, 1, 0 | 2, 1 | 1, 0 | 2, 1, 0, −1 | It outputs 2, 1 and 0; after 0 the accumulator becomes −1, BRP doesn't branch and the program halts before outputting it.
SA3#computing-u07-11-q5@2,3: Write an LMC program that inputs two numbers and outputs their sum, and explain what each instruction does. | INP inputs the first number into the accumulator. STA FIRST stores it in the mailbox labelled FIRST. INP inputs the second number into the accumulator. ADD FIRST adds the stored first number to it. OUT outputs the accumulator, which is the sum. HLT stops the program. FIRST DAT reserves a mailbox for the first number, after the HLT so it isn't executed. | Inputs and stores the first number ; Inputs the second number ; Uses ADD with the stored mailbox ; Outputs then halts ; DAT after HLT, with explanations

## Embedded systems
LV: GCSE · Foundation
S: An embedded system is a computer built into a larger device to do one job, such as controlling a washing machine or a car's brakes. Embedded systems far outnumber PCs and phones, and their design is shaped by cost, power and reliability.
O: Define an embedded system and give examples
O: Describe the typical characteristics of embedded systems
O: Compare embedded systems with general-purpose computers
H: What makes a system embedded
P: An **embedded system** is a computer system with a dedicated function inside a larger mechanical or electrical system. It is usually built around a **microcontroller**: one chip containing a processor, a small amount of RAM, flash memory or ROM for the program, and input and output connections. The program, called **firmware**, is stored in non-volatile memory and runs as soon as the device is powered on.
- Examples: washing machines, microwave ovens, central heating thermostats, traffic lights, a car's engine management and anti-lock brakes, pacemakers, digital cameras and smart speakers.
- They are often small, cheap, low-power and highly reliable, and many must respond within a fixed time (**real time**).
- They take input from **sensors** and buttons and produce output through **actuators** such as motors, valves and relays, often with only a small display or none.
X: Describe how the embedded system in a smart thermostat works.
> Inputs: a temperature sensor, the user's buttons or app, and a clock.
> Processing: the firmware compares the measured temperature with the target for the current time.
> Output: if the room is too cold, it switches the boiler on through a relay; otherwise it switches it off, and it shows the temperature on a small display.
> This loop repeats every few seconds for years, with no user needing to start or manage a program.
K: An embedded system is a computer system with a dedicated function inside a larger device, usually a microcontroller running fixed firmware.
H: Embedded or general-purpose?
- A general-purpose computer, such as a laptop, runs whatever software the user installs, has a full operating system and large memory and storage, and uses more power.
- An embedded system runs one program for one task, with just the hardware that task needs, so it is cheaper to make in large numbers.
- Many embedded systems are connected to the internet (the Internet of Things), so their firmware can be updated; this also makes security important.
!: Thinking embedded systems can never be updated or never have an operating system. Many get firmware updates, and larger ones run a real-time operating system or a cut-down version of Linux.
EV: established | The great majority of processors manufactured each year are used in embedded systems rather than in personal computers.
EV: established | Since 29 April 2024, UK law under the Product Security and Telecommunications Infrastructure regime has banned universal default passwords on consumer connectable products.
T: Embedded system | A computer system with a dedicated function within a larger mechanical or electrical system
T: Microcontroller | A single chip containing a processor, memory and input and output connections
T: Firmware | Software stored in non-volatile memory that controls a device's hardware
SUM: An embedded system is a dedicated computer inside a larger device, usually a microcontroller running firmware.
SUM: Embedded systems are cheap, small, low-power and reliable; general-purpose computers are flexible but costlier.
SRC: OCR, GCSE Computer Science J277 specification, section 1.1.3 "Embedded systems" | standard | 2020
SRC: UK Parliament, Product Security and Telecommunications Infrastructure Act 2022 | legislation | 2022
Q: What is an embedded system? | A computer system with a dedicated function inside a larger device, such as a washing machine.
Q: Give two typical features of embedded systems. | Any two: dedicated task, small, low cost, low power, reliable, real-time, firmware in non-volatile memory.
M1#computing-u07-12-q1@1: Which is an example of an embedded system? | The controller in a microwave oven | A desktop PC used for homework | A laptop running a web browser | A tablet that installs new apps | The microwave's controller does one dedicated job inside a larger appliance; the others are general-purpose computers.
M2#computing-u07-12-q2@2: Why are embedded systems usually cheaper to make than general-purpose computers? | They need only the hardware for one task | They contain no processor of any kind | They keep their program on a hard disk | They use more memory so they run faster | Being dedicated, they include just enough processing, memory and I/O for their job and are made in large numbers.
TF1#computing-u07-12-q3@2: An embedded system's program is usually stored in non-volatile memory such as flash or ROM. | true | The firmware must survive power-off so the device works as soon as it is switched on.
M3#computing-u07-12-q4@3: A pacemaker monitors a heart and must respond within milliseconds. Which feature of its embedded system matters most? | Reliable real-time response from dedicated firmware | A large display showing the heart rate to the patient | The ability to install new apps chosen by the patient | A fast multicore processor running many programs | Life-critical control needs a guaranteed fast, reliable response; displays, apps and multitasking add nothing to that.
SA3#computing-u07-12-q5@2,3: Using a car's anti-lock braking system as an example, explain what an embedded system is and compare it with a general-purpose computer. | An embedded system is a computer system with a dedicated function inside a larger system. In anti-lock brakes, a microcontroller reads wheel speed sensors many times a second; if a wheel is about to lock, its firmware tells actuators to release and reapply the brake pressure. It does only this, must respond in real time and must be extremely reliable. A general-purpose computer such as a laptop runs many programs chosen by the user, has a full operating system, large memory and storage, and a screen and keyboard. The ABS controller needs none of this, so it is smaller, cheaper and uses less power, but it can't be reprogrammed for other tasks. | Defines an embedded system ; Inputs from sensors and outputs to actuators ; Real-time and reliability needs ; Describes a general-purpose computer ; Compares cost, size, power or flexibility

## Input and output devices
LV: GCSE · Application
S: Input devices capture data from people and the world, and output devices present results or act on the world. Choosing the right ones means matching the data, the environment and the people who will use the system.
O: Classify devices as input or output, and as sensors or actuators
O: Explain how touchscreens, barcode readers and laser printers work
O: Choose and justify input and output devices for a scenario, including for accessibility
H: Input devices
P: An **input device** converts something from the outside world into data the computer can process: a keyboard, mouse, microphone, camera, barcode or QR code reader, card reader or touchscreen. **Sensors** measure physical quantities, such as temperature, light, pressure or movement, and are used in automatic systems.
P: A **capacitive** touchscreen has a grid of transparent electrodes; a finger draws a little charge, changing the capacitance at that point, and the controller calculates the position. It supports multi-touch but doesn't respond to ordinary gloves or a plastic stylus. A **resistive** touchscreen has two flexible layers that touch when pressed, so it works with gloves or any stylus but is less clear and less responsive.
P: A **barcode reader** shines light on the bars; dark bars reflect little and light spaces reflect a lot, and a sensor turns the pattern into the code number. **RFID** readers use radio to read tags without a line of sight, even several at once.
H: Output devices
P: An **output device** presents data: monitors, speakers, printers and headphones. **Actuators** are outputs that cause movement or change in the physical world, such as motors, valves and relays.
P: In a **laser printer**, a laser changes the electrical charge on a rotating drum to form an image of the page; toner powder sticks to the charged pattern, is transferred to the paper and is fused on by heat. It prints quickly and cheaply per page. An **inkjet printer** sprays tiny droplets of ink from a moving head; it is cheaper to buy and good for photos, but slower and dearer per page.
X: Choose input and output devices for a supermarket self-service checkout.
> Inputs: a barcode scanner reads each product's code quickly and accurately; a weighing scale (a sensor) checks the item placed in the bagging area.
> A touchscreen lets customers choose options; a card reader with contactless payment takes payment.
> Outputs: the touchscreen shows items and totals, a speaker gives spoken prompts and warnings, and a thermal printer prints the receipt quickly and quietly.
> Each choice is justified by the data (product codes, weights, payments) and by users who are untrained and in a hurry.
K: Choose devices by the data that must be captured or presented, the environment they will work in and the people who will use them.
- **Accessibility**: screen readers and speech output, Braille displays, voice input, eye-tracking, large-key keyboards and switch access let people with disabilities use computers.
!: Classifying a touchscreen as only an output device. It is both: it displays output and detects touches as input.
EV: established | Capacitive touchscreens detect the change in capacitance caused by a conductive object such as a finger, so they don't respond to ordinary gloves.
EV: established | Assistive input and output devices, such as screen readers, switch access and eye-tracking, enable many disabled people to use computers independently.
T: Sensor | An input device that measures a physical quantity such as temperature, light or pressure
T: Actuator | An output device that causes physical movement or change, such as a motor or valve
T: Capacitive touchscreen | A touchscreen that detects the change in charge caused by a finger
SUM: Input devices capture data and output devices present it; sensors measure and actuators act.
SUM: Devices are chosen to suit the data, the environment and the users, including users with disabilities.
SRC: AQA, A-level Computer Science 7517 specification, section 4.7.4.1 "Input and output devices" | standard | 2015
SRC: OCR, A-level Computer Science H446 specification, section 1.1.3 "Input, output and storage" | standard | 2015
Q: What is the difference between a sensor and an actuator? | A sensor is an input that measures a physical quantity; an actuator is an output that causes movement or change.
Q: Why does a capacitive touchscreen not work with ordinary gloves? | It detects the charge drawn by a conductive finger, and glove material doesn't conduct.
M1#computing-u07-13-q1@1: Which of these is an output device? | Actuator | Sensor | Barcode scanner | Microphone | An actuator, such as a motor, acts on the physical world; the other three capture input.
M2#computing-u07-13-q2@2: A touchscreen must work in a hospital where staff wear gloves. Which type is most suitable? | Resistive, as it responds to pressure | Capacitive, as it detects a finger's charge | Capacitive, as it supports multi-touch | Resistive, as it senses a finger's charge | A resistive screen registers the pressure of any object, gloved or not; a capacitive screen needs a conductive touch.
TF1#computing-u07-13-q3@1: A touchscreen is both an input and an output device. | true | It displays output and detects the position of touches as input.
M3#computing-u07-13-q4@3: A warehouse wants to log pallets as they pass through a doorway without anyone scanning them by hand. Which input technology fits best? | RFID tags read by a reader at the door | Barcodes scanned with a handheld reader | A keyboard used to type each pallet's code | A webcam recording video of the doorway | RFID needs no line of sight or person and can read several tags at once; barcodes need aiming and the others need manual work.
SA3#computing-u07-13-q5@2,3: Describe how a laser printer produces a page, and evaluate it against an inkjet printer for a busy school office. | A laser changes the electrical charge on a rotating drum to form an image of the page. Toner powder sticks to the charged areas, is transferred from the drum to the paper, and is fused onto it by heated rollers. For a busy office, a laser printer prints many pages a minute, has a much lower cost per page and its toner doesn't dry out, which suits large volumes of text documents. An inkjet is cheaper to buy and better for photos, but slower with dearer ink per page. A laser printer is the better choice for the office. | Laser alters charge on a drum ; Toner sticks and is transferred ; Heat fuses toner to paper ; Compares speed and cost per page ; Justified recommendation

## Adders and flip-flops
LV: A level · Application
S: Logic gates can be combined to add binary numbers and to remember a bit. Half adders, full adders and D-type flip-flops are the building blocks of a processor's ALU and its registers.
O: Construct a half adder from logic gates and complete its truth table
O: Explain how a full adder works and how full adders combine to add multi-bit numbers
O: Describe the operation and purpose of an edge-triggered D-type flip-flop
H: Half and full adders
P: A **half adder** adds two bits, A and B, and gives a **sum** and a **carry**. The sum is 1 when exactly one input is 1, which is XOR; the carry is 1 only when both are 1, which is AND. Its truth table: 0 + 0 gives sum 0 carry 0; 0 + 1 and 1 + 0 give sum 1 carry 0; 1 + 1 gives sum 0 carry 1.
E: half adder: S = A ⊕ B :: C = A · B
P: A **full adder** adds three bits: A, B and a carry in from the previous column. It can be built from two half adders and an OR gate: the first adds A and B, the second adds that sum to the carry in, and the OR gate combines the two carries into the carry out.
E: full adder: S = A ⊕ B ⊕ C_{in} :: C_{out} = A · B + C_{in} · (A ⊕ B)
X: Use full adders to add the 2-bit numbers 11 and 01.
> Bit 0: A = 1, B = 1, carry in = 0. A ⊕ B = 0, so the sum is 0; A · B = 1, so the carry out is 1.
> Bit 1: A = 1, B = 0, carry in = 1. A ⊕ B = 1, so the sum is 1 ⊕ 1 = 0; C_{in} · (A ⊕ B) = 1, so the carry out is 1.
> The final carry becomes the top bit, giving 100.
> Check: 3 + 1 = 4, which is 100 in binary.
K: A half adder gives the sum with XOR and the carry with AND; a full adder also takes a carry in, and full adders chained together add whole binary numbers.
P: Chaining n full adders, each carry out feeding the next carry in, gives a **ripple-carry adder** for n-bit numbers. It is simple, but each bit must wait for the carry from the bit before, so it gets slower as numbers get wider; real ALUs use faster carry look-ahead designs.
H: The D-type flip-flop
P: A **flip-flop** is a circuit with two stable states, so it stores one bit. An **edge-triggered D-type flip-flop** has a data input D, a clock input and an output Q. On each rising edge of the clock, when the clock goes from 0 to 1, Q takes the value of D. Between edges, Q holds its value however D changes.
- Eight D-type flip-flops sharing a clock form an 8-bit register, the kind used for the processor's registers.
- Flip-flops are also used in counters and shift registers; linking the clock to all of them keeps the whole processor in step.
- Before a rising edge D is 1, so after it Q becomes 1; if D then drops to 0, Q stays 1 until the next rising edge.
!: Thinking Q follows D all the time. In an edge-triggered D-type flip-flop, Q changes only at the clock's rising edge; changes to D between edges are ignored.
EV: established | Ripple-carry adders are slow for wide numbers because each carry must propagate through every stage; carry look-ahead adders reduce this delay.
EV: established | Edge-triggered D-type flip-flops are the standard storage element for registers in synchronous digital circuits.
T: Half adder | A circuit that adds two bits, giving a sum (XOR) and a carry (AND)
T: Full adder | A circuit that adds two bits and a carry in, giving a sum and a carry out
T: D-type flip-flop | A circuit that stores one bit, copying its D input to its output on the clock's rising edge
SUM: A half adder uses XOR for the sum and AND for the carry; a full adder adds a carry in as well and is made of two half adders and an OR gate.
SUM: A D-type flip-flop stores one bit, updating only on the clock's rising edge; groups of them form registers.
SRC: OCR, A-level Computer Science H446 specification, section 1.4.3 "Boolean algebra" | standard | 2015
SRC: Harris D. M. and Harris S. L., Digital Design and Computer Architecture, 2nd edition, Morgan Kaufmann, sections 3.2 "Latches and flip-flops" and 5.2 "Arithmetic circuits" | secondary | 2012
Q: Which gates give the sum and carry of a half adder? | XOR gives the sum; AND gives the carry.
Q: When does the output of an edge-triggered D-type flip-flop change? | Only on the rising edge of the clock, when it takes the value of D.
M1#computing-u07-14-q1@1: In a half adder, which gate produces the carry output? | AND | XOR | OR | NAND | The carry is 1 only when both inputs are 1, which is AND; XOR gives the sum.
M2#computing-u07-14-q2@2: A full adder has A = 1, B = 0 and carry in = 1. What are its outputs? | Sum 0, carry out 1 | Sum 1, carry out 0 | Sum 1, carry out 1 | Sum 0, carry out 0 | 1 + 0 + 1 = 2, which is 10 in binary: sum 0 and carry 1.
TF1#computing-u07-14-q3@3: The output Q of an edge-triggered D-type flip-flop changes whenever the D input changes. | false | Q only takes D's value at the clock's rising edge; between edges it holds its stored bit.
M3#computing-u07-14-q4@3: What is the main drawback of a ripple-carry adder for adding 64-bit numbers? | Each bit must wait for the carry from the bit before it | It can't add numbers whose result needs a carry out | It needs a separate clock signal for every full adder | It only gives correct answers when both numbers are positive | The carry may have to pass through all 64 stages, so the delay grows with the width; carry look-ahead adders avoid this.
SA3#computing-u07-14-q5@2,3: Explain how a full adder can be built from two half adders and an OR gate, and how full adders are combined to add two 4-bit numbers. | The first half adder adds A and B, giving a partial sum (A XOR B) and a carry (A AND B). The second half adder adds the partial sum to the carry in, giving the final sum (A XOR B XOR carry in) and a second carry. The OR gate combines the two carries to give the carry out, because a carry is produced if either stage produces one. To add two 4-bit numbers, four full adders are placed side by side, one per bit; each takes a bit from each number and the carry out of the bit to its right as its carry in. The carry in of the least significant adder is 0, and the final carry out becomes a fifth bit or signals overflow. | First half adder adds A and B ; Second half adder adds the carry in ; OR gate combines the carries ; Four adders, one per bit ; Carry out feeds the next carry in
`;
