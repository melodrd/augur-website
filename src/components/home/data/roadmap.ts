import { links, type LinkKey } from '../../../data/links';
/** Figma 162:412, 104×136 cover cropped to its 100px chart window. */
export const roadmapPaperSquares = [[14,18,true],[30,18,false],[62,18,false],[78,30,true],[14,46,false],[46,46,false],[86,58,false],[22,106,false],[54,118,true],[86,106,false],[70,94,false]] as const;
type RoadmapLink = { label: string; key?: LinkKey; href?: string };
export interface Milestone {id:string;date:string;label:string;status:string;title:string;body:string;links:RoadmapLink[];evidence:'posts'|'paper'|'fork'|'build'|'checks'|'apps'}
/** Canonical copy 28:7 and all six states of Roadmap / Track 162:454.
 * Refresh after each quarterly report; this snapshot is dated 5 October 2026. */
export const roadmap:Milestone[]=[
 {id:'reboot',date:'2025',label:'Augur reboots',status:'Completed · 2025',title:'Augur starts again.',body:'The Lituus Foundation restarted Augur in March 2025. In May it proposed Generalized Augur: a universal, permissionless oracle for any application.',links:[{label:'Read the mission',href:'/about/'}],evidence:'posts'},
 {id:'whitepaper',date:'January 2026',label:'Whitepaper',status:'Completed · 29 January 2026',title:'The design, published.',body:'The whitepaper explains how Augur Lituus works. It also estimates what it would cost to force a false answer, and compares that cost with other oracle designs.',links:[{label:'Read the whitepaper',key:'whitepaper'}],evidence:'paper'},
 {id:'moon-fork',date:'August 2026',label:'Moon Fork',status:'Completed · Augur v2 · 3 August 2026',title:'A fork, run live.',body:"Augur v2's fork mechanism completed its first live run on Ethereum mainnet. It split Augur into one universe per answer; REP holders migrated to the one they backed, and Yes won.",links:[{label:'Read the Q2 2026 report',key:'q2Report'}],evidence:'fork'},
 {id:'implementation',date:'Now',label:'Implementation',status:'In progress · first milestones completed in July 2026',title:'Building Augur Lituus.',body:'ChainSafe is building Augur Lituus in the open, and the Foundation checks the code against the whitepaper. Asking, reporting and resolving are built. Disputes and forks are being built now.',links:[{label:'Follow the build',key:'lituusCode'},{label:'Q2 2026 report',key:'q2Report'}],evidence:'build'},
 {id:'testing',date:'2027',label:'Testing & audits',status:'Up next · 2027',title:'Tested and audited.',body:'An oracle matters most when someone wants it to lie. So before any app relies on Augur Lituus, the code gets tested and audited, and we explain how it works in plain language.',links:[{label:'Read the Q2 2026 report',key:'q2Report'}],evidence:'checks'},
 {id:'launch',date:'2027',label:'Launch',status:'Then · 2027',title:'Ready for applications.',body:'Augur Lituus is designed for the prediction markets, insurance apps and DAOs that call on it when a real-world outcome is disputed.',links:[{label:'Talk to us',href:'/contact/'}],evidence:'apps'},
];
export const roadmapHref=(link:RoadmapLink)=>link.key?links[link.key].url:link.href!;

/** "From the blog" on the first stop: ids in src/content/blog, oldest first. The row shows the post's cover, date
 * and reading time; `title` is a shorter title where the post's own runs past two lines. */
export const roadmapPosts:{id:string;title?:string}[]=[{id:'augur-reboot-2025'},{id:'generalized-augur',title:'Generalized Augur'}];
/** "Built piece by piece" on Now: the four steps of development a piece of work passes, in order (melo, 29 Nov
 * 2026: show the steps of developing). The figure is generic on purpose (melo, 28 Nov 2026): it names no team, no
 * part of the protocol and no count. A list of what is built, the two organisations as tiles and lines of code
 * typing themselves were each turned down. */
export const roadmapBuild=['Plan','Write','Test','Review'] as const;
/** The Augur Lituus bar: a segment for each piece of the protocol, named as the story beside it names them, so the
 * figure shows what the text says (melo, 6 Dec 2026, launch review proposal 15: "Name the bars and start with the
 * built ones filled"). The first `roadmapBuilt` stand filled from the start; the loop builds the rest one lap at a
 * time, rests full and clears back to the built ones (melo, 29 Nov 2026: fewer pieces, filling up slowly). */
export const roadmapPieces=['Ask','Report','Resolve','Dispute','Fork'] as const;
export const roadmapBlocks=roadmapPieces.length,roadmapBuilt=3;
/** The Moon Fork's two universes: REPv2 migrated to each, as the Q2 2026 report (1 October 2026) and the onchain count give it. The fork report of 5 August 2026 counts differently (6,545,760.43 to Yes). `rep` is whole REP, counted up as the bar draws
 * (melo, 29 Nov 2026); `share` is the bar's width, and No's is a sliver. */
export const roadmapFork=[{name:'Yes universe',rep:6398081,share:'100%'},{name:'No universe',rep:1786,share:'.028%'}] as const;
/** "Before launch" on Testing & audits: three gates, one word each (the Q2 2026 report: tested, audited,
 * documented; the plain-language walkthrough is a goal in it). Each had a line under its word until melo asked for
 * less noise (29 Nov 2026); the story beside the figure says the rest. */
export const roadmapChecks=['Tested','Audited','Explained'] as const;
/** "Apps ask, Augur Lituus answers" on Launch: three kinds of caller, the three use cases of the Applications section
 * by their short names (melo, 29 Nov 2026: "Protocols" and "Apps" both contain prediction markets). */
export const roadmapApps=['Prediction markets','Insurance','DAOs'] as const;
