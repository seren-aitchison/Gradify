// TechGradify Networks and the Internet (content standard 2). Added by scripts/new-course.mjs add-notes.
export default `
## Types of network: LAN and WAN
LV: GCSE · Foundation
S: A network is two or more computers connected so they can share data and resources. Networks are classified by the area they cover and who owns the links: a local area network (LAN) serves one site, while a wide area network (WAN) joins sites that may be continents apart.
O: Define a computer network and state the benefits and drawbacks of networking
O: Distinguish a LAN from a WAN by geographical area and ownership of the infrastructure
O: Classify real networks, including the Internet, as LANs or WANs
H: Why connect computers?
P: A **network** is a set of devices linked so they can communicate. Networking lets users share files, printers and an Internet connection, log on from any machine, back up data centrally and communicate by email and messaging. The costs are the hardware and specialist staff needed, the risk that a fault in a central device stops everyone working, and the way malware can spread from one machine to the rest.
P: A **local area network (LAN)** covers a small geographical area, such as one home, school, office or building. Its hardware (cables, switches, wireless access points) is usually **owned and managed by the organisation** that uses it. A **wide area network (WAN)** covers a large area, linking LANs in different towns or countries. Its long-distance links are normally **leased from telecommunications companies**, such as fibre lines, undersea cables or satellite links.
X: Classify each network: a café's Wi-Fi; a bank linking its branches across the UK; the Internet.
> The café's Wi-Fi covers one building, and the café owns the router and access point: a LAN.
> Each bank branch has its own LAN, but the links between branches run over lines rented from a telecoms provider: the whole system is a WAN.
> The Internet joins millions of networks worldwide over infrastructure owned by many different companies: it is the largest WAN.
K: A LAN covers one site with hardware the organisation owns; a WAN links sites across a large area using infrastructure leased from telecoms providers. The Internet is a WAN of interconnected networks.
H: Other kinds of network
- A **personal area network (PAN)** connects devices around one person, such as a phone, earbuds and a smartwatch over Bluetooth.
- A **metropolitan area network (MAN)** spans a city, for example a council linking its libraries and offices.
- A **virtual private network (VPN)** creates a private, encrypted connection across a public network such as the Internet, so a remote worker can use their office LAN.
- Speed and reliability are generally higher on a LAN, because the distances are short and the organisation controls all of the equipment.
!: Defining a LAN purely by the number of computers. A LAN with hundreds of devices is still a LAN if it covers one site with owned hardware; size of area and ownership are what matter.
EV: established | The defining differences between LANs and WANs used in GCSE specifications are geographical extent and whether the infrastructure is owned or leased.
EV: established | The Internet is a global network of networks, connecting independently operated networks that agree to exchange traffic using common protocols.
T: Network | Two or more devices connected so they can share data and resources
T: LAN | Local area network: covers a single site, using hardware owned by the organisation
T: WAN | Wide area network: covers a large geographical area, usually using leased telecommunications links
SUM: Networks let users share files, devices and connections, but need hardware, management and security.
SUM: A LAN covers one site with owned equipment; a WAN links distant sites over leased links, and the Internet is the biggest WAN.
SRC: AQA, GCSE Computer Science 8525 specification, section 3.5 "Fundamentals of computer networks" | standard | 2020
SRC: OCR, GCSE Computer Science J277 specification, section 1.3.1 "Networks and topologies" | standard | 2020
Q: What two features distinguish a WAN from a LAN? | A WAN covers a much larger geographical area, and its links are usually leased from telecoms companies rather than owned.
Q: Give two benefits of networking computers. | Sharing files and peripherals such as printers; sharing one Internet connection; central backup; users can log on from any machine.
M1#computing-u09-01-q1@1: Which of these is best described as a LAN? | The computers in a single school building | A supermarket chain linking its stores nationally | The global Internet | Undersea cables linking two continents | A LAN covers one site with hardware owned by the organisation, such as a school building.
M2#computing-u09-01-q2@2: A company has offices in London and Leeds joined by a fibre line rented from a telecoms firm. What kind of network links the offices? | A WAN, because the sites are far apart and the link is leased | A LAN, because a single company owns both of the offices | A PAN, because only the company's own staff can use the link | A LAN, because fibre optic cable is used for the connection | The distance and the leased link make it a WAN; owning the offices does not make the link a LAN.
TF1#computing-u09-01-q3@1: The Internet is an example of a wide area network. | true | The Internet joins networks across the world using infrastructure owned by many companies, so it is a WAN, the largest there is.
M3#computing-u09-01-q4@3: A hospital has 2,000 networked devices, all in one building, with cabling and switches owned by the hospital. How should it be classified? | A LAN, as it covers one site and the hospital owns the hardware | A WAN, as over 1,000 devices is too many for any LAN | A WAN, because hospitals must share patient records widely | A MAN, as any network with more than one floor counts as one | Classification depends on area and ownership, not the number of devices.
SA3#computing-u09-01-q5@2,3: A chain of gyms wants members' records available at every branch. Explain why its network would be a WAN, and give one benefit and one drawback of networking the branches. | Each branch has its own LAN, but the branches are in different towns, so they must be joined over long-distance links rented from a telecommunications company; covering a wide area with leased infrastructure makes it a WAN. A benefit is that records are stored centrally, so a member can use any branch and staff always see up-to-date details. A drawback is that if the WAN link or central server fails, branches may be unable to check members in, and the company depends on (and pays) the telecoms provider; connecting sites also gives attackers more points of entry. | Identifies separate LANs at branches ; Large geographical area ; Leased telecoms links ; Valid benefit explained ; Valid drawback explained

## Network topologies
LV: GCSE · Application
S: A topology is the arrangement of devices and links in a network. The star and mesh topologies are the two GCSE examples; the choice between them trades cost and cabling against reliability and performance.
O: Describe the star and mesh topologies, and the bus topology for comparison
O: Draw and recognise network topologies from a description
O: Compare topologies and recommend one for a given scenario
H: Star topology
P: In a **star** topology every device has its own link to a central **switch** (or hub). Data from one device goes to the switch, which forwards it only to the device it is addressed to. Most wired LANs in homes, schools and offices are stars.
- Advantages: a failed cable affects only one device; devices are easy to add; performance is good because the switch sends data only where it is needed.
- Disadvantages: if the central switch fails, the whole network stops; every device needs its own cable back to the switch, which costs more than a shared cable.
H: Mesh topology
P: In a **mesh** topology devices are connected to each other with many redundant links, so there are several possible routes between two nodes. In a **full mesh** every node is linked directly to every other; in a **partial mesh** only some are. The Internet's core routers form a partial mesh, and wireless mesh systems in homes use several access points that relay data to each other.
E: links in a full mesh of n nodes = n(n − 1) ÷ 2 :: each node links to the other n − 1, and each link is shared by two nodes
X: How many links would a full mesh of 6 computers need, and how many cables would a star of the same 6 computers use?
> In a full mesh each of the 6 nodes links to the other 5: 6 × 5 = 30 link ends.
> Each link has two ends, so the number of links is 30 ÷ 2 = 15.
> A star needs one cable from each computer to the switch: 6 cables.
> A full mesh grows quickly: 20 nodes would need 20 × 19 ÷ 2 = 190 links, which is why large meshes are partial.
K: A star links every device to a central switch: cheap and simple, but the switch is a single point of failure. A mesh gives multiple routes, so it survives link failures, at the cost of much more cabling or radio links.
H: The bus topology
P: Older networks used a **bus**: one shared backbone cable with every device attached and a terminator at each end. Only one device can transmit at a time, so collisions increase as traffic grows, and a break in the backbone stops the whole network. It is cheap to cable but rarely used now.
!: Saying that in a star network all data is sent to every device. A hub does broadcast to every port, but a switch, used in almost all modern stars, sends each frame only to the port of its destination.
EV: established | Most modern wired LANs use a star topology centred on Ethernet switches, as defined by the IEEE 802.3 family of standards.
EV: established | A full mesh of n nodes needs n(n − 1)/2 links, so full meshes are only practical for small numbers of nodes.
T: Topology | The arrangement of the devices and links in a network
T: Star topology | Each device connects by its own link to a central switch
T: Mesh topology | Devices interconnect with multiple, redundant links, giving more than one route between nodes
SUM: In a star every device links to a central switch, so one cable fault affects only one device but the switch is a single point of failure.
SUM: A mesh offers several routes and keeps working when links fail, but needs far more links: n(n − 1)/2 for a full mesh.
SRC: OCR, GCSE Computer Science J277 specification, section 1.3.1 "Networks and topologies" | standard | 2020
SRC: IEEE, IEEE 802.3 Standard for Ethernet | standard | 2022
Q: What is the main weakness of a star topology? | The central switch is a single point of failure: if it fails, the whole network stops.
Q: Why is a mesh topology reliable? | There are several routes between nodes, so data can be sent another way if a link fails.
M1#computing-u09-02-q1@1: In a star topology, what is at the centre? | A switch that every device is linked to | A shared backbone cable with a terminator at each end | A router on every device | A ring of cables joining each device to its neighbours | Each device has its own link to the central switch.
M2#computing-u09-02-q2@2: How many links does a full mesh of 5 nodes need? | 10 | 5 | 20 | 25 | Each node links to the other 4: 5 × 4 = 20 ends, and each link has two ends, so 20 ÷ 2 = 10.
TF1#computing-u09-02-q3@2: In a star network, if one device's cable is cut, every other device also loses its connection. | false | Each device has its own cable to the switch, so only that device is affected; only a switch failure stops everyone.
M3#computing-u09-02-q4@3: A bank's data centre must keep its servers connected even if any single cable fails. Which topology is most suitable? | Mesh, because each server has more than one route to the others | Star, because each server has its own cable to one switch | Bus, because a single backbone is simpler to maintain | Star, because a switch only sends data where it needs to go | Only the mesh has redundant routes; in a star a cable fault isolates a server, and the switch is a single point of failure.
SA3#computing-u09-02-q5@2,3: A small office of 8 staff is choosing between a star and a full mesh topology for its wired network. Compare the two and recommend one. | A star needs 8 cables, one from each computer to a central switch; a full mesh needs 8 × 7 ÷ 2 = 28 links and each computer would need 7 network ports, so a mesh is far more expensive and complex to install. A mesh is more resilient, because data can take another route if a link fails, while a star depends on the switch: if it fails, the network stops. However, a cable fault in a star only affects one computer, switches are reliable and easy to replace, and new computers are easily added. For a small office, the star is recommended: reliability is good enough and the cost is much lower. | Star cabling and switch ; Calculates or explains mesh links ; Mesh resilience ; Star single point of failure ; Justified recommendation

## Network hardware
LV: GCSE · Foundation
S: A network needs hardware to connect devices and move data between them. Each device has a network interface controller; switches join devices within a LAN, routers forward data between networks, and wireless access points let devices join by radio.
O: State the purpose of a NIC, switch, router, wireless access point and transmission media
O: Explain the difference between a switch and a router, using MAC and IP addresses
O: Identify the functions combined in a typical home router
H: The main devices
- A **network interface controller (NIC)** connects a device to a network, wired or wireless. Each NIC has a unique **MAC address** (media access control) burned in by the manufacturer: 48 bits, usually written as 12 hexadecimal digits.
- A **switch** connects devices within a LAN. It learns which MAC address is on each of its ports and forwards each frame only to the port it is addressed to.
- A **router** connects different networks, such as a LAN and the Internet. It reads the destination **IP address** of each packet and forwards it towards that network.
- A **wireless access point (WAP)** connects wireless devices to a wired network using radio.
- **Transmission media** carry the signals: copper Ethernet cable, fibre optic cable or radio waves.
X: Trace a request from a laptop on a school's wired LAN to a web server elsewhere on the Internet.
> The laptop's NIC turns the data into electrical signals and sends a frame along its Ethernet cable to the switch.
> The switch looks up the destination MAC address, which is the router's, and forwards the frame only to the router's port.
> The router reads the destination IP address, sees that it is not on the school network and forwards the packet out to the Internet service provider.
> Routers across the Internet each forward the packet a step closer until it reaches the web server's network.
K: A switch connects devices within one network using MAC addresses; a router connects separate networks and forwards packets using IP addresses.
H: The home router
P: A home "router" is really several devices in one box: a router, a small switch with a few Ethernet ports, a wireless access point, often a modem for the broadband line, and usually a firewall and a DHCP server that gives each device an IP address.
P: A **hub** is an older device that sends every frame out of every port. It is cheaper but wastes bandwidth and lets every device see all traffic, so switches have replaced it.
!: Calling the box at home "just a router". It also contains a switch and a wireless access point; when asked about each function, name the right part.
EV: established | MAC addresses (EUI-48) are 48-bit identifiers, the first 24 bits of which usually identify the manufacturer through an IEEE-assigned prefix.
EV: established | Switches forward frames using MAC addresses within a network, whereas routers forward packets between networks using IP addresses.
T: NIC | Network interface controller: hardware that connects a device to a network and has a MAC address
T: Switch | A device that connects devices within a LAN and forwards frames to the right port using MAC addresses
T: Router | A device that forwards packets between networks using IP addresses
SUM: Every networked device has a NIC with a unique 48-bit MAC address.
SUM: Switches connect devices inside a LAN using MAC addresses; routers join networks using IP addresses; WAPs add wireless devices.
SRC: AQA, GCSE Computer Science 8525 specification, section 3.5 "Fundamentals of computer networks" | standard | 2020
SRC: IEEE, Guidelines for Use of Extended Unique Identifier (EUI), Organizationally Unique Identifier (OUI), and Company ID (CID) | standard | 2017
Q: What does a router do? | Forwards packets between different networks, such as a LAN and the Internet, using IP addresses.
Q: What is a MAC address? | A unique 48-bit hardware address given to a network interface controller by its manufacturer.
M1#computing-u09-03-q1@1: Which device lets a laptop join a wired network by radio? | Wireless access point | Switch | Network interface hub | Repeater cable | A WAP connects wireless devices to the wired network.
M2#computing-u09-03-q2@2: A switch receives a frame. What does it use to decide which port to send it out of? | The destination MAC address | The destination IP address | The sender's domain name | The size of the frame | Switches learn which MAC address is on each port; routers are the devices that use IP addresses.
TF1#computing-u09-03-q3@2: A hub sends each frame only to the device it is addressed to. | false | A hub repeats every frame out of every port; a switch is the device that forwards to one port only.
M3#computing-u09-03-q4@3: A school has two separate LANs, one for staff and one for students, and wants data to pass between them only in controlled ways. Which device should join them? | A router, which forwards packets between networks | A switch, which links devices in a single LAN | A hub, as it shares traffic with every port | A NIC, as each LAN needs its own MAC address | Joining separate networks is the router's job, and it can apply rules about which traffic passes.
SA3#computing-u09-03-q5@2,3: Explain the roles of the switch, router and wireless access point inside a typical home broadband router. | The switch part provides the Ethernet ports and connects the wired devices in the home into one LAN, forwarding frames between them using MAC addresses. The wireless access point part lets phones and laptops join the same LAN by radio (Wi-Fi). The router part connects the home LAN to the Internet service provider's network, which is a different network: it forwards packets out to the Internet and back to the right device using IP addresses. The box often also has a modem for the line and a DHCP server that gives each device an IP address. | Switch connects wired devices in LAN ; Switch uses MAC addresses ; WAP connects wireless devices ; Router links LAN to Internet ; Router uses IP addresses

## Wired and wireless connections
LV: GCSE · Application
S: Devices connect to a network by cable or by radio. Copper Ethernet, fibre optic cable and Wi-Fi each trade speed, range, cost, security and convenience differently, so the right choice depends on the situation.
O: Describe Ethernet, fibre optic and Wi-Fi connections, and Bluetooth for short range
O: Explain the factors that affect the performance of wired and wireless connections
O: Compare wired and wireless connections and recommend one for a scenario
H: Wired connections
P: **Ethernet** is the family of standards (IEEE 802.3) for wired LANs. Twisted-pair copper cable carries electrical signals, typically at 1 Gbit/s over up to 100 metres. **Fibre optic** cable carries pulses of light through glass fibres: it supports far higher bandwidth over many kilometres, and isn't affected by electrical interference, but it costs more to buy and install. Fibre is used for backbones between buildings, data centres and long-distance links.
H: Wireless connections
P: **Wi-Fi** (IEEE 802.11) uses radio, mainly in the 2.4 GHz and 5 GHz bands. The 2.4 GHz band reaches further and passes through walls better; 5 GHz carries more data but over a shorter range. Each band is divided into **channels**; neighbouring networks on the same channel interfere. **Bluetooth** is a low-power, short-range radio standard for personal area networks.
P: Because radio signals spread out, anyone in range could pick them up, so Wi-Fi traffic is protected with encryption such as WPA2 or WPA3.
X: Recommend connections for a video editor who moves 50 GB project files to a server in the next room, and for a café's customers.
> The editor needs high, consistent speed for large files and doesn't move around: a wired Ethernet connection to the switch, or fibre if the server is far away.
> Wi-Fi speed would drop with distance, walls and other users, slowing transfers, so it is a poor fit here.
> Café customers bring their own phones and laptops and move around: wiring each seat would be impractical.
> Wi-Fi is the right choice for the café, protected with WPA2 or WPA3 and preferably separated from the café's own systems.
K: Wired connections are faster, more reliable and harder to intercept; wireless connections are more convenient and cheaper to extend, but slower and affected by distance, obstacles and interference.
H: What affects performance
- **Bandwidth**: the maximum amount of data that can be carried per second.
- **Number of users**: devices share the available bandwidth, especially on Wi-Fi.
- **Distance and obstacles**: wireless signals weaken with distance and through walls; copper Ethernet is limited to about 100 m per run.
- **Interference**: other networks on the same channel, microwaves and other radio sources.
- **Error rate**: corrupted data has to be resent, reducing throughput.
!: Assuming wireless is always slower than wired in every case. A modern Wi-Fi network close to the access point can beat an old 100 Mbit/s cable; the reliable point is that wired performance is more consistent.
EV: established | Twisted-pair Ethernet standards such as 1000BASE-T specify a maximum segment length of 100 metres.
EV: established | Wi-Fi throughput falls with distance from the access point, physical obstructions and contention from other devices sharing the channel.
T: Ethernet | The family of IEEE 802.3 standards for wired LANs
T: Wi-Fi | Wireless LAN technology based on the IEEE 802.11 standards
T: Bandwidth | The maximum amount of data a connection can carry per second
SUM: Ethernet uses copper cable up to about 100 m; fibre optic carries light, giving very high bandwidth over long distances with no electrical interference.
SUM: Wi-Fi offers mobility and easy setup, but its speed depends on distance, obstacles, interference and the number of users, and it needs encryption.
SRC: IEEE, IEEE 802.11 Standard for Information Technology: Wireless LAN Medium Access Control (MAC) and Physical Layer (PHY) Specifications | standard | 2020
SRC: OCR, GCSE Computer Science J277 specification, section 1.3.2 "Wired and wireless networks, protocols and layers" | standard | 2020
Q: Give two advantages of fibre optic cable over copper. | Higher bandwidth; works over much longer distances; immune to electrical interference.
Q: Name three factors that reduce Wi-Fi performance. | Distance from the access point, walls and obstacles, interference, and the number of devices sharing it.
M1#computing-u09-04-q1@1: Which connection carries data as pulses of light? | Fibre optic cable | Twisted-pair Ethernet cable | Wi-Fi on the 5 GHz band | Bluetooth | Fibre optic cable carries light through glass fibres; copper carries electrical signals and Wi-Fi and Bluetooth use radio.
M2#computing-u09-04-q2@2: Why does the 5 GHz Wi-Fi band have a shorter range than 2.4 GHz? | Higher-frequency signals weaken faster and pass through walls less well | It uses less encryption, so receivers give up sooner | It is limited by law to the room the router is in | It has fewer users, so access points turn down its power | Higher frequencies are absorbed more by walls and fade faster, though they carry more data.
TF1#computing-u09-04-q3@1: Wireless networks need encryption because radio signals can be received by anyone within range. | true | Radio spreads beyond the building, so traffic is encrypted, for example with WPA2 or WPA3.
M3#computing-u09-04-q4@3: Two buildings 400 m apart need a fast link through an area with heavy electrical machinery. Which is most suitable? | Fibre optic cable | Copper Ethernet cable | A single Wi-Fi access point | Bluetooth | Copper runs are limited to about 100 m and suffer interference; fibre handles both distance and interference.
SA3#computing-u09-04-q5@2,3: A school wants to connect 30 new laptops in a classroom. Compare a wired and a wireless solution and recommend one. | Wired Ethernet would give each laptop fast, consistent speed, be harder to intercept and not be affected by interference, but it needs cabling and a port to each desk, which is expensive, untidy and stops laptops being moved. Wi-Fi needs only one or two access points, so it is cheaper and quicker to install and lets students move around and work in groups; however, 30 laptops share the bandwidth, speed falls with distance and interference, and the traffic must be encrypted with WPA2 or WPA3. Because laptops are meant to be portable and classroom tasks rarely need huge transfers, Wi-Fi with enough access points is the better choice. | Wired speed and reliability ; Wired cost and lack of mobility ; Wireless convenience and cost ; Wireless shared bandwidth or interference or security ; Justified recommendation

## Client-server and peer-to-peer
LV: GCSE · Evaluation
S: Networks are organised in one of two ways. In a client-server network, central servers provide services to clients; in a peer-to-peer network, every computer is equal and shares its resources directly with the others.
O: Describe the client-server and peer-to-peer models and the role of a server
O: Identify examples of each model in everyday use
O: Evaluate which model suits a given organisation or application
H: Client-server
P: A **server** is a computer (or program) that provides a service, such as storing files, hosting web pages, handling email or checking log-ins. A **client** is a device or program that requests that service. In the **client-server** model, clients send requests and the server responds; the server manages security, user accounts and backups centrally. Most business networks and nearly all websites and online games work this way.
H: Peer-to-peer
P: In a **peer-to-peer (P2P)** network there is no central server: each computer, called a **peer**, can act as both client and server, sharing its own files and resources directly with others. Examples are a few home computers sharing files, BitTorrent file sharing and some video-calling and blockchain systems.
X: Decide which model suits a dentist's surgery with 6 computers and a national online retailer.
> The surgery stores patient records that must be private, backed up and available on every computer.
> A small client-server setup lets the practice keep records on one server with user log-ins and daily backups; P2P would leave copies scattered across machines.
> The retailer must handle thousands of customers at once, with one consistent stock and order database.
> Client-server is essential for the retailer: powerful, central servers hold the data and respond to every customer's browser.
K: Client-server centralises data, security and backup on servers, at the cost of expense and a dependence on the server; peer-to-peer is cheap and has no single point of failure, but is hard to secure and manage.
H: Comparing the models
- Client-server: central backup, security and updates; users can log on anywhere. But servers are expensive, need expert staff, and if a server fails its service stops for everyone.
- Peer-to-peer: cheap and easy to set up with no dedicated hardware; no single server to fail. But each user manages their own machine, files are hard to find and back up, and a peer that is switched off can't share.
- Large P2P networks scale well for distribution: each peer that downloads a file can upload parts of it to others, spreading the load.
!: Thinking a server must be a special kind of computer. A server is defined by its role: any computer running server software can be one, though dedicated servers have more reliable, powerful hardware.
EV: established | The World Wide Web follows the client-server model: browsers (clients) request resources and web servers return them, as described in the HTTP specification.
EV: established | In peer-to-peer file distribution such as BitTorrent, peers upload pieces they already hold, so capacity grows as more peers join.
T: Server | A computer or program that provides a service to clients on a network
T: Client | A device or program that requests services from a server
T: Peer-to-peer network | A network with no central server, where every computer can share resources directly with the others
SUM: In client-server networks, servers provide services and clients request them; management, security and backup are central.
SUM: In peer-to-peer networks all computers are equal and share directly: cheap and resilient, but harder to secure, back up and manage.
SRC: AQA, GCSE Computer Science 8525 specification, section 3.5 "Fundamentals of computer networks" | standard | 2020
SRC: IETF, RFC 9110 HTTP Semantics, section 3.3 "Connections, Clients, and Servers" | standard | 2022 | https://www.rfc-editor.org/rfc/rfc9110
Q: What is a server? | A computer or program that provides a service, such as files, web pages or email, to clients.
Q: Give one advantage and one disadvantage of a peer-to-peer network. | Cheap with no server to fail; but each machine must be managed and backed up separately and security is weaker.
M1#computing-u09-05-q1@1: In a peer-to-peer network, which statement is true? | Each computer can both share and request resources | One central server stores everyone's files | Clients can only request, never share, data | Users must log on through a domain server | Every peer acts as both client and server.
M2#computing-u09-05-q2@2: Which is a benefit of client-server over peer-to-peer? | Backups and security can be managed in one place | No specialist hardware or staff are needed | The network carries on if the server fails | Each user decides who can see their own files | Central management is the key benefit; the other options describe P2P features or are false.
TF1#computing-u09-05-q3@2: A client-server network has no single point of failure. | false | If a server fails, every client that depends on its service loses it; P2P networks avoid this.
M3#computing-u09-05-q4@3: A film studio wants to send a 100 GB file to thousands of cinemas at once without buying more server bandwidth. Which approach suits this best? | Peer-to-peer distribution, so cinemas share pieces with each other | One central web server that each cinema downloads from | A client-server LAN in each of the cinemas | A star topology with a faster switch at the studio | With P2P, each cinema that has pieces of the file uploads them to others, spreading the load.
SA3#computing-u09-05-q5@2,3: A primary school with 40 computers is deciding between a client-server and a peer-to-peer network. Evaluate the two and recommend one. | Client-server needs a server and someone to manage it, which costs money, and if the server fails, pupils cannot reach their files. However, it stores all work centrally so it can be backed up every night, gives each pupil a log-in so they can use any computer, and lets staff control access, install updates and filter content from one place. Peer-to-peer is cheaper and simpler, with no server to fail, but files would be spread across 40 machines, backups and updates would be done one by one, and it is hard to stop pupils seeing each other's work. For 40 computers holding children's work, central backup and security matter most, so client-server is recommended. | Client-server cost or single point of failure ; Client-server central backup and security ; P2P cost and simplicity ; P2P management and security problems ; Justified recommendation for the school

## Protocols and standards
LV: GCSE · Foundation
S: Devices made by different manufacturers can only communicate if they follow the same rules. A protocol is one such set of rules, and a standard is an agreed, published specification that lets any company build hardware and software that works with everyone else's.
O: Define a protocol and a standard and explain why both are needed
O: Name common network protocols and state what each is for
O: Explain the idea of protocol layers and the benefits of layering
H: Rules for communicating
P: A **protocol** is a set of rules governing how data is sent between devices: how it is formatted, addressed, timed and checked, and what happens when something goes wrong. Two devices following the same protocol can communicate even if they run different operating systems on different hardware.
P: A **standard** is a formal, published specification agreed by many parties. Standards bodies include the **IETF** (Internet protocols, published as RFCs), the **IEEE** (Ethernet and Wi-Fi), the **W3C** and WHATWG (web languages) and **ISO** (many technical standards). A **de jure** standard is set by such a body; a **de facto** standard becomes accepted simply because almost everyone uses it.
- Without standards, a phone from one company might not join a router from another, and a web page might display only in one browser.
- **Open** standards can be implemented by anyone; **proprietary** ones belong to a company that may charge for or restrict their use.
X: Which protocols are involved when Sam, on a laptop connected by Wi-Fi, sends an email through a web-based mail service?
> The laptop joins the network using the Wi-Fi rules of IEEE 802.11.
> The browser talks to the mail website using HTTPS.
> The data travels across the Internet in packets addressed and routed by IP, with TCP making sure it arrives complete and in order.
> The mail service's server passes the message on to the recipient's mail server using SMTP.
K: A protocol is a set of rules for communication; standards make those rules public and agreed, so equipment and software from any maker can work together.
H: Layers
P: Network communication is split into **layers**, each with its own protocols. A layer provides a service to the layer above and uses the one below, without needing to know how they work. Changing Wi-Fi for Ethernet, for example, changes only the bottom layer: the browser and web server are unaffected.
- Benefits: each layer can be designed, tested and improved separately; manufacturers can specialise in one layer; and the problem of networking is broken into smaller, manageable parts.
- The four-layer TCP/IP model (application, transport, internet, link) is studied in the next lesson.
!: Thinking a protocol is a piece of hardware or a program. A protocol is a set of rules; hardware and software implement it.
EV: established | Internet protocols are developed by the IETF and published as numbered Request for Comments (RFC) documents.
EV: established | Layered protocol design lets one layer's implementation change without changes to the layers above or below.
T: Protocol | A set of rules that govern how data is transmitted and received between devices
T: Standard | An agreed, published specification that allows products from different makers to work together
T: Layer | A division of network communication, with its own protocols, that serves the layer above and uses the layer below
SUM: Protocols are rules for formatting, addressing, timing and checking data so different devices can communicate.
SUM: Standards bodies such as the IETF, IEEE and W3C publish standards; layering lets each part of networking change independently.
SRC: OCR, GCSE Computer Science J277 specification, section 1.3.2 "Wired and wireless networks, protocols and layers" | standard | 2020
SRC: IETF, RFC 2026 The Internet Standards Process, Revision 3 | standard | 1996 | https://www.rfc-editor.org/rfc/rfc2026
Q: What is a protocol? | A set of rules governing how data is sent and received between devices.
Q: Give one benefit of dividing networking into layers. | Each layer can be changed or developed independently without affecting the others.
M1#computing-u09-06-q1@1: What is a network protocol? | A set of rules for how data is sent between devices | A cable that joins two computers together | A program that blocks unwanted network traffic | The hardware address of a network card | A protocol is a set of agreed rules, implemented in hardware and software.
M2#computing-u09-06-q2@2: Which body publishes Internet protocols as numbered RFC documents? | IETF | IEEE | W3C | ISO | The Internet Engineering Task Force publishes Requests for Comments; the IEEE covers Ethernet and Wi-Fi.
TF1#computing-u09-06-q3@2: A de facto standard is one formally agreed and published by a standards body. | false | That is a de jure standard; a de facto standard becomes accepted simply because it is widely used.
M3#computing-u09-06-q4@3: A home switches from a wired Ethernet connection to Wi-Fi. Why does the web browser need no change? | Only the lowest layer changes, and the layers above use it without knowing how it works | The browser contains its own built-in Wi-Fi protocol, which it switches to automatically | Wi-Fi and Ethernet send exactly the same electrical signals, so nothing changes at all | The router translates every web page into a new format that Wi-Fi is able to carry | Layering hides how each layer works from the layers above, so only the link layer changes.
SA3#computing-u09-06-q5@2,3: Explain why networks rely on protocols and standards, using an example of what would happen without them. | Devices and software are made by many different companies. A protocol defines exactly how data must be formatted, addressed, timed and checked, so a sender and receiver that follow it can understand each other. Standards publish these rules openly and agree them across the industry, so any company can build compatible products. Without them, a laptop from one maker might not connect to another maker's router, or a web page might only work in one company's browser, so users would be locked into one supplier. Standards also encourage competition and let networks grow, as new devices simply follow the same rules. | Protocol as rules for formatting or addressing ; Different manufacturers ; Standards agreed and published ; Valid example of incompatibility ; Wider benefit such as competition or growth

## The TCP/IP stack
LV: A level · Application
S: The Internet is built on the TCP/IP protocol stack, which divides communication into four layers: application, transport, internet and link. As data moves down the stack, each layer wraps it in its own header, and the receiving computer unwraps it on the way back up.
O: Describe the four layers of the TCP/IP stack and the role of each
O: Explain encapsulation and the use of port numbers and sockets
O: Compare TCP and UDP and choose the right one for an application
H: The four layers
- **Application layer**: the protocols programs use directly, such as HTTP, SMTP, DNS and FTP. It decides what data to send and in what format.
- **Transport layer**: TCP or UDP. It splits data into segments, adds **port numbers** to identify the application, and (in TCP) sets up a connection, numbers the segments, acknowledges them and resends any lost.
- **Internet (network) layer**: IP. It adds source and destination **IP addresses** to make packets, and routers use these to forward packets between networks.
- **Link layer**: the network hardware, drivers and protocols such as Ethernet and Wi-Fi. It adds **MAC addresses** to form frames and sends them as signals over the physical medium.
E: socket = IP address + port number :: e.g. 203.0.113.5:443 identifies one service on one host
X: Follow a browser's request for a web page down the sending stack and up the receiving one.
> Application: the browser forms an HTTP GET request for the page.
> Transport: TCP splits it into segments, adds a destination port (443 for HTTPS) and a random source port, and numbers each segment.
> Internet: IP wraps each segment in a packet with the source and destination IP addresses.
> Link: the NIC wraps the packet in a frame with the MAC address of the next hop (the router) and sends it as signals.
> At the server, each layer strips its own header and passes the contents up, until the web server program receives the HTTP request on port 443.
K: Each layer adds its own header when sending (encapsulation) and removes it when receiving; ports identify applications, IP addresses identify hosts and MAC addresses identify the next device on the link.
H: TCP or UDP
P: **TCP** (Transmission Control Protocol) is **connection-oriented** and reliable: it begins with a three-way handshake (SYN, SYN-ACK, ACK), guarantees delivery in order, resends lost segments and slows down when the network is congested. **UDP** (User Datagram Protocol) is **connectionless**: it simply sends datagrams with no handshake, acknowledgement or retransmission, so it has less overhead and delay.
- TCP suits web pages, email and file transfer, where every byte must arrive correctly.
- UDP suits live video calls, online games and DNS look-ups, where speed matters more than resending a lost packet that would arrive too late.
- Well-known ports include 80 (HTTP), 443 (HTTPS), 25 (SMTP) and 53 (DNS).
!: Thinking routers look at port numbers to deliver data to the right program. Routers forward on IP addresses; the port number is used by the receiving host's transport layer to hand data to the right application.
EV: established | TCP provides reliable, ordered delivery using sequence numbers, acknowledgements and retransmission, as specified in RFC 9293.
EV: established | UDP provides a minimal, connectionless datagram service without delivery guarantees, as specified in RFC 768.
T: Encapsulation | Wrapping data with a layer's header (and sometimes trailer) as it passes down the stack
T: Port number | A 16-bit number identifying which application or service on a host should receive data
T: Socket | The combination of an IP address and a port number that identifies one endpoint of a connection
SUM: The TCP/IP stack has four layers: application, transport (TCP/UDP), internet (IP) and link (Ethernet, Wi-Fi).
SUM: TCP is reliable and ordered but has more overhead; UDP is fast and connectionless, suiting real-time applications.
SRC: AQA, AS and A level Computer Science 7517 specification, section 4.9.3 "Internet": TCP/IP | standard | 2015
SRC: IETF, RFC 1122 Requirements for Internet Hosts: Communication Layers | standard | 1989 | https://www.rfc-editor.org/rfc/rfc1122
SRC: IETF, RFC 9293 Transmission Control Protocol (TCP) | standard | 2022 | https://www.rfc-editor.org/rfc/rfc9293
Q: Name the four layers of the TCP/IP stack, from top to bottom. | Application, transport, internet (network), link.
Q: What is a socket? | An IP address combined with a port number, identifying one endpoint of a connection.
M1#computing-u09-07-q1@1: Which layer of the TCP/IP stack adds source and destination IP addresses? | Internet layer | Application layer | Transport layer | Link layer | The internet (network) layer, using IP, adds IP addresses to form packets.
M2#computing-u09-07-q2@2: Which layer uses port numbers to make sure data reaches the right application? | Transport | Link | Internet | Application | TCP and UDP at the transport layer add source and destination port numbers.
TF1#computing-u09-07-q3@2: UDP resends any datagram that is lost on the way. | false | UDP has no acknowledgements or retransmission; reliable delivery is TCP's job.
M3#computing-u09-07-q4@3: An online multiplayer game sends each player's position 30 times a second. Which transport protocol suits these updates, and why? | UDP, because a late resent update is useless and newer ones will follow | TCP, because every position update must arrive in the right order | TCP, because UDP cannot carry data across the Internet | UDP, because it encrypts the data so that players cannot cheat | Retransmitting an old position adds delay; UDP's low overhead suits real-time data.
SA3#computing-u09-07-q5@2,3: Describe how encapsulation works when an email client sends a message, naming the protocol and address used at each layer of the TCP/IP stack. | At the application layer the email client formats the message using SMTP. The transport layer (TCP) splits it into numbered segments and adds a header with the source port and destination port 25 or 587, so the server's mail program will receive it, and sets up a reliable connection. The internet layer (IP) wraps each segment in a packet whose header holds the source and destination IP addresses, used by routers to forward it. The link layer (Ethernet or Wi-Fi) wraps each packet in a frame with the MAC address of the next device, such as the router, and sends it as signals. The receiving host removes each header in reverse order. | SMTP at application layer ; TCP segments and port numbers ; IP packets and IP addresses ; Link frames and MAC addresses ; Headers removed in reverse at receiver

## Packet switching
LV: A level · Application
S: Data sent across the Internet is broken into small packets that travel independently, possibly by different routes, and are reassembled at the destination. Packet switching makes efficient use of shared links and survives the failure of individual routers.
O: Describe the structure of a packet and the purpose of each part of its header
O: Explain how packets are routed and reassembled, including hop limits
O: Compare packet switching with circuit switching
H: What is in a packet?
- **Header**: the source and destination IP addresses, a sequence number (so packets can be put back in order; in TCP/IP it is held in the TCP segment), the protocol used, the packet's length and a **time to live** (TTL), called the hop limit in IPv6.
- **Payload**: the actual chunk of data being carried.
- **Trailer** or checksum: a value calculated from the data so the receiver can detect whether it has been corrupted (in IPv4 the header carries its own checksum, and Ethernet frames add a trailer).
H: How packets travel
P: Each **router** reads a packet's destination IP address, looks it up in its **routing table** and forwards the packet to the next router on the best available path. Every router decides independently, so packets from the same message may take different routes, arrive out of order or be delayed by congestion. The receiving computer uses the sequence numbers to reorder them, and TCP asks for any missing packets to be resent.
P: Each router decreases the TTL by 1. If it reaches 0, the packet is discarded, which stops packets circling forever if routes form a loop.
X: A 3,000-byte file is sent in packets carrying 1,000 bytes of data each, with TTL 64. Trace what happens.
> The file is split into 3 packets, numbered 1, 2 and 3, each with the same source and destination addresses.
> Packet 1 goes via routers A, B and C; packet 2 via A, D and C, because B is busy; packet 3 via A, B and C.
> Each packet passes through 3 routers, so its TTL is 64 − 3 = 61 on arrival.
> Packet 2 arrives last; the receiver waits, then reorders the packets 1, 2, 3 by sequence number and checks each checksum.
> All arrive intact, so the file is reassembled and acknowledged; a missing or corrupt packet would be requested again.
K: In packet switching, data is split into numbered packets that are routed independently through shared links and reassembled at the destination; the TTL stops lost packets circulating forever.
H: Circuit switching
P: In **circuit switching**, used by the traditional telephone network, a dedicated path is set up between the two ends for the whole conversation. All data follows the same path and arrives in order with a constant delay, but the reserved bandwidth is wasted whenever nothing is being sent, and the call fails if any link on the path breaks.
- Packet switching uses links efficiently because many users' packets share them; it reroutes around failures; but delay varies, and packets can arrive out of order or be lost.
- Circuit switching gives guaranteed bandwidth and steady timing, but wastes capacity and needs a call set-up phase.
!: Thinking all the packets of a message must follow the same route. Each packet is routed independently, which is why sequence numbers are needed.
EV: established | Packet switching was developed independently by Paul Baran at RAND and Donald Davies at the UK's National Physical Laboratory in the 1960s, and was used in ARPANET.
EV: established | The IPv4 time-to-live field is decremented by each router, and a packet is discarded when it reaches zero (RFC 791).
T: Packet | A small unit of data with a header (addresses, sequence number, TTL) and a payload
T: Router | A device that forwards packets between networks towards their destination using a routing table
T: Circuit switching | A method in which a dedicated path is reserved between two ends for the whole communication
SUM: Packets carry a header with addresses, sequence number and TTL, a payload and a checksum.
SUM: Packets are routed independently and reassembled in order; circuit switching reserves one path, wasting capacity but giving steady timing.
SRC: AQA, AS and A level Computer Science 7517 specification, section 4.9.3 "Internet": packet switching and routers | standard | 2015
SRC: IETF, RFC 791 Internet Protocol | standard | 1981 | https://www.rfc-editor.org/rfc/rfc791
SRC: Baran P., On Distributed Communications, RAND Corporation Memorandum RM-3420-PR | primary | 1964
Q: Why do packets carry a sequence number? | So the receiver can put packets that arrived by different routes back into the right order and spot missing ones.
Q: What does the time to live (TTL) do? | It is decreased by each router; at zero the packet is discarded, so it can't circulate forever.
M1#computing-u09-08-q1@1: Which part of a packet holds the destination IP address? | The header | The payload | The trailer | The checksum | Addresses, sequence numbers and the TTL are all in the header.
M2#computing-u09-08-q2@2: A packet leaves with a TTL of 10 and passes through 4 routers. What is its TTL on arrival? | 6 | 14 | 10 | 4 | Each router decreases the TTL by 1: 10 − 4 = 6.
TF1#computing-u09-08-q3@2: In packet switching, packets from one message may arrive out of order. | true | Packets are routed independently, so some take slower routes, and sequence numbers are used to reorder them.
M3#computing-u09-08-q4@3: A router on the usual route between two cities fails during a download. What happens under packet switching? | Later packets are routed another way and the download continues | The whole download stops until that router is repaired | All the packets already sent are deleted and resent | The connection switches to a reserved circuit instead | Routers choose a new path for later packets, and TCP resends any packets that were lost.
SA3#computing-u09-08-q5@2,3: Compare packet switching and circuit switching for carrying Internet traffic and explain why the Internet uses packet switching. | In circuit switching a dedicated path is reserved for the whole communication, so data arrives in order with constant delay, but the capacity is wasted when nothing is being sent and the connection fails if any link breaks. In packet switching data is split into packets with headers that are routed independently over shared links, so many users can share the same lines efficiently, and packets can be rerouted around failed or busy routers. The cost is that delay varies and packets may arrive out of order or be lost, needing sequence numbers and retransmission. Internet traffic is bursty, so sharing links is far more efficient, and resilience matters for a global network, so packet switching is used. | Circuit: reserved path and steady timing ; Circuit: wasted capacity or fragility ; Packet: shared links efficient ; Packet: rerouting around failures ; Packet drawbacks and justified conclusion

## IP addresses and DNS
LV: GCSE · Application
S: Every device on the Internet needs an IP address so packets can be delivered to it, but people prefer names such as www.bbc.co.uk. The Domain Name System (DNS) is the Internet's distributed directory that turns those names into IP addresses.
O: Describe IPv4 and IPv6 addresses and explain why IPv6 was introduced
O: Distinguish public and private, static and dynamic IP addresses
O: Explain how DNS resolves a domain name to an IP address
H: IP addresses
P: An **IPv4** address is 32 bits, written as four denary numbers from 0 to 255 separated by dots, such as 192.168.1.20. With 2^{32}, about 4.3 billion, possible addresses, IPv4 has effectively run out. **IPv6** uses 128 bits, written as eight groups of four hexadecimal digits separated by colons, such as 2001:db8:0:0:0:0:0:1 (shortened to 2001:db8::1), giving about 3.4 × 10^{38} addresses.
- An IP address is a **logical** address that can change when a device moves network; a MAC address is a **physical** address fixed to the network card.
- **Private** addresses (such as 192.168.x.x and 10.x.x.x) are used inside LANs and aren't routed on the Internet; the router uses **network address translation (NAT)** to share one **public** address among all the devices.
- A **dynamic** address is leased automatically by a DHCP server and may change; a **static** address stays the same, as servers need.
X: Which of these is a valid IPv4 address: 172.16.300.4, 10.0.0.255 or 192.168.1?
> 172.16.300.4 is invalid: each part is 8 bits, so it can't exceed 255.
> 192.168.1 is invalid: it has only three parts, and an IPv4 address needs four (32 bits).
> 10.0.0.255 is valid in format: four parts, each from 0 to 255.
> It begins with 10, so it is a private address, used inside a LAN.
K: IPv4 addresses are 32 bits in four dotted parts of 0 to 255; IPv6 addresses are 128 bits in hexadecimal; private addresses inside a LAN share a public address through NAT.
H: The Domain Name System
P: A **domain name** such as www.example.co.uk is read from right to left: the root, then the top-level domain (uk), then co, example and the host www. DNS is a **hierarchy** of servers: root servers know the top-level domain servers, which know the authoritative servers for each domain, which hold the actual records.
- The browser first checks its own cache and the operating system's.
- If not found, it asks a **DNS resolver**, usually run by the Internet service provider.
- If the resolver hasn't cached the answer, it asks a root server, which refers it to the uk servers, which refer it on until the domain's **authoritative** server returns the IP address.
- The resolver returns the address to the browser and caches it for the time set in the record, so later look-ups are fast.
!: Thinking one giant DNS server holds every domain name. DNS is distributed: no single server holds all records, which spreads the load and avoids a single point of failure.
EV: established | The IANA's central pool of unallocated IPv4 addresses was exhausted in 2011, which is a main driver of IPv6 adoption.
EV: established | DNS is a distributed, hierarchical database, specified in RFCs 1034 and 1035, in which answers are cached for a time-to-live set by the record's owner.
T: IP address | A logical address identifying a device on a network so packets can be delivered to it
T: DNS | Domain Name System: the distributed system that translates domain names into IP addresses
T: DHCP | Dynamic Host Configuration Protocol: automatically assigns IP addresses to devices that join a network
SUM: IPv4 addresses are 32 bits (about 4.3 billion addresses); IPv6 uses 128 bits so there are enough for every device.
SUM: DNS resolves names to IP addresses through a hierarchy of root, top-level domain and authoritative servers, with caching at every step.
SRC: IETF, RFC 1034 Domain Names: Concepts and Facilities | standard | 1987 | https://www.rfc-editor.org/rfc/rfc1034
SRC: IETF, RFC 8200 Internet Protocol, Version 6 (IPv6) Specification | standard | 2017 | https://www.rfc-editor.org/rfc/rfc8200
SRC: IETF, RFC 1918 Address Allocation for Private Internets | standard | 1996 | https://www.rfc-editor.org/rfc/rfc1918
Q: How many bits are in an IPv4 address and in an IPv6 address? | IPv4: 32 bits; IPv6: 128 bits.
Q: What does DNS do? | Translates a domain name, such as www.bbc.co.uk, into the IP address of the server.
M1#computing-u09-09-q1@1: Which of these is a valid IPv4 address? | 192.168.0.12 | 192.168.0.256 | 192.168.12 | 2001:db8::12 | Four parts from 0 to 255; 256 is too big, three parts is too few and the last is IPv6.
M2#computing-u09-09-q2@2: Why was IPv6 introduced? | IPv4's 32-bit addresses can't give every device a unique address | IPv4 addresses could not be translated by any DNS server | IPv4 was too slow for streaming video and online games | IPv4 addresses changed whenever a device was moved | About 4.3 billion IPv4 addresses is too few; IPv6's 128 bits give about 3.4 × 10^{38}.
TF1#computing-u09-09-q3@2: When a browser looks up a domain name, the resolver always has to ask a root server. | false | Answers are cached by the browser, the operating system and the resolver, so most look-ups never reach a root server.
M3#computing-u09-09-q4@3: A family has a laptop, two phones and a TV, but their ISP gives them one public IPv4 address. How can all four use the Internet? | The router gives each a private address and translates them to the public one | The ISP gives each device its own copy of the same public address | DNS gives each device a separate domain name instead of an address | Only one device at a time can be online, taking turns automatically | NAT on the router shares one public address among devices with private addresses.
SA3#computing-u09-09-q5@2,3: Describe how a computer finds the IP address of www.example.co.uk when it has never visited the site before. | The browser checks its own cache and then the operating system's, but finds nothing, so it sends a query to its DNS resolver, usually run by the ISP. If the resolver hasn't cached it, it asks a root server, which replies with the address of the servers for the uk top-level domain. The resolver asks those, and is referred to the servers for co.uk and then to the authoritative server for example.co.uk. The authoritative server returns the IP address for www.example.co.uk. The resolver sends this to the computer and caches it, as does the computer, so later requests are answered quickly, and the browser then connects to that IP address. | Checks local cache first ; Query to resolver ; Root then top-level domain referral ; Authoritative server returns address ; Caching of the result

## HTTP, HTTPS and other application protocols
LV: GCSE · Application
S: Application-layer protocols define how particular programs talk to each other: HTTP and HTTPS fetch web pages, FTP moves files, and SMTP, IMAP and POP handle email. Each has its own messages and default port number.
O: Describe the purpose of HTTP, HTTPS, FTP, SMTP, IMAP and POP
O: Explain the HTTP request and response cycle, including methods and status codes
O: Explain how HTTPS differs from HTTP and choose the right protocol for a task
H: HTTP
P: **HTTP** (Hypertext Transfer Protocol) is used by browsers and web servers. The client sends a **request** with a **method** and a path, and the server sends back a **response** with a **status code** and, usually, the requested content. HTTP is **stateless**: each request is handled independently, so websites use cookies to remember who a user is.
- **GET** asks for a resource; **POST** sends data to the server, for example from a form.
- Status codes: **200** OK, **301** moved permanently, **404** not found, **500** internal server error. Codes starting 2 mean success, 3 redirection, 4 a client error and 5 a server error.
X: A browser requests a page that has moved and then fetches it from its new location.
> The browser sends the request GET /news HTTP/1.1 to the server, with the header Host: www.example.com.
> The server replies with status 301 Moved Permanently and a Location header giving www.example.com/latest.
> The browser automatically sends GET /latest.
> The server replies 200 OK with the HTML in the body, and the browser displays it.
K: HTTP is a stateless request-response protocol: a client sends a method such as GET or POST, and the server returns a status code and content. HTTPS is the same protocol carried over an encrypted TLS connection.
H: HTTPS and other protocols
P: **HTTPS** is HTTP sent over **TLS** (Transport Layer Security). Before any HTTP is exchanged, the browser and server agree encryption keys, and the server proves its identity with a digital certificate. The requests and responses are then encrypted, so someone intercepting the traffic can't read or change them. The default port is 443, compared with 80 for HTTP; the padlock in the browser shows TLS is in use.
- **FTP** (File Transfer Protocol, port 21): uploads and downloads files between a client and server; unencrypted, so SFTP or FTPS are used now.
- **SMTP** (Simple Mail Transfer Protocol, port 25, or 587 for submission): sends email from a client to a server and between mail servers.
- **IMAP** (port 143, or 993 secured): reads email that stays on the server, synchronised across every device.
- **POP3** (port 110, or 995 secured): downloads email to one device, usually deleting it from the server.
!: Saying that SMTP is used to receive and read emails. SMTP sends and relays mail; IMAP or POP is used to collect it from the mail server.
EV: established | HTTP semantics, including methods and status codes, are defined in RFC 9110, and HTTPS uses TLS, whose current version 1.3 is specified in RFC 8446.
EV: established | IMAP keeps messages on the server and synchronises them across clients, while POP3 is designed to download messages to a single client.
T: HTTP | Hypertext Transfer Protocol: the request-response protocol used to transfer web pages and other resources
T: HTTPS | HTTP carried over an encrypted, authenticated TLS connection
T: Status code | A three-digit code in an HTTP response saying whether the request succeeded, such as 200 or 404
SUM: HTTP uses requests (GET, POST) and responses with status codes; it is stateless.
SUM: HTTPS adds TLS encryption and server authentication; FTP moves files, SMTP sends mail, and IMAP and POP retrieve it.
SRC: IETF, RFC 9110 HTTP Semantics | standard | 2022 | https://www.rfc-editor.org/rfc/rfc9110
SRC: IETF, RFC 5321 Simple Mail Transfer Protocol | standard | 2008 | https://www.rfc-editor.org/rfc/rfc5321
SRC: OCR, GCSE Computer Science J277 specification, section 1.3.2 "Wired and wireless networks, protocols and layers" | standard | 2020
Q: What does HTTP status code 404 mean? | Not found: the server cannot find the requested resource.
Q: What is the difference between IMAP and POP3? | IMAP keeps emails on the server, synchronised across devices; POP3 downloads them to one device, usually removing them from the server.
M1#computing-u09-10-q1@1: Which protocol is used to send an email to a mail server? | SMTP | IMAP | POP3 | FTP | SMTP sends and relays mail; IMAP and POP3 collect it.
M2#computing-u09-10-q2@2: A user submits a sign-up form on a website. Which HTTP method normally sends the form data? | POST | GET | PUT | DELETE | POST sends data to the server to be processed; GET is used to request a resource.
TF1#computing-u09-10-q3@1: HTTPS encrypts the requests and responses sent between the browser and the web server. | true | HTTPS carries HTTP over TLS, which encrypts the traffic and authenticates the server.
M3#computing-u09-10-q4@3: A user reads email on a phone, a laptop and a tablet and wants each to show the same folders and read messages. Which protocol should the email apps use? | IMAP | POP3 | SMTP | FTP | IMAP keeps mail on the server and synchronises it; POP3 downloads to one device.
SA3#computing-u09-10-q5@2,3: Describe what happens when a browser requests a page using HTTPS rather than HTTP, and explain why HTTPS is used for logging in. | With HTTPS the browser first connects to the server on port 443 rather than 80 and sets up a TLS connection: the server sends a digital certificate proving its identity, and the two agree encryption keys. The browser then sends the normal HTTP request, such as GET or POST, and the server sends an HTTP response with a status code and content, but every message is encrypted. Over plain HTTP, a password in a POST request travels as readable text, so anyone intercepting the traffic, for example on public Wi-Fi, could read or alter it. HTTPS stops this and lets the user check they are talking to the genuine site. | Port 443 or TLS connection set up ; Certificate authenticates the server ; Same HTTP requests and responses ; Messages encrypted ; Explains interception risk for passwords

## How the web works
LV: GCSE · Application
S: The World Wide Web is a collection of linked pages and other resources, identified by URLs and fetched over the Internet with HTTP. Loading a single page brings together DNS, TCP/IP, HTTP and the browser's own work of building what you see.
O: Distinguish the World Wide Web from the Internet
O: Identify the parts of a URL and the roles of browsers, web servers and hosting
O: Describe the sequence of events when a browser loads a web page
H: The web is not the Internet
P: The **Internet** is the global network of networks: the cables, routers and protocols that carry data. The **World Wide Web** is one service that runs on it: a system of web pages and other resources, linked by hyperlinks and fetched with HTTP. Email, online gaming, video calls and file sharing also use the Internet without being part of the web. Tim Berners-Lee proposed the web at CERN in 1989.
- A **web browser** is the client: it requests pages, then interprets the HTML, CSS and JavaScript to display them.
- A **web server** stores websites and responds to HTTP requests; **web hosting** is the service of renting space on such a server, so a site is always available.
H: Anatomy of a URL
P: A **URL** (uniform resource locator) gives the location of a resource. In https://www.example.com/shop/item?id=42 the **scheme** is https (the protocol), the **host** is www.example.com (the domain name, resolved by DNS), the **path** is /shop/item (which resource on the server) and the **query** is id=42 (extra data sent to the server).
X: Trace what happens when a user types https://www.example.com/shop into a browser and presses Enter.
> The browser splits the URL: scheme https, host www.example.com, path /shop.
> It asks DNS for the IP address of www.example.com, unless it already has it cached.
> It opens a TCP connection to that IP address on port 443 and sets up the TLS encryption that HTTPS needs.
> It sends an HTTP GET request for /shop; the server replies 200 OK with an HTML document.
> As it reads the HTML, the browser finds links to CSS files, scripts and images, and sends a further request for each one.
> It builds the page from the HTML, applies the CSS styles, runs the JavaScript and displays (renders) the result.
K: The web is a service on the Internet: browsers use a URL to find a server through DNS, fetch resources with HTTP or HTTPS, and render them from HTML, CSS and JavaScript.
H: Making the web faster
- Browsers **cache** files such as images and stylesheets, so returning to a site needs fewer requests.
- **Content delivery networks (CDNs)** keep copies of popular files on servers around the world, so each user downloads from one nearby.
- **Cookies** are small pieces of data a site asks the browser to store and send back with later requests, letting a stateless protocol remember logins and baskets.
!: Using "the Internet" and "the web" as if they mean the same thing. The Internet is the network infrastructure; the web is one of many services that use it.
EV: established | Tim Berners-Lee proposed the information system that became the World Wide Web at CERN in March 1989, combining hypertext with the Internet.
EV: established | A single modern web page typically needs many separate HTTP requests for its HTML, stylesheets, scripts, images and fonts.
T: World Wide Web | A system of linked pages and resources, identified by URLs and transferred over the Internet using HTTP
T: URL | Uniform resource locator: the address of a resource on the web, made of scheme, host, path and optional query
T: Web server | A computer and software that store websites and respond to HTTP requests
SUM: The Internet is the network; the web is a service on it of linked resources fetched with HTTP.
SUM: To load a page, the browser resolves the host with DNS, connects with TCP (and TLS), sends an HTTP request and renders the HTML, CSS and JavaScript it receives.
SRC: Berners-Lee T., Information Management: A Proposal, CERN | primary | 1989 | https://www.w3.org/History/1989/proposal.html
SRC: IETF, RFC 3986 Uniform Resource Identifier (URI): Generic Syntax | standard | 2005 | https://www.rfc-editor.org/rfc/rfc3986
SRC: OCR, A level Computer Science H446 specification, section 1.3.4 "Web Technologies" | standard | 2015
Q: What is the difference between the Internet and the World Wide Web? | The Internet is the global network infrastructure; the web is a service that runs on it, made of linked pages fetched with HTTP.
Q: In the URL https://www.example.com/news, what is the host? | www.example.com, the domain name that DNS turns into an IP address.
M1#computing-u09-11-q1@1: Which of these is part of the World Wide Web rather than just the Internet? | A web page linked to others by hyperlinks | The undersea fibre cables between continents | The routers that forward packets between ISPs | The IP addresses given to every connected device | The web is the linked pages and resources; cables, routers and addresses are the Internet infrastructure.
M2#computing-u09-11-q2@2: In https://shop.example.org/basket?item=7, which part is the path? | /basket | https | shop.example.org | item=7 | https is the scheme, shop.example.org the host and item=7 the query.
TF1#computing-u09-11-q3@2: A browser loads a typical web page with a single HTTP request. | false | The HTML is fetched first, then a separate request is made for each stylesheet, script, image and font it refers to.
M3#computing-u09-11-q4@3: A UK user and an Australian user both load a large image from the same site quickly. What is the most likely reason? | A content delivery network serves each user from a nearby copy | DNS sends the image file itself along with the IP address | Each browser makes the image smaller before downloading it | The site's server switches from HTTP to FTP for images | CDNs keep copies of files on servers around the world, reducing distance and delay.
SA3#computing-u09-11-q5@2,3: Explain the roles of DNS, HTTP and the browser when a user follows a link to https://www.example.com/about. | The browser reads the URL: the scheme https tells it to use HTTP over an encrypted connection, the host is www.example.com and the path is /about. DNS is used to find the IP address of www.example.com, from the browser's cache or by asking a DNS resolver. The browser connects to that address on port 443 and sends an HTTP GET request for /about; the server replies with a status code such as 200 OK and the HTML. The browser then requests each CSS file, script and image the HTML refers to, applies the styles, runs the scripts and renders the page for the user. | Splits URL into scheme host path ; DNS resolves host to IP address ; HTTP GET request and response ; Further requests for linked resources ; Browser renders HTML CSS JavaScript

## HTML, CSS and JavaScript
LV: A level · Application
S: Web pages are built from three languages with separate jobs: HTML marks up the structure and content, CSS controls how it looks, and JavaScript makes it interactive. Keeping the three apart makes sites easier to maintain, style consistently and make accessible.
O: Describe the purpose of HTML, CSS and JavaScript and how they work together
O: Interpret common HTML elements, CSS rules and simple JavaScript
O: Explain the benefits of separating content, presentation and behaviour
H: HTML: structure
P: **HTML** (HyperText Markup Language) is a **markup language**: it labels the parts of a document with **elements**, written as an opening tag, the content and a closing tag. The browser builds a tree of these elements, the **Document Object Model (DOM)**.
- The html element contains a head (title, links to stylesheets) and a body (the visible content).
- Headings run from h1 to h6; the p element holds a paragraph; ul and ol make lists of li items.
- The a element makes a hyperlink, with its destination in the href attribute; the img element shows an image, with src for the file and alt for a text description.
- The div element groups content; the form and input elements collect user data.
- Attributes add information to an element; **id** names one unique element and **class** labels a group of elements.
H: CSS: presentation
P: **CSS** (Cascading Style Sheets) is a set of rules. Each rule has a **selector**, saying which elements it applies to, and declarations in the form property: value. A selector can be an element name (p), a class with a dot (.warning) or an id with a hash (#menu). For example, the rule .warning { color: red; font-weight: bold; } makes every element with class warning bold and red. CSS is usually kept in an external file that every page links to, so one change restyles a whole site.
H: JavaScript: behaviour
P: **JavaScript** is a programming language run by the browser. It can respond to **events** such as clicks and key presses, change the DOM, check input and request data from the server without reloading the page.
X: A shop page has an input with id qty, a button and a span with id total. Write JavaScript so that clicking the button shows the price of 4.50 times the quantity.
> Find the elements: const button = document.querySelector("button");
> Define what to do: function update() { const q = Number(document.getElementById("qty").value); document.getElementById("total").textContent = (q * 4.5).toFixed(2); }
> Number converts the input's text into a number, and toFixed(2) gives two decimal places.
> Attach the handler to the event: button.addEventListener("click", update);
> Entering 3 and clicking now shows 13.50 without reloading the page.
K: HTML gives a page its structure, CSS its appearance and JavaScript its behaviour; the browser combines them into the DOM and renders the result.
H: Why keep them separate?
- One stylesheet can style every page, so a redesign changes one file, not hundreds of pages.
- Meaningful HTML (headings, lists, alt text) helps screen readers and search engines understand the content.
- Developers can work on content, design and scripts independently, and pages still show their content if scripts fail.
!: Calling HTML a programming language. HTML is a markup language: it describes structure but has no variables, selection or iteration; JavaScript provides the programming.
EV: established | HTML is maintained by WHATWG as the HTML Living Standard, CSS by the W3C, and JavaScript is standardised as ECMAScript by Ecma International.
EV: established | The alt attribute of the img element provides a text alternative used by screen readers and shown when an image fails to load.
T: HTML | HyperText Markup Language: marks up the structure and content of a web page with elements
T: CSS | Cascading Style Sheets: rules of selectors and property-value declarations that control how elements look
T: DOM | Document Object Model: the browser's tree of a page's elements, which JavaScript can read and change
SUM: HTML marks up structure with elements and attributes; CSS styles them with selector rules; JavaScript responds to events and changes the DOM.
SUM: Separating content, presentation and behaviour makes sites consistent, maintainable and more accessible.
SRC: WHATWG, HTML Living Standard | standard | 2026 | https://html.spec.whatwg.org/
SRC: Ecma International, ECMA-262 ECMAScript Language Specification | standard | 2024
SRC: OCR, A level Computer Science H446 specification, section 1.3.4 "Web Technologies" | standard | 2015
Q: In CSS, how do you select an element by class and by id? | Class with a dot (.menu); id with a hash (#menu).
Q: What is the alt attribute of an image for? | A text description, read by screen readers and shown if the image doesn't load.
M1#computing-u09-12-q1@1: Which language controls the colours and layout of a web page? | CSS | HTML | JavaScript | HTTP | CSS handles presentation; HTML gives structure, JavaScript behaviour, and HTTP transfers the files.
M2#computing-u09-12-q2@2: Which CSS selector applies a rule to every element with the class note? | .note | #note | note | *note | A dot selects a class; a hash selects one element by id; a bare name selects an element type.
TF1#computing-u09-12-q3@2: HTML can be used to write loops and make decisions. | false | HTML is a markup language with no selection or iteration; JavaScript is used for programming in the page.
M3#computing-u09-12-q4@3: A site has 200 pages, and the owner wants to change the font of every heading. What makes this a quick job? | One external stylesheet linked from every page | A separate font setting written into each heading | A JavaScript loop that runs when each page has loaded | A new HTML attribute added to each of the pages | Changing one rule in a shared external stylesheet updates every page.
SA3#computing-u09-12-q5@2,3: A form needs a button that, when clicked, shows a message saying how many characters the user has typed into a text box. Explain the role of HTML, CSS and JavaScript in this, including how the JavaScript connects to the page. | HTML provides the structure: an input element for the text box, a button element and an element such as a p or span with an id to hold the message. CSS styles them, for example the font, size and colour of the message, preferably in an external stylesheet. JavaScript provides the behaviour: it finds the elements in the DOM, for example with getElementById, and adds an event listener for the button's click event. When clicked, the function reads the input's value, finds its length and sets the message element's textContent to show the count, changing the page without reloading it. | HTML elements for input button and message ; CSS styles appearance ; JavaScript finds elements in DOM ; Event listener on click ; Reads value and updates page content

## Client-side and server-side processing
LV: A level · Evaluation
S: Web applications split their work between the user's browser (client-side) and the web server (server-side). Choosing where each task runs affects speed, the load on the server, what data can be reached and how far the result can be trusted.
O: Describe client-side and server-side processing and give examples of each
O: Explain why input must be checked on the server even when it is checked in the browser
O: Evaluate where processing should take place in a given web application
H: Client-side processing
P: **Client-side** code, almost always JavaScript, runs in the user's browser after the page has been downloaded. It can check form input as the user types, update parts of the page, animate content and respond instantly to clicks, all without contacting the server.
- Benefits: immediate feedback; less load on the server and less network traffic; works even with a slow connection once loaded.
- Drawbacks: the code can be seen, changed or switched off by the user, so it can't be trusted; it depends on the browser and device; it can't reach the server's database directly.
H: Server-side processing
P: **Server-side** code, written in languages such as Python, PHP, Java or JavaScript (Node.js), runs on the web server. It handles requests, reads and writes the **database**, checks log-ins, processes payments and generates the HTML or data sent back.
- Benefits: the code and data are hidden from the user; results can be trusted because the user can't alter them; it works the same whatever the browser.
- Drawbacks: each action needs a round trip over the network, which is slower; heavy use puts load on the server, which must be scaled up for many users.
X: Decide where each part of an online ticket booking should be processed.
> Checking that an email address has an @ and the number of tickets is between 1 and 10 as the user types: client-side, for instant feedback.
> Checking the same input again when the form arrives: server-side, because a user could disable JavaScript or send a request directly.
> Checking seats are still free and reserving them: server-side, because it needs the shared database and must be trusted.
> Updating the seat map as the user clicks on seats: client-side, then the chosen seats are sent to the server for confirmation.
K: Use client-side processing for speed and convenience and server-side processing for anything involving shared data or trust; input checked in the browser must always be checked again on the server.
H: Combining the two
P: Most modern sites use both. The browser sends small background requests to the server and updates just part of the page when the reply arrives (often with the fetch function, returning JSON data), so the page feels instant while the server still holds the data and makes the decisions. Searching as you type and infinite scrolling work this way.
!: Thinking client-side validation makes a site secure. It only improves usability: anyone can bypass the browser, so the server must validate every input itself.
EV: established | Client-side validation can be bypassed by disabling scripts or crafting requests directly, so security guidance requires validation on the server.
EV: contested | How much processing to move into the browser is a design choice: rich client-side applications reduce server load and feel faster, but can be slower to start and harder to make accessible.
T: Client-side processing | Processing carried out by the user's browser, usually with JavaScript
T: Server-side processing | Processing carried out on the web server, such as database queries and log-in checks
T: Validation | Checking that input is sensible and in the expected format before it is used
SUM: Client-side code runs in the browser: fast and light on the server, but visible and untrustworthy.
SUM: Server-side code runs on the server: it reaches the database and can be trusted, but needs network round trips and server capacity.
SRC: OCR, A level Computer Science H446 specification, section 1.3.4 "Web Technologies": client-side and server-side processing | standard | 2015
SRC: OWASP Foundation, Input Validation Cheat Sheet | guidance | 2024 | https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html
Q: Why must input be validated on the server even if it is validated in the browser? | The user can disable or bypass client-side code, so the server can't trust what it receives.
Q: Give one advantage of client-side processing. | Instant feedback to the user, and less load on the server and network.
M1#computing-u09-13-q1@1: Where does client-side JavaScript run? | In the user's web browser | On the web server | On the DNS resolver | In the site's database | Client-side code is downloaded with the page and executed by the browser.
M2#computing-u09-13-q2@2: Which task must be done server-side in an online shop? | Checking how many of an item are left in stock | Highlighting a box the user has left empty | Showing a larger photo when an image is clicked | Adding up the basket total as items are added | Stock levels are in the shared database on the server; the others can run in the browser.
TF1#computing-u09-13-q3@3: If a form checks its input with JavaScript, the server does not need to check it again. | false | Client-side checks can be switched off or bypassed, so the server must validate all input itself.
M3#computing-u09-13-q4@3: A site's server is overloaded because every keystroke in a form is sent for checking. Which change would help most? | Do format checks in the browser and full checks once on submission | Remove all validation, so that the server has much less to do | Move every check into the browser and stop checking on the server | Send the whole page to the browser again after each keystroke | Client-side checks cut traffic for simple format errors; the server still validates once when the form is submitted.
SA3#computing-u09-13-q5@2,3: A bank is building an online loan calculator that shows monthly repayments as the customer moves a slider, and then lets them apply. Evaluate where each part should be processed. | The repayment calculation for the slider should be client-side in JavaScript: it needs no private data, the formula can safely be public, and the customer sees results instantly without a request to the server for each movement, which also reduces server load. The application must be processed server-side: it needs the customer's account and credit details from the bank's database, the decision must be trusted, and the code and data must be hidden from users. Any figures sent with the application, including the amount and term, must be validated and recalculated on the server, because client-side values can be altered. So a combination works best: client-side for responsiveness, server-side for data and trust. | Calculator client-side for instant feedback ; Reduced server load ; Application server-side for database access ; Trust or hidden code and data ; Server revalidates client values and concludes

## Search engines and PageRank
LV: A level · Application
S: A search engine finds the most useful pages among billions in a fraction of a second. It does this by crawling the web in advance, building an index of the words on each page and ranking the results; Google's original ranking algorithm, PageRank, judged a page's importance by the links pointing to it.
O: Describe how search engines crawl and index the web
O: Explain the PageRank algorithm and calculate PageRank values
O: Discuss the factors that affect search ranking and the limitations of PageRank
H: Crawling and indexing
P: A **web crawler** (spider) is a program that visits pages, stores their content and follows their links to discover more pages, revisiting sites to catch changes. Site owners can ask crawlers to skip pages with a robots.txt file.
P: The content is then **indexed**. An **inverted index** maps each word to a list of the pages that contain it (and where), much like the index at the back of a book. When a user searches, the engine looks up the query words in the index rather than scanning the web, then **ranks** the matching pages.
H: PageRank
P: **PageRank**, described by Sergey Brin and Larry Page in 1998, treats a link from page T to page A as a vote for A. A vote is worth more if T itself has a high PageRank, and less if T links to many pages, because T shares its rank among all its outgoing links. The **damping factor** d, usually 0.85, models a surfer who follows a link 85% of the time and jumps to a random page otherwise.
E: PR(A) = (1 − d) + d × (PR(T_{1}) ÷ C(T_{1}) + … + PR(T_{n}) ÷ C(T_{n})) :: T_{1} to T_{n} link to A; C(T) is the number of outgoing links on T
P: The values depend on each other, so they are found by **iteration**: give every page a starting value of 1, recalculate every page from the previous values, and repeat until the values stop changing.
X: Pages A, B and C: A links to B and C, B links to C, and C links to A. With d = 0.85 and every page starting at 1, carry out two iterations.
> C(A) = 2, C(B) = 1, C(C) = 1. A is linked from C; B from A; C from A and B.
> Iteration 1: PR(A) = 0.15 + 0.85 × (1 ÷ 1) = 1.000; PR(B) = 0.15 + 0.85 × (1 ÷ 2) = 0.575; PR(C) = 0.15 + 0.85 × (1 ÷ 2 + 1 ÷ 1) = 1.425.
> Iteration 2: PR(A) = 0.15 + 0.85 × 1.425 = 1.361; PR(B) = 0.15 + 0.85 × (1.000 ÷ 2) = 0.575; PR(C) = 0.15 + 0.85 × (1.000 ÷ 2 + 0.575) = 1.064.
> Repeating until stable gives about A = 1.16, B = 0.64, C = 1.19, and the values still add up to 3, the number of pages.
> C ranks highest: it is linked from both other pages, while B ranks lowest, receiving only half of A's vote.
K: PageRank scores a page by the PageRank of the pages linking to it, each divided by its number of outgoing links, with damping d; the values are found by iterating until they settle.
H: Ranking today
- Modern search engines combine hundreds of signals: how well the content matches the query, the freshness of the page, the user's location and language, page speed and mobile friendliness, as well as link-based measures.
- Pure PageRank can be manipulated by **link farms**, networks of pages created only to link to each other, so engines detect and discount them.
- Search engine optimisation (SEO) is the practice of designing pages so they rank well, with good structure, relevant content and genuine links.
!: Thinking a page's PageRank depends only on how many links point to it. Links from high-ranking pages count for more, and a vote is diluted when the linking page has many outgoing links.
EV: established | PageRank was introduced by Brin and Page in 1998 as part of the original Google search engine, using a damping factor of 0.85.
EV: established | Google states that current ranking uses many signals, of which link analysis such as PageRank is only one.
T: Web crawler | A program that visits web pages, records their content and follows links to find more pages
T: Inverted index | A data structure mapping each word to the pages that contain it
T: Damping factor | In PageRank, the probability (usually 0.85) that a surfer follows a link rather than jumping to a random page
SUM: Search engines crawl the web, build an inverted index of words to pages and rank the matches for each query.
SUM: PageRank scores pages from the ranks of the pages linking to them, divided by their outgoing links, iterating until stable.
SRC: Brin S. and Page L., The Anatomy of a Large-Scale Hypertextual Web Search Engine, Computer Networks and ISDN Systems 30 | primary | 1998
SRC: Page L., Brin S., Motwani R. and Winograd T., The PageRank Citation Ranking: Bringing Order to the Web, Stanford InfoLab technical report | primary | 1999
SRC: OCR, A level Computer Science H446 specification, section 1.3.4 "Web Technologies": search engine indexing and PageRank | standard | 2015
Q: What does a search engine's index store? | For each word, the list of pages containing it, so a query is answered without scanning the web.
Q: Why does a link from a page with many outgoing links count for less in PageRank? | The linking page's PageRank is divided equally among all its outgoing links.
M1#computing-u09-14-q1@1: What does a web crawler do? | Visits pages and follows their links to discover more | Ranks pages by how often their words appear | Blocks pages that contain harmful content | Translates domain names into IP addresses | Crawlers discover and collect pages; indexing and ranking come afterwards.
M2#computing-u09-14-q2@3: Page D is linked from P (PageRank 2, with 4 outgoing links) and Q (PageRank 1, with 1 outgoing link). With d = 0.85, what is PR(D)? | 1.425 | 1.500 | 1.275 | 3.000 | 0.15 + 0.85 × (2 ÷ 4 + 1 ÷ 1) = 0.15 + 0.85 × 1.5 = 1.425.
TF1#computing-u09-14-q3@2: In PageRank, the number of links pointing to a page is the only thing that decides its score. | false | The rank of each linking page, and how many outgoing links it has, also matter.
M3#computing-u09-14-q4@3: Why did search engines stop relying on PageRank alone? | Link farms could inflate scores, and links alone ignore relevance to the query | PageRank could only be calculated for fewer than a million pages | The damping factor made every page end up with an equal score | PageRank needed every website owner to submit their links manually | Artificial link networks manipulated scores, and link popularity doesn't measure how well a page answers a query.
SA3#computing-u09-14-q5@2,3: Explain how a search engine produces a ranked list of results for a query, including how PageRank contributes. | Before any search, crawlers visit pages, store their content and follow links to discover more pages. An indexer builds an inverted index mapping each word to the pages that contain it. When a query arrives, the engine looks up its words in the index to find matching pages, then ranks them. PageRank gives each page a score based on the pages that link to it: each linking page passes on its own PageRank divided by its number of outgoing links, multiplied by a damping factor of about 0.85, plus 0.15, and the scores are calculated iteratively until they settle. Pages with a high PageRank are seen as important, but modern engines combine this with relevance, freshness, location and other signals. | Crawling follows links ; Inverted index ; Query looked up then ranked ; PageRank from linking pages divided by outgoing links with damping ; Iteration or other ranking signals
`;
