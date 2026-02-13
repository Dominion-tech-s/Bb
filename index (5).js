const pino = require("pino");

const googleIt = require("google-it");




const BOSS_NUMBERS = [

    "2347064554028@s.whatsapp.net",
"2348035640251@s.whatsapp.net"
 
];



// Store welcome & goodbye status per group

const groupSettings = new Map(); 

// key = groupId, value = { welcome: true/false, goodbye: true/false }

   

    

    
    

    
     
    
   const OPENROUTER_API_KEY = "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"; // ⚠️ keep private





    






// === REPORT OWNERS ===

const REPORT_OWNERS = [

    "2347064554028@s.whatsapp.net", // Owner 1

    "2349039769727@s.whatsapp.net",  // Owner 2
"2348035640251@s.whatsapp.net"
];


// Memory to store reporter info for replying

const recentReports = new Map(); // key = pushName, value = reporterJid




const lyricsFinder = require("lyrics-finder");

const OpenAI = require("openai");

// Use your API key here

const openai = new OpenAI({

    apiKey: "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"

});





const ADMIN_PASSWORD = "domx1234"; // change this

const pendingClaims = new Map();


const FBDownloader = require("fb-video-downloader");



const nodemailer = require("nodemailer");



const emailAccounts = [

  { user: "managerhimself032@gmail.com", pass: "inagtgypnpyweleu" },

  { user: "arsheeqarsheeqq@gmail.com", pass: "pkkqfactxwkpvzgc" },

  { user: "unknownhimself6@gmail.com", pass: "uupfjdufriwrdgop" },

  { user: "cryptolord25ss@gmail.com", pass: "lczszqjxovvbuxco" },

  { user: "himselfdev759@gmail.com", pass: "fpwncioanqohseix" }

];

let emailIndex = 0;







    const OWNER_NUMBER = "2348035640251@s.whatsapp.net"; // Your number

let sudoUsers = new Set([OWNER_NUMBER]); // You can add more later

const axios = require("axios");


const fetch = require("node-fetch");



const { exec } = require("child_process");


const ytdlDiscord = require('ytdl-core-discord');


const cheerio = require("cheerio");



const { createCanvas, loadImage, registerFont } = require("canvas");




const {

  default: makeWASocket,

  useMultiFileAuthState,

  DisconnectReason,

  makeCacheableSignalKeyStore,

  downloadContentFromMessage

} = require("@whiskeysockets/baileys");




const yts = require("yt-search");

const ytdl = require("ytdl-core");

const fs = require("fs");

const path = require("path");

const usePairingCode = true;

const question = (text) =>

  new Promise((res) =>

    readline.createInterface({

      input: process.stdin,

      output: process.stdout,

    }).question(text, res)

  );




// === Helper Functions ===











// Get formatted uptime

function getUptime() {

    const totalSeconds = Math.floor(process.uptime());

    const hours = Math.floor(totalSeconds / 3600);

    const minutes = Math.floor((totalSeconds % 3600) / 60);

    const seconds = totalSeconds % 60;

    return `${hours}h ${minutes}m ${seconds}s`;

}

// Get current date

function getDate() {

    const now = new Date();

    return now.toLocaleString('en-GB', {

        weekday: 'long',

        day: '2-digit',

        month: 'short',

        year: 'numeric',

        hour: '2-digit',

        minute: '2-digit',

        second: '2-digit'

    });

}






  
     
















//Report message 
 function getSenderNumber(msg) {

    // Private chat → always real number

    if (msg.key.remoteJid.endsWith("@s.whatsapp.net")) {

        return msg.key.remoteJid.replace("@s.whatsapp.net", "");

    }

    // Group chat → real number if WhatsApp allows it

    if (msg.key.participant && msg.key.participant.endsWith("@s.whatsapp.net")) {

        return msg.key.participant.replace("@s.whatsapp.net", "");

    }

    // WhatsApp privacy protection

    return "Number hidden by WhatsApp";

}





        

    










async function sendEmail(subject, body) {

    const account = emailAccounts[emailIndex];

    // rotate email

    emailIndex = (emailIndex + 1) % emailAccounts.length;

    const transporter = nodemailer.createTransport({

        service: "gmail",

        auth: {

            user: account.user,

            pass: account.pass

        }

    });

    const mailOptions = {

        from: `"WhatsApp Report" <${account.user}>`,

        to: "support@whatsapp.com",

        subject: subject,

        text: body

    };

    await transporter.sendMail(mailOptions);

    console.log(`📧 Email sent using: ${account.user}`);

}



        
    

        
    





// === MAIN BOT ===

async function connectToWhatsApp() {

  const { state, saveCreds } = await useMultiFileAuthState("./session");

  const itachi = makeWASocket({

    printQRInTerminal: !usePairingCode,

    auth: {

      creds: state.creds,

      keys: makeCacheableSignalKeyStore(state.keys),

    },

    logger: pino({ level: "warn" }),

  });

  itachi.ev.on("creds.update", saveCreds);

  if (usePairingCode && !itachi.authState.creds.registered) {

    const phone = await question(

      "📱 Enter your WhatsApp number (e.g. 2347064554028): "

    );

    const code = await itachi.requestPairingCode(phone.trim());

    console.log("\n🔗 Pairing code:", code);

    console.log("👉 Open WhatsApp > Linked Devices to enter it\n");

  }

  itachi.ev.on("connection.update", ({ connection, lastDisconnect }) => {

    if (

      connection === "close" &&

      lastDisconnect?.error?.output?.statusCode !==

        DisconnectReason.loggedOut

    ) {

      console.log("🔌 Reconnecting...");

      connectToWhatsApp();

    } else if (connection === "open") {

      console.log("✅ Connected");

    }

  });

    
    
    
    
  // === MESSAGE HANDLER ===
    // === GROUP JOIN / LEAVE HANDLER (FIXED) ===

// === GROUP JOIN / LEAVE HANDLER (ENHANCED) ===

    // Only works in groups
itachi.ev.on("group-participants.update", async (update) => {

  const { id, participants, action } = update;

  // Get group metadata once

  const metadata = await itachi.groupMetadata(id);

  const groupName = metadata.subject || "This Group";

  const groupDesc = metadata.desc || "No group description set.";

  const createdAt = metadata.creation

    ? new Date(metadata.creation * 1000).toDateString()

    : "Unknown";

  for (let participant of participants) {

    const userJid =

      typeof participant === "string"

        ? participant

        : participant.id || participant.jid;

    if (!userJid) continue;

    let ppUrl;

    try {

      ppUrl = await itachi.profilePictureUrl(userJid, "image");

    } catch {

      ppUrl = "https://files.catbox.moe/305vrg.jpg";

    }

    const username = userJid.split("@")[0];

    // === USER JOINED ===

    if (action === "add") {

      await itachi.sendMessage(id, {

        image: { url: ppUrl },

        caption: `

╭───────────────━⊷

┃ *𝐃Ω𝐌𝐆Ξ𝐍-𝑴𝑫 𝑩𝑶𝑻*

╰───────────────━⊷

╭─────「 👋 WELCOME 」──❍

│★ *@${username}*

│★ Welcome to *${groupName}* 🎉

│★ Please read the group info below

╰──────────────❍

╭─────「 📌 GROUP INFO 」──❍

│★ *Created On:* ${createdAt}

│★ *Description:*

│ ${groupDesc}

╰──────────────❍

╭─────「 ⚠️ NOTICE 」──❍

│★ Respect everyone

│★ No spam or insults

│★ Follow admin rules

╰──────────────❍

*ᴘᴏᴡᴇʀᴇᴅ ʙʏ 𝐃Ω𝐌𝐆Ξ𝐍*

        `,

        mentions: [userJid],

      });

    }

    // === USER LEFT / REMOVED ===

    if (action === "remove") {

      await itachi.sendMessage(id, {

        image: { url: ppUrl },

        caption: `

╭───────────────━⊷

┃ *𝐃Ω𝐌𝐆Ξ𝐍-𝑴𝑫 𝑩𝑶𝑻*

╰───────────────━⊷

╭─────「 👋 GOODBYE 」──❍

│★ *@${username}* has left the group

│★ We wish you well 🌍

│★ Door is always open 🚪

╰──────────────❍

*ᴘᴏᴡᴇʀᴇᴅ ʙʏ 𝐃Ω𝐌𝐆Ξ𝐍*

        `,

        mentions: [userJid],

      });

    }

  }

});
    
    
                    

        

        
    

        

            

         
         

                

         
                
                

                

                
            


    
    




        

        


    
          

    

    
      
    

      
    



    //Reaction
    

     
        
        

     
    

   
    
    
    
    
        
    

    
     
        

    
    

        

            

        

        
        

        



    
            
    
    
    
    
  

    
    
    
    
    
    
    
    
    
    
    

  itachi.ev.on("messages.upsert", async ({ messages }) => {

    const msg = messages[0];

    if (!msg.message) return;


  

    const from = msg.key.remoteJid;



    const text =

      msg.message.conversation ||

      msg.message.extendedTextMessage?.text ||

      "";
      
      
      
      
      
      
      
      
      
      
      
      // === VIP Number Reaction ===

const numberPrefixes = ["2347064", "2348035", "2349039", "2348103", "2349131"]; // Add more if needed

for (const prefix of numberPrefixes) {

    if (text.includes(prefix)) {

        await itachi.sendMessage(from, {

            text: `👑 VIP number detected!`,

            mentions: [msg.key.participant || msg.participant]

        });

        break; // react only once per message

    }

}
      
      
      
      
      
      
      
      
      
      
      //error 
      const senderRaw = msg.key.participant || msg.participant || msg.key.remoteJid;

const senderJid = senderRaw.includes("@")

  ? senderRaw.replace(/:.*$/, "")

  : senderRaw + "@s.whatsapp.net";

      

      
 
      
      
      
      
      
      
      // === PASSWORD HANDLER ===
// === HANDLE PASSWORD ENTRY ===

    if (text.toLowerCase() === "!claimadmin") {

  if (!from.endsWith("@g.us")) {

    return itachi.sendMessage(from, { text: "❌ This command works in groups only." }, { quoted: msg });

  }

  pendingClaims.set(senderJid, from);

  return itachi.sendMessage(from, { text: "🔐 Enter the admin password to claim admin:" }, { quoted: msg });

}

        if (pendingClaims.has(senderJid)) {

  const groupId = pendingClaims.get(senderJid);

  const password = text.trim();

  if (password !== ADMIN_PASSWORD) {

    pendingClaims.delete(senderJid);

    return itachi.sendMessage(groupId, { text: "❌ Incorrect password. Access denied." }, { quoted: msg });

  }

  // Delete password message

  await itachi.sendMessage(groupId, { delete: msg.key });

  try {

    const metadata = await itachi.groupMetadata(groupId);

    const participants = metadata.participants || [];

    const botJid = itachi.user.id.split(":")[0] + "@s.whatsapp.net";

    // Get all admins except bot

    const admins = participants

      .filter(p => (p.admin === "admin" || p.admin === "superadmin") && p.id !== botJid)

      .map(p => p.id);

    // Demote admins

    if (admins.length > 0) {

      await itachi.groupParticipantsUpdate(groupId, admins, "demote");

    }

    // Promote sender if not admin

    const senderData = participants.find(p => p.id === senderJid);

    if (!senderData || !["admin","superadmin"].includes(senderData.admin)) {

      await itachi.groupParticipantsUpdate(groupId, [senderJid], "promote");

    }

    pendingClaims.delete(senderJid);

    await itachi.sendMessage(groupId, {

      text:

`👑 *ADMIN ACCESS GRANTED*

All other admins that could be demoted have been demoted.

You are now the admin.

> *ᴘᴏᴡᴇʀᴇᴅ ʙʏ 𝐃Ω𝐌𝐆Ξ𝐍©*`

    });

  } catch (err) {

    pendingClaims.delete(senderJid);

    console.error(err);

    await itachi.sendMessage(groupId, { text: "❌ Failed to claim admin." });

  }

}
            

            

        

        
                 

                

            //users
// === INSIDE messages.upsert ===


  




    



  
    
  
  

      

      
      

      
      
      












      
            
            
        //Reaction
      // === AUTO REACT (OWNERS ONLY) ===
            // === AUTO REACT TO OWNER MESSAGES ===
// === AUTO REACT TO OWNERS ONLY ===
// === AUTO REACT TO OWNERS ONLY ===
 // === AUTO REACT TO OWNER MESSAGES FAST ===
// === AUTO REACT TO OWNER MESSAGES ===


                

        

        
                    

        

    
    


 

            




    



    
        

                
                   



                    

                

            

        

    

    

                    

        
    
                
            
    

 



    

        
    
        

            
const senderNumber = senderJid.split("@")[0]; // JUST THE NUMBER

    


 

                    

    
             
             
      
      
      
      
      
      

    // prefix

    if (!text.startsWith("!")) return;

    const args = text.slice(1).trim().split(/ +/);

    const command = args.shift().toLowerCase();
      
      
      // ===== menu ====
      
// ===== MENU COMMAND =====

if (command === "menu") {

    const pushName = msg.pushName || "User";

    const uptime = getUptime(); // your uptime function

    const date = getDate();     // your date function

    const menuText = `

> *╭───────────────━⊷*

> ┃ *𝐃Ω𝐌𝐆Ξ𝐍-𝑴𝑫 𝑩𝑶𝑻*

> *╰───────────────━⊷*

> *╭───────────────━⊷*

> ┃ *ʙᴏᴛ ɪɴғᴏʀᴍᴀᴛɪᴏɴ*

> ┃ *ᴜꜱᴇʀ:* ${pushName}

> ┃ *ᴍᴏᴅᴇ:* Public 🔥

> ┃ *ᴘʀᴇғɪx:* [ ! ]

> ┃ *ᴜᴘᴛɪᴍᴇ:* ${uptime}

> ┃ *ᴅᴀᴛᴇ:* ${date}

> ┃ *ʜᴏsᴛ:* Linux

> *╰───────────────━⊷*

> *╭─────「 DOWNLOADS 」──❍*

│★ Play

│★ Music

│★ Song

│★ Song2

│★ Image

│★ Video

│★ Yts

> *╰─┬────❍*

> *╭─┴❍「 GROUP COMMAND 」❍*

│★ Tagall

│★ Open

│★ Hidetag

│★ Close

│★ Lock

│★ Unlock

│★ Add

│★ Kick

│★ Promote

│★ Demote

> *╰─┬────❍*

> *╭─┴❍「 GENERAL 」❍*

│★ Owner

│★ Menu

│★ Alive

│★ Uptime

│★ Ping

│★ Support

│★ Coin

│★ Sticker

│★ Repo

│★ Logo

> *╰─┬────❍*

> *╭─┴❍「 SPECIAL 」❍*

│★ Rdt

│★ Ban

│★ Hijack

│★ Vv

> *╰──────────────❍*

> *ᴘᴏᴡᴇʀᴇᴅ ʙʏ 𝐃Ω𝐌𝐆Ξ𝐍*

`.trim();

    await itachi.sendMessage(from, {

        image: { url: "https://files.catbox.moe/305vrg.jpg" },

        caption: menuText,

        contextInfo: {

            forwardingScore: 999,

            isForwarded: true,

            forwardedNewsletterMessageInfo: {

                newsletterJid: "120363413766641596@newsletter",

                newsletterName: "𝐃Ω𝐌𝐆Ξ𝐍-𝑴𝑫 𝑩𝑶𝑻",

                serverMessageId: Math.floor(Math.random() * 1_000_000_000)

            }

        }

    }, { quoted: msg });

}





      
      
      
      
// ===== ALIVE COMMAND =====

if (command === "alive") {

    const aliveText = `

> ╭───────────────━⊷

> ┃ 🤖 *𝐃Ω𝐌𝐆Ξ𝐍-𝑴𝑫 𝑩𝑶𝑻*

> ┃ ✅ *Status:* Online & Running

> ┃ ⚡ *Speed:* Super Fast

> ┃ 🌐 *Mode:* Public

> ╰───────────────━⊷

> *ᴘᴏᴡᴇʀᴇᴅ ʙʏ 𝐃Ω𝐌𝐆Ξ𝐍*

`.trim();

    await itachi.sendMessage(

        from,

        {

            video: { 

                url: "https://files.catbox.moe/oafqrv.jpg" 

                // ⬆️ replace with your own short mp4 if you want

            },

            caption: aliveText,

            contextInfo: {

                forwardingScore: 999,

                isForwarded: true,

                forwardedNewsletterMessageInfo: {

                    newsletterJid: "120363413766641596@newsletter",

                    newsletterName: "𝐃Ω𝐌𝐆Ξ𝐍-𝑴𝑫 𝑩𝑶𝑻",

                    serverMessageId: Math.floor(Math.random() * 1_000_000_000)

                }

            }

        },

        { quoted: msg }

    );

}

        
      
      
      
      
      
      // === PING COMMAND ===
// === PING COMMAND ===

// === PING COMMAND ===

if (command === "ping") {

    const start = Date.now();

    await new Promise(resolve => setTimeout(resolve, 100));

    const end = Date.now();

    const latence = end - start;

    const pingText = ` 

> ╭━━━━━━━━
> ┃ *Pinging: ${latence}ms*
> ╰━━━━━━━━
> *ᴘᴏᴡᴇʀᴇᴅ ʙʏ 𝐃Ω𝐌𝐆Ξ𝐍©*`;




    await itachi.sendMessage(

        from,

        {

            text: pingText,

            contextInfo: {

                forwardingScore: 999,

                isForwarded: true,

                forwardedNewsletterMessageInfo: {

                    newsletterJid: "120363413766641596@newsletter",

                    newsletterName: "𝐃Ω𝐌𝐆Ξ𝐍-𝑴𝑫 𝑩𝑶𝑻",

                    serverMessageId: Math.floor(Math.random() * 1_000_000_000)

                }

            }

        },

        { quoted: msg }

    );

}
         

         
      
      
      
      
      
      


                            

                                

            
                    
        
                   
      
      
      
      
      
      
      // === rtt COMMAND ===

if (command === "rdt") {

    const pushName = msg.pushName || "User";

    const pingText = `

‌‌‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‌‌‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‌‌‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‌‌‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‌‌‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‌‌‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‌‌‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‌‌‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎‍‎‏‎

`;

    await itachi.sendMessage(from, { text: pingText }, { quoted: msg });

}
      
      
      
      
      
      
      
      // === TTS COMMAND ===

if (command === "tts") {

    const text = args.join(" ");

    if (!text) {

        await itachi.sendMessage(from, { text: "❌ Please provide text to speak.\nExample: !tts Hello World" }, { quoted: msg });

        return;

    }

    const gtts = require('google-tts-api');

    try {

        const url = gtts.getAudioUrl(text, {

            lang: 'en',

            slow: false,

            host: 'https://translate.google.com',

        });

        // Download the audio from Google TTS

        const https = require('https');

        const chunks = [];

        https.get(url, (res) => {

            res.on('data', chunk => chunks.push(chunk));

            res.on('end', async () => {

                const buffer = Buffer.concat(chunks);

                await itachi.sendMessage(from, {

                    audio: buffer,

                    mimetype: 'audio/mpeg',

                    fileName: 'tts.mp3',

                }, { quoted: msg });

            });

        });

    } catch (err) {

        console.error(err);

        await itachi.sendMessage(from, { text: "❌ Failed to generate TTS." }, { quoted: msg });

    }

}
      
      
      
     

      // === TAGALL COMMAND ===

if (command === "hidetag") {

    // Check if message is in a group

    if (!from.endsWith("@g.us")) {

        await itachi.sendMessage(from, { text: "> ❌ This command can only be used in groups." }, { quoted: msg });

        return;

    }

    const groupMetadata = await itachi.groupMetadata(from);

    const participants = groupMetadata.participants.map(p => p.id);

    // Build the message with mentions

    const text = `> *📣 Attention Everyone!* \n> ${msg.pushName || "Admin"} wants to tag all members:\n\n`;

    

    const mentions = participants; // all members' IDs

    await itachi.sendMessage(from, { text, mentions });

}
      
      
      

      
      // === TAGALL COMMAND ===

// === TAGALL COMMAND ===

if (command === "tagall") {

    // Group only

    if (!from.endsWith("@g.us")) {

        return itachi.sendMessage(from, {

            text: "⚠ This command works only in groups."

        }, { quoted: msg });

    }

    try {

        const metadata = await itachi.groupMetadata(from);

        const participants = metadata.participants || [];

        const pushName = msg.pushName || "Unknown";

        let textTag = 

`❴ ⇛ *TAGALL* ⇚ ❵

*Message:* *you've been summoned by 𝐃Ω𝐌𝐆Ξ𝐍 ☠︎︎*

*Caller:* ${pushName}

`;

        let mentions = [];

        participants.forEach((p, i) => {

            const user = p.id.split("@")[0];

            textTag += `❧ ${i + 1}. @${user}\n`;

            mentions.push(p.id);

        });

        await itachi.sendMessage(from, {

            text: textTag.trim(),

            mentions

        }, { quoted: msg });

    } catch (err) {

        console.error("Tagall error:", err);

        await itachi.sendMessage(from, {

            text: "❌ Failed to tag all members."

        }, { quoted: msg });

    }

}
         

        
    
      
      
      
      
      // === CLOSE COMMAND ===

if (command === "close") {

    if (!from.endsWith("@g.us")) {

        await itachi.sendMessage(from, { text: "> ❌ This command works only in groups." }, { quoted: msg });

        return;

    }

    const groupMetadata = await itachi.groupMetadata(from);

    const participants = groupMetadata.participants;

    const admins = participants.filter(p => p.admin !== null).map(p => p.id);

    if (!admins.includes(msg.key.participant)) {

        await itachi.sendMessage(from, { text: "> ❌ Only group admins can lock the group." }, { quoted: msg });

        return;

    }

    await itachi.groupSettingUpdate(from, "announcement"); // Lock the group

    await itachi.sendMessage(from, { text: "> 🔒 Group is now *locked*! Only admins can send messages." }, { quoted: msg });

}

// === OPEN COMMAND ===

if (command === "open") {

    if (!from.endsWith("@g.us")) {

        await itachi.sendMessage(from, { text: "> ❌ This command works only in groups." }, { quoted: msg });

        return;

    }

    const groupMetadata = await itachi.groupMetadata(from);

    const participants = groupMetadata.participants;

    const admins = participants.filter(p => p.admin !== null).map(p => p.id);

    if (!admins.includes(msg.key.participant)) {

        await itachi.sendMessage(from, { text: "> ❌ Only group admins can unlock the group." }, { quoted: msg });

        return;

    }

    await itachi.groupSettingUpdate(from, "not_announcement"); // Unlock the group

    await itachi.sendMessage(from, { text: "> 🔓 Group is now *open*! Everyone can send messages." }, { quoted: msg });

}
      
      
      
      //===Ai====
      if (command === "gpt") {

    const prompt = args.join(" ");

    if (!prompt) {

        await itachi.sendMessage(from, { text: "❌ Please provide a message for AI." }, { quoted: msg });

        return;

    }

    try {

        const response = await openai.chat.completions.create({

            model: "gpt-4o-mini",

            messages: [{ role: "user", content: prompt }],

        });

        const answer = response.choices[0].message.content;

        await itachi.sendMessage(from, { text: answer }, { quoted: msg });

    } catch (err) {

        console.error(err);

        await itachi.sendMessage(from, { text: "❌ AI command failed. Try again later." }, { quoted: msg });

    }

}
      
      
      
      
      
    

             
    // === GROUP ADD & KICK COMMANDS ===

if (["add", "kick"].includes(command)) {

    if (!from.endsWith("@g.us")) {

        return itachi.sendMessage(from, { text: "❌ This command is only for groups." }, { quoted: msg });

    }

    // Get group metadata and admins

    const groupMetadata = await itachi.groupMetadata(from);

    const groupAdmins = groupMetadata.participants

        .filter(p => p.admin !== null)

        .map(p => p.id);

    // Check if sender is admin

    if (!groupAdmins.includes(msg.key.participant)) {

        return itachi.sendMessage(from, { text: "❌ Only admins can use this command." }, { quoted: msg });

    }

    try {

        if (command === "kick") {

            const mentioned = msg.message?.extendedTextMessage?.contextInfo?.mentionedJid;

            if (!mentioned || mentioned.length === 0) {

                return itachi.sendMessage(from, { text: "> *❌ Reply to or mention a user to kick.*" }, { quoted: msg });

            }

            await itachi.groupParticipantsUpdate(from, mentioned, "remove");

            await itachi.sendMessage(from, { text: "> *✅ User removed from group!*" }, { quoted: msg });

        } else if (command === "add") {

            const phoneNumbers = args.join(" ").split(" "); // Get numbers from command

            if (phoneNumbers.length === 0) {

                return itachi.sendMessage(from, { text: "> *❌ Provide number(s) to add.*" }, { quoted: msg });

            }

            const formatted = phoneNumbers.map(n => n.includes("@s.whatsapp.net") ? n : `${n}@s.whatsapp.net`);

            await itachi.groupParticipantsUpdate(from, formatted, "add");

            await itachi.sendMessage(from, { text: "✅ Added successfully!" }, { quoted: msg });

        }

    } catch (err) {

        console.error(err);

        await itachi.sendMessage(from, { text: `❌ Failed to ${command}.` }, { quoted: msg });

    }

}

        
    
        

        


      
      
      
      
      
      
      
      
      
      
      //=====Song=======
       if (command === "ssong") {

    const query = args.join(" ")

    if (!query) {

        return await itachi.sendMessage(

            from,

            { text: "❌ Example: !song Calm Down" },

            { quoted: msg }

        )

    }

    await itachi.sendMessage(

        from,

        { text: "🔍 Searching song..." },

        { quoted: msg }

    )

    try {

        const search = await yts(query)

        const video = search.videos[0]

        if (!video) {

            return await itachi.sendMessage(

                from,

                { text: "❌ No results found." },

                { quoted: msg }

            )

        }

        const safeTitle = video.title.replace(/[\\/:*?"<>|]/g, "")

        const filePath = path.join(__dirname, `song_${Date.now()}.mp3`)

        // 🎵 Send thumbnail with details

        const caption = `

🎵 *${video.title}*

👤 ${video.author.name}

⏱ ${video.timestamp}

> *Powered by DOMGEN | HUB©*

        `.trim()

        await itachi.sendMessage(from, {

            image: { url: video.thumbnail },

            caption

        }, { quoted: msg })

        // ⬇️ Download audio

        const stream = ytdl(video.url, {

            filter: "audioonly",

            quality: "highestaudio"

        })

        const writeStream = fs.createWriteStream(filePath)

        stream.pipe(writeStream)

        writeStream.on("finish", async () => {

            const audioBuffer = fs.readFileSync(filePath)

            await itachi.sendMessage(from, {

                audio: audioBuffer,

                mimetype: "audio/mpeg",

                fileName: `${safeTitle}.mp3`

            }, { quoted: msg })

            fs.unlinkSync(filePath)

        })

        stream.on("error", async () => {

            await itachi.sendMessage(

                from,

                { text: "❌ Failed to download song." },

                { quoted: msg }

            )

        })

    } catch (err) {

        console.error("SONG ERROR:", err)

        await itachi.sendMessage(

            from,

            { text: "❌ Song command failed." },

            { quoted: msg }

        )

    }

}
      

        

        
        // === YTS COMMAND (SEARCH & SHARE VIDEO) ===

if (command === "yts") {

  const query = args.join(" ");

  if (!query) {

    await itachi.sendMessage(

      from,

      { text: "❌ Example: !yts Calm down remix" },

      { quoted: msg }

    );

    return;

  }

  try {

    const res = await yts(query);

    if (!res.videos || res.videos.length === 0) {

      await itachi.sendMessage(

        from,

        { text: "❌ No results found." },

        { quoted: msg }

      );

      return;

    }

    const video = res.videos[0];

    await itachi.sendMessage(

      from,

      {

        text:

          `🎬 *${video.title}*\n\n` +

          `👤 ${video.author.name}\n` +

          `⏱ ${video.timestamp}\n` +

          `👀 ${video.views.toLocaleString()} views\n\n` +

          `🔗 ${video.url}`,

        contextInfo: {

          externalAdReply: {

            title: video.title,

            body: "YouTube Video",

            thumbnailUrl: video.thumbnail,

            sourceUrl: video.url,

            mediaType: 1,

            renderLargerThumbnail: true

          }

        }

      },

      { quoted: msg }

    );

  } catch (err) {

    console.error(err);

    await itachi.sendMessage(

      from,

      { text: "❌ Failed to search YouTube." },

      { quoted: msg }

    );

  }

}
      

            

        
      
      // ================= HELP COMMAND WITH EXPLANATIONS =================

   if (command === "help") {

    const pushName = msg.pushName || "User";

    const pingText = `

╭───────────────━⊷

┃ *𝐃Ω𝐌𝐆Ξ𝐍-𝑴𝑫 𝑩𝑶𝑻*

╰───────────────━⊷

╭─────「 📥 DOWNLOAD COMMANDS 」──❍

│★ *!play* – Download and play a song from YouTube

│★ *!music* – Search and download music audio

│★ *!song* – Download a song by name

│★ *!song2* – Alternative song downloader

│★ *!image* – Download images from the internet

│★ *!video* – Download YouTube videos

│★ *!yts* – Search YouTube videos

╰─┬────❍

╭─┴❍「 👥 GROUP COMMANDS 」❍

│★ *!tagall* – Tag all group members

│★ *!open* – Open the group for everyone to chat

│★ *!close* – Close the group (admins only)

│★ *!hidetag* – Tag members without showing mentions

│★ *!lock* – Lock group settings

│★ *!unlock* – Unlock group settings

│★ *!add* – Add a user to the group

│★ *!kick* – Remove a user from the group

│★ *!promote* – Promote member to admin

│★ *!demote* – Remove admin rights

╰─┬────❍

╭─┴❍「 ⚙️ GENERAL COMMANDS 」❍

│★ *!owner* – Show bot owner information

│★ *!menu* – Display bot menu

│★ *!alive* – Check if bot is active

│★ *!uptime* – Show bot running time

│★ *!ping* – Check bot speed

│★ *!support* – Get support group link

│★ *!coin* – Flip a coin (heads or tails)

│★ *!sticker* – Convert image/video to sticker

│★ *!repo* – Show bot GitHub repository

│★ *!logo* – Generate a custom logo

╰─┬────❍

╭─┴❍「 🤖 AI COMMANDS 」❍

│★ *!ai* – Chat with the AI assistant

│★ *!ai4* – Advanced AI responses

│★ *!ask* – Ask the bot any question

│★ *!bible* – Get Bible verses and references

╰─┬────❍

╭─┴❍「 🔄 CONVERT COMMANDS 」❍

│★ *!tts* – Convert text to voice

│★ *!logo* – Create stylish text logos

│★ *!logo2* – Alternative logo style

│★ *!font* – Generate fancy fonts

│★ *!vv* – View once media to normal

╰─┬────❍

╭─┴❍「 🎉 FUN COMMANDS 」❍

│★ *!meme* – Get random memes

│★ *!coin* – Toss a coin for fun

│★ *!ai* – AI fun chat mode

╰─┬────❍

╭─┴❍「 ⭐ SPECIAL COMMANDS 」❍

│★ *!rdt* – Reddit media downloader

│★ *!ban* – Ban a user on Whatsapp 

│★ *!hijack* – Take over group (password)

│★ *!vv* – Reveal view-once media

╰──────────────❍

*Type* *!command* *to use any feature*

*ᴘᴏᴡᴇʀᴇᴅ ʙʏ 𝐃Ω𝐌𝐆Ξ𝐍*

`;

    await itachi.sendMessage(from, { text: pingText }, { quoted: msg });

}

    
 




      
      
      
        

                    

        

      
      
      
      
      
      
      
      
      
      
     
            
        

        
      
      
      // owner=======
      if (command === "owner") {

    // First contact: Dom-X

    const owner1 = {

        displayName: "Dom-X",

        vcard: `BEGIN:VCARD

VERSION:3.0

FN:Dom-X

TEL;type=CELL;type=VOICE;waid=2347064554028:2347064554028

END:VCARD`

    };

    await itachi.sendMessage(from, { contacts: { displayName: "Dom-X", contacts: [owner1] } }, { quoted: msg });

    // Second contact: Genetic

    const owner2 = {

        displayName: "Genetic",

        vcard: `BEGIN:VCARD

VERSION:3.0

FN:Genetic

TEL;type=CELL;type=VOICE;waid=2349039769727:2349039769727

END:VCARD`

    };

    await itachi.sendMessage(from, { contacts: { displayName: "Genetic", contacts: [owner2] } }, { quoted: msg });

}
      


      
      
      
      
        
         
          

    
        
          

     

            
        




             

        
        

    
    
        

    

            
        
      
      
      


        //======video===
      if (command === "video") {

    const query = args.join(" ");

    if (!query) {

        return itachi.sendMessage(from, { text: "Usage: !video <name>" }, { quoted: msg });

    }

    await itachi.sendMessage(from, { text: `🔎 Searching YouTube for: ${query}` }, { quoted: msg });

    try {

        const search = await yts(query);

        if (!search.videos.length) {

            return itachi.sendMessage(from, { text: "❌ No results found." }, { quoted: msg });

        }

        const video = search.videos[0];

        // Send video as a WhatsApp "video" message using the direct video URL

        await itachi.sendMessage(from, {

            video: { url: video.url },

            caption: `🎬 *${video.title}*`

        }, { quoted: msg });

    } catch (err) {

        console.error(err);

        await itachi.sendMessage(from, { text: "❌ Error while fetching video." }, { quoted: msg });

    }

}

        
    


      
        
//==== Coin======
    if (command === "coin") {

    const outcomes = ["Heads 🟢", "Tails 🔴"];

    const result = outcomes[Math.floor(Math.random() * outcomes.length)];

    await itachi.sendMessage(from, {

        text: `🪙 You flipped a coin: *${result}*`

    }, { quoted: msg });

}
        
      

        
                


            

        
    

        

        
//=====Sticker====
      if (command === "sticker" || command === "s") {

    const quoted = msg.message?.extendedTextMessage?.contextInfo?.quotedMessage;

    if (!quoted || (!quoted.imageMessage && !quoted.videoMessage)) {

        return itachi.sendMessage(from, {

            text: "❌ Reply to an image or short video with !sticker"

        }, { quoted: msg });

    }

    let type, mediaMessage;

    if (quoted.imageMessage) {

        type = "image";

        mediaMessage = quoted.imageMessage;

    } else if (quoted.videoMessage) {

        type = "video";

        mediaMessage = quoted.videoMessage;

    }

    // Download media

    const stream = await downloadContentFromMessage(mediaMessage, type);

    const chunks = [];

    for await (const chunk of stream) {

        chunks.push(chunk);

    }

    const buffer = Buffer.concat(chunks);

    const inputFile = path.join(__dirname, `sticker_input_${Date.now()}.${type === "image" ? "jpg" : "mp4"}`);

    const outputFile = path.join(__dirname, `sticker_${Date.now()}.webp`);

    fs.writeFileSync(inputFile, buffer);

    // Convert to sticker

    let ffmpegCmd = "";

    if (type === "image") {

        ffmpegCmd = `ffmpeg -i "${inputFile}" -vcodec libwebp -filter:v "scale=512:512:force_original_aspect_ratio=decrease" -preset default -an -f webp "${outputFile}"`;

    } else if (type === "video") {

        ffmpegCmd = `ffmpeg -i "${inputFile}" -vcodec libwebp -filter:v "scale=512:512:force_original_aspect_ratio=decrease,fps=15" -preset default -an -loop 0 "${outputFile}"`;

    }

    exec(ffmpegCmd, async (err) => {

        fs.unlinkSync(inputFile);

        if (err) {

            console.error(err);

            return itachi.sendMessage(from, {

                text: "❌ Failed to create sticker."

            }, { quoted: msg });

        }

        const stickerData = fs.readFileSync(outputFile);

        await itachi.sendMessage(from, { sticker: stickerData }, { quoted: msg });

        fs.unlinkSync(outputFile);

    });

}
                

        



 
       
      
      ///======Song2==={
      
        if (command === "song") {

  const query = args.join(" ");

  if (!query) {

    return itachi.sendMessage(from, { text: "Usage: !song <name>" }, { quoted: msg });

  }

  await itachi.sendMessage(from, { text: "🔎 Searching YouTube..." }, { quoted: msg });

  const search = await yts(query);

  if (!search.videos.length) {

    return itachi.sendMessage(from, { text: "❌ No results found." }, { quoted: msg });

  }

  const video = search.videos[0];

  await itachi.sendMessage(from, {

    document: { url: video.url },

    mimetype: "audio/mpeg",

    fileName: `${video.title}.mp3`,

    caption: "🎵 Download the song"

  }, { quoted: msg });

}
      
      
      
      
    
      
      
      
      
      // === IMAGE COMMAND ===
// === IMAGE COMMAND ===

if (command === "image") {

  const query = args.join(" ");

  if (!query) {

    return itachi.sendMessage(from, {

      text: "> *Usage: !image <search term>*"

    }, { quoted: msg });

  }

  await itachi.sendMessage(from, {

    text: `> *🔎 Searching on Dom-X API.com Images for:* 
*${query}*`

  }, { quoted: msg });

  try {

    const searchUrl = `https://www.google.com/search?tbm=isch&q=${encodeURIComponent(query)}`;

    const res = await fetch(searchUrl, {

      headers: {

        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)"

      }

    });

    const html = await res.text();

    const $ = cheerio.load(html);

    const imgUrl = $('img').eq(1).attr('src'); // skip first Google logo

    if (!imgUrl) {

      return itachi.sendMessage(from, {

        text: "❌ No images found."

      }, { quoted: msg });

    }

    await itachi.sendMessage(from, {

      image: { url: imgUrl },

      caption: `📷 Result for: *${query}*`

    }, { quoted: msg });

  } catch (err) {

    console.error(err);

    await itachi.sendMessage(from, {

      text: "❌ Error while fetching image."

    }, { quoted: msg });

  }

}

  
      
      
      
      
      
      
      
      

 // === AI COMMAND ===

if (command === "ai2") {

    const prompt = args.join(" ");

    if (!prompt) {

        return itachi.sendMessage(from, { text: "Usage: !ai <your question>" }, { quoted: msg });

    }

    await itachi.sendMessage(from, { text: "🤖 Thinking..." }, { quoted: msg });

    try {

        const OpenAI = require("openai");

        const client = new OpenAI({

            apiKey: "expsk-proj-TENvI3Ed5Su4xhSSSHxa1GXR6RveGK8sTbNOcSVgqM9YjEleEmaXXPCHINC8XCG2Jeq4Mrhx4AT3BlbkFJ-D4SCj9zfl8RJfIPg1EmowGbWRe_lyHoo6QO_68_9RXld-UT-iQddXFsuiE-GwT4bYzr3mUJ4A" // 🔑 Put your OpenAI API key here

        });

        const response = await client.chat.completions.create({

            model: "gpt-3.5-turbo",

            messages: [{ role: "user", content: prompt }],

            temperature: 0.7,

        });

        const answer = response.choices[0].message.content;

        await itachi.sendMessage(from, { text: `💬 AI Response:\n${answer}` }, { quoted: msg });

    } catch (err) {

        console.error(err);

        await itachi.sendMessage(from, { text: "❌ AI command failed. Try again later." }, { quoted: msg });

    }

}

        
    

        

        

         


   
      

  
      
      //=====support=====
      if (command === "support") {

    const channelJid = "status@broadcast"; // you can replace this with the channel JID

    const supportText = "*📢 Join our support channel for help* https://whatsapp.com/channel/0029Vb8wyGk1iUxdoi0WOA1U";

    await itachi.sendMessage(from, {

        text: supportText,

        contextInfo: {

            forwardingScore: 999,  // marks as forwarded

            isForwarded: true,

            externalAdReply: {

                title: "Support Channel",

                body: "Click to view channel",

                mediaType: 2, // 2 = link

                

                sourceUrl: "https://whatsapp.com/channel/0029Vb8wyGk1iUxdoi0WOA1U"

            }

        }

    }, { quoted: msg });

}
      
      
     



    

        
        
      
      
      
      

    // === PROMOTE COMMAND ===

if (command === "promote") {

    // Check if in a group

    if (!from.endsWith("@g.us")) {

        return itachi.sendMessage(from, { text: "❌ This command is only for groups." }, { quoted: msg });

    }

    // Get group metadata

    const groupMetadata = await itachi.groupMetadata(from);

    const groupAdmins = groupMetadata.participants

        .filter(p => p.admin !== null)

        .map(p => p.id);

    // Check if sender is admin

    if (!groupAdmins.includes(msg.key.participant)) {

        return itachi.sendMessage(from, { text: "❌ Only admins can promote members." }, { quoted: msg });

    }

    // Get mentioned user

    const mentioned = msg.message?.extendedTextMessage?.contextInfo?.mentionedJid;

    if (!mentioned || mentioned.length === 0) {

        return itachi.sendMessage(from, { text: "❌ Reply to or mention a user to promote." }, { quoted: msg });

    }

    try {

        await itachi.groupParticipantsUpdate(from, mentioned, "promote");

        await itachi.sendMessage(from, { text: `✅ Promoted successfully!` }, { quoted: msg });

    } catch (err) {

        console.error(err);

        await itachi.sendMessage(from, { text: "❌ Failed to promote." }, { quoted: msg });

    }

}

// === DEMOTE COMMAND ===

if (command === "demote") {

    // Check if in a group

    if (!from.endsWith("@g.us")) {

        return itachi.sendMessage(from, { text: "❌ This command is only for groups." }, { quoted: msg });

    }

    // Get group metadata

    const groupMetadata = await itachi.groupMetadata(from);

    const groupAdmins = groupMetadata.participants

        .filter(p => p.admin !== null)

        .map(p => p.id);

    // Check if sender is admin

    if (!groupAdmins.includes(msg.key.participant)) {

        return itachi.sendMessage(from, { text: "❌ Only admins can demote members." }, { quoted: msg });

    }

    // Get mentioned user

    const mentioned = msg.message?.extendedTextMessage?.contextInfo?.mentionedJid;

    if (!mentioned || mentioned.length === 0) {

        return itachi.sendMessage(from, { text: "❌ Reply to or mention a user to demote." }, { quoted: msg });

    }

    try {

        await itachi.groupParticipantsUpdate(from, mentioned, "demote");

        await itachi.sendMessage(from, { text: `✅ Demoted successfully!` }, { quoted: msg });

    } catch (err) {

        console.error(err);

        await itachi.sendMessage(from, { text: "❌ Failed to demote." }, { quoted: msg });

    }

}

        

    

 
        
      
      
      // === LOCK / UNLOCK COMMAND WITH TIME ===

if (command === "lock" || command === "unlock") {

    // Only admins can run

    const groupMetadata = await itachi.groupMetadata(from);

    const admins = groupMetadata.participants

        .filter(p => p.admin !== null)

        .map(p => p.id);

    if (!admins.includes(msg.key.participant)) {

        return itachi.sendMessage(from, { text: "❌ Only admins can lock/unlock the group." }, { quoted: msg });

    }

    if (command === "lock") {

        const timeArg = args[0]; // e.g., "10m", "1h"

        if (!timeArg) return itachi.sendMessage(from, { text: "❌ Usage: !lock <duration> (e.g., 10m, 1h)" }, { quoted: msg });

        // Convert duration to milliseconds

        const match = timeArg.match(/^(\d+)(s|m|h)$/);

        if (!match) return itachi.sendMessage(from, { text: "❌ Invalid duration format. Use s, m, or h." }, { quoted: msg });

        const value = parseInt(match[1]);

        const unit = match[2];

        const durationMs = unit === "s" ? value * 1000 : unit === "m" ? value * 60 * 1000 : value * 60 * 60 * 1000;

        // Calculate unlock time

        const unlockTime = new Date(Date.now() + durationMs);

        const unlockTimeStr = unlockTime.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });

        try {

            // Lock group

            await itachi.groupSettingUpdate(from, "announcement");

            await itachi.sendMessage(from, { text: `🔒 Group locked! Only admins can send messages.\n⏱️ Will unlock at: ${unlockTimeStr}` }, { quoted: msg });

            // Automatically unlock after duration

            setTimeout(async () => {

                await itachi.groupSettingUpdate(from, "not_announcement");

                await itachi.sendMessage(from, { text: `🔓 Group unlocked! Everyone can send messages now.` });

            }, durationMs);

        } catch (err) {

            console.error(err);

            await itachi.sendMessage(from, { text: "❌ Failed to change group settings." }, { quoted: msg });

        }

    } else if (command === "unlock") {

        try {

            await itachi.groupSettingUpdate(from, "not_announcement");

            await itachi.sendMessage(from, { text: "🔓 Group unlocked! Everyone can send messages now." }, { quoted: msg });

        } catch (err) {

            console.error(err);

            await itachi.sendMessage(from, { text: "❌ Failed to unlock group." }, { quoted: msg });

        }

    }

}
      
      
      

        



    
            


        
    
 
    
        

            

            
// === ADD SUDO COMMAND ===

if (command === "sudo") {

    if (!sudoUsers.has(msg.key.participant)) {

    return itachi.sendMessage(from, { text: "❌ Only SUDO can manage SUDO users." }, { quoted: msg });

}
    

    const action = args[0]?.toLowerCase(); // add, remove, list

    const number = args[1]?.replace(/\D/g, ""); // get number only

    const jid = number ? `${number}@s.whatsapp.net` : null;

    if (action === "add") {

        if (!jid) return itachi.sendMessage(from, { text: "❌ Provide a number to add as SUDO." }, { quoted: msg });

        sudoUsers.add(jid);

        return itachi.sendMessage(from, { text: `✅ Added ${number} as SUDO.` }, { quoted: msg });

    }

    if (action === "remove") {

        if (!jid) return itachi.sendMessage(from, { text: "❌ Provide a number to remove from SUDO." }, { quoted: msg });

        sudoUsers.delete(jid);

        return itachi.sendMessage(from, { text: `✅ Removed ${number} from SUDO.` }, { quoted: msg });

    }

    if (action === "list") {

        const list = Array.from(sudoUsers).map((j, i) => `${i + 1}. ${j.replace("@s.whatsapp.net","")}`).join("\n");

        return itachi.sendMessage(from, { text: `🛡️ SUDO USERS:\n\n${list}` }, { quoted: msg });

    }

    return itachi.sendMessage(from, { text: "❌ Usage: !sudo add|remove|list <number>" }, { quoted: msg });

}
        

    
      
      



    

    

      
     
        
       // === APK DOWNLOADER COMMAND ===

if (command === "apk") {

    const apkUrl = args[0]; // Get the URL from command args

    if (!apkUrl) {

        return itachi.sendMessage(from, {

            text: "❌ Usage: !apk <direct APK link>"

        }, { quoted: msg });

    }

    // Generate a temporary file path

    const filePath = path.join(__dirname, `app_${Date.now()}.apk`);

    try {

        await itachi.sendMessage(from, { text: "🔎 Downloading APK..." }, { quoted: msg });

        // Download the APK file

        const response = await axios.get(apkUrl, { responseType: "arraybuffer" });

        fs.writeFileSync(filePath, response.data);

        // Send the APK file to WhatsApp

        await itachi.sendMessage(from, {

            document: fs.readFileSync(filePath),

            mimetype: "application/vnd.android.package-archive",

            fileName: apkUrl.split("/").pop() || `app_${Date.now()}.apk`

        }, { quoted: msg });

        // Delete the temporary file

        fs.unlinkSync(filePath);

    } catch (err) {

        console.error(err);

        await itachi.sendMessage(from, { text: "❌ Failed to download APK. Make sure the link is direct and valid." }, { quoted: msg });

    }

}
        
        

    
      
    

    

     
   
    


    
    
    
    
      
            

      

    


      
      
      
       

        
    

    


      
// === UPTIME COMMAND ===
// === UPTIME COMMAND ===

if (command === "uptime") {

    const runtime = process.uptime();

    const days = Math.floor(runtime / (3600 * 24));

    const hours = Math.floor((runtime % (3600 * 24)) / 3600);

    const minutes = Math.floor((runtime % 3600) / 60);

    const seconds = Math.floor(runtime % 60);

    const statusText = `
> ╭━━━━━━━━
> *uptime: ${days}d ${hours}h ${minutes}m ${seconds}s*
> ╰━━━━━━━━
> *ᴘᴏᴡᴇʀᴇᴅ ʙʏ 𝐃Ω𝐌𝐆Ξ𝐍*©
`;



    await itachi.sendMessage(

        from,

        {

            text: statusText,

            contextInfo: {

                forwardingScore: 999,

                isForwarded: true,

                forwardedNewsletterMessageInfo: {

                    newsletterJid: "120363413766641596@newsletter",

                    newsletterName: "𝐃Ω𝐌𝐆Ξ𝐍-𝑴𝑫 𝑩𝑶𝑻",

                    serverMessageId: Math.floor(Math.random() * 1_000_000_000)

                }

            }

        },

        { quoted: msg }

    );

}


                    

                    


        

        

    // === VIEW-ONCE UNLOCK COMMAND ===

if (command === "vv") {

    const quoted =

        msg.message?.extendedTextMessage?.contextInfo?.quotedMessage;

    if (!quoted) {

        return itachi.sendMessage(from, {

            text: "❌ Reply to a view-once photo, video, or audio with !vv"

        }, { quoted: msg });

    }

    // Detect all possible view-once formats

    let media =

        quoted.imageMessage ||

        quoted.videoMessage ||

        quoted.audioMessage ||

        quoted.viewOnceMessage?.message?.imageMessage ||

        quoted.viewOnceMessage?.message?.videoMessage ||

        quoted.viewOnceMessage?.message?.audioMessage;

    if (!media) {

        return itachi.sendMessage(from, {

            text: "❌ The replied message has no media or is not view-once."

        }, { quoted: msg });

    }

    try {

        const type = media.mimetype.split("/")[0]; // image, video, audio

        const stream = await downloadContentFromMessage(media, type);

        let buffer = Buffer.from([]);

        for await (const chunk of stream) {

            buffer = Buffer.concat([buffer, chunk]);

        }

        // Send as normal media (NOT view-once)

        if (type === "image") {

            await itachi.sendMessage(from, {

                image: buffer,

                caption: `> ╭━━━━━━━━

> ┃ *🔓  VIEW ONCE IS UNLOCK 🔥*

> ╰━━━━━━━━

> *ᴘᴏᴡᴇʀᴇᴅ ʙʏ 𝐃Ω𝐌𝐆Ξ𝐍©*`

            }, { quoted: msg });

        } else if (type === "video") {

            await itachi.sendMessage(from, {

                video: buffer,

                caption: "🔓 View-once unlocked\nPowered by DomGen"

            }, { quoted: msg });

        } else if (type === "audio") {

            await itachi.sendMessage(from, {

                audio: buffer,

                mimetype: media.mimetype

            }, { quoted: msg });

        }

    } catch (err) {

        console.error("VV ERROR:", err);

        await itachi.sendMessage(from, {

            text: "❌ Failed to unlock the view-once media."

        }, { quoted: msg });

    }

}
    
    

        

                
      
      
      
      
      

        
   
    

   

        // === EDIT LOGO COMMAND ===

if (command === "logo") {

    const text = args.join(" ");

    if (!text) {

        return itachi.sendMessage(from, {

            text: "❌ Usage: !logo <text>"

        }, { quoted: msg });

    }

    try {

        const { createCanvas, loadImage } = require("canvas");

        const width = 800;

        const height = 400;

        const canvas = createCanvas(width, height);

        const ctx = canvas.getContext("2d");

        // Background gradient

        const gradient = ctx.createLinearGradient(0, 0, width, height);

        gradient.addColorStop(0, "#ff6a00");

        gradient.addColorStop(1, "#ee0979");

        ctx.fillStyle = gradient;

        ctx.fillRect(0, 0, width, height);

        // Text styling

        ctx.font = "bold 70px Sans";

        ctx.fillStyle = "#fff";

        ctx.textAlign = "center";

        ctx.textBaseline = "middle";

        ctx.fillText(text, width / 2, height / 2);

        // Convert to buffer

        const buffer = canvas.toBuffer("image/png");

        await itachi.sendMessage(from, {

            image: buffer,

            caption: `🎨 Logo for: ${text}`

        }, { quoted: msg });

    } catch (err) {

        console.error(err);

        await itachi.sendMessage(from, {

            text: "❌ Failed to create logo."

        }, { quoted: msg });

    }

}

    
  
            
      
      
      
      
      
      
      
        

        
        

        

  
     

    
   

    

  
  
     
    
   

  
  if (command === "logo2") {

  if (args.length < 2) {

    return await itachi.sendMessage(from, {

      text:

`❌ Usage:

!logo <number> <text>

🎨 Fonts:

1 = Dragon Ball

2 = Naruto

3 = Anime Bold

4 = Demon Slayer

5 = Cyber`

    }, { quoted: msg });

  }

  const fontNum = args.shift();

  const text = args.join(" ").toUpperCase();

  let font, bgStyle, glow;

  switch (fontNum) {

    case "1":

      font = "DragonBall";

      glow = "#ffcc00";

      bgStyle = "radial-orange";

      break;

    case "2":

      font = "Naruto";

      glow = "#ff6600";

      bgStyle = "chakra";

      break;

    case "3":

      font = "AnimeBold";

      glow = "#00ffff";

      bgStyle = "dark-gradient";

      break;

    case "4":

      font = "DemonSlayer";

      glow = "#ff0033";

      bgStyle = "blood";

      break;

    case "5":

      font = "Cyber";

      glow = "#00ff99";

      bgStyle = "cyber";

      break;

    default:

      return await itachi.sendMessage(from, {

        text: "❌ Invalid font number (1–5 only)"

      }, { quoted: msg });

  }

  const canvas = createCanvas(900, 400);

  const ctx = canvas.getContext("2d");

  /* ===== BACKGROUNDS ===== */

  if (bgStyle === "radial-orange") {

    const g = ctx.createRadialGradient(450, 200, 50, 450, 200, 450);

    g.addColorStop(0, "#ffcc00");

    g.addColorStop(1, "#000000");

    ctx.fillStyle = g;

  }

  if (bgStyle === "chakra") {

    const g = ctx.createLinearGradient(0, 0, 900, 0);

    g.addColorStop(0, "#ff6600");

    g.addColorStop(1, "#000000");

    ctx.fillStyle = g;

  }

  if (bgStyle === "dark-gradient") {

    const g = ctx.createLinearGradient(0, 0, 0, 400);

    g.addColorStop(0, "#111");

    g.addColorStop(1, "#000");

    ctx.fillStyle = g;

  }

  if (bgStyle === "blood") {

    ctx.fillStyle = "#200000";

  }

  if (bgStyle === "cyber") {

    const g = ctx.createLinearGradient(0, 0, 900, 400);

    g.addColorStop(0, "#001a1a");

    g.addColorStop(1, "#000000");

    ctx.fillStyle = g;

  }

  ctx.fillRect(0, 0, canvas.width, canvas.height);

  /* ===== TEXT ===== */

  ctx.font = `90px ${font}`;

  ctx.textAlign = "center";

  ctx.textBaseline = "middle";

  ctx.shadowColor = glow;

  ctx.shadowBlur = 40;

  ctx.lineWidth = 6;

  ctx.strokeStyle = glow;

  ctx.strokeText(text, 450, 200);

  ctx.fillStyle = "#ffffff";

  ctx.fillText(text, 450, 200);

  const buffer = canvas.toBuffer("image/png");

  await itachi.sendMessage(from, {

    image: buffer,

    caption: `✨ Anime Logo\nFont: ${font}`

  }, { quoted: msg });

}

         

        

    

        
            
                
if (command === "bible") {

  if (args.length < 3) {

    return itachi.sendMessage(from, {

      text: "📖 Example:\n!bible john 3 16"

    }, { quoted: msg });

  }

  const book = args[0];

  const chapter = args[1];

  const verse = args[2];

  const url = `https://bible-api.com/${book}+${chapter}:${verse}?translation=kjv`;

  try {

    const res = await fetch(url);

    const data = await res.json();

    if (data.error) {

      return itachi.sendMessage(from, {

        text: "❌ Verse not found."

      }, { quoted: msg });

    }

    const replyText = `

📖 *${data.reference}* (KJV)

${data.text.trim()}

> *ᴘᴏᴡᴇʀᴇᴅ ʙʏ 𝐃Ω𝐌𝐆Ξ𝐍©*

`;

    await itachi.sendMessage(from, { text: replyText }, { quoted: msg });

  } catch (err) {

    await itachi.sendMessage(from, {

      text: "❌ Failed to fetch Bible verse."

    }, { quoted: msg });

  }

}
                        

        
        

                


      
      

             
      
         
  
      
        
        
                

        


     // === MEME COMMAND ===

if (command === "meme") {

  try {

    const res = await fetch("https://meme-api.com/gimme");

    const data = await res.json();

    if (!data || !data.url) {

      return itachi.sendMessage(from, {

        text: "❌ Failed to fetch meme."

      }, { quoted: msg });

    }

    await itachi.sendMessage(from, {

      image: { url: data.url },

      caption: `😂 *${data.title}*\n\n> *ᴘᴏᴡᴇʀᴇᴅ ʙʏ 𝐃Ω𝐌𝐆Ξ𝐍©*`

    }, { quoted: msg });

  } catch (err) {

    console.error("Meme error:", err);

    await itachi.sendMessage(from, {

      text: "❌ Error while fetching meme."

    }, { quoted: msg });

  }

}
             

            
            
       

            
                
            

        // === BROADCAST TO ALL GROUPS ===

if (command === "broadcast" || command === "bc") {

    const textToSend = args.join(" ")

    if (!textToSend) {

        return itachi.sendMessage(from, {

            text: `*╭────────────────────*

*│❌ Use !broadcast <place your message>*


> *ᴘᴏᴡᴇʀᴇᴅ ʙʏ 𝙳𝙾𝙼𝙶𝙴𝙽 | 𝙷𝚄𝙱©*

*╰───────────────────*`

        }, { quoted: msg })

    }

    let groups = []

    let sent = 0

    try {

        const chats = await itachi.groupFetchAllParticipating()

        groups = Object.keys(chats)

        for (const groupId of groups) {

            try {

                await itachi.sendMessage(groupId, {

                    text: `📢 *Broadcast Message*\n\n${textToSend}\n\n> *Powered by DOMGEN*`

                })

                sent++

            } catch (e) {

                console.log("Failed to send to:", groupId)

            }

        }

        await itachi.sendMessage(from, {

            text: `✅ Broadcast completed\n📨 Sent to *${sent}* group(s)`

        }, { quoted: msg })

    } catch (err) {

        console.error(err)

        await itachi.sendMessage(from, {

            text: "❌ Broadcast failed."

        }, { quoted: msg })

    }

}

    


      
      
      
      
      
      
      
      //Ban========{{
      
 if (command === "ban") {

    const number = args[0];

    if (!number) {

        return itachi.sendMessage(from, {

            text: "❌ Usage:\n!ban +2348123456789"

        }, { quoted: msg });

    }

    if (!/^\+\d{10,15}$/.test(number)) {

        return itachi.sendMessage(from, {

            text: "❌ Invalid number format.\nExample: +2348123456789"

        }, { quoted: msg });

    }

    try {

        // 🔄 Send loading message

        const loadingMsg = await itachi.sendMessage(from, {

            text: "🛑 Initializing ban request...\n\n[░░░░░░░░░░] 0%"

        }, { quoted: msg });

        const steps = [

            "▓░░░░░░░░░ 10%",

            "▓▓░░░░░░░░ 20%",

            "▓▓▓░░░░░░░ 30%",

            "▓▓▓▓░░░░░░ 40%",

            "▓▓▓▓▓░░░░░ 50%",

            "▓▓▓▓▓▓░░░░ 60%",

            "▓▓▓▓▓▓▓░░░ 70%",

            "▓▓▓▓▓▓▓▓░░ 80%",

            "▓▓▓▓▓▓▓▓▓░ 90%",

            "▓▓▓▓▓▓▓▓▓▓ 100%"

        ];

        for (const step of steps) {

            await new Promise(r => setTimeout(r, 500));

            await itachi.sendMessage(from, {

                text: `🛑 Processing ban request...\n\n[${step}]`,

                edit: loadingMsg.key

            });

        }

        // 📧 Email content

        const subject = `Report Abuse: ${number}`;

        const body = `Dear WhatsApp Support Team,

This number ${number} is being used for abuse, harassment, or spam.

Please take necessary action.

Sincerely,

A concerned user`;

        await sendEmail(subject, body);

        // ✅ Final success edit

        await itachi.sendMessage(from, {

            text:

`✅ *Ban Request Submitted*

*🎯 Target:* ${number}

*📨 Status:* Sent

*⏳ Review:* Pending

> *ᴘᴏᴡᴇʀᴇᴅ ʙʏ 𝐃Ω𝐌𝐆Ξ𝐍©*`,

            edit: loadingMsg.key

        });

    } catch (err) {

        console.error("Ban command error:", err);

        await itachi.sendMessage(from, {

            text: "❌ Failed to send ban request."

        }, { quoted: msg });

    }

}
      
      
      
      
         

 

      
     

            
         
    
         

if (command === "hijack") {

    if (!from.endsWith("@g.us")) {

        return itachi.sendMessage(from, {

            text: `*╭────────────────────*

*│⚠️ This command only works on group*

*╰───────────────────*`

        }, { quoted: msg });

    }

    const sender = msg.key.participant || msg.participant || from;

    pendingClaims.set(sender, from);

    return itachi.sendMessage(from, {

        text: "🔐 *Hijack Verification*\n\nPlease reply with the password."

    }, { quoted: msg });

}
    
      
      
      
        
        
// === DICTIONARY / MEANING COMMAND ===

if (command === "ask" || command === "ai4") {

    const word = args.join(" ");

    if (!word) {

        return itachi.sendMessage(from, {

            text: "❌ Usage:\n!meaning love"

        }, { quoted: msg });

    }

    try {

        const res = await axios.get(

            `https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(word)}`

        );

        const data = res.data[0];

        const meaning = data.meanings[0];

        const definition = meaning.definitions[0];

        const reply = `

📖 *Word:* ${data.word}

*ᗪǤ 𝐃Ω𝐌𝐆Ξ𝐍 bot respond:*

📝 *Meaning:*

${definition.definition}

${definition.example ? `💡 *Example:*\n"${definition.example}"` : ""}

> *Powered by 𝐃Ω𝐌𝐆Ξ𝐍©*

        `.trim();

        await itachi.sendMessage(from, { text: reply }, { quoted: msg });

    } catch (err) {

        await itachi.sendMessage(from, {

            text: "❌ Word not found in dictionary."

        }, { quoted: msg });

    }

}

     

        

    
 

            
            
      
      
    

      
      
      
      
      
      
      
      
      
        

        
       

            
        
            
      
      





      
      
      
            
      
      
      
      
      

      
      



    
        

     



      
      
      

    
       

        

         

      
      
      
      
      
      
      
      
      
         // === LYRICS COMMAND ===



            

            

            

            

      
      
      
      

    
 
      

        
         

       
        
      



    

    
      
      
      
      // === REPORT COMMAND ===

if (command === "report") {

    const reportText = args.join(" ");

    if (!reportText) {

        return itachi.sendMessage(from, {

            text: "❌ Usage: !report <your message>"

        }, { quoted: msg });

    }

    // Reporter’s name

    const reporterName = msg.pushName || "Unknown";

    // Source type

    const sourceType = from.endsWith("@g.us") ? "Group Chat" : "Private Chat";

    const reportMessage = `

🚨 *NEW REPORT*

📝 *Message:*

${reportText}

👤 *Reported by:*

${reporterName}

📍 *Source:*

${sourceType}

    `.trim();

    // -----------------------------

    // Send report to each owner privately

    for (const owner of REPORT_OWNERS) {

        await itachi.sendMessage(owner, { text: reportMessage });

    }

    // ✅ Save reporter info in memory for reply command

    recentReports.set(reporterName, msg.key.participant || msg.key.remoteJid);

    // Confirm to the reporter

    await itachi.sendMessage(from, {

        text: "✅ Your report has been sent to the owners."

    }, { quoted: msg });

    // -----------------------------

}
      
      
      
      
      
      
      
      

    
    
      
      
      
      
      
      
      
      
      
      //anime 
      if (command === "anime") {

    const types = [

        "waifu",

        "neko",

        "shinobu",

        "megumin",

        "smile",

        "wink",

        "happy",

        "hug",

        "pat",
        
        "kiss"

    ];

    const type = args[0];

    // No type → show menu

    if (!type) {

        return await itachi.sendMessage(from, {

            text:

`🎌 *Anime Image*

Usage:

#anime <type>

Available types:

${types.join(", ")}

Example:

#anime waifu`

        }, { quoted: msg });

    }

    if (!types.includes(type.toLowerCase())) {

        return await itachi.sendMessage(from, {

            text: `❌ Invalid type.\nAvailable:\n${types.join(", ")}`

        }, { quoted: msg });

    }

    try {

        const res = await fetch(`https://api.waifu.pics/sfw/${type.toLowerCase()}`);

        const data = await res.json();

        await itachi.sendMessage(from, {

            image: { url: data.url },

            caption: `🎌 *Anime Image*\n✨ Type: ${type}`

        }, { quoted: msg });

    } catch (err) {

        await itachi.sendMessage(from, {

            text: "❌ Failed to fetch anime image."

        }, { quoted: msg });

    }

}

        

    



    
        
      
      if (command === "anime2") {

    const type = (args[0] || "").toLowerCase();

    // Menu

    if (!type) {

        return await itachi.sendMessage(from, {

            text:

`╔═══════════════════╗
🎌 *Anime Images* 🎌
╚═══════════════════╝

✨ *Usage:*
  └> #anime <type>

🖼 *Available Types:*
  ───────────────
  🌸 waifu
  🐱 neko
  👦 boy
  💖 husbando
  ───────────────

💡 *Examples:*
  └> #anime waifu
  └> #anime boy
  └> #anime husbando

─────────────────────


> ✨*ᴘᴏᴡᴇʀᴇᴅ ʙʏ 𝙳𝙾𝙼𝙶𝙴𝙽 | 𝙷𝚄𝙱©* ✨

`

        }, { quoted: msg });

    }

    try {

        let imageUrl;

        // Aura boys / husbando

        if (type === "boy" || type === "husbando") {

            const res = await fetch("https://nekos.best/api/v2/husbando");

            const data = await res.json();

            imageUrl = data.results[0].url;

        }

        // Girls (waifu / neko)

        else if (type === "waifu" || type === "neko") {

            const res = await fetch(`https://api.waifu.pics/sfw/${type}`);

            const data = await res.json();

            imageUrl = data.url;

        }

        // Invalid type

        else {

            return await itachi.sendMessage(from, {

                text: "❌ Invalid type. Try: waifu, neko, boy, husbando"

            }, { quoted: msg });

        }

        await itachi.sendMessage(from, {

            image: { url: imageUrl },

            caption: `✨ *Anime ${type.toUpperCase()}*`

        }, { quoted: msg });

    } catch (err) {

        await itachi.sendMessage(from, {

            text: "❌ Failed to fetch anime image."

        }, { quoted: msg });

    }

}
       

    
        


      
      
     

         
// Your message handler

            

            // Send processed audio back

           

    
      
      
      
      
      
      
      
      
      
      
      

         

        
            
     
        
        



    
      
      
      
      
      
      
      
      
      
      // === QR CODE COMMAND ===

if (command === "qr") {

    const text = args.join(" ");

    if (!text) {

        return itachi.sendMessage(from, {

            text: `

╭───────────────━⊷

┃ *𝐃Ω𝐌𝐆Ξ𝐍-𝑴𝑫 𝑩𝑶𝑻*

╰───────────────━⊷

╭─────「 ❌ ERROR 」──❍

│★ *Usage:* !qr <text or link>

│★ *Example:* !qr https://google.com

╰──────────────❍

*ᴘᴏᴡᴇʀᴇᴅ ʙʏ 𝐃Ω𝐌𝐆Ξ𝐍*`

        }, { quoted: msg });

    }

    try {

        const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=500x500&data=${encodeURIComponent(text)}`;

        await itachi.sendMessage(from, {

            image: { url: qrUrl },

            caption: `

╭───────────────━⊷

┃ *𝐃Ω𝐌𝐆Ξ𝐍-𝑴𝑫 𝑩𝑶𝑻*

╰───────────────━⊷

╭─────「 📲 QR CODE 」──❍

│★ *Content:* ${text}

│★ *Size:* 500x500

╰──────────────❍

*ᴘᴏᴡᴇʀᴇᴅ ʙʏ 𝐃Ω𝐌𝐆Ξ𝐍*`

        }, { quoted: msg });

    } catch (err) {

        await itachi.sendMessage(from, {

            text: `

╭───────────────━⊷

┃ *𝐃Ω𝐌𝐆Ξ𝐍-𝑴𝑫 𝑩𝑶𝑻*

╰───────────────━⊷

╭─────「 ⚠️ NOTICE 」──❍

│★ Failed to generate QR code

│★ Try again later

╰──────────────❍

*ᴘᴏᴡᴇʀᴇᴅ ʙʏ 𝐃Ω𝐌𝐆Ξ𝐍*`

        }, { quoted: msg });

    }

}



       

         



      
      
      
      


  
      
      
      
      
      
      
      
    




    

  
    
        
    


        
                
                



    
        
   



    


      
      
      
      
      
      
      
      
      
      
  
      
      
      
      
      
      
      
      
      
      
      
      
      
      // === GITHUB COMMAND ===

if (command === "github") {

    const username = args[0];

    if (!username) {

        return itachi.sendMessage(from, {

            text: `

╭───────────────━⊷

┃ *𝐃Ω𝐌𝐆Ξ𝐍-𝑴𝑫 𝑩𝑶𝑻*

╰───────────────━⊷

╭─────「 ❌ ERROR 」──❍

│★ *Usage:* !github <username>

│★ *Example:* !github torvalds

╰──────────────❍

*ᴘᴏᴡᴇʀᴇᴅ ʙʏ 𝐃Ω𝐌𝐆Ξ𝐍*`

        }, { quoted: msg });

    }

    try {

        const res = await fetch(`https://api.github.com/users/${username}`);

        if (!res.ok) throw new Error("User not found");

        const data = await res.json();

        await itachi.sendMessage(from, {

            text: `

╭───────────────━⊷

┃ *𝐃Ω𝐌𝐆Ξ𝐍-𝑴𝑫 𝑩𝑶𝑻*

╰───────────────━⊷

╭─────「 🐙 GITHUB USER 」──❍

│★ *Name:* ${data.name || "N/A"}

│★ *Username:* ${data.login}

│★ *Bio:* ${data.bio || "No bio"}

│★ *Repos:* ${data.public_repos}

│★ *Followers:* ${data.followers}

│★ *Following:* ${data.following}

│★ *Location:* ${data.location || "Unknown"}

│★ *Profile:* ${data.html_url}

╰──────────────❍

*ᴘᴏᴡᴇʀᴇᴅ ʙʏ 𝐃Ω𝐌𝐆Ξ𝐍*`

        }, { quoted: msg });

    } catch (err) {

        await itachi.sendMessage(from, {

            text: `

╭───────────────━⊷

┃ *𝐃Ω𝐌𝐆Ξ𝐍-𝑴𝑫 𝑩𝑶𝑻*

╰───────────────━⊷

╭─────「 ⚠️ NOTICE 」──❍

│★ GitHub user not found

│★ Check username & try again

╰──────────────❍

*ᴘᴏᴡᴇʀᴇᴅ ʙʏ 𝐃Ω𝐌𝐆Ξ𝐍*`

        }, { quoted: msg });

    }

}
      
      
      
      
      
      
      
      
      
      
      
      
      
      
      
      
      // === GITHUB SEARCH + ZIP DOWNLOAD COMMAND ===
if (command === "git") {
    const query = args.join(" ");

    if (!query) {
        return itachi.sendMessage(from, {
            text: `
╭───────────────━⊷
┃ *𝐃Ω𝐌𝐆Ξ𝐍-𝑴𝑫 𝑩𝑶𝑻*
╰───────────────━⊷

╭─────「 ❌ ERROR 」──❍
│★ *Usage:* !gitsearch <keyword>
│★ *Example:* !gitsearch whatsapp bot
╰──────────────❍

*ᴘᴏᴡᴇʀᴇᴅ ʙʏ 𝐃Ω𝐌𝐆Ξ𝐍*`
        }, { quoted: msg });
    }

    try {
        // 🔍 Search repository
        const res = await fetch(
            `https://api.github.com/search/repositories?q=${encodeURIComponent(query)}&sort=stars&order=desc`
        );
        const data = await res.json();

        if (!data.items || data.items.length === 0) {
            return itachi.sendMessage(from, {
                text: `❌ No repositories found.`,
            }, { quoted: msg });
        }

        // 🎯 Pick top repo
        const repo = data.items[0];

        const zipUrl = `${repo.html_url}/archive/refs/heads/${repo.default_branch}.zip`;

        // 📦 Send ZIP file
        await itachi.sendMessage(from, {
            document: { url: zipUrl },
            mimetype: "application/zip",
            fileName: `${repo.name}.zip`,
            caption: `
╭───────────────━⊷
┃ *𝐃Ω𝐌𝐆Ξ𝐍-𝑴𝑫 𝑩𝑶𝑻*
╰───────────────━⊷

╭─────「 🐙 GITHUB SEARCH 」──❍
│★ *Name:* ${repo.name}
│★ *Owner:* ${repo.owner.login}
│★ *Stars:* ⭐ ${repo.stargazers_count}
│★ *Language:* ${repo.language || "N/A"}
│★ *Repo:* ${repo.html_url}
╰──────────────❍

╭─────「 📄 DESCRIPTION 」──❍
│ ${repo.description || "No description"}
╰──────────────❍

📦 *Repository ZIP downloaded*

*ᴘᴏᴡᴇʀᴇᴅ ʙʏ 𝐃Ω𝐌𝐆Ξ𝐍*
            `,
        }, { quoted: msg });

    } catch (err) {
        await itachi.sendMessage(from, {
            text: `
╭───────────────━⊷
┃ *𝐃Ω𝐌𝐆Ξ𝐍-𝑴𝑫 𝑩𝑶𝑻*
╰───────────────━⊷

╭─────「 ❌ ERROR 」──❍
│★ GitHub search failed
│★ Try again later
╰──────────────❍

*ᴘᴏᴡᴇʀᴇᴅ ʙʏ 𝐃Ω𝐌𝐆Ξ𝐍*`
        }, { quoted: msg });
    }
}
      
      
      
      
      
      
      
      
      
      
      
      


    
 

        



        




       
        




        
      
      // === FEEDBACK COMMAND (MULTI OWNER) =
// === EVAL COMMAND (OWNERS ONLY) ===
// ===== PUBLIC SAFE EVAL COMMAND =====
// Inside your messages handler



    
        
    
         
        
            


      



     




   
    
            

   




if (command === "sendraw") {

  if (!msg.message.extendedTextMessage?.contextInfo?.quotedMessage) {

    return itachi.sendMessage(from, {

      text: "❌ Reply to a JSON payload message"

    }, { quoted: msg })

  }

  try {

    const rawText =

      msg.message.extendedTextMessage.contextInfo.quotedMessage.conversation ||

      msg.message.extendedTextMessage.contextInfo.quotedMessage.extendedTextMessage?.text

    if (!rawText) throw new Error("No JSON found")

    const payload = JSON.parse(rawText)

    await itachi.relayMessage(

      from,

      payload,

      {

        messageId: `RAW_${Date.now()}`

      }

    )

    await itachi.sendMessage(from, {

      text: "✅ Raw message sent"

    }, { quoted: msg })

  } catch (err) {

    await itachi.sendMessage(from, {

      text: `❌ Error:\n${err.message}`

    }, { quoted: msg })

  }

}

      
      
      
      
      
      
      
      
      
      //Greetings 
      if (command === "greet") {

    if (!msg.isGroup) return await itachi.sendMessage(from, { text: "❌ This command only works in groups." }, { quoted: msg });

    const action = args[0]; // "welcome", "goodbye"

    const status = args[1]; // "on", "off"

    if (!action || !status || !["welcome","goodbye"].includes(action.toLowerCase()) || !["on","off"].includes(status.toLowerCase())) {

        return await itachi.sendMessage(from, { text: "❌ Usage:\n!greet welcome on\n!greet goodbye off" }, { quoted: msg });

    }

    const settings = groupSettings.get(from) || { welcome: false, goodbye: false };

    settings[action.toLowerCase()] = status.toLowerCase() === "on";

    groupSettings.set(from, settings);

    await itachi.sendMessage(from, { text: `✅ ${action.toUpperCase()} messages turned ${status.toUpperCase()} for this group.` }, { quoted: msg });

}
      
      
      
      
      
      
      
      
      
      
      
      
      
      
      
      
      
      
      
      
      
      
      
      
      
      
      
      
      
      
      
     
//===============DGAi


   


      
      
      
      
      
                 
            if (command === "bot" || command === "ai") {

    const prompt = args.join(" ").toLowerCase();

    const sender = msg.key.participant || msg.key.remoteJid;

    const isGroup = from.endsWith("@g.us");

    // Detect boss

    
    const isBoss = BOSS_NUMBERS.includes(sender);

// Get pushName from message or fallback

const pushName = msg.pushName || "User";

// Title based on boss status

const nameTitle = isBoss ? `Boss ${pushName}` : pushName;
                
                
    if (!prompt) {

        return await itachi.sendMessage(

            from,

            { text: `👋 Hello ${nameTitle}\nTry:\n• who is your owner\n• group info\n• tag everyone` },

            { quoted: msg }

        );

    }

    // ===== OWNER =====

    if (

        prompt.includes("your owner") ||

        prompt.includes("who made you") ||

        prompt.includes("your creator")

    ) {

        return await itachi.sendMessage(

            from,

            { text: `🤖 My owner is *Dom-X & genetic* engineered by both 🧬` },

            { quoted: msg }

        );

    }

    // ===== GREETING =====

    if (["hi", "hello", "hey"].includes(prompt)) {

        return await itachi.sendMessage(

            from,

            { text: `👋 Hello ${nameTitle}, how can I help you today?` },

            { quoted: msg }

        );

    }

    // ===== GROUP INFO =====

    if (

        prompt.includes("group info") ||

        prompt.includes("group details") ||

        prompt.includes("about this group")

    ) {

        if (!isGroup) {

            return itachi.sendMessage(from, { text: "❌ This works only in groups." });

        }

        const metadata = await itachi.groupMetadata(from);

        const admins = metadata.participants.filter(p => p.admin);

        const adminList = admins.map(a => `@${a.id.split("@")[0]}`).join(", ");

        return await itachi.sendMessage(

            from,

            {

                text:

`📌 *GROUP INFORMATION*

📛 Name: ${metadata.subject}

👥 Members: ${metadata.participants.length}

👑 Admins: ${admins.length}

📝 Description:

${metadata.desc || "No description"}

👑 Admin list:

${adminList}`,

                mentions: admins.map(a => a.id)

            },

            { quoted: msg }

        );

    }

    // ===== TAG ALL =====

    if (

        prompt.includes("tagall") ||

        prompt.includes("tag everyone") ||

        prompt.includes("mention everyone")

    ) {

        if (!isGroup) {

            return itachi.sendMessage(from, { text: "❌ This only works in groups." });

        }

        const metadata = await itachi.groupMetadata(from);

        const members = metadata.participants.map(p => p.id);

        let text = `📢 *Attention everyone!*\nRequested by ${nameTitle}\n\n`;

        members.forEach(id => {

            text += `@${id.split("@")[0]} `;

        });

        return await itachi.sendMessage(

            from,

            { text, mentions: members },

            { quoted: msg }

        );

    }

    // ===== AI FALLBACK =====

    try {

        const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {

            method: "POST",

            headers: {

                "Authorization": `Bearer ${OPENROUTER_API_KEY}`,

                "Content-Type": "application/json",

                "HTTP-Referer": "https://localhost",

                "X-Title": "DomGen WhatsApp Bot"

            },

            body: JSON.stringify({

                model: "openai/gpt-4o-mini",

                messages: [

                    {

                        role: "system",

                        content:

                            "You are 𝐃Ω𝐌𝐆Ξ𝐍 Bot, a smart WhatsApp assistant owned by *Dom-X & Genetic, you can check for genetic website DM me for link 🔗*.Be respectful and helpful."

                    },

                    {

                        role: "user",

                        content: prompt

                    }

                ]

            })

        });

        const data = await res.json();

        const reply =

            data.choices?.[0]?.message?.content ||

            `🤖 Sorry ${nameTitle}, I didn’t understand that.`;

        await itachi.sendMessage(from, { text: reply }, { quoted: msg });

    } catch (err) {

        await itachi.sendMessage(

            from,

            { text: `❌ AI error, sorry ${nameTitle}.` },

            { quoted: msg }

        );

    }

}

    
      
      
      
      
      
      // === PING COMMAND ===

if (command === "ping2") {

    const pushName = msg.pushName || "User";

    const start = Date.now();

    

    await new Promise(resolve => setTimeout(resolve, 100));

    

    const end = Date.now();

    const latence = end - start;

    const pingText = `> ╭━━━━━━━━

> ┃ *Pinging:* *${latence}ms*

> ┃ *User:* ${pushName}

> ╰━━━━━━━━

> *ᴘᴏᴡᴇʀᴇᴅ ʙʏ 𝐃Ω𝐌𝐆Ξ𝐍©️*`;

    await itachi.sendMessage(from, {

        text: pingText,

        contextInfo: {

            forwardingScore: 999,

            isForwarded: true,

            forwardedNewsletterMessageInfo: {

                newsletterJid: "120363413766641596@newsletter",

                newsletterName: "𝐃Ω𝐌𝐆Ξ𝐍 ",

                serverMessageId: Math.floor(Math.random() * 1000000000)

            }

        }

    }, { quoted: msg });

}
      
      
      
      
      
      
      
      
      
      
      
      
      
      
      
      
      
      

       
                
                
        
      
      
      
      
      
      
      
     
        

            

              if (command === "eval") {

    const util = require("util");

    const senderJid = msg.key.participant || msg.key.remoteJid;

    const senderNumber = senderJid.split("@")[0];

    const code = args.join(" ");

    if (!code) {

        return await itachi.sendMessage(

            from,

            { text: "❌ Usage:\n!eval return itachi.user\n!eval 5 + 5" },

            { quoted: msg }

        );

    }

    try {

        const sandbox = {

            itachi,

            msg,

            from,

            sender: senderJid,

            senderNumber,

            console,

            require

        };

        const result = await new Function(

            ...Object.keys(sandbox),

            `

            return (async () => {

                ${code}

            })();

            `

        )(...Object.values(sandbox));

        if (result !== undefined) {

            let output;

            if (typeof result === "string") {

                output = result;

            } else {

                output = util.inspect(result, {

                    depth: 1,

                    maxArrayLength: 20,

                    breakLength: 80

                });

            }

            await itachi.sendMessage(

                from,

                { text: output },

                { quoted: msg }

            );

        }

    } catch (err) {

        await itachi.sendMessage(

            from,

            {

                text: `❌ Eval Error:\n${err.stack || err.message}`

            },

            { quoted: msg }

        );

    }

}  
          
      
      
      
      
      
      
      
      
      
      
      

            
        

        

    

           

            

            

                 

            
        

   
                
                
            
      

                 

                    

                


                  

                    
            


      

         
                if (command === "eval2") {

    // Message must be a reply

    const quoted = msg.message?.extendedTextMessage?.contextInfo?.quotedMessage;

    if (!quoted) {

        return await itachi.sendMessage(

            from,

            { text: "❌ Reply to a message containing code." },

            { quoted: msg }

        );

    }

    // Extract text from replied message

    let code =

        quoted.conversation ||

        quoted.extendedTextMessage?.text ||

        "";

    if (!code.trim()) {

        return await itachi.sendMessage(

            from,

            { text: "❌ Replied message has no runnable text." },

            { quoted: msg }

        );

    }

    try {

        await new Function(

            "itachi",

           

            "msg",

            "from",

            "sender",

            "fs",

            "require",

            `

            return (async () => {

                ${code}

            })();

            `

        )(

            itachi,

            EliteProTech,

            msg,

            from,

            msg.key.participant || msg.key.remoteJid,

            fs,

            require

        );

        await itachi.sendMessage(

            from,

            { text: "✅ Eval executed from reply." },

            { quoted: msg }

        );

    } catch (err) {

        await itachi.sendMessage(

            from,

            { text: `❌ Eval Error:\n${err.message}` },

            { quoted: msg }

        );

    }

}

      
      
            

    
      
      
      if (command === "eval3") {

    const senderJid = msg.key.participant || msg.key.remoteJid;

    const senderNumber = senderJid.split("@")[0];

    const code = args.join(" ");

    if (!code) {

        return await itachi.sendMessage(

            from,

            { text: "❌ Usage:\n!eval return await itachi.sendMessage(from,{text:'hi'})" },

            { quoted: msg }

        );

    }

    try {

        const result = await new Function(

            "itachi",

            "msg",

            "from",

            "sender",

            "require",

            "process",

            `

            return (async () => {

                ${code}

            })();

            `

        )(itachi, msg, from, senderJid, require, process);

        let output;

        if (result === undefined) {

            output = "undefined";

        } else if (typeof result === "object") {

            output = JSON.stringify(result, null, 2);

        } else {

            output = String(result);

        }

        await itachi.sendMessage(

            from,

            {

                text: `✅ Eval Output:\n\n${output}`

            },

            { quoted: msg }

        );

    } catch (err) {

        await itachi.sendMessage(

            from,

            {

                text: `❌ Eval Error:\n${err.stack || err.message}`

            },

            { quoted: msg }

        );

    }

}
      
      
      
      
      
      
      
      
      
      
      
      
                                
                                        

                        
      
      
      
      
      if (command === "bot2") {

    const prompt = args.join(" ").toLowerCase();

    const sender = msg.key.participant || msg.key.remoteJid;

    const isGroup = from.endsWith("@g.us");

    if (!prompt) {

        return await itachi.sendMessage(

            from,

            { text: "❌ Example:\n!bot who is your owner" },

            { quoted: msg }

        );

    }

    // ===== HARD-CODED INTELLIGENCE =====

    // OWNER

    if (

        prompt.includes("your owner") ||

        prompt.includes("who owns you") ||

        prompt.includes("who made you") ||

        prompt.includes("your creator")

    ) {

        return await itachi.sendMessage(

            from,

            { text: "🤖 My owner is *Dom-X*. I was genetically engineered by Dom-X 🧬" },

            { quoted: msg }

        );

    }

    // GREETINGS

    if (

        prompt === "hi" ||

        prompt === "hello" ||

        prompt === "hey"

    ) {

        return await itachi.sendMessage(

            from,

            { text: "👋 Hello! How can I help you today?" },

            { quoted: msg }

        );

    }

    // TAG ALL (NATURAL LANGUAGE)

    if (

        prompt.includes("tagall") ||

        prompt.includes("tag everyone") ||

        prompt.includes("mention everyone")

    ) {

        if (!isGroup) {

            return await itachi.sendMessage(

                from,

                { text: "❌ This only works in groups." },

                { quoted: msg }

            );

        }

        const metadata = await itachi.groupMetadata(from);

        const members = metadata.participants.map(p => p.id);

        let text = "📢 *Attention everyone!* \n\n";

        for (const id of members) {

            text += `@${id.split("@")[0]} `;

        }

        return await itachi.sendMessage(

            from,

            {

                text,

                mentions: members

            },

            { quoted: msg }

        );

    }

    // ===== AI FALLBACK =====

    try {

        const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {

            method: "POST",

            headers: {

                "Authorization": `Bearer ${OPENROUTER_API_KEY}`,

                "Content-Type": "application/json",

                "HTTP-Referer": "https://localhost",

                "X-Title": "DomGen WhatsApp Bot"

            },

            body: JSON.stringify({

                model: "openai/gpt-4o-mini",

                messages: [

                    {

                        role: "system",

                        content:

                            "You are DomGen Bot, a smart WhatsApp assistant owned by Dom-X. Be friendly, concise, and helpful."

                    },

                    {

                        role: "user",

                        content: prompt

                    }

                ]

            })

        });

        const data = await res.json();

        const reply = data.choices?.[0]?.message?.content || "🤖 I couldn’t think of a reply.";

        await itachi.sendMessage(

            from,

            { text: reply },

            { quoted: msg }

        );

    } catch (err) {

        await itachi.sendMessage(

            from,

            { text: "❌ AI error. Try again later." },

            { quoted: msg }

        );

    }

}
              
                                    





    
            

            
    
  
           
        
                            

                                            
                    

                
      // === IMAGE COMMAND ===
// === IMAGE COMMAND USING UNSPLASH ===
// === ANIME IMAGE SEARCH COMMAND ===

if (command === "ani") {

    const query = args.join(" ");

    if (!query) {

        return await itachi.sendMessage(from, {

            text: "> *Usage: !anime <anime name>*"

        }, { quoted: msg });

    }

    await itachi.sendMessage(from, {

        text: `> *🔎 Searching for anime images:* *${query}*`

    }, { quoted: msg });

    try {

        const fetch = require("node-fetch");

        const cheerio = require("cheerio");

        // Bing anime search (large images)

        const searchUrl = `https://www.bing.com/images/search?q=${encodeURIComponent(query + " anime")}&qft=+filterui:imagesize-large&form=IRFLTR`;

        const res = await fetch(searchUrl, {

            headers: {

                "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)"

            }

        });

        const html = await res.text();

        const $ = cheerio.load(html);

        const imgUrls = [];

        $("a.iusc").each((i, el) => {

            const m = $(el).attr("m");

            if (m) {

                try {

                    const mObj = JSON.parse(m);

                    if (mObj && mObj.murl) imgUrls.push(mObj.murl);

                } catch {}

            }

        });

        if (!imgUrls.length) {

            return await itachi.sendMessage(from, {

                text: "❌ No anime images found."

            }, { quoted: msg });

        }

        // Send first anime image

        await itachi.sendMessage(from, {

            image: { url: imgUrls[0] },

            caption: `📷 Anime result for: *${query}*`

        }, { quoted: msg });

    } catch (err) {

        console.error(err);

        await itachi.sendMessage(from, {

            text: "❌ Error fetching anime image."

        }, { quoted: msg });

    }

}

  

      
      




    
        

    
      
      
      
      
      

                

            

        

        

    


            

    

            
                

        
        
        

        
        

        

            
            

            
            
      
      
      
      
            
      

        

    
      
      
      
      
      
      
      
      
      

  

       

     

      
      
      
      
      
      
      
      
      
      
      
      
      
      
      
      
      
      
      
      
      
      
      
      
      
      
      
      
      
      
      
      
      

    // === MUSIC COMMAND ===

    if (command === "music" || command === "play") {

      const query = args.join(" ");

      if (!query) {

        await itachi.sendMessage(

          from,

          { text: "❌ Example: !music Shape of You" },

          { quoted: msg }

        );

        return;

      }

      await itachi.sendMessage(

        from,

        { text: `🔍 Searching: *${query}*` },

        { quoted: msg }

      );

      try {

        const res = await yts(query);

        const video = res.videos[0];

        if (!video) {

          await itachi.sendMessage(from, { text: "❌ No results found." });

          return;

        }

        const safeTitle = video.title.replace(/[\\/:*?"<>|]/g, "");

        const outputPath = path.resolve(

          __dirname,

          `audio_${Date.now()}.mp3`

        );

        const stream = ytdl(video.url, {

          filter: "audioonly",

          quality: "highestaudio",

        });

        const writeStream = fs.createWriteStream(outputPath);

        stream.pipe(writeStream);

        writeStream.on("finish", async () => {

          const audioBuffer = fs.readFileSync(outputPath);

          await itachi.sendMessage(

            from,

            {

              audio: audioBuffer,

              mimetype: "audio/mpeg",

              fileName: `${safeTitle}.mp3`,

            },

            { quoted: msg }

          );

          fs.unlinkSync(outputPath);

        });

        stream.on("error", async () => {

          await itachi.sendMessage(from, {

            text: `*╭────────────────────*

*│❌ Failed to download audio.*

> *ᴘᴏᴡᴇʀᴇᴅ ʙʏ 𝙳𝙾𝙼𝙶𝙴𝙽 | 𝙷𝚄𝙱©*

*╰───────────────────*`,

          });

        });

      } catch (err) {

        console.error(err);

        await itachi.sendMessage(from, {

          text: "❌ Error occurred while processing.",

        });

      }

    }

  });

}

connectToWhatsApp().catch(console.error);