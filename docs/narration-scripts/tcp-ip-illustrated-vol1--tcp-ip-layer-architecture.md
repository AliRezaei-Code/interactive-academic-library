# TCP/IP Layering and the Architecture of the Protocol Suite

**Book:** `tcp-ip-illustrated-vol1`  
**Lecture:** `tcp-ip-layer-architecture`  
**Chapter:** `tcp-ip-layer-architecture`  
**Voice:** `en_US-ryan-medium`  
**Segments:** 14 · **Words:** 1745 · **Estimated narration time:** 12 min at 150 wpm

> An introductory lecture on the architecture of the TCP/IP suite: four layers, encapsulation and header overhead on Ethernet, IPv4 prefixes and host counts, port demultiplexing, and the contrasting contracts of TCP and UDP.

This is the dedicated listening script — written for the ear, not copied from the textbook. Spoken equations are in words; synchronized visual equations and widget names are listed for the player.

---

## [00:00] Connecting networks that do not understand each other  
`opening` · 141 words · est. 56 s
*Concepts:* protocol-layering

Imagine an office where one department uses wired Ethernet, another uses Wi-Fi, and a third reaches the world through a cellular modem. Somehow a browser on any of those machines can talk to a server on the other side of the planet as if they shared one network. The architecture that makes this ordinary miracle work is the TCP/IP protocol suite. In this lecture we follow the opening chapter of Stevens's TCP/IP Illustrated, Volume 1, and we build the architecture from the packet outward. You will learn the four layers, how encapsulation wraps one header inside another, how many bytes a payload really occupies on an Ethernet cable, how an IPv4 prefix determines a network size, how port numbers find the right program on a host, and why the suite offers two transport protocols, TCP and UDP, instead of just one.

## [00:56] The postal system inside every packet  
`intuition` · 138 words · est. 55 s
*Concepts:* protocol-layering

Think about sending a letter abroad. You write the letter and seal it in an envelope addressed to a person. The local post office puts your envelope in a sack headed for an international sorting centre. An airline loads the sack into a container, and a truck carries that container to the airport. At every stage a new label is added for that stage's job, and the earlier labels stay inside, untouched. The airline never reads your letter, and the foreign postal service never needs to know how the truck was routed. Layering in TCP/IP works in the same way. Each layer adds exactly the information its peers need, treats everything handed down as an opaque payload, and relies only on the service promised by the layer below. That narrow promise is the secret of the design's flexibility.

## [01:51] Wrapping the message: encapsulation  
`intuition` · 139 words · est. 56 s
*Concepts:* encapsulation
*Interactive visual:* `InteractiveEquation`

Now follow the message down the stack. The application hands down its data, which we will call the payload. The transport layer, say TCP, prepends its own header, and the result is called a segment. The network layer prepends the IPv4 header, making an IP datagram. The link layer, for example Ethernet, adds a header at the front and a check sequence at the back, producing a frame that can travel on the wire. At the receiving end the process runs in reverse: the link layer checks and strips its frame, the IP layer reads the destination address and the protocol field, and the transport layer reads the destination port and hands the payload to the right process. Use the interactive encapsulation equation to slide the payload size and watch the frame size and efficiency change in real time.

- **Notation:** A protocol data unit at one layer becomes the payload of the next layer's protocol data unit. On receipt each layer removes its own header and passes the rest upward.
- **Example:** Application data plus a TCP header is a segment. The segment plus an IPv4 header is a datagram. The datagram plus an Ethernet header and trailer is a frame.

## [02:47] Four layers, four scopes of address  
`rigor` · 136 words · est. 54 s
*Concepts:* protocol-layering, demultiplexing
*Visual equation:* `F = L + h_{\mathrm{TCP}} + h_{\mathrm{IP}} + 18`
*Interactive visual:* `InteractiveEquation`

Let us make the architecture precise. There are four layers. The application layer carries the meaning of the communication, with protocols such as HTTP, DNS and SMTP. The transport layer provides process-to-process delivery using TCP or UDP, and its key is the port number. The network layer provides host-to-host delivery across many networks, and its protocol is IP, which uses the destination IPv4 address. The link layer moves a frame across one physical link, using link-layer addresses such as Ethernet MAC addresses. Each layer produces a named protocol data unit: message, segment or datagram, IP datagram, and frame. The sizes nest by addition. A full Ethernet frame with a TCP segment and an IPv4 datagram equals the payload length plus the TCP header, plus the IPv4 header, plus 18 bytes for the Ethernet header and trailer.

- **Proof:** Each layer reads only its own header. Encapsulation composes layers by concatenation, and demultiplexing is a chain of local lookups: EtherType, then IP protocol number, then destination port.
- **Notation:** L is the application payload in bytes; the TCP and IPv4 fixed headers are each 20 bytes before options; Ethernet contributes 14 bytes of header and a 4-byte trailer.

## [03:41] Headers, overhead and the 1500-byte MTU  
`rigor` · 148 words · est. 59 s
*Concepts:* encapsulation
*Visual equation:* `\eta = \frac{L}{L + h_{\mathrm{TCP}} + h_{\mathrm{IP}} + 18}, \qquad L \le 1500 - h_{\mathrm{IP}} - h_{\mathrm{TCP}}`

Header accounting is where the architecture becomes genuinely quantitative. Without options, the TCP header is 20 bytes, the IPv4 header is 20 bytes, Ethernet adds 14 bytes in front and a 4-byte frame check sequence at the end, which is 18 bytes in total. So the frame is the payload plus 58 bytes. Payload efficiency is the payload divided by the frame size, and it rises as the payload grows because the header cost is nearly fixed. The 1500-byte Ethernet MTU is often misread. It limits the IP datagram, meaning the IPv4 header plus the TCP header plus the payload, not the Ethernet frame and not the application data. Subtracting the 40 bytes of TCP and IPv4 headers from 1500 leaves 1460 bytes as the largest payload that fits in one unfragmented TCP datagram. For UDP, whose header is only 8 bytes, the largest payload is 1472 bytes.

- **Example:** With no options, 1460 payload bytes become a 1480-byte TCP segment, a 1500-byte IP datagram, and a 1518-byte Ethernet frame, for 96.18 percent efficiency.
- **Why does this work?:** The MTU limits the IP datagram, not the application payload. Every byte of header or option inside the datagram reduces the payload that fits without fragmentation.

## [04:40] Worked example: a full-size TCP segment  
`example` · 154 words · est. 62 s
*Concepts:* encapsulation
*Visual equation:* `1460 + 20 + 20 + 14 + 4 = 1518`
*Interactive visual:* `InteractiveEquation`

Let us walk through a concrete packet. An application writes 1460 bytes to a TCP socket, and neither TCP nor IPv4 uses options. TCP prepends 20 bytes, so the segment is 1480 bytes. IPv4 prepends 20 bytes, so the datagram is 1500 bytes, exactly the Ethernet MTU. Ethernet then adds its 14-byte header and its 4-byte check sequence, giving a frame of 1518 bytes from destination address through frame check sequence, excluding the preamble and the gap between frames. The efficiency is 1460 divided by 1518, about 96.18 percent, so overhead is 3.82 percent. Now imagine the application writes one more byte. The datagram becomes 1501 bytes, one byte too large for the MTU. With the Don't Fragment flag set, the packet is dropped and an ICMP error comes back; without it, IPv4 splits the datagram into fragments. That is why 1460 bytes is the natural payload ceiling for TCP over IPv4 on Ethernet.

- **Example:** Add 20 bytes of TCP header to 1460 payload bytes to get 1480. Add 20 bytes of IPv4 header to get 1500. Add 18 bytes of Ethernet framing to get 1518.
- **Why does this work?:** The datagram equals the MTU exactly, so one more payload byte would force fragmentation or an ICMP error when the Don't Fragment flag is set.

## [05:42] Addresses, prefixes and ports  
`rigor` · 166 words · est. 66 s
*Concepts:* ip-addressing, demultiplexing
*Visual equation:* `N_{\mathrm{host}} = 2^{32-p} - 2`

Every layer that picks one recipient among many needs an address. At the network layer, IPv4 uses a 32-bit address written as four decimal octets. A prefix of p leading bits identifies the network, and the remaining bits identify the interface on that network. Historically the classes fixed p at 8, 16 or 24, but modern classless addressing allows any prefix length. A block with prefix length p contains 2 raised to the power 32 minus p addresses, and under the classic rule two of those are reserved, one for the network itself and one for the broadcast, leaving 2 raised to the power 32 minus p, minus 2 usable host addresses. Above IP, ports give each process its own identifier. TCP and UDP headers carry 16-bit source and destination ports, so there are 65536 port values. An IP address paired with a port is a socket, and a TCP connection is identified by the four values: source address, source port, destination address and destination port.

- **Notation:** An IPv4 address is 32 bits. A prefix of length p names the network in its leading bits and leaves 32 minus p bits for interfaces. A port number is 16 bits, so there are 65536 ports.
- **Example:** A slash 24 prefix leaves 8 host bits: 256 addresses in total, and 254 usable under the classic rule that reserves the network and broadcast addresses.

## [06:48] Two transport contracts, not one  
`misconception` · 171 words · est. 68 s
*Concepts:* transport-contracts

A common misconception says that because TCP is reliable, the IP layer underneath must also be reliable, and data sent with TCP is guaranteed to arrive. Neither half is true. IP is best effort everywhere. Routers drop datagrams when their queues fill or a link fails, and they send no notice to the sender. TCP creates reliability at the endpoints. It numbers bytes, waits for acknowledgments, retransmits after loss, orders data on arrival, and limits how much data is in flight to avoid overwhelming the receiver or the network. If the path stays broken or the peer crashes, retransmissions time out and the connection is reset, so TCP cannot deliver to a machine that is gone. UDP is not a defective TCP. It preserves message boundaries, has a fixed 8-byte header and no connection state, and leaves recovery to the application. DNS uses it because one request and one reply usually fit in a single datagram, and voice or video traffic often prefers a missed packet to a late retransmitted one.

- **Why does this work?:** TCP builds reliability at the endpoints using sequence numbers, acknowledgments, retransmission, flow control and congestion control. UDP leaves those functions out, keeping only port demultiplexing and a checksum.
- **Proof:** IP is best effort everywhere. Routers drop datagrams when queues overflow, and TCP recovers by retransmitting, unless the peer or path fails permanently.

## [07:57] Why the layered waist still shapes the Internet  
`research` · 140 words · est. 56 s
*Concepts:* protocol-layering, transport-contracts

The layered architecture described in Stevens's first chapter is still the platform for new systems. IPv6 keeps the same four layers with 128-bit addresses. QUIC, the transport behind HTTP/3, carries multiple encrypted streams, congestion control and loss recovery inside UDP datagrams. It works this way because deploying a new transport directly over IP would require changing operating systems, firewalls and middleboxes, whereas a protocol over UDP is just application payload to the existing network. Datacenter transport for machine learning is another active area: collective operations between accelerators create synchronized bursts of traffic, and researchers design congestion control and load balancing to keep those bursts efficient. Even programmable switches and RDMA fabrics keep the IP forwarding model while moving specialised functions into hardware. Every one of these systems is an argument about where to place a function in the layered stack.

- **AI / research connection:** Datacenter networks for large-scale machine learning move huge all-reduce flows between accelerators and rely on congestion control and transport design built on the same layering ideas.

## [08:53] Active recall: layers and data units  
`recall` · 21 words · est. 8 s
*Concepts:* protocol-layering, encapsulation

**Question:** Active recall. Name the four TCP/IP layers from top to bottom, and give the protocol data unit produced at each layer.

*Model answer (revealed after the thinking pause):* Application layer produces a message or stream; transport layer produces a TCP segment or UDP datagram; network layer produces an IP datagram; link layer produces a frame. Each layer adds its own header, and the link layer also adds a trailer.

## [09:01] Answer: application, transport, network, link  
`recall` · 110 words · est. 44 s
*Concepts:* protocol-layering

The four layers from top to bottom are application, transport, network and link. The application layer produces a message or a stream of data, for example an HTTP request. The transport layer adds a TCP header or a UDP header and produces a TCP segment or a UDP datagram. The network layer adds the IPv4 header and produces an IP datagram. The link layer adds its header and trailer and produces a frame, such as an Ethernet frame. The transport layer uses port numbers for process-to-process delivery, the network layer uses IP addresses for host-to-host delivery across networks, and the link layer uses link addresses for delivery across one hop.

## [09:45] Active recall: where routers stop reading  
`recall` · 28 words · est. 11 s
*Concepts:* demultiplexing, ip-addressing

**Question:** Active recall. A router receives an Ethernet frame carrying a TCP segment. Which headers does it read, which does it ignore, and what does it change before forwarding?

*Model answer (revealed after the thinking pause):* It reads the link-layer header to accept the frame and the IP header to choose a next hop from the destination IPv4 address. It treats the TCP header as opaque payload, and it writes a new link-layer header for the outgoing link.

## [09:56] Answer: IP decides, TCP stays inside  
`recall` · 99 words · est. 40 s
*Concepts:* demultiplexing

The router operates at the network layer. It accepts the incoming frame using the link-layer header, removes that header and trailer, and examines the IP datagram. It reads the destination IPv4 address, consults its forwarding table, and chooses the next hop. It decrements the time-to-live field and updates the header checksum, but it does not parse the TCP header, which is simply payload from IP's point of view. It then adds a fresh link-layer header and trailer appropriate to the outgoing link and transmits the frame. Ports and sequence numbers are read only by the destination host's transport layer.

## [10:36] Synthesis: one architecture, nested envelopes  
`synthesis` · 154 words · est. 62 s
*Concepts:* protocol-layering, encapsulation, ip-addressing, demultiplexing, transport-contracts
*Visual equation:* `F = L + h_{\mathrm{TCP}} + h_{\mathrm{IP}} + 18, \qquad \eta = \frac{L}{F}`

Let us bring the lecture together. TCP/IP solves the problem of joining heterogeneous networks by splitting communication into four layers. Each layer offers a service to the layer above, adds its own header, and reads only its own header at the destination. Encapsulation makes the layers concrete: a payload becomes a TCP segment, then an IPv4 datagram, then an Ethernet frame, and each step adds bytes. With a 1460-byte payload, the full frame is 1518 bytes and efficiency is about 96 percent; the 1500-byte MTU caps the IP datagram, not the payload. IPv4 prefixes divide a 32-bit space into network and host parts, and 16-bit ports let a host demultiplex traffic to the right process. Finally, TCP and UDP are two transport contracts. TCP gives a reliable ordered byte stream through endpoint state and retransmission, while UDP stays small and connectionless, preserving message boundaries. In the chapters ahead we open each envelope in turn.

- **Prerequisites:** Make sure you can add the header sizes and explain which layer reads each header. Everything else in the suite is a deepening of these two skills.
