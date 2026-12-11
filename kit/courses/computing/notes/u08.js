// TechGradify Operating Systems and Software (content standard 2). Added by scripts/new-course.mjs add-notes.
export default `
## The role of the operating system
LV: GCSE · Foundation
S: The operating system is the system software that runs the hardware and gives every other program a platform to run on. Without it, each application would have to drive the processor, memory, storage and devices itself.
O: Explain what an operating system is and why a computer needs one
O: Describe the main functions of an operating system, with examples
O: Explain how a computer starts up and the role of device drivers and different kinds of operating system
H: What an operating system does
P: Software splits into **system software**, which runs and looks after the computer, and **application software**, which does tasks for the user. The **operating system** (OS) is the most important system software: it sits between the applications and the hardware, hiding the details of the hardware and sharing it out fairly. Windows, macOS, Linux, Android and iOS are all operating systems. The core of the OS that stays in memory and controls the hardware is called the **kernel**.
- **User interface**: a graphical user interface (windows, icons, menus, pointer), a touch interface or a command-line interface lets the user start programs and manage the computer.
- **Memory management and multitasking**: the OS decides which programs and data are in RAM, keeps each program in its own area so one can't overwrite another, and switches the processor between programs so many appear to run at once.
- **Peripheral management**: the OS talks to input, output and storage devices through **device drivers**, and queues jobs such as printing.
- **File management**: it organises files into folders, names and moves them, and controls who may open them.
- **User management and security**: accounts, passwords, access rights and logs of who did what.
X: Trace what the OS does when a user opens a photo editor, loads a picture and prints it.
> The user double-clicks the editor's icon: the user interface passes the request to the OS.
> Memory management finds free RAM, loads the editor's program code into it and gives it processor time alongside other running programs.
> The editor asks the OS to open the photo: file management finds the file on the SSD and checks the user is allowed to read it.
> The editor asks to print: peripheral management adds the job to the print queue and uses the printer's driver to send it in the form that printer understands.
K: The operating system manages the hardware (processor, memory, storage, devices) and provides services to applications and users, so that applications never have to control the hardware directly.
H: Starting up, drivers and kinds of OS
P: When a computer is switched on, RAM is empty. A small start-up program in non-volatile firmware (the BIOS or, on modern PCs, UEFI) tests the hardware and then runs a **boot loader**, which copies the OS kernel from secondary storage into RAM and starts it. This is the **boot** process.
P: A **device driver** is a small program that translates the OS's general requests ("print this page") into the specific commands one model of device understands. New hardware can be supported just by installing its driver, without changing the OS.
- **Multi-tasking** OS: runs many processes by switching between them (Windows, macOS).
- **Multi-user** OS: lets many users share one machine at once, each with their own processes and files (Linux servers).
- **Real-time** OS: guarantees a response within a fixed time (car airbags, factory robots).
- **Embedded** OS: small and specialised, built into a device such as a washing machine or router.
- **Distributed** OS: makes a group of networked computers appear to the user as one system.
!: Saying the OS is "the screen you see". The graphical interface is only one part; memory, process, file and device management go on unseen, and a server may have no graphical interface at all.
EV: established | Operating systems provide a layer between applications and hardware that manages resources and offers common services, such as file access and device input and output.
EV: established | Device drivers let one operating system support many different models of hardware without the OS itself being changed.
T: Operating system | System software that manages a computer's hardware and provides services to application software and users
T: Kernel | The core of the operating system, which stays in memory and controls the hardware
T: Device driver | A program that lets the operating system communicate with one particular type of hardware device
SUM: The OS sits between applications and hardware, sharing out the processor, memory, storage and devices.
SUM: Its main functions are the user interface, memory and process management, peripheral and file management, and user management and security.
SUM: Firmware loads the OS at boot; drivers let the OS control each model of device.
SRC: OCR, GCSE Computer Science J277 specification, section 1.5.1 "Operating systems" | standard | 2020
SRC: Silberschatz A., Galvin P. B. and Gagne G., Operating System Concepts, 10th edition, Wiley, chapters 1 and 2 | secondary | 2018
Q: Name four functions of an operating system. | Any four of: user interface, memory management and multitasking, peripheral management, file management, user management and security.
Q: What is a device driver? | A program that translates the OS's general requests into the specific commands one type of hardware device understands.
Q: Why does a computer need firmware to start? | RAM is empty at power-on, so a program in non-volatile memory must load the operating system from storage.
M1#computing-u08-01-q1@1: Which of these is a function of an operating system? | Managing memory so several programs can run at once | Checking a document's spelling as it is typed | Compressing photos so they are smaller to email | Translating a Python program into machine code | Memory management is an OS function. Spell checking is part of an application, compression is a utility's job and translation is done by a compiler or interpreter.
M2#computing-u08-01-q2@2: A user plugs in a new printer, and it works only after a small program from the manufacturer is installed. What is that program? | A device driver | A utility program | An application | A compiler | A driver translates the OS's print requests into the commands that particular printer model understands.
TF1#computing-u08-01-q3@1: The operating system is an example of application software. | false | The OS is system software: it runs the computer and supports applications rather than doing a task for the user.
M3#computing-u08-01-q4@3: A laptop's operating system is stored on its SSD. Why does the laptop also need a start-up program in firmware? | RAM is empty at power-on, so a program must load the OS | The OS is too large for the processor to run directly | The SSD can be read only after the user has logged in | Firmware translates the OS into machine code at each start | RAM is volatile, so at power-on there is nothing to run; firmware in non-volatile memory starts a boot loader that copies the OS kernel into RAM.
SA3#computing-u08-01-q5@2,3: Describe four functions of an operating system, using examples from a laptop running a word processor and a printer. | User interface: the OS provides the windows, menus and icons the user clicks to start the word processor. Memory management and multitasking: it loads the word processor into its own area of RAM and shares processor time between it and other programs, such as a browser. File management: when the user saves an essay, it stores the file in a folder, names it and controls who may open it. Peripheral management: when the user prints, it queues the job and uses the printer's device driver to send it. User management: it checks the user's password at login and keeps each user's files private. | Names four distinct functions ; Describes memory or process management ; Describes file management ; Describes peripheral management with drivers ; Applies each function to the scenario

## Memory management: paging and segmentation
LV: A level · Application
S: Many processes share one main memory, so the operating system must decide where each one goes, keep them apart and find room for new ones. Paging and segmentation are the two ways it divides memory up, and both let a program sit in scattered pieces of RAM.
O: Explain why the operating system must manage main memory
O: Describe paging and translate a logical address into a physical address
O: Compare paging with segmentation and explain how they support virtual memory
H: Why memory needs managing
P: A modern computer runs dozens of processes, and each needs RAM for its code and data. The OS's **memory manager** must allocate memory when a process starts or grows, reclaim it when the process ends, and **protect** each process so it can't read or overwrite another's memory or the OS's own. Programs are written as if they had their own block of memory starting at address 0; these are **logical addresses**, which the OS and hardware map onto real **physical addresses** in RAM.
H: Paging
P: In **paging**, physical memory is divided into equal-sized blocks called **frames**, and each process's logical memory is divided into **pages** of exactly the same size (often 4 KiB). Any page can go into any free frame, so a process's pages needn't be next to each other. The OS keeps a **page table** for each process recording which frame holds each page.
E: page number = logical address div page size ; offset = logical address mod page size :: the offset is the position within the page
E: physical address = frame number × page size + offset
X: Page size is 4,096 bytes. A process's page table says page 2 is in frame 7. Find the physical address of logical address 9,000.
> Page number: 9,000 div 4,096 = 2 (because 2 × 4,096 = 8,192).
> Offset: 9,000 − 8,192 = 808.
> Look up page 2 in the page table: it is in frame 7, which starts at 7 × 4,096 = 28,672.
> Physical address: 28,672 + 808 = 29,480.
K: Paging splits logical memory into fixed-size pages and physical memory into frames of the same size; a page table maps each page to a frame, and the offset within the page stays the same.
H: Segmentation and virtual memory
P: In **segmentation**, a process is divided into logical blocks of **different sizes** that match the program's structure: a segment for the code, one for global data, one for the stack, perhaps one per module. A **segment table** stores each segment's starting address (base) and length (limit). A logical address is a segment number and an offset; if the offset is beyond the limit, the hardware raises an error, which protects other memory.
- Paging has no gaps between allocations (no external fragmentation), but the last page of a process is usually partly empty: **internal fragmentation**.
- Segments fit the program exactly, but as variable-sized segments come and go they leave scattered holes too small to use: **external fragmentation**.
- Segments are meaningful units, so it is natural to share a code segment or make it read-only; pages are arbitrary slices of the program.
- Some systems combine them: each segment is itself split into pages.
P: Because a page can live anywhere, the OS can also keep pages that aren't currently needed on secondary storage, bringing one into RAM only when it is used. This is **virtual memory**, covered from the hardware side in Computer Architecture. A reference to a page not in RAM causes a **page fault**, and the OS loads the page, swapping another out if RAM is full. If too much time is spent swapping, the system **thrashes** and slows dramatically.
!: Thinking pages and segments are the same with different names. Pages are fixed-size and invisible to the programmer; segments vary in size and follow the program's logical parts.
EV: established | Paging eliminates external fragmentation because any free frame can hold any page, at the cost of some internal fragmentation in each process's last page.
EV: established | Most modern general-purpose operating systems, including Windows, Linux and macOS, use paged virtual memory.
T: Page | A fixed-size block of a process's logical memory, the same size as a frame of physical memory
T: Segment | A variable-sized block of memory holding one logical part of a program, such as its code or its stack
T: Page table | A table, kept by the OS for each process, recording which frame of physical memory holds each page
SUM: The OS allocates memory to processes, keeps them apart and maps their logical addresses onto physical ones.
SUM: Paging uses fixed-size pages and frames with a page table; the offset is unchanged by translation.
SUM: Segmentation uses variable-sized logical segments; it suffers external fragmentation, while paging suffers internal fragmentation.
SRC: OCR, A Level Computer Science H446 specification, section 1.2.1 "Systems Software": paging, segmentation and virtual memory | standard | 2015
SRC: Silberschatz A., Galvin P. B. and Gagne G., Operating System Concepts, 10th edition, Wiley, chapter 9 "Main Memory" | secondary | 2018
Q: What is the difference between a page and a frame? | A page is a fixed-size block of a process's logical memory; a frame is a block of physical RAM of the same size that holds a page.
Q: Which kind of fragmentation does paging suffer from? | Internal fragmentation: the last page of a process is usually only partly used.
Q: What is a page fault? | A reference to a page that is not currently in RAM, so the OS must load it from secondary storage.
M1#computing-u08-02-q1@1: In paging, how is memory divided? | Into fixed-size blocks called pages and frames | Into variable-sized blocks that match the program's modules | Into one contiguous block for each running program | Into blocks whose size is chosen by the programmer | Pages and frames are all the same size, set by the system. Variable-sized blocks matching program parts are segments.
M2#computing-u08-02-q2@2: With 1,024-byte pages, which page and offset hold logical address 3,100? | Page 3, offset 28 | Page 3, offset 100 | Page 2, offset 1,052 | Page 4, offset 28 | Pages are numbered from 0: 3,100 div 1,024 = 3, and 3,100 − 3 × 1,024 = 28.
TF1#computing-u08-02-q3@2: Segmentation divides a program into blocks of equal size. | false | Segments vary in size because each holds one logical part of the program; equal-sized blocks are pages.
M3#computing-u08-02-q4@3: Pages are 4,096 bytes and page 5 of a process is held in frame 2. What is the physical address of logical address 20,500? | 8,212 | 20,500 | 12,308 | 8,192 | Page 5 starts at 20,480, so the offset is 20. Frame 2 starts at 8,192, giving 8,192 + 20 = 8,212.
SA3#computing-u08-02-q5@2,3: Compare paging and segmentation as ways of managing memory. | Both let a process occupy non-contiguous areas of RAM, use a table to translate logical addresses to physical ones, and support virtual memory. Paging divides memory into fixed-size pages and frames, chosen by the system and invisible to the programmer; any page fits any free frame, so there is no external fragmentation, but the last page is usually partly empty (internal fragmentation). Segmentation divides a process into variable-sized logical units such as code, data and stack, each with a base and limit; this matches the program's structure, makes sharing and protecting a whole unit easy and wastes nothing inside a segment, but free memory becomes broken into small holes (external fragmentation). | Paging: fixed size, pages and frames ; Segmentation: variable logical units ; Internal fragmentation for paging ; External fragmentation for segmentation ; A shared feature, such as address tables or virtual memory

## Process scheduling
LV: A level · Evaluation
S: A single processor core runs one process at a time, yet a computer appears to run dozens together. The scheduler, part of the operating system, decides which ready process runs next and for how long, balancing speed, fairness and responsiveness.
O: Describe the states a process moves through and the job of the scheduler
O: Trace first come first served, round robin and shortest job first schedules
O: Evaluate scheduling algorithms against goals such as throughput, response time and fairness
H: Processes and their states
P: A **process** is a program being run, together with its current state: its memory, the contents of the registers and the files it has open. The OS records this in a **process control block**. A process moves between states:
- **Ready**: able to run, waiting in the ready queue for the processor.
- **Running**: currently using the processor.
- **Blocked** (waiting): waiting for something else, such as a disk read or a key press; it can't use the processor until that happens.
- A process is **created** at the start and **terminated** when it finishes.
P: Switching the processor from one process to another means saving one process's registers and loading another's, a **context switch**. It takes time without doing useful work, so a good scheduler avoids switching too often.
H: Scheduling algorithms
- **First come first served** (FCFS): processes run in order of arrival until they finish or block. Simple and fair in a sense, but a long job holds up every short one behind it.
- **Round robin** (RR): each process gets a fixed **time slice** (quantum); if it hasn't finished, a timer interrupt sends it to the back of the ready queue. Every process gets a regular turn.
- **Shortest job first** (SJF): the process with the shortest expected run time goes next. It gives the lowest average waiting time, but run times must be estimated and long jobs can wait for ever: **starvation**.
- **Shortest remaining time** (SRT): a pre-emptive SJF; a newly arrived process with less time left than the current one takes over.
- **Multi-level feedback queues**: several queues of different priority; processes that use their whole slice drop down, and interactive ones stay high. Real operating systems use variations on this.
P: An algorithm is **pre-emptive** if the OS can take the processor away from a running process (RR, SRT, multi-level feedback queues) and **non-pre-emptive** if a process keeps it until it finishes or blocks (FCFS, SJF).
X: Processes A (5 time units), B (3) and C (1) all arrive at time 0 in that order. Compare the average waiting time under FCFS, SJF and round robin with a quantum of 2.
> FCFS: A runs 0–5, B 5–8, C 8–9. Waits are 0, 5 and 8, so the average is 13 ÷ 3 ≈ 4.33.
> SJF: C runs 0–1, B 1–4, A 4–9. Waits are 0, 1 and 4, so the average is 5 ÷ 3 ≈ 1.67.
> RR: A 0–2, B 2–4, C 4–5 (C done), A 5–7, B 7–8 (B done), A 8–9 (A done).
> RR waits are finish time minus run time: A 9 − 5 = 4, B 8 − 3 = 5, C 5 − 1 = 4, so the average is 13 ÷ 3 ≈ 4.33, but no process waited longer than 4 units for its first turn.
K: The scheduler picks which ready process runs next; SJF minimises average waiting time but risks starvation, while round robin gives every process regular turns, which keeps interactive systems responsive.
!: Thinking round robin always finishes jobs fastest. It is chosen for responsiveness and fairness; its average waiting time is often worse than SJF, and a very small quantum wastes time on context switches.
EV: established | Shortest job first gives the minimum average waiting time for a given set of processes, but can starve long processes.
EV: established | Round robin's performance depends heavily on the quantum: too large and it behaves like FCFS, too small and context-switch overhead dominates.
T: Scheduler | The part of the operating system that chooses which ready process runs on the processor next
T: Time slice | The fixed length of time a process may run in round robin before it is pre-empted
T: Starvation | When a process waits indefinitely because others are always chosen ahead of it
SUM: A process is ready, running or blocked; the scheduler picks the next ready process to run.
SUM: FCFS is simple but lets long jobs delay short ones; SJF minimises average waiting time but can starve long jobs.
SUM: Round robin gives each process a time slice in turn, keeping interactive systems responsive at some cost in overhead.
SRC: OCR, A Level Computer Science H446 specification, section 1.2.1 "Systems Software": scheduling | standard | 2015
SRC: Silberschatz A., Galvin P. B. and Gagne G., Operating System Concepts, 10th edition, Wiley, chapter 5 "CPU Scheduling" | secondary | 2018
Q: What are the three main states of a process? | Ready (waiting for the processor), running (using it) and blocked (waiting for an event such as input).
Q: What is starvation in scheduling? | A process waiting indefinitely because other processes are always chosen first, a risk with shortest job first.
Q: What makes a scheduling algorithm pre-emptive? | The OS can take the processor away from a running process before it finishes, as in round robin.
M1#computing-u08-03-q1@1: What state is a process in when it could run but is waiting for its turn on the processor? | Ready | Blocked | Running | Terminated | A ready process is in the ready queue. A blocked process is waiting for an event, such as input, and couldn't run even if the processor were free.
M2#computing-u08-03-q2@2: Round robin with a quantum of 3 runs P (4 time units) and Q (2 time units), both arriving at time 0 with P first. When does P finish? | 6 | 4 | 5 | 7 | P runs 0–3, Q runs 3–5 and finishes, then P runs its last unit 5–6.
TF1#computing-u08-03-q3@2: Shortest job first can cause a long process to starve. | true | If short jobs keep arriving, they are always chosen ahead of the long one, which may never run.
M3#computing-u08-03-q4@3: Which scheduling algorithm best suits a desktop where users expect every open program to keep responding? | Round robin, because every process gets a regular time slice | First come first served, because it has the least overhead | Shortest job first, because it gives the lowest average wait | Shortest remaining time, because it never pre-empts a process | Round robin guarantees each program a turn within a bounded time. FCFS and SJF can leave a program waiting behind long jobs, and SRT is in fact pre-emptive.
SA3#computing-u08-03-q5@2,3: Evaluate first come first served, round robin and shortest job first as scheduling algorithms. | FCFS is simple with almost no overhead, but it is non-pre-emptive, so one long job delays every short job behind it and interactive programs become unresponsive. SJF runs the shortest job next, which gives the lowest average waiting time and high throughput, but run times must be estimated in advance and long jobs may starve. Round robin gives each process a fixed time slice in turn, so every process makes regular progress and responsiveness is good, which suits interactive and multi-user systems; but frequent context switches add overhead, its average waiting time is often higher than SJF's, and performance depends on choosing a sensible quantum. | FCFS: simple but long jobs delay others ; SJF: lowest average wait ; SJF: estimation or starvation problem ; Round robin: fair and responsive ; Round robin: overhead or quantum choice

## Interrupts
LV: A level · Application
S: An interrupt is a signal that makes the processor stop what it is doing and deal with something more urgent, such as a key press, a finished disk transfer or the end of a time slice. Interrupts let the operating system respond to events without constantly checking for them.
O: Describe the sources and purpose of interrupts
O: Explain how the processor and operating system handle an interrupt, including the use of the stack and priorities
O: Compare interrupts with polling
H: Why interrupts?
P: Devices are far slower than the processor, and events such as key presses happen unpredictably. One approach is **polling**: the processor checks each device again and again to see whether it needs attention, which wastes processor time when nothing has happened. With **interrupts**, the device sends a signal only when it needs attention, and the processor gets on with other work in the meantime.
- **Hardware interrupts**: a key is pressed, a disk transfer has finished, a printer is out of paper, a network packet has arrived, the power is failing.
- **Timer interrupts**: a clock interrupts at set intervals, which lets the scheduler end a process's time slice.
- **Software interrupts and exceptions**: a program asks the OS for a service (a system call), or an error such as division by zero or a page fault occurs.
H: Handling an interrupt
P: At the end of each fetch-decode-execute cycle, the processor checks its **interrupt register**. If an interrupt is waiting and its priority is higher than the current task's, the processor services it; otherwise it carries on and deals with it later.
X: A process is running when the disk controller signals that a file has finished loading. Trace how the interrupt is handled.
> The processor finishes the instruction it is executing, then sees the disk interrupt flagged in the interrupt register.
> It checks the priority: the disk interrupt outranks the running process, so it will be serviced now.
> The contents of the registers, including the program counter, are pushed onto the stack so the process can be resumed later.
> The address of the matching **interrupt service routine** (ISR) is looked up, typically in an interrupt vector table, and loaded into the program counter.
> The ISR runs: it marks the waiting process as ready because its data has arrived.
> When the ISR ends, the saved register values are popped from the stack and the interrupted process carries on exactly where it stopped.
K: When an interrupt of higher priority arrives, the processor saves its registers on the stack, runs the interrupt service routine and then restores the registers, so the interrupted task resumes unaffected.
H: Priorities and nesting
- Interrupts have **priorities**: a power failure outranks a disk transfer, which outranks a key press.
- If a higher-priority interrupt arrives while an ISR is running, that ISR's registers are pushed onto the stack too and the new ISR runs first: interrupts can be **nested**.
- Because a stack is last in, first out, the most recent interruption is resumed first, then the one before, back to the original process.
- Lower-priority interrupts that arrive during an ISR are held until it finishes.
!: Thinking an interrupt is dealt with the instant it arrives. The processor finishes the current instruction first, and a lower-priority interrupt waits until higher-priority work is done.
EV: established | Interrupt-driven input and output lets the processor do useful work while slow devices operate, rather than wasting cycles polling them.
EV: established | Processors save the program counter and other state before entering an interrupt handler so the interrupted program can resume correctly.
T: Interrupt | A signal to the processor that a device or program needs attention
T: Interrupt service routine | The code that runs to deal with a particular type of interrupt
T: Polling | Repeatedly checking a device to see whether it needs attention
SUM: Interrupts come from hardware, timers and software; they let the processor respond to events without polling.
SUM: To service one, the processor saves its registers on the stack, runs the ISR and restores the registers.
SUM: Priorities decide which interrupts are serviced first; higher-priority interrupts can nest inside lower ones.
SRC: OCR, A Level Computer Science H446 specification, section 1.2.1 "Systems Software": interrupts and interrupt service routines | standard | 2015
SRC: Tanenbaum A. S. and Bos H., Modern Operating Systems, 4th edition, Pearson, section 5.1 "Principles of I/O hardware" | secondary | 2014
Q: When does the processor check for interrupts? | At the end of each fetch-decode-execute cycle.
Q: Why are registers pushed onto a stack when an interrupt is serviced? | So the interrupted task can be restored and resume exactly where it stopped.
Q: What is the disadvantage of polling compared with interrupts? | The processor wastes time checking devices that usually don't need attention.
M1#computing-u08-04-q1@1: What is an interrupt? | A signal to the processor that something needs attention | A program that shuts the computer down when it overheats | An error message that is displayed to the user | A pause that the user starts by pressing a key | An interrupt is a signal from hardware, a timer or software; the processor may then run a routine to deal with it.
M2#computing-u08-04-q2@2: Why are the register contents pushed onto the stack when an interrupt is serviced? | So the interrupted task can resume exactly where it stopped | So the interrupt service routine can read the user's data | So the processor can run both tasks at exactly the same time | So the interrupt can be deleted once it has been handled | The program counter and other registers record where the task was; restoring them afterwards lets it carry on unaffected.
TF1#computing-u08-04-q3@1: A timer interrupt lets the operating system take the processor back from a process at the end of its time slice. | true | Round robin scheduling relies on timer interrupts to pre-empt a process whose quantum has run out.
M3#computing-u08-04-q4@3: The processor is running a low-priority keyboard ISR when a high-priority power-failure interrupt arrives. What happens? | The keyboard ISR's state is saved and the power-failure ISR runs first | The power-failure interrupt waits until the keyboard ISR finishes | Both ISRs run at the same time on the same processor core | The keyboard interrupt is discarded and never completed | A higher-priority interrupt can nest: the keyboard ISR's registers go on the stack, the power-failure ISR runs, then the keyboard ISR resumes.
SA3#computing-u08-04-q5@2,3: Describe how a processor handles an interrupt, and explain why interrupts are usually better than polling. | At the end of each fetch-decode-execute cycle the processor checks the interrupt register. If an interrupt is waiting with a higher priority than the current task, the processor saves the contents of its registers, including the program counter, onto the stack, then loads the address of the right interrupt service routine and runs it. When the ISR finishes, the registers are restored from the stack and the original task carries on; a higher-priority interrupt arriving during an ISR is nested in the same way. Polling wastes processor time by repeatedly checking devices that usually have nothing to report, and may respond late; interrupts let the processor do useful work and respond only when an event happens. | Checks at the end of each cycle ; Compares priorities ; Saves registers on the stack ; Runs the ISR then restores registers ; Polling wastes processor time

## File systems
LV: GCSE · Application
S: A file system is how the operating system organises data on a storage device into named files and folders, keeps track of where each file's data is, and controls who can use it. File management is one of the OS's core jobs.
O: Describe how the operating system organises files using directories and paths
O: Explain how a file system stores files in blocks and records where they are
O: Explain how file management protects data through permissions and metadata
H: Files, folders and paths
P: A **file** is a named collection of data on secondary storage. Files are grouped into **directories** (folders), which can contain other directories, forming a hierarchy that starts at a **root** directory. A file's **path** lists the directories leading to it, such as /home/sam/documents/essay.txt on Linux and macOS; Windows paths start with a drive letter, such as C:, and separate the names with backslashes instead of forward slashes. An **absolute path** starts at the root; a **relative path** starts from the current directory.
P: The OS records **metadata** about each file: its name, type (often shown by an extension such as .txt or .png), size, the dates it was created and modified, its owner and its access rights.
- Users can create, rename, copy, move and delete files and folders through the OS's interface.
- **Access rights** (permissions) say who may read, write or run each file; for example, a student can read but not change shared teacher resources.
- File management stops two programs writing to the same file at the same time and corrupting it.
H: Blocks and allocation
P: A storage device is divided into fixed-size **blocks** (or clusters), often 4 KiB. A file occupies a whole number of blocks, which needn't be next to each other. The file system keeps an index, such as a file allocation table or a table of file records, saying which blocks belong to each file and which are free. FAT32, NTFS, ext4 and APFS are file systems used by different operating systems.
X: A file system uses 4,096-byte blocks. How much space does a 10,000-byte file take, and how much is wasted?
> Divide: 10,000 ÷ 4,096 ≈ 2.44, so the data needs part of a third block.
> Files take whole blocks, so it occupies 3 blocks.
> Space used: 3 × 4,096 = 12,288 bytes.
> Wasted (slack) space: 12,288 − 10,000 = 2,288 bytes in the last block.
K: The file system stores each file in whole blocks and keeps an index of which blocks belong to which file; directories, paths, metadata and permissions let users find files and protect them.
H: Deleting and fragmentation
- Deleting a file usually just removes its entry and marks its blocks as free; the data stays until overwritten, which is why deleted files can often be recovered and why secure deletion overwrites the data.
- As files are created, grown and deleted, a file's blocks become scattered: **fragmentation**. On a hard disk this slows reading, because the head must move between blocks.
- Many modern file systems keep a **journal**, a log of changes about to be made, so the file system can be repaired quickly after a crash or power cut.
!: Thinking a file's size on disk equals the size of its data. Because space is allocated in whole blocks, even a 1-byte file uses a full block in most file systems.
EV: established | File systems allocate storage in fixed-size blocks or clusters and keep metadata recording which blocks hold each file.
EV: established | Deleting a file in most file systems frees its blocks without erasing the data, which is why data recovery is often possible.
T: File system | The method the OS uses to organise files on a storage device and record where their data is stored
T: Directory | A named container that holds files and other directories
T: Metadata | Data about a file, such as its name, size, type, dates, owner and access rights
SUM: Files are organised into a hierarchy of directories, and a path gives a file's location from the root or the current directory.
SUM: Files are stored in whole fixed-size blocks, recorded in an index; the last block is usually partly empty.
SUM: Metadata and access rights let the OS find files and control who may read, change or run them.
SRC: OCR, GCSE Computer Science J277 specification, section 1.5.1 "Operating systems": file management | standard | 2020
SRC: Silberschatz A., Galvin P. B. and Gagne G., Operating System Concepts, 10th edition, Wiley, chapters 13 and 14 on file systems | secondary | 2018
Q: What is the difference between an absolute and a relative path? | An absolute path starts at the root directory; a relative path starts from the current directory.
Q: Why can deleted files often be recovered? | Deleting usually only removes the file's entry and marks its blocks free; the data remains until overwritten.
Q: What are access rights? | Settings that say which users may read, change or run a file or folder.
M1#computing-u08-05-q1@1: What is a directory? | A named container that holds files and other directories | A list of all the programs installed on the computer | The part of the disk where the operating system is stored | A backup copy of files kept on another storage device | Directories (folders) form a hierarchy that organises files, starting at the root.
M2#computing-u08-05-q2@2: A file system uses 4,096-byte blocks. How many blocks does a 9,000-byte file occupy? | 3 | 2 | 9 | 4 | 9,000 ÷ 4,096 ≈ 2.2; files occupy whole blocks, so it needs 3.
TF1#computing-u08-05-q3@2: Deleting a file normally overwrites its data immediately. | false | Usually the entry is removed and the blocks marked free; the data remains until new data overwrites it.
M3#computing-u08-05-q4@3: A file system that allocates whole 4,096-byte blocks stores 5,000 files of 100 bytes each. Roughly how much disk space do they take? | About 20 MB, as each file takes a whole block | About 500 KB, the total size of the files' data | About 4 KB, as the small files share one block | About 5 MB, as each file needs 1 KB of metadata | 5,000 × 4,096 = 20,480,000 bytes, about 20 MB, even though the data is only 500,000 bytes.
SA3#computing-u08-05-q5@2,3: Explain how an operating system's file management helps users organise and protect their data. | It organises files into a hierarchy of named directories, so users can group related files and find them by path. It lets users create, rename, copy, move and delete files without knowing where on the disk the data is, because the file system records which blocks hold each file. It stores metadata such as size, type, dates and owner, which supports searching and sorting. It protects data with access rights, so users can read, change or run only the files they are allowed to, and it prevents two programs writing to one file at once. | Hierarchical directories and paths ; File operations hide physical storage ; Records block locations ; Metadata ; Access rights protect data

## Utility software
LV: GCSE · Foundation
S: Utility software is system software that maintains, protects and tidies a computer, rather than doing a task the user came to do. Backups, encryption, compression, defragmentation and anti-malware are all utilities that keep a computer running safely and efficiently.
O: Describe the purpose of common utility programs
O: Explain how backup, defragmentation, compression and encryption utilities work
O: Choose a suitable utility or backup strategy for a given situation
H: What utilities are for
P: **Utility software** is a kind of system software. Some utilities come with the operating system and others are installed separately, but all of them help to look after the computer and its data.
- **Encryption** utilities scramble files or whole drives with a key, so stolen data can't be read without the key (for example, BitLocker on Windows and FileVault on macOS).
- **Compression** utilities make files smaller to save space or speed up sending them, as in ZIP archives.
- **Defragmentation** utilities rearrange a hard disk so each file's blocks are stored together and the free space is in one area.
- **Backup** utilities copy data to another device or the cloud so it can be restored after loss, damage or ransomware.
- **Anti-malware** utilities scan files and memory for known malware signatures and suspicious behaviour, and quarantine or remove what they find.
- **Disk clean-up** utilities find and delete temporary files and duplicates to free space.
H: Defragmentation
P: Over time, as files are saved, extended and deleted, a file's blocks become scattered across a hard disk drive. To read a fragmented file the drive's read/write head must move to several places, which takes time. A defragmenter moves blocks so each file is **contiguous** (in one continuous run), making files quicker to read. Solid state drives have no moving head, so fragmentation hardly affects their speed, and the extra writes would wear the flash memory; operating systems don't defragment them in the usual way.
H: Backups
- A **full backup** copies every selected file. It is the simplest to restore but takes the most time and space.
- An **incremental backup** copies only files that have changed since the last backup of any kind. It is quick, but restoring needs the last full backup and every incremental since.
- A good routine keeps several generations of backups, at least one away from the computer (off-site or in the cloud), and is tested by actually restoring files.
X: A business makes a full backup every Sunday night and an incremental backup every other night. Its disk fails on Thursday during the day. What is needed to restore its data, and what is lost?
> The last full backup is Sunday's, so restore that first.
> Monday's incremental holds files changed on Monday; apply it.
> Tuesday's and Wednesday's incrementals hold the later changes; apply them in order.
> Work done on Thursday before the failure is lost, because it hadn't been backed up yet.
K: Utilities maintain and protect a computer: encryption protects data, compression saves space, defragmentation speeds up hard disks, backups allow recovery and anti-malware detects threats.
!: Thinking a backup on the same disk, or a copy synced to the cloud, is always enough. A disk failure destroys both copies on one disk, and sync tools copy deletions and ransomware damage too; keep separate, versioned backups.
EV: established | Defragmentation improves the read performance of hard disk drives but gives little benefit to solid state drives, which have no seek time.
EV: established | The UK National Cyber Security Centre advises organisations to back up important data regularly, keep a copy separate from the main systems and test that it can be restored.
T: Utility software | System software that maintains, protects or tidies a computer
T: Defragmentation | Rearranging the blocks on a hard disk so each file is stored contiguously
T: Incremental backup | A backup of only the files that have changed since the last backup
SUM: Utilities are system software that maintain and protect a computer rather than doing a user's task.
SUM: Defragmentation makes hard disk files contiguous so they read faster; it isn't needed on SSDs.
SUM: Full backups are simple to restore; incremental backups are quick but need every increment since the last full backup.
SRC: OCR, GCSE Computer Science J277 specification, section 1.5.2 "Utility software" | standard | 2020
SRC: National Cyber Security Centre, Small Business Guide: Backing up your data | guidance | 2024 | https://www.ncsc.gov.uk/collection/small-business-guide/backing-your-data
Q: What does a defragmenter do? | It moves the blocks of files on a hard disk so each file is stored contiguously, making it quicker to read.
Q: What is an incremental backup? | A backup of only the files changed since the last backup, which is quick but needs all increments to restore.
Q: What does an encryption utility do? | It scrambles data with a key so it can't be read by anyone without the key.
M1#computing-u08-06-q1@1: Which utility rearranges a hard disk's files so each is stored in one continuous run of blocks? | Defragmenter | Compression utility | Encryption utility | Backup utility | Defragmentation gathers each file's scattered blocks together so the drive's head moves less.
M2#computing-u08-06-q2@2: A full backup is made on Sunday and incremental backups every night. The disk fails on Thursday morning. What is needed to restore the data? | Sunday's full backup plus Monday's, Tuesday's and Wednesday's incrementals | Sunday's full backup only, as incrementals don't hold complete files | Wednesday's incremental only, as it holds every change since Sunday | Sunday's full backup and Wednesday's incremental only | Each incremental holds only the changes since the previous backup, so all of them are needed, applied in order.
TF1#computing-u08-06-q3@2: Solid state drives should be defragmented regularly to make them faster. | false | SSDs have no moving head, so scattered blocks don't slow them, and the extra writes would wear the flash memory.
M3#computing-u08-06-q4@3: Why does defragmentation speed up a hard disk drive but not a solid state drive? | An HDD's head must move between scattered blocks; an SSD has no moving parts | An SSD stores files contiguously by design, so it never fragments | Defragmentation only works on drives larger than one terabyte | An SSD's controller compresses files, which removes all fragmentation | An HDD loses time moving its head to each fragment; an SSD reads any block equally fast. SSD files do fragment, but it barely matters.
SA3#computing-u08-06-q5@2,3: A small office stores customer records on one PC. Recommend three utilities it should use and explain why each is needed. | Backup: the records are valuable and could be lost through disk failure, theft, fire or ransomware, so regular backups (such as weekly full and daily incremental), with a copy kept off-site or in the cloud and tested, allow recovery. Encryption: the records are personal data, so encrypting the drive means a stolen PC or disk can't be read without the key, helping meet data protection duties. Anti-malware: scanning files, downloads and email attachments for malware reduces the risk of data being stolen, corrupted or encrypted by ransomware. Defragmentation could also help if the PC has a hard disk, to keep file access quick. | Backup with justification ; Sensible backup routine or off-site copy ; Encryption with justification ; Anti-malware with justification ; Links each to the office's needs

## High-level and low-level languages
LV: GCSE · Foundation
S: Programming languages range from high-level languages such as Python, which are close to human language, to low-level languages such as assembly and machine code, which are close to the hardware. Each level suits different jobs.
O: Describe the characteristics of high-level and low-level languages
O: Explain the difference between machine code and assembly language
O: Justify the choice of a high-level or low-level language for a task
H: High-level languages
P: A **high-level language** uses English-like keywords and familiar mathematical notation, such as if, while and total = price * quantity. One statement usually stands for many machine instructions. High-level languages hide the hardware: the programmer uses variables, loops and functions rather than registers and memory addresses. Python, Java, C# and JavaScript are high-level languages.
- Easier to learn, read, write and debug, so programs are produced more quickly.
- **Portable**: the same source code can be translated for different processors and operating systems.
- Must be translated into machine code by a compiler or interpreter before the processor can run it.
- The programmer has less direct control of the hardware, and the translated code may be less efficient than hand-written low-level code.
H: Low-level languages
P: **Machine code** is the binary instructions the processor actually executes: each instruction is a pattern of bits made of an opcode (the operation) and usually an operand (the data or address). **Assembly language** replaces the binary with short **mnemonics** such as LDA, ADD and STA, and lets the programmer name memory locations. Each assembly instruction translates into exactly one machine code instruction, so the two are equally low-level, and both are specific to one processor family's instruction set.
X: Compare how the statement a = b + c might look at each level, using a simple accumulator-style assembly language.
> High-level (Python): a = b + c. One line, and the translator chooses the instructions.
> Assembly: LDA B (load b into the accumulator), ADD C (add c to it), STA A (store the result in a). Three instructions, one per processor operation.
> Machine code: the same three instructions as binary opcodes and addresses, such as a pattern of 0s and 1s for each, which only the processor reads easily.
> So the high-level line is shortest and clearest, while the low-level versions show exactly what the hardware does.
K: High-level languages are readable, portable and quick to write but need translating; low-level languages (assembly and machine code) map directly onto one processor's instructions, giving precise control and efficient code.
H: Choosing a level
- Low-level code is used where speed, size or direct hardware access matter most: parts of device drivers and OS kernels, embedded systems with very little memory, and time-critical routines.
- Most software, from apps to websites, is written in high-level languages because development time and maintainability matter more than squeezing out every instruction.
- Modern optimising compilers often produce code as efficient as most hand-written assembly, so assembly is now used sparingly.
!: Thinking assembly language is a high-level language because it uses words. Its mnemonics map one-to-one onto machine code instructions for one processor, so it is low-level.
EV: established | Each assembly language instruction corresponds to one machine code instruction of a particular processor's instruction set.
EV: established | High-level languages are portable across hardware because a separate compiler or interpreter translates them for each target processor.
T: High-level language | A programming language with English-like statements that is independent of any particular processor
T: Machine code | Binary instructions that a processor can execute directly
T: Assembly language | A low-level language that uses mnemonics, each translating to one machine code instruction
SUM: High-level languages are readable and portable; one statement becomes many machine instructions.
SUM: Machine code is binary; assembly uses mnemonics with a one-to-one mapping to machine code, and both are processor-specific.
SUM: Low-level languages suit drivers, embedded systems and time-critical code; high-level languages suit most software.
SRC: AQA, GCSE Computer Science 8525 specification, section 3.4.4 "Classification of programming languages and translators" | standard | 2020
SRC: OCR, GCSE Computer Science J277 specification, section 2.5.1 "Languages" | standard | 2020
Q: Why are high-level languages described as portable? | The same source code can be translated to run on different processors and operating systems.
Q: How do assembly language and machine code relate? | Each assembly instruction translates into exactly one machine code instruction.
Q: Give one reason to write code in a low-level language. | Direct control of the hardware, or fast, compact code for embedded systems or drivers.
M1#computing-u08-07-q1@1: Which is a feature of high-level languages? | Their statements use English-like keywords and maths notation | Each statement matches exactly one processor instruction | They run directly on the processor without any translation | They are written as patterns of binary 0s and 1s | High-level languages are close to human language. One-to-one mapping and binary describe assembly and machine code.
M2#computing-u08-07-q2@2: Why might part of a device driver be written in assembly language? | It gives direct control of registers and memory with little overhead | It is portable to any processor without being changed | It is quicker to write and debug than a high-level language | It is checked for errors automatically by the processor | Assembly gives precise control over the hardware and compact code; it is not portable and is slower to write.
TF1#computing-u08-07-q3@1: A program written in assembly language for one processor family will run unchanged on a different processor family. | false | Assembly is tied to one instruction set; it must be rewritten for a processor family with different instructions.
M3#computing-u08-07-q4@3: A team is writing a stock-control app that must run on both Windows and macOS. Which choice is best, and why? | A high-level language, as the code is portable and quick to write | Assembly language, as it produces the fastest code on both systems | Machine code, as it needs no translator on either system | Assembly language, as each instruction is easier to read than Python | Portability and development speed matter most here; low-level code would need writing separately for each processor.
SA3#computing-u08-07-q5@2,3: Compare high-level and low-level languages, giving a situation in which each would be the better choice. | High-level languages use English-like statements, so they are easier to write, read and debug; they are portable between processors; and one statement becomes many machine instructions. But they must be translated and give less direct control of the hardware. Low-level languages (assembly and machine code) map directly onto a processor's instructions, so they give precise control of registers and memory and can produce small, fast code, but they are hard to write and maintain and only work on one processor family. A high-level language suits a business app or website that must be developed quickly and run on many devices; a low-level language suits a time-critical routine in a device driver or a tiny embedded controller. | Readability of high-level ; Portability ; Low-level direct hardware control ; Low-level processor-specific or hard to write ; Suitable situation for each

## Compilers, interpreters and assemblers
LV: GCSE · Application
S: The processor only runs machine code, so every program written in another language must be translated. Compilers, interpreters and assemblers are the three kinds of translator, and they differ in when and how they translate, which affects speed, error reporting and how software is shared.
O: Describe what compilers, interpreters and assemblers do
O: Compare compilers and interpreters in terms of execution, errors and distribution
O: Evaluate which translator suits a given stage of development or purpose
H: Three translators
P: A **compiler** translates the whole of a high-level program into machine code (object code) in one go, before it runs, producing an **executable** file. An **interpreter** translates and runs a high-level program one statement at a time each time it is run, without producing an executable. An **assembler** translates assembly language into machine code, each mnemonic becoming one machine code instruction.
- **Compiler**: the executable runs quickly because translation is already done; it can be run without the compiler or the source code, which also keeps the source hidden. But compiling takes time after every change, and the executable only runs on the processor and OS it was compiled for.
- **Interpreter**: changes can be tested straight away, and execution stops at the faulty line, which helps debugging. But the program runs more slowly, because statements are translated every time they are executed, and every user needs the interpreter and the source code.
- **Assembler**: used for low-level code; its output is tied to one processor's instruction set.
X: A program prints "Start" on line 1, and line 20 contains a mistyped keyword. Compare what happens with a compiler and with a traditional line-by-line interpreter.
> Compiler: the whole program is translated first; the error on line 20 is reported, along with any others, and no executable is produced, so nothing is printed.
> The programmer fixes the error and recompiles; the executable can then be run as often as needed without translating again.
> Line-by-line interpreter: line 1 is translated and run, so "Start" appears.
> Lines 2 to 19 run in turn; at line 20 the interpreter can't translate the statement, so it stops and reports the error there.
K: A compiler translates the whole program once into an executable that runs fast without the translator; an interpreter translates and runs one statement at a time, which is slower but convenient for testing.
H: Mixed approaches
P: Many modern languages combine both ideas. Java and C# are compiled to **intermediate code** (bytecode), which a virtual machine then interprets or compiles to machine code as it runs. Python, too, first checks a whole file and compiles it to bytecode, then its virtual machine runs that bytecode; so a Python syntax error anywhere stops the program before line 1 runs. A **just-in-time** (JIT) compiler translates frequently used parts of a program into machine code during execution, getting close to compiled speed.
!: Thinking an interpreter produces a machine code file. It never outputs a standalone executable: the interpreter must be present every time the program runs.
EV: established | Compiled programs generally run faster than the same programs interpreted, because translation happens once, before execution.
EV: established | CPython compiles source code to bytecode, which its virtual machine then executes, so syntax errors are reported before any of the file runs.
T: Compiler | A translator that converts a whole high-level program into machine code before it runs
T: Interpreter | A translator that translates and executes a program one statement at a time
T: Assembler | A translator that converts assembly language into machine code
SUM: Compilers translate the whole program once, producing a fast executable that hides the source.
SUM: Interpreters translate statement by statement each run, which is slower but good for testing and debugging.
SUM: Assemblers translate assembly into machine code; many languages now mix compiling to bytecode with interpreting or JIT compiling.
SRC: AQA, GCSE Computer Science 8525 specification, section 3.4.4 "Classification of programming languages and translators" | standard | 2020
SRC: Aho A. V., Lam M. S., Sethi R. and Ullman J. D., Compilers: Principles, Techniques, and Tools, 2nd edition, Addison-Wesley, section 1.1 "Language Processors" | secondary | 2006
Q: What does an assembler do? | It translates assembly language into machine code, one machine instruction per mnemonic.
Q: Why does compiled code usually run faster than interpreted code? | It has already been translated into machine code, so no translation happens while it runs.
Q: Why might a company distribute software as a compiled executable? | Users don't need the translator, it runs fast, and the source code stays hidden.
M1#computing-u08-08-q1@1: Which translator converts assembly language into machine code? | Assembler | Compiler | Interpreter | Linker | An assembler maps each mnemonic onto one machine code instruction. Compilers and interpreters translate high-level languages; a linker joins compiled code together.
M2#computing-u08-08-q2@2: Which is an advantage of distributing a program as a compiled executable? | Users need no translator, and the source code stays hidden | It runs on any type of processor without being recompiled | Errors are found one at a time while the program is running | It can be edited and rerun at once without any translation | The executable is already machine code. It is tied to one platform, and editing it needs the source and a recompile.
TF1#computing-u08-08-q3@2: An interpreter produces an executable file that can be run later without the interpreter. | false | An interpreter translates and runs statements as it goes; it produces no standalone executable, so it is needed every time.
M3#computing-u08-08-q4@3: A program prints "Start" on line 1 and has an untranslatable statement on line 20. What does a user see with a traditional line-by-line interpreter? | "Start" is printed, then execution stops with an error at line 20 | Nothing is printed, as the error is found before running | The whole program runs and the error is listed at the end | "Start" is printed and line 20 is skipped with no message | A line-by-line interpreter runs each statement as it reaches it, so the first 19 lines run before the error stops it.
SA3#computing-u08-08-q5@2,3: Explain why a developer might use an interpreter while writing a program but a compiler to produce the version sold to customers. | During development, an interpreter lets the developer run code immediately after each change, without waiting for the whole program to compile, and it stops at the line causing an error, showing the state at that point, which makes testing and debugging quicker. For release, a compiler produces an executable of machine code that runs faster because no translation happens at run time, can be run by customers without installing a translator, and doesn't expose the source code, protecting the company's intellectual property. The drawback is that a separate executable must be compiled for each platform. | Interpreter: immediate testing after changes ; Interpreter: stops at the error ; Compiler: faster execution ; Compiler: no translator needed by users ; Compiler: source code hidden

## Stages of compilation
LV: A level · Application
S: A compiler doesn't translate a program in one step. It analyses the source code in stages, lexical analysis, syntax analysis and semantic checks, then generates and optimises machine code, and each stage catches different kinds of error.
O: Describe the stages of compilation and the output of each
O: Identify which stage of compilation detects a given error
O: Explain the purpose and techniques of code optimisation
H: Analysis
P: **Lexical analysis** reads the source code character by character and groups the characters into **tokens**: keywords, identifiers (names), operators, literals and punctuation. Whitespace and comments are removed. Identifiers are entered into a **symbol table**, which will record each one's type, scope and later its memory address. An illegal character or badly formed number is reported here.
P: **Syntax analysis** (parsing) checks that the sequence of tokens follows the grammar rules of the language, for example that brackets match and every statement is complete. It builds an **abstract syntax tree** (AST) showing the structure, including operator precedence. Errors such as a missing bracket are syntax errors.
P: **Semantic analysis**, often treated as part of syntax analysis, checks meaning: variables are declared before use and types are compatible, for instance that a string isn't multiplied by a string.
X: Follow the statement total = price * 2 + 10 through analysis and code generation.
> Lexical analysis produces the tokens: identifier total, operator =, identifier price, operator *, integer 2, operator +, integer 10. The identifiers total and price go into the symbol table.
> Syntax analysis checks the tokens form a valid assignment and builds a tree: = at the root, total on the left, and on the right + with children (price * 2) and 10, because * binds more tightly than +.
> Semantic analysis looks up price in the symbol table to check it has been declared with a numeric type.
> Code generation walks the tree to produce instructions: load price, multiply by 2, add 10, store the result in total.
K: Lexical analysis turns characters into tokens, syntax analysis checks the tokens against the grammar and builds a tree, and code generation turns the tree into object code, which is then optimised.
H: Synthesis
P: **Code generation** turns the syntax tree into **object code**: machine code (or intermediate code) with the addresses of variables taken from the symbol table. **Optimisation** then improves the code so it runs faster or uses less memory, without changing what it does; some optimisation is also done on an intermediate form before code generation.
- **Constant folding**: work out expressions whose values are fixed at compile time, so 24 * 60 * 60 becomes 86400.
- **Dead code elimination**: remove code that can never run or whose result is never used.
- **Loop optimisation**: move a calculation that gives the same result every time out of a loop.
- Optimisation makes compiling slower, and aggressive optimisation can make debugging harder because the machine code no longer matches the source line by line.
!: Thinking every error is found at the same stage. A stray illegal character is a lexical error, a missing bracket is a syntax error and using an undeclared variable is a semantic error; logic errors aren't detected by the compiler at all.
EV: established | Compilers are conventionally structured as an analysis front end (lexical, syntax and semantic analysis) and a synthesis back end (code generation and optimisation), sharing a symbol table.
EV: established | Optimisations such as constant folding and dead code elimination change how a program runs but not what it computes.
T: Token | A meaningful unit of source code, such as a keyword, identifier, operator or literal
T: Symbol table | A table built during compilation recording each identifier's name, type, scope and address
T: Abstract syntax tree | A tree that represents the grammatical structure of a program, built by syntax analysis
SUM: Lexical analysis removes whitespace and comments and turns characters into tokens, filling the symbol table.
SUM: Syntax analysis checks tokens against the grammar and builds a syntax tree; semantic checks test types and declarations.
SUM: Code generation produces object code, and optimisation makes it faster or smaller without changing its results.
SRC: OCR, A Level Computer Science H446 specification, section 1.2.2 "Applications Generation": stages of compilation | standard | 2015
SRC: Aho A. V., Lam M. S., Sethi R. and Ullman J. D., Compilers: Principles, Techniques, and Tools, 2nd edition, Addison-Wesley, section 1.2 "The Structure of a Compiler" | secondary | 2006
Q: What happens in lexical analysis? | Whitespace and comments are removed, characters are grouped into tokens and identifiers are added to the symbol table.
Q: What does syntax analysis produce? | An abstract syntax tree, after checking that the tokens follow the language's grammar.
Q: What is constant folding? | An optimisation that calculates expressions with fixed values at compile time instead of at run time.
M1#computing-u08-09-q1@1: Which stage of compilation splits the source code into tokens? | Lexical analysis | Syntax analysis | Code generation | Optimisation | Lexical analysis groups characters into tokens; the later stages work on those tokens.
M2#computing-u08-09-q2@2: A compiler reports that a closing bracket is missing from an expression. Which stage found the error? | Syntax analysis | Lexical analysis | Code generation | Optimisation | Each bracket is a valid token on its own; only checking the sequence against the grammar shows one is missing.
TF1#computing-u08-09-q3@2: Lexical analysis removes comments and whitespace from the source code. | true | They don't affect the program's meaning, so the lexical analyser discards them while forming tokens.
M3#computing-u08-09-q4@3: An optimiser replaces seconds = 24 * 60 * 60 with seconds = 86400. Why is this safe, and what does it gain? | The value never changes, so working it out once saves run-time arithmetic | The program will use less disk space once it has been installed | It is required because processors cannot multiply constant values | It stops an overflow error from happening while the program runs | This is constant folding: the result is fixed at compile time, so the multiplications needn't be done every time the line runs.
SA3#computing-u08-09-q5@2,3: Describe what happens at each stage of compiling the statement area = width * height. | Lexical analysis removes any whitespace and comments and turns the characters into tokens: identifier area, assignment operator, identifier width, operator *, identifier height; the identifiers are added to the symbol table. Syntax analysis checks that this sequence is a valid assignment according to the grammar and builds a syntax tree with = at the root, area on the left and the * expression on the right; semantic checks confirm width and height are declared with compatible numeric types. Code generation produces object code to load width, multiply by height and store the result at area's address from the symbol table. Optimisation then improves the code, for example keeping values in registers or removing redundant instructions, without changing the result. | Lexical analysis: tokens and symbol table ; Syntax analysis: grammar check and tree ; Semantic or type checks ; Code generation: object code ; Optimisation: faster or smaller, same result

## Linkers, loaders and libraries
LV: A level · Application
S: Real programs are built from many pieces: the programmer's own files and ready-made libraries. A linker joins the compiled pieces into one executable, and the operating system's loader puts it into memory and starts it, linking in shared libraries as it goes.
O: Explain the advantages and disadvantages of using libraries
O: Describe the roles of the linker and the loader
O: Compare static and dynamic linking
H: Libraries
P: A **library** is a collection of pre-written, pre-compiled routines that programs can use, such as maths functions, graphics, networking or file compression. Python's math and random modules, the C standard library and game engines are all libraries.
- They save development time, because common tasks needn't be written again.
- They have usually been tested by many users, so they are more reliable than new code.
- They are often written by specialists, so they may be faster or more secure than a programmer's own version, and they may be written in another language.
- But the programmer depends on someone else's code: it may contain bugs or security flaws, may stop being maintained, may include far more than is needed and may come with licence conditions.
H: The linker
P: A compiler turns each source file into an **object file** of machine code. Code in one file often calls routines in another file or in a library, and the compiler can't know their final addresses, so it leaves these **external references** unresolved. The **linker** combines the object files and the library code needed into one **executable**, filling in each reference with the right address.
- **Static linking**: the library routines are copied into the executable. It is self-contained and runs on any compatible machine, but it is larger, and if the library is fixed the program must be relinked and redistributed.
- **Dynamic linking**: the executable only records which **shared library** it needs (a DLL file on Windows, an .so file on Linux). The library is linked when the program loads or runs. Executables are smaller, one copy of the library in memory can be shared by many programs, and updating the library fixes every program that uses it; but the program fails if the right version is missing, and an update can break programs that relied on old behaviour.
H: The loader
P: The **loader** is part of the operating system. When a program is run, it reads the executable from storage, asks the memory manager for space, copies the code and data into RAM, adjusts any addresses that depend on where the program was placed (**relocation**), loads and links any dynamic libraries, sets up the stack and then jumps to the program's first instruction.
X: A game is written in two source files, game.c and physics.c, and uses a shared graphics library. Trace how it gets from source code to running.
> The compiler turns game.c and physics.c into two object files. game.o calls a function in physics.o and draws with the graphics library, so it contains unresolved references to both.
> The linker joins game.o and physics.o, fills in the address of the physics function, and records that the executable needs the shared graphics library.
> The player starts the game: the loader copies the executable into RAM and relocates its addresses for where it was placed.
> The loader finds the graphics library (already in memory if another program is using it), links the references to it and starts the game at its first instruction.
K: Libraries provide tested, ready-made routines; the linker combines object code and library code into an executable, and the loader copies it into memory, relocates it and links dynamic libraries before it runs.
!: Confusing the linker with the loader. The linker builds the executable, usually once, before the program is distributed; the loader is part of the OS and places it in memory every time the program runs.
EV: established | Dynamic linking allows one copy of a shared library in memory to be used by many processes, reducing memory and disk use.
EV: established | Statically linked programs keep using the library version they were built with until they are relinked, so they don't receive library security fixes automatically.
T: Library | A collection of pre-written, pre-compiled routines that programs can use
T: Linker | A program that combines object code files and library code into a single executable, resolving references between them
T: Loader | The part of the operating system that copies an executable into memory, relocates it and starts it running
SUM: Libraries save time and provide tested code but create dependencies on code the programmer doesn't control.
SUM: The linker resolves references between object files and libraries to produce an executable.
SUM: Static linking copies library code in; dynamic linking shares libraries at load or run time; the loader puts the program into memory.
SRC: OCR, A Level Computer Science H446 specification, section 1.2.2 "Applications Generation": linkers, loaders and use of libraries | standard | 2015
SRC: Levine J. R., Linkers and Loaders, Morgan Kaufmann, chapter 1 "Linking and Loading" | secondary | 2000
Q: Give two advantages of using a library. | Any two: saves development time, code is already tested, written by specialists, may be optimised or in another language.
Q: What is static linking? | Copying the library routines a program uses into its executable at link time.
Q: What does the loader do? | It copies an executable into memory, relocates its addresses, links dynamic libraries and starts it running.
M1#computing-u08-10-q1@1: What does a linker do? | Combines object code and library code into one executable | Copies an executable program from storage into memory | Converts each line of source code into tokens | Translates assembly language into machine code | Copying into memory is the loader's job; tokens come from lexical analysis; translating assembly is the assembler's job.
M2#computing-u08-10-q2@2: Which is an advantage of dynamic linking over static linking? | Executables are smaller, and one library copy can be shared in RAM | The program still runs even when the library file is missing | The executable contains every routine it needs in one file | Bugs in the library cannot affect the programs that use it | A dynamically linked program records only which library it needs; a missing library stops it running.
TF1#computing-u08-10-q3@2: The loader is part of the operating system. | true | When a program is run, the OS's loader places the executable in memory, relocates it and starts it.
M3#computing-u08-10-q4@3: A statically linked program built in 2023 uses a library whose security flaw was fixed in 2025. What must happen for the program to get the fix? | It must be relinked with the fixed library and redistributed | Installing the fixed library on each computer is enough | Nothing, as static libraries update themselves automatically | The loader applies the fix the next time the program starts | Static linking copied the old library code into the executable, so only a rebuild includes the fixed version.
SA3#computing-u08-10-q5@2,3: Explain the roles of libraries, the linker and the loader in getting a program from source code to running. | The programmer's source files are compiled into object files. Instead of writing everything, the program calls routines from libraries, which are pre-written, tested and compiled, saving time. The object files contain references to routines in other files and libraries whose addresses aren't yet known; the linker combines the object files with the library code needed, resolving these references, to produce one executable. With static linking the library code is copied in; with dynamic linking only a reference to a shared library is stored. When the user runs the program, the loader, part of the OS, copies the executable into memory, relocates addresses to suit where it is placed, loads and links any shared libraries and starts execution. | Libraries as pre-written tested code ; Object files with unresolved references ; Linker combines and resolves ; Static or dynamic linking explained ; Loader copies into memory and starts it

## Application software
LV: GCSE · Foundation
S: Application software is the software people use to get their own tasks done, from writing essays to booking flights. It runs on top of the operating system, and organisations must choose between general-purpose packages and software written specially for them.
O: Distinguish application software from system software, with examples
O: Describe general-purpose, special-purpose and bespoke application software
O: Evaluate off-the-shelf and bespoke software for a given organisation
H: Classifying software
P: Software is usually classified into two groups. **System software** runs and maintains the computer: the operating system and utility programs, plus translators such as compilers. **Application software** carries out tasks that the user wants done. Applications use the services of the operating system, which in turn controls the hardware, so a word processor never talks to the printer directly.
- **General-purpose** applications can be used for many tasks: word processors, spreadsheets, presentation software, web browsers, database management systems and graphics editors. An office suite bundles several together.
- **Special-purpose** applications do one particular job: a payroll package, a school timetabling system, a satnav app or a game.
- **Bespoke** (custom-written) software is developed for one organisation's exact requirements, by its own programmers or a contractor.
- **Off-the-shelf** software is ready-made and sold or given to many customers; it may be general-purpose or special-purpose.
H: Bespoke or off-the-shelf?
- Off-the-shelf software is cheaper, because development costs are shared among many buyers, and available immediately. It has been tested by many users, and there are usually tutorials, training and support forums.
- But it may include features nobody needs and lack ones the organisation does need, and the organisation can't control updates or price changes.
- Bespoke software does exactly what the organisation needs and can be built to work with its other systems, and it can give a competitive advantage.
- But it is expensive, takes months or years to develop, may contain more undiscovered bugs because few people use it, and support depends on the developer.
X: A chain of three dental surgeries needs software for appointments, patient records and reminders. Decide between an off-the-shelf dental package and bespoke software.
> Requirements: appointments, records and text reminders are needs shared by most dental practices.
> Several packages for dental practices exist, so an off-the-shelf special-purpose package probably covers them.
> Cost and time: a package can be running in weeks for a licence fee; bespoke software would take far longer and cost much more for three small sites.
> Decision: choose an off-the-shelf package, checking it meets data protection requirements and comes with support. Bespoke would only make sense if the chain's needs were unusual.
K: Application software performs users' tasks and runs on top of system software; off-the-shelf software is cheaper, quicker and well tested, while bespoke software fits an organisation exactly but costs more and takes longer.
!: Calling everything on a computer an "app" or "program" without classifying it. Utilities such as backup and anti-malware tools are system software, even though users open them like applications.
EV: established | Software is commonly classified as system software, which manages the computer, and application software, which performs tasks for the user.
EV: established | Off-the-shelf software spreads development costs over many customers, which is why it is usually far cheaper per user than bespoke software.
T: Application software | Software that performs tasks the user wants done, such as writing, calculating or browsing
T: Bespoke software | Software written specially to meet one organisation's requirements
T: Off-the-shelf software | Ready-made software sold or given to many customers
SUM: System software runs the computer; application software does the user's tasks, using the OS's services.
SUM: Applications can be general-purpose, special-purpose or bespoke.
SUM: Off-the-shelf software is cheap, immediate and well tested; bespoke software fits exactly but is costly and slow to develop.
SRC: AQA, GCSE Computer Science 8525 specification, section 3.4.3 "Software classification" | standard | 2020
SRC: AQA, A-level Computer Science 7517 specification, section 4.6.1 "Hardware and software": classification of software | standard | 2015
Q: What is the difference between system and application software? | System software runs and maintains the computer; application software performs tasks the user wants done.
Q: What is bespoke software? | Software written specially to meet one organisation's particular requirements.
Q: Give one advantage of off-the-shelf software. | Any one: cheaper, available immediately, well tested by many users, plenty of training and support.
M1#computing-u08-11-q1@1: Which of these is application software? | A spreadsheet program | A device driver | An operating system | A defragmenter | A spreadsheet performs a user's task. Drivers and the OS are system software, and a defragmenter is a utility, also system software.
M2#computing-u08-11-q2@2: A small charity needs to write letters and keep a simple budget. Which software best meets its needs? | Off-the-shelf office software, as it is cheap, tested and ready now | Bespoke software, as it is written to match the charity's exact needs | A new operating system designed around its letters and budget | Utility software, as it is designed for everyday office tasks | Word processing and spreadsheets are common needs that general-purpose packages already meet cheaply.
TF1#computing-u08-11-q3@1: Bespoke software is written specially for one organisation's requirements. | true | That is what bespoke means: custom-written, unlike off-the-shelf software sold to many customers.
M3#computing-u08-11-q4@3: An airline's booking rules are unique and must work with its existing systems. Why might it choose bespoke software despite the cost? | No package fits its unique rules, and the cost is spread over many bookings | Bespoke software is always cheaper than buying a ready-made package | Bespoke software is free of bugs because only one client tests it | Off-the-shelf packages cannot be installed on company computers | When needs are unusual and the system is central to a large business, a perfect fit can justify the cost. Bespoke software is dearer and, with fewer users, may hide more bugs.
SA3#computing-u08-11-q5@2,3: A sports centre wants software to manage memberships, class bookings and payments. Evaluate whether it should buy an off-the-shelf package or commission bespoke software. | Off-the-shelf: leisure-centre booking packages already exist, so it could be running quickly; the licence costs far less than development because costs are shared among many customers; it has been tested by many users and comes with training and support. But it might not match the centre's exact processes, may include unneeded features and the centre can't control updates or price rises. Bespoke: it would fit the centre's processes exactly and link to its existing systems, but would be expensive, take months to develop and test, might contain undiscovered bugs and would depend on one developer for support. As memberships and bookings are common needs, an off-the-shelf package is probably the better choice unless the centre's requirements are unusual. | Off-the-shelf advantages ; Off-the-shelf drawbacks ; Bespoke advantages ; Bespoke drawbacks ; Justified conclusion for the centre

## Open source and proprietary software
LV: GCSE · Evaluation
S: Software is protected by copyright, and its licence says what users may do with it. Open-source licences let anyone study, change and share the source code; proprietary licences keep the source code private and restrict copying and changes. The choice affects cost, control, support and security.
O: Describe the differences between open-source and proprietary software
O: Explain what software licences allow and require, including copyleft
O: Evaluate open-source and proprietary software for a given user or organisation
H: Two models
P: **Open-source software** is distributed with its **source code**, under a licence that allows anyone to use it for any purpose, study how it works, modify it and redistribute it, with or without changes. Linux, Firefox, LibreOffice, Python and the Apache web server are open source. The Open Source Initiative's Open Source Definition sets out the conditions a licence must meet, and the Free Software Foundation's idea of **free software** (free as in freedom) is very similar.
P: **Proprietary** (closed-source) software is distributed only as compiled code. The owner keeps the source code secret, and the licence restricts how many devices it may be installed on and forbids copying, modifying or reverse-engineering it. Microsoft Office, Adobe Photoshop and macOS are proprietary. Users usually pay for a licence or subscription, though some proprietary software is free to download (freeware).
H: Licences
- All software is protected by copyright (in the UK, under the Copyright, Designs and Patents Act 1988); a licence grants users permissions the law wouldn't otherwise give them.
- **Copyleft** licences such as the GNU General Public License (GPL) require anyone who distributes a modified version to release it under the same licence, with its source code.
- **Permissive** licences such as MIT and Apache 2.0 allow modified versions to be kept closed, as long as the original copyright notice is kept.
- Open source isn't the same as "no rules": breaking a licence's conditions is copyright infringement.
X: A secondary school is choosing office software for 300 computers. Compare an open-source suite with a proprietary one.
> Cost: the open-source suite has no licence fee for 300 machines; the proprietary suite needs paid licences or a subscription, though education discounts may apply.
> Compatibility: the proprietary suite matches the file formats students and employers mostly use; the open-source suite can open them but complex layouts may differ.
> Support: the proprietary supplier offers guaranteed support and training; for the open-source suite the school relies on community forums or a paid support company.
> Decision: either can work; a school with tight budgets and confident IT staff may choose open source, while one that values compatibility and vendor support may pay for proprietary software.
K: Open-source software comes with source code that anyone may study, modify and redistribute under its licence; proprietary software keeps the source secret and restricts use, usually in return for payment and vendor support.
H: Weighing them up
- Open source: usually no licence fee; can be adapted to exact needs; many people can inspect the code for flaws; no dependence on one company. But support may be informal, documentation patchy and the user interface less polished.
- Proprietary: professional support, regular updates and training are usually guaranteed; often polished and widely compatible. But it costs money, users can't fix or adapt it, and they are tied to the vendor's decisions on price, features and how long it is supported.
!: Thinking open source means free of charge and free of conditions. Open-source software can be sold, and its licence has conditions; free downloads of proprietary software (freeware) don't include the source code or the right to change it.
EV: established | The Open Source Definition requires free redistribution, access to source code and permission to create derived works, without discrimination against people, groups or fields of use.
EV: established | The GNU GPL is a copyleft licence: distributed modified versions must be licensed under the GPL with their source code.
T: Open-source software | Software distributed with its source code under a licence allowing anyone to use, study, modify and share it
T: Proprietary software | Software whose source code is kept secret and whose use, copying and modification are restricted by licence
T: Copyleft | A licence condition requiring modified versions to be shared under the same licence
SUM: Open-source software comes with source code that anyone may modify and share; proprietary software keeps it secret.
SUM: A licence grants permissions under copyright; copyleft licences make modified versions stay open.
SUM: Open source offers low cost and control; proprietary software offers guaranteed support and polish at a price.
SRC: Open Source Initiative, The Open Source Definition, version 1.9 | standard | 2007 | https://opensource.org/osd
SRC: Free Software Foundation, GNU General Public License, version 3 | standard | 2007 | https://www.gnu.org/licenses/gpl-3.0.html
SRC: Copyright, Designs and Patents Act 1988, section 3 (literary works include computer programs) | legislation | 1988 | https://www.legislation.gov.uk/ukpga/1988/48
SRC: OCR, GCSE Computer Science J277 specification, section 1.6.1 "Ethical, legal, cultural and environmental impact": open source and proprietary software | standard | 2020
Q: What is the key difference between open-source and proprietary software? | Open-source software includes source code that users may modify and share; proprietary software keeps it secret and restricts changes.
Q: What does a copyleft licence require? | Anyone distributing a modified version must release it, with source code, under the same licence.
Q: Give one drawback of proprietary software. | Any one: licence costs, users can't change or fix it, dependence on the vendor's prices and support.
M1#computing-u08-12-q1@1: What makes software open source? | Its source code is available and may be studied, changed and shared | It can be downloaded from the internet without paying | It has no licence, so anyone may do anything with it | It is written by volunteers rather than paid programmers | The defining feature is a licence giving access to the source and the right to modify and redistribute it. Price and who wrote it don't decide it.
M2#computing-u08-12-q2@2: A company modifies a GPL-licensed program and distributes the modified version. What must it do? | Release its modified source code under the GPL too | Pay a licence fee to the original program's authors | Keep its changes secret, as they are now proprietary | Nothing, as the GPL places no conditions on sharing | The GPL is copyleft: distributed derivatives must stay under the GPL, with source code available.
TF1#computing-u08-12-q3@2: Open-source software must always be given away free of charge. | false | Open-source software may be sold; the licence must allow free redistribution and modification, but it doesn't forbid charging.
M3#computing-u08-12-q4@3: A hospital is choosing between an open-source and a proprietary records system. Which is a valid point in favour of the proprietary one? | A vendor contract can guarantee support and fixes within a set time | Proprietary code can be checked for flaws by anyone who wants to | Proprietary software never has any security vulnerabilities | A proprietary licence lets the hospital change the code freely | Guaranteed, contracted support is a genuine strength. Proprietary code can't be inspected or changed by users, and it has vulnerabilities like any software.
SA3#computing-u08-12-q5@2,3: A start-up is choosing between open-source and proprietary software for its web servers. Evaluate the two options. | Open source (such as Linux with Apache or nginx): no licence fees, which matters to a start-up; the source can be adapted and inspected for security flaws by the company and a large community; there is no lock-in to one vendor; and it is widely used, so skilled staff and documentation are easy to find. But support comes mainly from forums unless the company pays a support firm, and it needs staff with the skills to configure and maintain it. Proprietary server software: guaranteed vendor support, updates and integration with other products from the same vendor, but it costs money for licences, can't be modified and leaves the company dependent on the vendor's pricing and support decisions. A start-up with technical staff would probably choose open source for cost and flexibility, paying for support if needed. | Open-source cost and flexibility ; Open-source support or skills drawback ; Proprietary support advantage ; Proprietary cost or lock-in drawback ; Justified recommendation

## Virtual machines
LV: A level · Evaluation
S: A virtual machine is software that behaves like a computer. System virtual machines let one physical computer run several operating systems at once; process virtual machines, such as the Java Virtual Machine, run intermediate code so the same program works on any hardware.
O: Describe system virtual machines and the role of the hypervisor
O: Explain how process virtual machines run intermediate code and why this makes programs portable
O: Evaluate the benefits and drawbacks of using virtual machines
H: System virtual machines
P: A **system virtual machine** imitates a whole computer, with its own virtual processor, memory, disks and network card, on which a complete **guest** operating system runs. The software that creates and manages virtual machines is a **hypervisor**. A type 1 (bare-metal) hypervisor runs directly on the hardware and is used in data centres; a type 2 (hosted) hypervisor runs as an application on an existing **host** operating system, such as a developer running Linux inside Windows.
- **Server consolidation**: one powerful server can run many VMs, each doing a different job, instead of many under-used physical servers. Cloud computing services rent out VMs in this way.
- **Isolation**: a crash or malware in one VM doesn't directly affect the others or the host, so VMs are used to test untrusted software.
- **Testing and legacy software**: developers can test on several operating systems from one machine, and old software can run on an old OS inside a VM.
- **Snapshots and migration**: a VM's whole state can be saved, restored or moved to another physical server.
H: Process virtual machines and intermediate code
P: A **process virtual machine** runs a single program written in **intermediate code** (bytecode), a low-level code that isn't tied to any real processor. The VM translates the bytecode into the real processor's machine code by interpreting it or by just-in-time compilation. Any computer with the VM can run the same bytecode.
X: Trace how a Java program written on a Windows laptop runs on a Linux server and an Arm-based phone.
> The Java compiler translates the source file into bytecode in a .class file, once, on the Windows laptop.
> The same .class file is copied to the Linux server and to the phone, without recompiling.
> On each device, a Java Virtual Machine built for that processor and OS loads the bytecode and checks it is valid and safe.
> Each JVM interprets the bytecode and JIT-compiles frequently used parts into its own processor's machine code, so the program runs on all three machines.
K: A system VM imitates a whole computer under a hypervisor so several operating systems share one machine; a process VM runs intermediate code, so one compiled program runs on any platform that has the VM.
H: Weighing up virtual machines
- Running through a VM adds **overhead**: the hypervisor or VM must manage or translate the guest's access to hardware, so it is usually somewhat slower than running natively, though hardware support for virtualisation in modern processors makes the gap small for system VMs.
- VMs on one host share its processor, memory and storage, so a busy VM can slow the others, and the host is a single point of failure unless VMs can be moved elsewhere.
- Each system VM runs a complete OS, which uses a lot of memory and disk; lighter **containers**, which share the host's kernel, are often used instead for running many copies of one application.
!: Thinking a virtual machine needs no real hardware. Every VM runs on a physical computer; it only presents virtual hardware to the software inside it.
EV: established | Popek and Goldberg's 1974 paper set out the conditions under which a processor architecture can be efficiently virtualised, and it remains the classic statement of the requirements.
EV: established | Java source code is compiled to platform-independent bytecode, defined in the Java Virtual Machine Specification, which runs on any conforming JVM.
T: Virtual machine | Software that behaves like a physical computer, on which an operating system or program can run
T: Hypervisor | Software that creates and runs virtual machines and shares the physical hardware between them
T: Intermediate code | Platform-independent low-level code, such as bytecode, that a process virtual machine runs
SUM: A system VM imitates a whole computer; a hypervisor runs several VMs, each with its own guest OS, on one host.
SUM: A process VM runs intermediate code, so the same compiled program runs on any platform with the VM.
SUM: VMs give isolation, consolidation, portability and easy testing, at the cost of overhead and shared resources.
SRC: Popek G. J. and Goldberg R. P., "Formal requirements for virtualizable third generation architectures", Communications of the ACM, 17(7), 412–421 | primary | 1974
SRC: Lindholm T., Yellin F., Bracha G., Buckley A. and Smith D., The Java Virtual Machine Specification, Java SE 21 Edition, Oracle | standard | 2023 | https://docs.oracle.com/javase/specs/
SRC: OCR, A Level Computer Science H446 specification, section 1.2.1 "Systems Software": virtual machines, including intermediate code | standard | 2015
Q: What is a hypervisor? | Software that creates and runs virtual machines, sharing the physical hardware between them.
Q: Why does intermediate code make programs portable? | It isn't tied to one processor, so any machine with the right virtual machine can run it.
Q: Give one drawback of running software in a virtual machine. | Any one: performance overhead, competition for shared hardware, the host as a single point of failure.
M1#computing-u08-13-q1@1: What is a virtual machine? | Software that behaves like a complete computer inside a real one | A computer that has no physical hardware of any kind | A physical computer that is controlled from a remote site | A program that converts machine code back into source code | A VM runs on real hardware but presents virtual hardware to the software inside it.
M2#computing-u08-13-q2@2: What does a hypervisor do? | Creates and runs VMs, sharing the host's hardware between them | Translates high-level source code into intermediate bytecode | Speeds up a computer by adding more physical memory to it | Backs up the files of every virtual machine every night | The hypervisor manages virtual machines; translating to bytecode is a compiler's job.
TF1#computing-u08-13-q3@2: Java bytecode compiled on Windows can run on a Linux computer that has a Java Virtual Machine. | true | Bytecode is platform-independent; the JVM on each machine translates it into that machine's code.
M3#computing-u08-13-q4@3: Why does code running in a virtual machine usually run more slowly than the same code running natively? | An extra layer must manage or translate the guest's access to hardware | A virtual machine can use only one core of the host processor | The guest operating system has to be recompiled every time it starts | Virtual machines run only interpreted languages, never compiled ones | The hypervisor or process VM sits between the program and the hardware, adding work. VMs can use several cores and run compiled code.
SA3#computing-u08-13-q5@2,3: A company runs ten old physical servers, each doing one job. Evaluate replacing them with virtual machines on two powerful servers. | Benefits: each old server is probably under-used, so consolidating them as VMs on two servers cuts hardware, power, cooling and space costs. Each service stays isolated in its own VM with its own OS, so a crash or attack in one doesn't directly affect the others. Snapshots make backup and recovery easier, and VMs can be moved between the two hosts for maintenance or if one fails. New VMs for testing can be created quickly. Drawbacks: virtualisation adds some performance overhead; the VMs compete for the hosts' processor, memory and storage, so a busy service can slow others; and with only two hosts, each is a more serious single point of failure, so failover must be planned. Staff also need skills in managing the hypervisor. Overall, consolidation is likely to be worthwhile if the hosts have enough capacity and failover is set up. | Consolidation cost savings ; Isolation of services ; Snapshots, migration or easy testing ; Overhead or resource contention ; Single point of failure and justified conclusion
`;
